/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api, STORAGE_KEYS } from '../api/client'

export const ROLES = {
  ESTUDIANTE: 'estudiante',
  ORGANIZADOR: 'organizador',
}

const AuthContext = createContext(null)

function readSession() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER)
    return { token, user: storedUser ? JSON.parse(storedUser) : null }
  } catch {
    return { token: null, user: null }
  }
}

function saveSession({ token, user }) {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token)

  if (user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER)
  }
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN)
  localStorage.removeItem(STORAGE_KEYS.USER)
}

export function AuthProvider({ children }) {
  // Leer localStorage en el inicializador evita el parpadeo al recargar.
  const [{ token, user }, setSession] = useState(readSession)
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (credentials) => {
    setLoading(true)
    try {
      // Contrato esperado: { token, user: { id, nombre, rol } }
      const data = await api.post('/auth/login', credentials)
      saveSession(data)
      setSession({ token: data.token, user: data.user })
      return data.user
    } finally {
      setLoading(false)
    }
  }, [])

  const register = useCallback(async (form) => {
    setLoading(true)
    try {
      const data = await api.post('/auth/register', form)
      // Si el backend no devuelve token, el registro termina sin iniciar sesión.
      if (data?.token) {
        saveSession(data)
        setSession({ token: data.token, user: data.user })
      }
      return data
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setSession({ token: null, user: null })
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      role: user?.rol ?? null,
      isAuthenticated: Boolean(token),
      loading,
      login,
      register,
      logout,
    }),
    [token, user, loading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return context
}
