import Badge from './Badge'

const statusTones = {
  // lead statuses
  New: 'primary',
  Contacted: 'warning',
  Qualified: 'success',
  Lost: 'danger',
  // task statuses
  Pending: 'neutral',
  'In Progress': 'primary',
  Completed: 'success',
}

export default function StatusBadge({ status }) {
  return <Badge tone={statusTones[status] || 'neutral'}>{status}</Badge>
}
