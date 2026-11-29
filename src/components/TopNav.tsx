import { useState, useEffect, useRef, type ReactNode } from 'react'
import { IconSearch } from './Icons'
import '../styles/topnav.css'

const svg = (children: ReactNode) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const ICONS: Record<string, ReactNode> = {
  profile: svg(<><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>),
  about: svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>),
  journey: svg(<><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8" /></>),
  skills: svg(<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>),
  projects: svg(<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />),
  certificates: svg(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></>),
  education: svg(<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>),
  beyond: svg(<><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>),
  contact: svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
}

const allTabs = [
  { label: 'profile', href: '#index' },
  { label: 'about', href: '#about' },
  { label: 'journey', href: '#journey' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'certificates', href: '#certifications' },
  { label: 'education', href: '#education' },
  { label: 'beyond', href: '#beyond-code' },
  { label: 'contact', href: '#contact' },
] as const

interface TopNavProps {
  onOpenCommandPalette: () => void
  showCertificates?: boolean
}

export default function TopNav({ onOpenCommandPalette, showCertificates = false }: TopNavProps) {
  const [activeSection, setActiveSection] = useState<string>('index')
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  const tabs = allTabs.filter((t) => showCertificates || t.href !== '#certifications')
  const activeLabel = tabs.find((t) => t.href === `#${activeSection}`)?.label ?? 'profile'

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'contact', 'beyond-code', 'education', 'certifications', 'projects',
        'skills', 'journey', 'about', 'index',
      ]
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu on Escape or when tapping outside it
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [menuOpen])

  return (
    <header className="topnav" role="banner" ref={headerRef}>
      <div className="topnav-pill">
        <a className="brand" href="#index" aria-label="Shivansh Dhakad, return to top">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">sd</span>
        </a>

        {/* Mobile only: shows the current section and opens the menu */}
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={`nav-toggle-bars ${menuOpen ? 'open' : ''}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{menuOpen ? 'menu' : activeLabel}</span>
        </button>

        <nav
          id="primary-nav"
          aria-label="Main Portfolio Sections"
          className={`topnav-nav ${menuOpen ? 'open' : ''}`}
        >
          <ul className="topnav-tabs">
            {tabs.map((tab) => {
              const sectionId = tab.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <li key={tab.href}>
                  <a
                    className={`topnav-tab-btn ${isActive ? 'active' : ''}`}
                    href={tab.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="tab-ico">{ICONS[tab.label]}</span>
                    <span>{tab.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="cmd-palette-btn"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          title="Open command palette (Ctrl+K)"
        >
          <IconSearch className="cmd-icon" />
          <span className="cmd-text">Search...</span>
          <kbd className="cmd-kbd">Ctrl K</kbd>
        </button>
      </div>
    </header>
  )
}