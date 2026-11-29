import { useEffect, useState } from 'react'
import { client, count, errMsg, run } from './api'
import { Link } from './router'

interface Counts { total: number; featured: number; published: number; draft: number; archived: number; unread: number }
interface Visits { total: number; unique: number; day: number; week: number; month: number }

export default function Dashboard() {
  const [c, setC] = useState<Counts | null>(null)
  const [v, setV] = useState<Visits | null>(null)
  const [visitErr, setVisitErr] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    void (async () => {
      try {
        const [total, featured, published, draft, archived, unread] = await Promise.all([
          count('projects'),
          count('projects', (q) => q.eq('featured', true)),
          count('projects', (q) => q.eq('state', 'published')),
          count('projects', (q) => q.eq('state', 'draft')),
          count('projects', (q) => q.eq('state', 'archived')),
          count('messages', (q) => q.eq('is_read', false)),
        ])
        setC({ total, featured, published, draft, archived, unread })
      } catch (e) {
        setErr(errMsg(e))
      }
    })()
    void (async () => {
      try {
        setV(await run<Visits | null>(client().rpc('visit_stats')))
      } catch (e) {
        setVisitErr(errMsg(e))
      }
    })()
  }, [])

  const cards: { label: string; key: keyof Counts; to: string }[] = [
    { label: 'Total projects', key: 'total', to: '/why-do-you-need-to-login-admin/projects' },
    { label: 'Featured', key: 'featured', to: '/why-do-you-need-to-login-admin/projects' },
    { label: 'Published', key: 'published', to: '/why-do-you-need-to-login-admin/projects' },
    { label: 'Drafts', key: 'draft', to: '/why-do-you-need-to-login-admin/projects' },
    { label: 'Archived', key: 'archived', to: '/why-do-you-need-to-login-admin/projects' },
    { label: 'Unread messages', key: 'unread', to: '/why-do-you-need-to-login-admin/messages' },
  ]

  const visitCards: { label: string; key: keyof Visits }[] = [
    { label: 'Unique visitors', key: 'unique' },
    { label: 'Total visits', key: 'total' },
    { label: 'Visitors, last 24h', key: 'day' },
    { label: 'Visitors, last 7 days', key: 'week' },
    { label: 'Visitors, last 30 days', key: 'month' },
  ]

  return (
    <>
      <h1 className="ad-h1">Overview</h1>
      {err && <p className="ad-notice err" role="alert">{err}</p>}
      <div className="ad-stats">
        {cards.map((s) => (
          <Link key={s.label} to={s.to} className="ad-stat">
            <strong>{c ? c[s.key] : '…'}</strong>
            <span>{s.label}</span>
          </Link>
        ))}
      </div>

      <h2 className="ad-h2">Portfolio visitors</h2>
      {visitErr && (
        <p className="ad-notice err" role="alert">
          Could not load visits: {visitErr}. Run supabase/migration_visits.sql once.
        </p>
      )}
      <div className="ad-stats">
        {visitCards.map((s) => (
          <div key={s.label} className="ad-stat">
            <strong>{v ? v[s.key] : '…'}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <p className="ad-muted">
        You are not counted (any browser that has signed in to the admin, and localhost, are skipped). A “visit” is one browser session;
        “unique visitors” counts distinct browsers.
      </p>

      <p className="ad-muted">Counts are read live from the database. Only <b>published</b> projects are visible to visitors.</p>
      <div className="ad-actions">
        <Link to="/why-do-you-need-to-login-admin/projects/new" className="ad-btn primary">+ New project</Link>
        <Link to="/why-do-you-need-to-login-admin/profile" className="ad-btn">Edit profile</Link>
        <a href="/" className="ad-btn" target="_blank" rel="noopener noreferrer">View public site</a>
      </div>
    </>
  )
}