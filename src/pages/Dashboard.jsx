import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  FileText,
  GraduationCap,
  Headphones,
  HeartPulse,
  House,
  Layers,
  LayoutGrid,
  Link2,
  LogOut,
  Maximize,
  Minimize,
  Package,
  Receipt,
  Route,
  Search,
  Shield,
  Star,
  Store,
  TriangleAlert,
  Truck,
  User,
  Users,
  Wallet,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import BrandMark from '../components/BrandMark'
import ThemeToggle from '../components/ThemeToggle'
import { DISPLAY_NAME } from '../auth'
import { APPS } from '../data/apps'
import { cardItem, fadeUp, hoverLift, pageFade, stagger, tapScale } from '../motion'
import './Dashboard.css'

const FAVORITES_KEY = 'voltuswave.favorites'

const APP_ICONS = {
  doc: FileText,
  chain: Link2,
  layers: Layers,
  school: GraduationCap,
  shield: Shield,
  calendar: CalendarDays,
  box: Package,
  users: Users,
  truck: Truck,
  wallet: Wallet,
  support: Headphones,
  user: User,
  alert: TriangleAlert,
  route: Route,
  plus: HeartPulse,
  home: House,
  receipt: Receipt,
  store: Store,
}

function readFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function formatWelcomeDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function getFullscreenElement() {
  return (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement ||
    null
  )
}

export default function Dashboard({ session, onSignOut }) {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(readFavorites)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(getFullscreenElement()))
  const today = useMemo(() => formatWelcomeDate(new Date()), [])
  const initials = DISPLAY_NAME.slice(0, 2).toUpperCase()

  const apps = useMemo(
    () => APPS.map((app) => ({ ...app, favorite: favorites.includes(app.id) })),
    [favorites],
  )

  const visibleApps = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return apps.filter((app) => {
      const matchesTab = tab === 'all' || app.favorite
      const matchesQuery = !needle || app.name.toLowerCase().includes(needle)
      return matchesTab && matchesQuery
    })
  }, [apps, query, tab])

  function toggleFavorite(event, appId) {
    event.preventDefault()
    event.stopPropagation()
    setFavorites((current) => {
      const next = current.includes(appId)
        ? current.filter((id) => id !== appId)
        : [...current, appId]
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next))
      return next
    })
  }

  useEffect(() => {
    function syncFullscreen() {
      setIsFullscreen(Boolean(getFullscreenElement()))
    }

    document.addEventListener('fullscreenchange', syncFullscreen)
    document.addEventListener('webkitfullscreenchange', syncFullscreen)
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen)
      document.removeEventListener('webkitfullscreenchange', syncFullscreen)
    }
  }, [])

  async function toggleFullscreen() {
    try {
      if (getFullscreenElement()) {
        await (document.exitFullscreen?.() || document.webkitExitFullscreen?.())
      } else {
        const root = document.documentElement
        await (root.requestFullscreen?.() || root.webkitRequestFullscreen?.())
      }
    } catch {
      setIsFullscreen(Boolean(getFullscreenElement()))
    }
  }

  return (
    <motion.div className="home" variants={pageFade} initial="initial" animate="animate" exit="exit">
      <motion.header
        className="home-nav"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="home-nav-left">
          <BrandMark compact />
        </div>
        <div className="home-nav-right">
          <ThemeToggle />
          <motion.button
            className="icon-btn fullscreen-btn"
            type="button"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            onClick={toggleFullscreen}
            whileTap={tapScale}
            whileHover={{ scale: 1.08 }}
          >
            {isFullscreen ? (
              <Minimize size={18} strokeWidth={1.8} />
            ) : (
              <Maximize size={18} strokeWidth={1.8} />
            )}
          </motion.button>
          <div className="avatar-wrap">
            <motion.button
              className="avatar"
              type="button"
              aria-label="Account menu"
              onClick={() => setMenuOpen((open) => !open)}
              whileTap={tapScale}
              whileHover={{ scale: 1.06 }}
            >
              {initials}
            </motion.button>
            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  className="avatar-menu"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                >
                  <p>{DISPLAY_NAME}</p>
                  <span>{session.email}</span>
                  <motion.button type="button" onClick={onSignOut} whileTap={tapScale}>
                    <LogOut size={16} strokeWidth={2} />
                    Sign Out
                  </motion.button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      <main className="home-main">
        <motion.section className="welcome" variants={fadeUp} initial="hidden" animate="show">
          <div>
            <h1>Welcome back, {DISPLAY_NAME}</h1>
            <p>{today}</p>
          </div>
          <label className="search">
            <Search size={18} strokeWidth={1.8} />
            <input
              type="search"
              placeholder="Search apps..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </motion.section>

        <motion.div
          className="tabs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.35 }}
        >
          <motion.button
            className={`tab${tab === 'all' ? ' is-active' : ''}`}
            type="button"
            onClick={() => setTab('all')}
            whileTap={tapScale}
          >
            <LayoutGrid size={16} strokeWidth={1.8} />
            All
          </motion.button>
          <motion.button
            className={`tab${tab === 'favorites' ? ' is-active' : ''}`}
            type="button"
            onClick={() => setTab('favorites')}
            whileTap={tapScale}
          >
            <Star size={16} strokeWidth={1.8} fill={tab === 'favorites' ? 'currentColor' : 'none'} />
            Favorites
          </motion.button>
        </motion.div>

        <motion.div
          className="app-grid"
          variants={stagger}
          initial="hidden"
          animate="show"
          key={`${tab}-${query}`}
        >
          {visibleApps.map((app) => {
            const Icon = APP_ICONS[app.icon] || User
            return (
              <motion.a
                key={app.id}
                className="app-card"
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={cardItem}
                whileHover={hoverLift}
                whileTap={tapScale}
                layout
              >
                <motion.span
                  className={`fav-star${app.favorite ? ' is-on' : ''}`}
                  onClick={(event) => toggleFavorite(event, app.id)}
                  role="presentation"
                  whileTap={{ scale: 1.25 }}
                >
                  <Star
                    size={16}
                    strokeWidth={1.8}
                    fill={app.favorite ? 'currentColor' : 'none'}
                  />
                </motion.span>
                <span className="app-icon">
                  <Icon size={26} strokeWidth={1.7} />
                </span>
                <span className="app-name">{app.name}</span>
              </motion.a>
            )
          })}
        </motion.div>
        <AnimatePresence>
          {visibleApps.length === 0 ? (
            <motion.p className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              No apps found.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </main>
    </motion.div>
  )
}
