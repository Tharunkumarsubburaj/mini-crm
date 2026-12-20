import api, { unwrap } from './api'

export const getTasks = (params) => api.get('/tasks', { params }).then(unwrap)

export const createTask = (task) => api.post('/tasks', task).then(unwrap)

export const updateTask = (id, task) => api.put(`/tasks/${id}`, task).then(unwrap)

export const updateTaskStatus = (id, status) =>
  api.patch(`/tasks/${id}/status`, { status }).then(unwrap)
