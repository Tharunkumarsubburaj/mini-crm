export const formatDate = (value) => {
  if (!value) return '-'
  return new Date(value).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Start and end of today in the user's own timezone (sent to the dashboard API)
export const getTodayRange = () => {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const end = new Date()
  end.setHours(23, 59, 59, 999)
  return { start: start.toISOString(), end: end.toISOString() }
}

// Due dates are stored at local noon so they never slip to another day across timezones
export const dateInputToISO = (dateString) => new Date(`${dateString}T12:00:00`).toISOString()

// Converts a stored date to the YYYY-MM-DD string a date input needs
export const toDateInputValue = (value) => {
  if (!value) return ''
  const date = new Date(value)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export const isTaskOverdue = (task) => {
  if (task.status === 'Completed') return false
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)
  return new Date(task.dueDate) < startOfToday
}
