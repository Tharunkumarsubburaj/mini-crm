import { Inbox } from 'lucide-react'

export default function EmptyState({ icon: Icon = Inbox, title, message, children }) {
  return (
    <div className="flex flex-col items-center gap-1.5 px-4 py-12 text-center text-muted">
      <Icon size={44} strokeWidth={1.5} className="mb-1 text-line" />
      <h3 className="m-0 text-[1.05rem] font-bold text-ink">{title}</h3>
      {message && <p className="m-0 text-[0.9rem]">{message}</p>}
      {children}
    </div>
  )
}
