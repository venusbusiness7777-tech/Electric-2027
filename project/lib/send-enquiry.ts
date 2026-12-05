import type { EnquiryValues } from '@/lib/enquiry'

const RESEND_ENDPOINT = 'https://api.resend.com/emails'
const ENQUIRY_RECIPIENT = 'panchalviren03@gmail.com'
const ENQUIRY_SENDER = 'Omkar Electricals <onboarding@resend.dev>'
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

function buildEnquiryEmailText(enquiry: EnquiryValues, submittedAt: Date) {
  return [
    'New Enquiry Received',
    '',
    'Customer Details:',
    `- Name: ${enquiry.firstName} ${enquiry.lastName}`,
    `- Phone: +91 ${enquiry.phone}`,
    `- Email: ${enquiry.email}`,
    `- Enquiry Service: ${enquiry.service}`,
    `- Submitted On: ${formatSubmittedAt(submittedAt)}`,
  ].join('\n')
}

export async function sendEnquiryEmail(enquiry: EnquiryValues, submittedAt: Date) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new EnquiryDeliveryError('RESEND_API_KEY is not set.')
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: ENQUIRY_SENDER,
      to: [ENQUIRY_RECIPIENT],
      reply_to: enquiry.email,
      subject: ENQUIRY_SUBJECT,
      text: buildEnquiryEmailText(enquiry, submittedAt),
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new EnquiryDeliveryError(`Resend responded with ${response.status}: ${detail}`)
  }
}
