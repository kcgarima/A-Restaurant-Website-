import { useState } from 'react'
import site from '../config/site'
import { contactSchema, fieldErrors, mailtoLink } from '../lib/forms'
import { usePageMeta } from '../lib/seo'
import PageHeader from '../components/layout/PageHeader'
import Field, { inputClass } from '../components/ui/Field'
import Button from '../components/ui/Button'

export default function Contact() {
  usePageMeta('Contact', 'Find ' + site.name + ', call us, or send a message.')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const r = contactSchema.safeParse(form)
    if (!r.success) {
      setErrors(fieldErrors(r.error))
      setDone(false)
      return
    }
    setErrors({})
    window.location.href = mailtoLink(
      `Message from ${r.data.name}`,
      `${r.data.message}\n\n${r.data.name}\n${r.data.email}`,
    )
    setDone(true)
  }

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  return (
    <main id="main">
      <PageHeader eyebrow="Contact" lines={['Say', 'namaste.']} highlight={['namaste']} />

      <div className="gutter grid gap-16 pb-16 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">Address</h2>
            <p className="text-lg">{site.contact.address}</p>
          </div>
          <div>
            <h2 className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">Phone &amp; email</h2>
            <p><a className="inline-block py-1 text-lg hover:text-accent" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a></p>
            <p><a className="inline-block py-1 text-lg hover:text-accent" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
          </div>
          <div>
            <h2 className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">Hours</h2>
            {site.hours.map((h) => (
              <p key={h.days} className="text-lg">{h.days}: <span className="text-muted">{h.time}</span></p>
            ))}
          </div>
        </div>

        <form noValidate onSubmit={submit} className="grid gap-6 lg:col-span-6 lg:col-start-7">
          <Field label="Name" id="c-name" error={errors.name}>
            <input id="c-name" name="name" value={form.name} onChange={set} autoComplete="name" className={inputClass} {...err('name')} />
          </Field>
          <Field label="Email" id="c-email" error={errors.email}>
            <input id="c-email" name="email" type="email" value={form.email} onChange={set} autoComplete="email" className={inputClass} {...err('email')} />
          </Field>
          <Field label="Message" id="c-message" error={errors.message}>
            <textarea id="c-message" name="message" rows={6} value={form.message} onChange={set} className={inputClass} {...err('message')} />
          </Field>
          <div>
            <Button type="submit">Send message</Button>
          </div>
          {done && (
            <p role="status" className="text-muted">
              Your email app should open with the message. Nothing happens? Write to{' '}
              <a className="text-accent underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
          )}
        </form>
      </div>

      <div className="gutter pb-24 md:pb-32">
        <iframe
          title={`Map showing ${site.name}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-sm border border-line dark:[filter:invert(90%)_hue-rotate(180deg)]"
        />
      </div>
    </main>
  )
}
