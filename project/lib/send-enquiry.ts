import type { EnquiryValues } from '@/lib/enquiry'

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/panchalviren03@gmail.com'
const ENQUIRY_SUBJECT = 'New Website Enquiry – Omkar Electricals'
const REQUEST_TIMEOUT_MS = 10_000

export class EnquiryDeliveryError extends Error {}

function formatSubmittedAt(date: Date) {
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export async function sendEnquiryEmail(enquiry: EnquiryValues, submittedAt: Date) {
  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      _subject: ENQUIRY_SUBJECT,
      _replyto: enquiry.email,
      _captcha: 'false',
      _template: 'table',
      Name: `${enquiry.firstName} ${enquiry.lastName}`,
      Phone: `+91 ${enquiry.phone}`,
      Email: enquiry.email,
      'Enquiry Service': enquiry.service,
      'Submitted On': formatSubmittedAt(submittedAt),
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null
  if (!response.ok || !result?.success) {
    throw new EnquiryDeliveryError(`FormSubmit responded with ${response.status}: ${result?.message ?? 'no details'}`)
  }
}
