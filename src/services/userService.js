import api, { unwrap } from './api'

export const getUsers = () => api.get('/users').then(unwrap)

// Admin only - the server rejects this with 403 for normal users
export const createUser = (user) => api.post('/users', user).then(unwrap)
