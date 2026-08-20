import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { SESSION_KEY, isAllowedEmail } from './auth'
import { ThemeProvider } from './theme'

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    const session = raw ? JSON.parse(raw) : null
    if (!session || !isAllowedEmail(session.email)) {
      localStorage.removeItem(SESSION_KEY)
      return null
    }
    return session
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export default function App() {
  const [session, setSession] = useState(readSession)

  function handleSignedIn(nextSession) {
    if (!isAllowedEmail(nextSession?.email)) return
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
    setSession(nextSession)
  }

  function handleSignOut() {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {session ? (
          <Dashboard key="home" session={session} onSignOut={handleSignOut} />
        ) : (
          <Login key="login" onSignedIn={handleSignedIn} />
        )}
      </AnimatePresence>
    </ThemeProvider>
  )
}
