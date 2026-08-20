import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { tapScale } from '../motion'
import { useTheme } from '../theme'

export default function ThemeToggle({ className = 'theme-toggle' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      className={className}
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      onClick={toggleTheme}
      whileTap={tapScale}
      whileHover={{ scale: 1.08 }}
    >
      {isDark ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
    </motion.button>
  )
}
