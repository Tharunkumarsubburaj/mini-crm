import { Pagination as MuiPagination } from '@mui/material'

// pagination is the object returned by the API: { page, limit, total, totalPages }
export default function Pagination({ pagination, onPageChange, label = 'records' }) {
  if (!pagination || pagination.total === 0) return null

  const { page, limit, total, totalPages } = pagination
  const first = (page - 1) * limit + 1
  const last = Math.min(page * limit, total)

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-[0.85rem] text-muted">
      <span>
        Showing {first}-{last} of {total} {label}
      </span>
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(event, newPage) => onPageChange(newPage)}
        color="primary"
        size="small"
        shape="rounded"
      />
    </div>
  )
}
