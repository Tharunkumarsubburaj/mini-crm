import cn from '../../utils/cn'

// Class string for the white bordered surface. Exported so motion.div wrappers can reuse it.
export const cardClass = 'rounded-card border border-line bg-surface shadow-card'

export default function Card({ className, children, ...props }) {
  return (
    <div className={cn(cardClass, className)} {...props}>
      {children}
    </div>
  )
}
