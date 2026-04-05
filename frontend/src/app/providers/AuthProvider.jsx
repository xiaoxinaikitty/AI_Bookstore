import { useEffect, useMemo, useState } from 'react'
import { AuthContext } from '@/app/providers/auth-context'

function getStoredSession() {
  const raw = window.localStorage.getItem('ai-bookstore-auth')

  if (!raw) {
    return { role: '', name: '' }
  }

  try {
    return JSON.parse(raw)
  } catch {
    return { role: '', name: '' }
  }
}

function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getStoredSession())

  useEffect(() => {
    window.localStorage.setItem('ai-bookstore-auth', JSON.stringify(session))
  }, [session])

  const value = useMemo(
    () => ({
      session,
      login(role) {
        setSession({
          role,
          name: role === 'admin' ? 'Admin' : '林书语',
        })
      },
      logout() {
        setSession({ role: '', name: '' })
      },
    }),
    [session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
