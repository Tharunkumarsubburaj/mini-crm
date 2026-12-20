import cn from '../../utils/cn'

// Full class names are listed so Tailwind can find them at build time
const tones = {
  primary: 'bg-primary/12 text-primary',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/16 text-amber-700',
  danger: 'bg-danger/12 text-danger',
  neutral: 'bg-row-hover text-muted',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-block whitespace-nowrap rounded-full px-2.5 py-[3px] text-[0.78rem] font-semibold',
        tones[tone] || tones.neutral,
        className
      )}
    >
      {children}
    </span>
  )
}
