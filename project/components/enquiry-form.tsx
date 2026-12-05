'use client'

import { useState, type FormEvent } from 'react'
import { EnquiryField } from '@/components/enquiry-field'
import { enquiryServices, validateEnquiry, type EnquiryErrors, type EnquiryValues } from '@/lib/enquiry'

const emptyValues: EnquiryValues = { firstName: '', lastName: '', phone: '', email: '', service: '' }

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/panchalviren03@gmail.com'

const inputClass =
  'w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 shadow-sm transition duration-200 focus:border-[#8bc34a] focus:outline-none focus:ring-4 focus:ring-[#8bc34a]/25 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-600/20'

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>(emptyValues)
  const [errors, setErrors] = useState<EnquiryErrors>({})

  function updateField(name: keyof EnquiryValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const validationErrors = validateEnquiry(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      event.preventDefault()
    }
  }

  return (
    <form
      action={FORMSUBMIT_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="corporate-card mt-10 border border-slate-200 p-6 md:p-10"
      aria-labelledby="enquiry-form-title"
    >
      <input type="hidden" name="_subject" value="New electrical services enquiry" />
      <input type="hidden" name="_template" value="table" />

      <h3 id="enquiry-form-title" className="sr-only">
        Electrical services enquiry form
      </h3>
      <p className="text-sm text-slate-500">
        <span aria-hidden="true" className="text-red-600">
          *
        </span>{' '}
        Required fields
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-x-6">
        <EnquiryField id="firstName" label="First name" error={errors.firstName} required>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            required
            value={values.firstName}
            onChange={(event) => updateField('firstName', event.target.value)}
            aria-invalid={errors.firstName ? true : undefined}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            className={inputClass}
          />
        </EnquiryField>

        <EnquiryField id="lastName" label="Last name" error={errors.lastName} required>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            required
            value={values.lastName}
            onChange={(event) => updateField('lastName', event.target.value)}
            aria-invalid={errors.lastName ? true : undefined}
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            className={inputClass}
          />
        </EnquiryField>

        <EnquiryField id="phone" label="Phone number" error={errors.phone} required>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-md border border-r-0 border-slate-300 bg-slate-50 px-4 text-base font-medium text-slate-700">
              +91
            </span>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              required
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value.replace(/\D/g, '').slice(0, 10))}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={`${inputClass} rounded-l-none`}
            />
          </div>
        </EnquiryField>

        <EnquiryField id="email" label="Email address" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass}
          />
        </EnquiryField>

        <div className="md:col-span-2">
          <EnquiryField id="service" label="Enquiry service" error={errors.service} required>
            <select
              id="service"
              name="service"
              required
              value={values.service}
              onChange={(event) => updateField('service', event.target.value)}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={errors.service ? 'service-error' : undefined}
              className={inputClass}
            >
              <option value="" disabled>
                Select a service
              </option>
              {enquiryServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </EnquiryField>
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="_honey">Leave this field empty</label>
        <input id="_honey" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 flex justify-start md:justify-end">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#171727] px-8 py-4 font-medium text-white transition hover:bg-[#2a2a3c] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#8bc34a]/40"
        >
          Submit enquiry
        </button>
      </div>
    </form>
  )
}
