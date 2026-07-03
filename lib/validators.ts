import { z } from 'zod'

export const QuoteSchema = z.object({
  name: z.string().min(2, 'Please enter your name.').max(100),
  email: z.string().email('Please enter a valid email.').max(120),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number.')
    .max(20)
    .regex(/[\d]/, 'Please enter a valid phone number.'),
  service: z.string().max(120).optional().or(z.literal('')),
  message: z
    .string()
    .min(10, 'Please tell us a bit about your project.')
    .max(2000, 'Too long — please shorten.'),
  // Honeypot — must be empty
  website: z.string().max(0).optional().or(z.literal('')),
})
export type QuoteInput = z.infer<typeof QuoteSchema>

export const ConsultationSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(120),
  phone: z.string().min(7).max(20),
  preferredDate: z.string().optional().or(z.literal('')),
  preferredTime: z.string().optional().or(z.literal('')),
  message: z.string().max(2000).optional().or(z.literal('')),
  website: z.string().max(0).optional().or(z.literal('')),
})
export type ConsultationInput = z.infer<typeof ConsultationSchema>

export type FormState =
  | { status: 'idle' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; errors?: Record<string, string[]> }
