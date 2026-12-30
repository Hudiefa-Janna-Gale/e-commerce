import { createContext, useContext, useEffect, useState } from 'react'
import client from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('nightfold_user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(true)

  // Verify the stored token on first load.
  useEffect(() => {
    const token = localStorage.getItem('nightfold_token')
    if (!token) {
      setLoading(false)
      return
    }
    client
      .get('/auth/me')
      .then((res) => persist(res.data))
      .catch(() => logout())
      .finally(() => setLoading(false))
  }, [])

  function persist(userData) {
    setUser(userData)
    localStorage.setItem('nightfold_user', JSON.stringify(userData))
  }

  async function login(email, password) {
    const res = await client.post('/auth/login', { email, password })
    localStorage.setItem('nightfold_token', res.data.token)
    persist(res.data.user)
    return res.data.user
  }

  async function register(name, email, password) {
    const res = await client.post('/auth/register', { name, email, password })
    localStorage.setItem('nightfold_token', res.data.token)
    persist(res.data.user)
    return res.data.user
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('nightfold_token')
    localStorage.removeItem('nightfold_user')
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
