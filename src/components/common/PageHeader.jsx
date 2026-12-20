export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="m-0 text-[1.4rem] font-bold">{title}</h2>
        {subtitle && <p className="mt-1 mb-0 text-[0.9rem] text-muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}
