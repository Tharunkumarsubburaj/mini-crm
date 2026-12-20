import { Skeleton, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import { motion } from 'framer-motion'
import EmptyState from '../common/EmptyState'
import { cssVar } from '../../utils/theme'
import cn from '../../utils/cn'

const MotionRow = motion.create(TableRow)

// columns: [{ header, render: (row) => node, align, width }]
// className lets a page choose where the table shows (e.g. 'hidden lg:block' = desktop only)
export default function DataTable({
  columns,
  rows = [],
  loading,
  emptyTitle = 'Nothing here yet',
  emptyMessage,
  emptyIcon,
  skeletonRows = 5,
  className,
}) {
  const hoverColor = cssVar('--row-hover-color', '#f1f5f9')

  const renderBody = () => {
    if (loading) {
      return Array.from({ length: skeletonRows }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {columns.map((column) => (
            <TableCell key={column.header}>
              <Skeleton animation="wave" />
            </TableCell>
          ))}
        </TableRow>
      ))
    }

    if (rows.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={columns.length} sx={{ borderBottom: 'none' }}>
            <EmptyState icon={emptyIcon} title={emptyTitle} message={emptyMessage} />
          </TableCell>
        </TableRow>
      )
    }

    return rows.map((row) => (
      <MotionRow
        key={row._id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ backgroundColor: hoverColor }}
        transition={{ duration: 0.15 }}
      >
        {columns.map((column) => (
          <TableCell key={column.header} align={column.align}>
            {column.render(row)}
          </TableCell>
        ))}
      </MotionRow>
    ))
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column.header} align={column.align} sx={{ width: column.width }}>
                {column.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>{renderBody()}</TableBody>
      </Table>
    </div>
  )
}
