// Simple bordered panel with square-ish corners (used for forms, cart, etc. later).
export default function Card({ className = '', children, ...props }) {
  return (
    <div className={`rounded-sm border border-line bg-surface ${className}`} {...props}>
      {children}
    </div>
  )
}
