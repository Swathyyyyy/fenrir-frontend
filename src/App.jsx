import ThemeToggle from './components/ThemeToggle.jsx'
import { useTheme } from './context/ThemeContext.jsx'

function App() {
  const { isDark } = useTheme()

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Fenrir Frontend</p>
          <h1>Theme System</h1>
          <p className="subtitle">
            Global {isDark ? 'dark' : 'light'} mode with persistent preference.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="surfaces-grid">
        <article className="surface-card base-surface">
          <h2>Base Surface</h2>
          <p>Used for standard content blocks and panels.</p>
        </article>

        <article className="surface-card raised-surface">
          <h2>Raised Surface</h2>
          <p>Higher-contrast surface for emphasized containers.</p>
        </article>

        <article className="surface-card muted-surface">
          <h2>Muted Surface</h2>
          <p>Low-emphasis area for secondary information.</p>
        </article>
      </section>

      <div className="accent-bar">
        <span className="accent-dot" />
        Accent color token: <code>#0CC8A8</code>
      </div>
    </main>
  )
}

export default App
