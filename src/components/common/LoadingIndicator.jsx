import { CircularProgress } from '@mui/material'

export default function LoadingIndicator({ size = 36 }) {
  return (
    <div className="flex justify-center px-4 py-12" role="status" aria-label="Loading">
      <CircularProgress size={size} />
    </div>
  )
}
