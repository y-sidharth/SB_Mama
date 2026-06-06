import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { seedDemoState, dispatchRehydrate, isGuestUser, isDemoSeeded } from '../lib/demoSeed'

const STORAGE_KEY = 'sbm-auth-user-v1'
const AuthContext = createContext(null)

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const user = JSON.parse(raw)
    if (isGuestUser(user) && user.provider !== 'demo') {
      return { ...user, provider: 'demo' }
    }
    return user
  } catch {
    return null
  }
}

function saveUser(user) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  else localStorage.removeItem(STORAGE_KEY)
}

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => loadUser())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    saveUser(user)
  }, [user])

  const setUser = useCallback((next) => {
    setUserState(next)
  }, [])

  const loginWithGoogle = useCallback((credential) => {
    setUser({
      id: credential.sub,
      name: credential.name,
      email: credential.email,
      picture: credential.picture,
      provider: 'google',
      loggedInAt: new Date().toISOString(),
    })
  }, [setUser])

  const loginDemo = useCallback(() => {
    seedDemoState({ force: !isDemoSeeded() })
    setUser({
      id: 'demo-user',
      name: 'Beta',
      email: 'demo@stressbustermama.app',
      picture: null,
      provider: 'demo',
      loggedInAt: new Date().toISOString(),
    })
    dispatchRehydrate()
  }, [setUser])

  const logout = useCallback(() => {
    setUserState(null)
    saveUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, loading, setLoading, loginWithGoogle, loginDemo, logout, isAuthenticated: !!user }),
    [user, loading, loginWithGoogle, loginDemo, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
