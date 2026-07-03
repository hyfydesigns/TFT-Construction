'use client'

import { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { submitQuote } from '@/lib/actions/submit-quote'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { FieldError } from '@/components/forms/FieldError'
import { SubmitButton } from '@/components/forms/SubmitButton'
import type { FormState } from '@/lib/validators'

interface QuoteFormProps {
  services?: Array<{ title: string; slug: { current: string } }>
  defaultService?: string
}

const INITIAL: FormState = { status: 'idle' }

export function QuoteForm({ services = [], defaultService }: QuoteFormProps) {
  const [state, action] = useActionState(submitQuote, INITIAL)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state.status])

  if (state.status === 'success') {
    return (
      <div className="rounded-2xl bg-charcoal-50 p-6 sm:p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-red" />
        <h3 className="mt-4 text-xl sm:text-2xl font-bold text-charcoal-950">You&apos;re all set</h3>
        <p className="mt-2 text-charcoal-600">{state.message}</p>
      </div>
    )
  }

  const errors = state.status === 'error' ? state.errors : undefined

  return (
    <form ref={formRef} action={action} className="space-y-4 sm:space-y-5" noValidate>
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <Label htmlFor="quote-name">Full Name*</Label>
        <Input
          id="quote-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors?.name}
          className="mt-1.5"
        />
        <FieldError message={errors?.name} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <Label htmlFor="quote-email">Email*</Label>
          <Input
            id="quote-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={!!errors?.email}
            className="mt-1.5"
          />
          <FieldError message={errors?.email} />
        </div>
        <div>
          <Label htmlFor="quote-phone">Phone*</Label>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors?.phone}
            className="mt-1.5"
          />
          <FieldError message={errors?.phone} />
        </div>
      </div>

      <div>
        <Label htmlFor="quote-service">Service Interest</Label>
        <Select
          id="quote-service"
          name="service"
          defaultValue={defaultService}
          aria-invalid={!!errors?.service}
          className="mt-1.5"
        >
          <option value="">Not sure — help me choose</option>
          {services.map((s) => (
            <option key={s.slug.current} value={s.title}>
              {s.title}
            </option>
          ))}
        </Select>
        <FieldError message={errors?.service} />
      </div>

      <div>
        <Label htmlFor="quote-message">Tell us about your project*</Label>
        <Textarea
          id="quote-message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors?.message}
          className="mt-1.5"
          placeholder="Rooms involved, timeline, budget range, any photos to share…"
        />
        <FieldError message={errors?.message} />
      </div>

      {state.status === 'error' && !state.errors && (
        <div className="flex gap-2 rounded-md bg-brand-red/10 p-3 text-sm text-brand-red-dark">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <p>{state.message}</p>
        </div>
      )}

      <SubmitButton variant="brand" size="lg" full loadingText="Sending…">
        Send Quote Request
      </SubmitButton>
      <p className="text-xs text-charcoal-500">
        We respond within one business day. No spam, ever.
      </p>
    </form>
  )
}
