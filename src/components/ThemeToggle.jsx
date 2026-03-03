import { useTheme } from '../context/ThemeContext.jsx'

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  )
}

export default ThemeToggle
