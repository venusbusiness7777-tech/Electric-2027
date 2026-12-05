import { NextResponse } from 'next/server'
import { parseEnquiry, validateEnquiry } from '@/lib/enquiry'
import { getClientKey, isRateLimited } from '@/lib/rate-limit'
import { EnquiryDeliveryError, sendEnquiryEmail } from '@/lib/send-enquiry'

const DELIVERY_FAILURE_MESSAGE = 'We could not send your enquiry. Please try again, or call +91 77210 27474.'
const SUCCESS_MESSAGE = 'Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.'

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { message: 'Too many enquiries from this connection. Please wait a few minutes and try again.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  const honeypotValue = typeof input.website === 'string' ? input.website.trim() : ''
  if (honeypotValue) {
    return NextResponse.json({ message: SUCCESS_MESSAGE })
  }

  const enquiry = parseEnquiry(input)
  const errors = validateEnquiry(enquiry)
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: 'Please check the highlighted fields.', errors }, { status: 400 })
  }

  try {
    await sendEnquiryEmail(enquiry, new Date())
    return NextResponse.json({ message: SUCCESS_MESSAGE })
  } catch (error) {
    const reason = error instanceof EnquiryDeliveryError ? error.message : 'Unexpected error while sending enquiry.'
    console.error('[enquiry] Delivery failed:', reason)
    return NextResponse.json({ message: DELIVERY_FAILURE_MESSAGE }, { status: 502 })
  }
}
