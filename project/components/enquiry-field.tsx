import type { ReactNode } from 'react'

type EnquiryFieldProps = {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

export function EnquiryField({ id, label, error, required = false, children }: EnquiryFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-red-600">
            *
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
