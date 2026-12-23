import { useState } from 'react'
import site from '../config/site'
import { fieldErrors, mailtoLink, reservationSchema, todayString, whatsappLink } from '../lib/forms'
import { usePageMeta } from '../lib/seo'
import PageHeader from '../components/layout/PageHeader'
import Field, { inputClass } from '../components/ui/Field'
import Button from '../components/ui/Button'

const empty = { name: '', phone: '', date: '', time: '', guests: '2', request: '' }

function buildMessage(v) {
  return [
    `Table reservation request - ${site.name}`,
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Date: ${v.date}`,
    `Time: ${v.time}`,
    `Guests: ${v.guests}`,
    v.request ? `Request: ${v.request}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export default function Reserve() {
  usePageMeta('Reserve a Table', 'Reserve a table at ' + site.name + '. Send your request by WhatsApp or email.')
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null) // { message, channel }

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (channel) => {
    const result = reservationSchema.safeParse(form)
    if (!result.success) {
      setErrors(fieldErrors(result.error))
      return
    }
    setErrors({})
    const message = buildMessage({ ...form, ...result.data })
    if (channel === 'whatsapp') {
      window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = mailtoLink(`Reservation request - ${result.data.name}`, message)
    }
    setSent({ message, channel })
  }

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  if (sent) {
    return (
      <main id="main" className="gutter pb-24 pt-40 md:pt-48">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-accent">Almost done</p>
        <h1 className="text-[clamp(2.5rem,9vw,7rem)] font-extrabold uppercase leading-[0.9]">
          Request <span className="text-accent">ready</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          We opened {sent.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'} with your details. Press send there to
          finish. Your table is confirmed once we reply.
        </p>
        <pre className="mt-8 max-w-xl whitespace-pre-wrap rounded-sm border border-line bg-surface p-6 font-body text-sm">{sent.message}</pre>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={whatsappLink(sent.message)} target="_blank" rel="noopener noreferrer">Open WhatsApp again</Button>
          <Button href={mailtoLink('Reservation request', sent.message)} variant="outline">Open email again</Button>
          <Button onClick={() => { setSent(null); setForm(empty) }} variant="ghost">New request</Button>
        </div>
      </main>
    )
  }

  return (
    <main id="main">
      <PageHeader
        eyebrow="Reservations"
        lines={['Save your', 'table.']}
        highlight={['table']}
        subtitle="Fill in the details and send them to us on WhatsApp or by email. No account needed."
      />
      <div className="gutter grid gap-16 pb-24 md:pb-32 lg:grid-cols-12">
        <form noValidate onSubmit={(e) => e.preventDefault()} className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          <Field label="Name" id="name" error={errors.name}>
            <input id="name" name="name" value={form.name} onChange={set} autoComplete="name" className={inputClass} {...err('name')} />
          </Field>
          <Field label="Phone" id="phone" error={errors.phone}>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" className={inputClass} {...err('phone')} />
          </Field>
          <Field label="Date" id="date" error={errors.date}>
            <input id="date" name="date" type="date" min={todayString()} value={form.date} onChange={set} className={inputClass} {...err('date')} />
          </Field>
          <Field label="Time" id="time" error={errors.time}>
            <select id="time" name="time" value={form.time} onChange={set} className={inputClass} {...err('time')}>
              <option value="">Choose a time</option>
              {site.reservation.slots.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Guests" id="guests" error={errors.guests}>
            <input id="guests" name="guests" type="number" min="1" max={site.reservation.maxGuests} value={form.guests} onChange={set} className={inputClass} {...err('guests')} />
          </Field>
          <Field label="Special requests (optional)" id="request" error={errors.request} className="sm:col-span-2">
            <textarea id="request" name="request" rows={4} value={form.request} onChange={set} className={inputClass} {...err('request')} />
          </Field>
          <div className="flex flex-wrap gap-4 sm:col-span-2">
            <Button onClick={() => submit('whatsapp')}>Send via WhatsApp</Button>
            <Button onClick={() => submit('email')} variant="outline">Send via email</Button>
          </div>
        </form>

        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-3xl font-extrabold uppercase">Good to know</h2>
          <ul className="mt-6 space-y-4 text-muted">
            <li>Tables are held for 15 minutes after your booking time.</li>
            <li>Groups over {site.reservation.maxGuests}? Call us on {site.contact.phone}.</li>
            {site.hours.map((h) => (
              <li key={h.days}><span className="text-ink">{h.days}:</span> {h.time}</li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  )
}
