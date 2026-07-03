'use server'

import { writeClient } from '@/lib/sanity/client'
import { ConsultationSchema, type FormState } from '@/lib/validators'
import { Resend } from 'resend'

export async function submitConsultation(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries())
  const parsed = ConsultationSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please fix the highlighted fields.',
      errors: parsed.error.flatten().fieldErrors,
    }
  }

  const { website, ...data } = parsed.data
  if (website && website.length > 0) {
    return { status: 'success', message: 'Thanks — we will be in touch.' }
  }

  const messageParts = [
    data.preferredDate && `Preferred date: ${data.preferredDate}`,
    data.preferredTime && `Preferred time: ${data.preferredTime}`,
    data.message && `Notes: ${data.message}`,
  ].filter(Boolean)

  try {
    await writeClient.create({
      _type: 'lead',
      type: 'consultation',
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: messageParts.join('\n'),
      source: 'consultation-form',
      status: 'New',
      submittedAt: new Date().toISOString(),
    })

    if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: process.env.LEAD_FROM_EMAIL || 'leads@thefinishingtouchhouston.com',
        to: process.env.LEAD_NOTIFY_EMAIL,
        subject: `New consultation request from ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          '',
          ...messageParts,
        ].join('\n'),
      })
    }

    return {
      status: 'success',
      message: 'Thanks! We&#39;ll reach out to confirm your consultation.',
    }
  } catch (err) {
    console.error('submitConsultation failed', err)
    return {
      status: 'error',
      message: 'Something went wrong. Please try again or call us directly.',
    }
  }
}
