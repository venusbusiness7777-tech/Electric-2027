export const enquiryServices: readonly string[] = [
  'Residential Wiring',
  'Commercial Installation',
  'Industrial Electrical Work',
  'Maintenance & Repair',
  'Turnkey Projects',
  'Safety Compliance',
  'Earthing and Lightning Protection System',
  'Fire Protection Services',
  'Data Cabling',
  'LT Cable Laying Services',
]

export type EnquiryValues = {
  firstName: string
  lastName: string
  phone: string
  email: string
  service: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>

const namePattern = /^\p{L}[\p{L} .'-]{0,49}$/u
const indianMobilePattern = /^[6-9]\d{9}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const readText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export function parseEnquiry(input: Record<string, unknown>): EnquiryValues {
  return {
    firstName: readText(input.firstName),
    lastName: readText(input.lastName),
    phone: readText(input.phone).replace(/\D/g, ''),
    email: readText(input.email).toLowerCase(),
    service: readText(input.service),
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}

  if (!namePattern.test(values.firstName)) {
    errors.firstName = values.firstName ? 'Enter a valid first name using letters only.' : 'Enter your first name.'
  }

  if (!namePattern.test(values.lastName)) {
    errors.lastName = values.lastName ? 'Enter a valid last name using letters only.' : 'Enter your last name.'
  }

  if (!indianMobilePattern.test(values.phone)) {
    errors.phone = 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.'
  }

  if (values.email.length > 254 || !emailPattern.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!enquiryServices.includes(values.service)) {
    errors.service = 'Select the service you are enquiring about.'
  }

  return errors
}
