import cn from '../../utils/cn'

// One "label: value" pair inside a grid card. Use it inside a <dl>.
export default function GridField({ label, icon: Icon, className, children }) {
  return (
    <div className={cn('min-w-0', className)}>
      <dt className="flex items-center gap-1 text-[0.72rem] font-semibold tracking-[0.04em] text-muted uppercase">
        {Icon && <Icon size={12} />}
        {label}
      </dt>
      <dd className="m-0 mt-0.5 text-[0.9rem] font-medium break-words">{children}</dd>
    </div>
  )
}
