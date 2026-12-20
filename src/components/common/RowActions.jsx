import cn from '../../utils/cn'

// Row-level action buttons. One component serves both the table cell and the grid card,
// so the actions (and their handlers) are only written once per page.
// Wraps on tablet/mobile cards, stays on one line inside the desktop table.
export default function RowActions({ className, children }) {
  return <div className={cn('flex flex-wrap items-center gap-1 lg:flex-nowrap', className)}>{children}</div>
}
