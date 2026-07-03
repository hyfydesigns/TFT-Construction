'use client'

import { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { submitConsultation } from '@/lib/actions/submit-consultation'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { FieldError } from '@/components/forms/FieldError'
import { SubmitButton } from '@/components/forms/SubmitButton'
import type { FormState } from '@/lib/validators'

const INITIAL: FormState = { status: 'idle' }

const TIMES = [
  'Morning (8am – 12pm)',
  'Afternoon (12pm – 5pm)',
  'Evening (5pm – 7pm)',
]

export function ConsultationForm() {
  const [state, action] = useActionState(submitConsultation, INITIAL)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state.status])

  if (state.status === 'success') {
    return (
      <div className="rounded-2xl bg-charcoal-50 p-6 sm:p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-red" />
        <h3 className="mt-4 text-xl sm:text-2xl font-bold text-charcoal-950">Booked!</h3>
        <p className="mt-2 text-charcoal-600">{state.message}</p>
      </div>
    )
  }

  const errors = state.status === 'error' ? state.errors : undefined

  return (
    <form ref={formRef} action={action} className="space-y-4 sm:space-y-5" noValidate>
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <Label htmlFor="con-name">Full Name*</Label>
        <Input id="con-name" name="name" autoComplete="name" required className="mt-1.5" />
        <FieldError message={errors?.name} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <Label htmlFor="con-email">Email*</Label>
          <Input
            id="con-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            className="mt-1.5"
          />
          <FieldError message={errors?.email} />
        </div>
        <div>
          <Label htmlFor="con-phone">Phone*</Label>
          <Input
            id="con-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className="mt-1.5"
          />
          <FieldError message={errors?.phone} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <Label htmlFor="con-date">Preferred Date</Label>
          <Input id="con-date" name="preferredDate" type="date" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="con-time">Preferred Time</Label>
          <Select id="con-time" name="preferredTime" className="mt-1.5">
            <option value="">Any time</option>
            {TIMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="con-notes">Notes (optional)</Label>
        <Textarea
          id="con-notes"
          name="message"
          rows={4}
          className="mt-1.5"
          placeholder="What would you like to discuss?"
        />
      </div>

      {state.status === 'error' && !state.errors && (
        <div className="flex gap-2 rounded-md bg-brand-red/10 p-3 text-sm text-brand-red-dark">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <p>{state.message}</p>
        </div>
      )}

      <SubmitButton variant="brand" size="lg" full loadingText="Booking…">
        Book Consultation
      </SubmitButton>
      <p className="text-xs text-charcoal-500">
        We&apos;ll confirm your appointment by phone or email.
      </p>
    </form>
  )
}
