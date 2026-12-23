import { z } from 'zod'
import site from '../config/site'

// ---------- Helpers that build contact links ----------

export function whatsappLink(message = '') {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject, body) {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// ---------- Validation (zod) ----------

const phone = z
  .string()
  .trim()
  .regex(/^[+]?[0-9 ()-]{7,16}$/, 'Enter a valid phone number')

export const reservationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(60),
  phone,
  date: z
    .string()
    .min(1, 'Choose a date')
    .refine((d) => d >= todayString(), 'Date cannot be in the past'),
  time: z.string().min(1, 'Choose a time'),
  guests: z.coerce.number().int().min(1, 'At least 1 guest').max(site.reservation.maxGuests, `Max ${site.reservation.maxGuests} guests (call us for larger groups)`),
  request: z.string().trim().max(300, 'Keep it under 300 characters').optional(),
})

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(60),
  email: z.string().trim().email('Enter a valid email'),
  message: z.string().trim().min(10, 'Message is too short').max(1000),
})

// Today as YYYY-MM-DD in the visitor's own timezone (what <input type="date"> uses).
export function todayString() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Turns a zod error into { fieldName: 'message' }.
export function fieldErrors(error) {
  const out = {}
  for (const issue of error.issues) {
    const key = issue.path[0]
    if (!out[key]) out[key] = issue.message
  }
  return out
}
