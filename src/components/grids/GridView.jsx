import { Skeleton } from '@mui/material'
import { motion } from 'framer-motion'
import EmptyState from '../common/EmptyState'
import { cardClass } from '../common/Card'
import cn from '../../utils/cn'

// 1 column on mobile, 2 on tablet. Pass gridClassName to use a different layout.
export const defaultGridClassName = 'grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4'

/**
 * Responsive card grid used by every table's grid view (tablet + mobile).
 * It only handles layout, loading skeletons, the empty state and the entrance animation;
 * each table's own component decides what a card looks like through `renderCard`.
 *
 * className      where the grid shows, e.g. 'lg:hidden' (the table shows at lg and up)
 * gridClassName  replaces the default column / gap layout
 * renderCard     (row, index) => card element
 * renderSkeleton optional (index) => placeholder card (a generic one is used otherwise)
 */
export default function GridView({
  rows = [],
  loading,
  renderCard,
  renderSkeleton,
  rowKey = '_id',
  skeletonRows = 4,
  emptyIcon,
  emptyTitle = 'Nothing here yet',
  emptyMessage,
  className,
  gridClassName = defaultGridClassName,
}) {
  const wrapperClassName = cn('p-3 md:p-4', className)

  if (loading) {
    return (
      <div className={wrapperClassName} aria-busy="true">
        <div className={gridClassName}>
          {Array.from({ length: skeletonRows }).map((_, index) =>
            renderSkeleton ? (
              <div key={index}>{renderSkeleton(index)}</div>
            ) : (
              <div key={index} className={cn(cardClass, 'p-4')}>
                <Skeleton animation="wave" width="60%" />
                <Skeleton animation="wave" width="40%" />
                <Skeleton animation="wave" height={48} />
              </div>
            )
          )}
        </div>
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className={className}>
        <EmptyState icon={emptyIcon} title={emptyTitle} message={emptyMessage} />
      </div>
    )
  }

  return (
    <div className={wrapperClassName}>
      <div className={gridClassName}>
        {rows.map((row, index) => (
          <motion.div
            key={row[rowKey]}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: Math.min(index, 8) * 0.03 }}
            className="min-w-0"
          >
            {renderCard(row, index)}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
