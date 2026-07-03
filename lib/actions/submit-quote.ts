'use server'

import { writeClient } from '@/lib/sanity/client'
import { QuoteSchema, type FormState } from '@/lib/validators'
import { Resend } from 'resend'

export async function submitQuote(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries())
  const parsed = QuoteSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please fix the highlighted fields.',
      errors: parsed.error.flatten().fieldErrors,
    }
  }

  const { website, ...data } = parsed.data
  if (website && website.length > 0) {
    return { status: 'success', message: 'Thanks — we&#39;ll be in touch.' }
  }

  try {
    await writeClient.create({
      _type: 'lead',
      type: 'quote',
      name: data.name,
      email: data.email,
      phone: data.phone,
      serviceInterest: data.service || undefined,
      message: data.message,
      source: 'quote-form',
      status: 'New',
      submittedAt: new Date().toISOString(),
    })

    if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: process.env.LEAD_FROM_EMAIL || 'leads@thefinishingtouchhouston.com',
        to: process.env.LEAD_NOTIFY_EMAIL,
        subject: `New quote request from ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Service: ${data.service || 'Not specified'}`,
          '',
          'Message:',
          data.message,
        ].join('\n'),
      })
    }

    return {
      status: 'success',
      message: 'Thanks! We received your request and will be in touch within one business day.',
    }
  } catch (err) {
    console.error('submitQuote failed', err)
    return {
      status: 'error',
      message: 'Something went wrong. Please try again or call us directly.',
    }
  }
}
