import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // sends the HttpOnly auth cookie
})

// If the session expires while the app is open, tell the AuthContext so it can log out
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || ''
    const isAuthCheck = url.includes('/auth/login') || url.includes('/auth/me')

    if (error.response?.status === 401 && !isAuthCheck) {
      window.dispatchEvent(new Event('auth:expired'))
    }
    return Promise.reject(error)
  }
)

// Every API reply looks like { success, message, data } - we only need data
export const unwrap = (response) => response.data.data

export default api
