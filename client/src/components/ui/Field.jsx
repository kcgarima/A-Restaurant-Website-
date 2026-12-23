// Label + input/select/textarea + error message, wired up for accessibility.
// Usage: <Field label="Name" id="name" error={errors.name}><input .../></Field>
export const inputClass =
  'block min-h-12 w-full rounded-sm border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted/70 focus:border-accent'

export default function Field({ label, id, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold uppercase tracking-wider">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-medium text-accent">
          {error}
        </p>
      )}
    </div>
  )
}
