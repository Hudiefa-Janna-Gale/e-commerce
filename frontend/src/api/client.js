import axios from 'axios'

// All requests go to /api — nginx (prod) or Vite proxy (dev) forwards to the backend.
const client = axios.create({
  baseURL: '/api',
})

// Attach the JWT from localStorage on every request.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('nightfold_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// On 401, clear the stale session so the UI can react.
client.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('nightfold_token')
      localStorage.removeItem('nightfold_user')
    }
    return Promise.reject(error)
  },
)

export default client
