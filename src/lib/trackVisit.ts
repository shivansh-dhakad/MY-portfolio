import { supabase } from './supabase'

// Logs one visit per browser session. Skips you (any browser that has ever signed in to /why-do-you-need-to-login-admin),
// anyone currently signed in, and localhost.
export async function trackVisit() {
  if (!supabase) return
  try {
    if (['localhost', '127.0.0.1'].includes(location.hostname)) return
    if (localStorage.getItem('sd_owner') === '1') return
    if (sessionStorage.getItem('sd_visit')) return

    const { data } = await supabase.auth.getSession()
    if (data.session) {
      localStorage.setItem('sd_owner', '1')
      return
    }

    let id = localStorage.getItem('sd_vid')
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem('sd_vid', id)
    }
    sessionStorage.setItem('sd_visit', '1')
    await supabase.from('site_visits').insert({
      visitor_id: id,
      path: location.pathname.slice(0, 300),
      referrer: document.referrer ? document.referrer.slice(0, 500) : null,
    })
  } catch {
    /* analytics must never break the site */
  }
}