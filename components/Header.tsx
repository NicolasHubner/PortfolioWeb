import { useEffect, useState } from 'react'
import { nav, profile } from '../content/site'
import { Moon, Sun } from './Icons'

export default function Header() {
  const [theme, setTheme] = useState<string>('dark')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark')
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch (e) { /* storage blocked */ }
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark">NH</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav aria-label="Primary" className="nav">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="icon-btn"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  )
}
