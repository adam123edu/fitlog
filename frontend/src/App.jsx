import { useState, useEffect, useCallback } from 'react'

const API = import.meta.env.VITE_API_URL || 'https://06devopsassignment1individual-production.up.railway.app'

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #0b0c10;
    --surface:   #13151c;
    --card:      #1a1d27;
    --border:    #252836;
    --accent:    #5eead4;
    --accent2:   #818cf8;
    --danger:    #f87171;
    --text:      #e2e8f0;
    --muted:     #64748b;
    --success:   #34d399;
    --radius:    12px;
    --font:      'Syne', sans-serif;
    --mono:      'DM Mono', monospace;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    min-height: 100vh;
    background-image:
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(94,234,212,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 60% 40% at 80% 80%, rgba(129,140,248,0.05) 0%, transparent 55%);
  }

  .app-wrap {
    max-width: 680px;
    margin: 0 auto;
    padding: 40px 20px 80px;
  }

  /* ── HEADER ── */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 48px;
  }
  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 10px;
    display: grid; place-items: center;
    font-size: 18px;
  }
  .logo-text {
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.5px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .user-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 6px 14px 6px 8px;
  }
  .avatar {
    width: 28px; height: 28px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 50%;
    display: grid; place-items: center;
    font-size: 13px; font-weight: 700;
    color: var(--bg);
  }
  .username-label { font-size: 0.85rem; font-weight: 600; }

  /* ── AUTH CARD ── */
  .auth-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 80vh;
  }
  .auth-card {
    width: 100%;
    max-width: 420px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 40px;
    position: relative;
    overflow: hidden;
  }
  .auth-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
  }
  .auth-title {
    font-size: 1.75rem;
    font-weight: 800;
    margin-bottom: 6px;
    letter-spacing: -0.5px;
  }
  .auth-subtitle {
    color: var(--muted);
    font-size: 0.9rem;
    margin-bottom: 32px;
  }

  /* ── FORM ELEMENTS ── */
  .field {
    margin-bottom: 16px;
  }
  .field label {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    margin-bottom: 6px;
  }
  .field input, .field textarea, .field select {
    width: 100%;
    background: var(--card);
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    padding: 11px 14px;
    color: var(--text);
    font-family: var(--font);
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    -webkit-appearance: none;
  }
  .field input:focus, .field textarea:focus, .field select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(94,234,212,0.1);
  }
  .field input::placeholder { color: var(--muted); }
  .field textarea { resize: vertical; min-height: 70px; font-size: 0.9rem; }
  .field select option { background: var(--card); }
  /* date input color fix */
  .field input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5); cursor: pointer; }

  /* ── BUTTONS ── */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 11px 22px;
    border-radius: var(--radius);
    font-family: var(--font);
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    border: none;
    transition: all 0.18s;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-primary {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: var(--bg);
    width: 100%;
    padding: 13px;
    font-size: 1rem;
    margin-top: 8px;
  }
  .btn-primary:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); box-shadow: 0 4px 20px rgba(94,234,212,0.2); }
  .btn-ghost {
    background: transparent;
    color: var(--muted);
    border: 1.5px solid var(--border);
  }
  .btn-ghost:hover { color: var(--text); border-color: var(--muted); }
  .btn-danger-ghost {
    background: transparent;
    color: var(--danger);
    border: 1.5px solid transparent;
    padding: 6px 12px;
    font-size: 0.8rem;
    border-radius: 8px;
  }
  .btn-danger-ghost:hover { background: rgba(248,113,113,0.1); border-color: rgba(248,113,113,0.3); }
  .btn-edit-ghost {
    background: transparent;
    color: var(--accent2);
    border: 1.5px solid transparent;
    padding: 6px 12px;
    font-size: 0.8rem;
    border-radius: 8px;
  }
  .btn-edit-ghost:hover { background: rgba(129,140,248,0.1); border-color: rgba(129,140,248,0.3); }
  .btn-sm { padding: 8px 16px; font-size: 0.85rem; border-radius: 8px; }
  .btn-accent-ghost {
    background: transparent;
    color: var(--accent);
    border: 1.5px solid rgba(94,234,212,0.3);
  }
  .btn-accent-ghost:hover { background: rgba(94,234,212,0.08); }

  /* ── AUTH LINK ── */
  .auth-switch {
    text-align: center;
    margin-top: 24px;
    color: var(--muted);
    font-size: 0.88rem;
  }
  .auth-switch button {
    background: none; border: none; cursor: pointer;
    color: var(--accent); font-family: var(--font);
    font-size: 0.88rem; font-weight: 600;
    text-decoration: underline; text-underline-offset: 2px;
    padding: 0;
  }

  /* ── ERROR/SUCCESS BANNER ── */
  .banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: var(--radius);
    margin-bottom: 20px;
    font-size: 0.88rem;
    font-weight: 600;
    animation: slideIn 0.2s ease;
  }
  @keyframes slideIn { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }
  .banner-error  { background: rgba(248,113,113,0.12); border: 1px solid rgba(248,113,113,0.3); color: var(--danger); }
  .banner-success{ background: rgba(52,211,153,0.12);  border: 1px solid rgba(52,211,153,0.3);  color: var(--success); }

  /* ── DASHBOARD ── */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }
  .section-title {
    font-size: 1.2rem;
    font-weight: 800;
    letter-spacing: -0.3px;
  }

  /* ── ADD WORKOUT PANEL ── */
  .add-panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px;
    margin-bottom: 32px;
    position: relative;
    overflow: hidden;
    animation: fadeIn 0.25s ease;
  }
  .add-panel::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--accent2), var(--accent));
  }
  @keyframes fadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 16px;
  }
  .form-grid .field:last-child { grid-column: 1 / -1; }

  /* ── STATS ROW ── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 16px;
    text-align: center;
  }
  .stat-number {
    font-size: 1.8rem;
    font-weight: 800;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }
  .stat-label {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--muted);
    margin-top: 4px;
    font-weight: 600;
  }

  /* ── WORKOUT CARDS ── */
  .workout-list { display: flex; flex-direction: column; gap: 12px; }
  .workout-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px 20px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    transition: border-color 0.2s, transform 0.15s;
    animation: fadeIn 0.25s ease;
  }
  .workout-card:hover { border-color: var(--accent2); transform: translateX(2px); }
  .workout-left { flex: 1; min-width: 0; }
  .workout-type {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .type-badge {
    background: rgba(129,140,248,0.15);
    color: var(--accent2);
    border-radius: 6px;
    padding: 2px 8px;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-family: var(--mono);
    flex-shrink: 0;
  }
  .workout-meta {
    display: flex;
    gap: 14px;
    font-size: 0.82rem;
    color: var(--muted);
    font-family: var(--mono);
    margin-bottom: 6px;
  }
  .workout-meta span { display: flex; align-items: center; gap: 4px; }
  .workout-notes {
    font-size: 0.85rem;
    color: var(--muted);
    border-left: 2px solid var(--border);
    padding-left: 10px;
    margin-top: 8px;
    line-height: 1.4;
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
  }
  .empty-icon { font-size: 3rem; margin-bottom: 12px; opacity: 0.5; }
  .empty-text { font-size: 1rem; font-weight: 600; margin-bottom: 6px; color: var(--text); opacity: 0.6; }
  .empty-sub  { font-size: 0.85rem; }

  /* ── LOADING SPINNER ── */
  .spinner {
    width: 14px; height: 14px;
    border: 2px solid rgba(11,12,16,0.3);
    border-top-color: var(--bg);
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    display: inline-block;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── CHART ── */
  .chart-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 24px 24px 20px;
    margin-bottom: 28px;
  }
  .chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }
  .chart-header-title { font-size: 0.95rem; font-weight: 700; }
  .chart-header-sub { color: var(--muted); font-size: 0.78rem; font-family: var(--mono); }
  .chart-area {
    display: flex;
    align-items: flex-end;
    height: 120px;
    gap: 8px;
  }
  .chart-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    justify-content: flex-end;
    gap: 5px;
  }
  .chart-val {
    font-size: 0.62rem;
    color: var(--accent);
    font-family: var(--mono);
    font-weight: 500;
    min-height: 12px;
    line-height: 1;
  }
  .chart-bar {
    width: 100%;
    border-radius: 4px 4px 0 0;
    transition: opacity 0.15s, filter 0.15s;
    cursor: default;
    min-height: 3px;
  }
  .chart-bar:hover { opacity: 0.8; filter: brightness(1.15); }
  .chart-day { font-size: 0.68rem; color: var(--muted); font-family: var(--mono); text-transform: uppercase; margin-top: 2px; }

  /* ── DIVIDER ── */
  .divider { height: 1px; background: var(--border); margin: 28px 0; }

  /* ── RESPONSIVE ── */
  @media (max-width: 500px) {
    .form-grid { grid-template-columns: 1fr; }
    .form-grid .field:last-child { grid-column: auto; }
    .stats-row { grid-template-columns: 1fr 1fr; }
    .auth-card { padding: 28px 20px; }
  }
`

// ── WORKOUT TYPE EMOJI MAP ──
const typeEmoji = t => {
  const m = { running: '🏃', cycling: '🚴', swimming: '🏊', gym: '🏋️', yoga: '🧘',
    hiking: '🥾', football: '⚽', basketball: '🏀', tennis: '🎾', climbing: '🧗' }
  return m[t?.toLowerCase()] || '💪'
}

const totalMinutes = workouts => workouts.reduce((s, w) => s + (w.durationMinutes || 0), 0)
const uniqueTypes  = workouts => new Set(workouts.map(w => w.type?.toLowerCase())).size

const getLast7Days = workouts => {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]
    const mins = workouts
      .filter(w => w.date === dateStr)
      .reduce((sum, w) => sum + (w.durationMinutes || 0), 0)
    days.push({ label: d.toLocaleDateString('en', { weekday: 'short' }), mins })
  }
  return days
}

export default function App() {
  const [token,    setToken]    = useState(() => localStorage.getItem('token'))
  const [username, setUsername] = useState(() => localStorage.getItem('username') || '')
  const [view,     setView]     = useState('login')
  const [workouts, setWorkouts] = useState([])
  const [error,    setError]    = useState('')
  const [success,  setSuccess]  = useState('')
  const [showAdd,      setShowAdd]      = useState(false)
  const [editingWorkout, setEditingWorkout] = useState(null)
  const [loading,  setLoading]  = useState({ login: false, register: false, add: false, load: false })

  const [loginForm,    setLoginForm]    = useState({ username: '', password: '' })
  const [registerForm, setRegisterForm] = useState({ username: '', email: '', password: '' })
  const [workoutForm,  setWorkoutForm]  = useState({ type: '', durationMinutes: '', date: '', notes: '' })

  const flash = (type, msg) => {
    if (type === 'error') { setError(msg); setSuccess(''); }
    else                  { setSuccess(msg); setError(''); }
    setTimeout(() => { setError(''); setSuccess(''); }, 4000)
  }

  const loadWorkouts = useCallback(async (t) => {
    const tok = t || token
    if (!tok) return
    setLoading(l => ({ ...l, load: true }))
    try {
      const res = await fetch(`${API}/api/workouts`, {
        headers: { Authorization: `Bearer ${tok}` }
      })
      if (res.ok) setWorkouts(await res.json())
      else if (res.status === 401) logout()
    } catch { flash('error', 'Could not connect to server') }
    finally { setLoading(l => ({ ...l, load: false })) }
  }, [token])

  useEffect(() => {
    if (token) { loadWorkouts(token); setView('workouts') }
  }, [])

  async function login() {
    if (!loginForm.username || !loginForm.password) return flash('error', 'Please fill in all fields')
    setLoading(l => ({ ...l, login: true }))
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      })
      if (res.ok) {
        const data = await res.json()
        localStorage.setItem('token', data.token)
        localStorage.setItem('username', data.username || loginForm.username)
        setToken(data.token)
        setUsername(data.username || loginForm.username)
        setView('workouts')
        loadWorkouts(data.token)
      } else {
        flash('error', 'Invalid username or password')
      }
    } catch { flash('error', 'Could not connect to server') }
    finally { setLoading(l => ({ ...l, login: false })) }
  }

  async function register() {
    if (!registerForm.username || !registerForm.email || !registerForm.password)
      return flash('error', 'Please fill in all fields')
    setLoading(l => ({ ...l, register: true }))
    try {
      const res = await fetch(`${API}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm)
      })
      if (res.ok) {
        const data = await res.json()
        localStorage.setItem('token', data.token)
        localStorage.setItem('username', data.username || registerForm.username)
        setToken(data.token)
        setUsername(data.username || registerForm.username)
        setView('workouts')
        loadWorkouts(data.token)
      } else {
        const txt = await res.text()
        flash('error', txt || 'Registration failed')
      }
    } catch { flash('error', 'Could not connect to server') }
    finally { setLoading(l => ({ ...l, register: false })) }
  }

  async function saveWorkout() {
    if (!workoutForm.type || !workoutForm.durationMinutes || !workoutForm.date)
      return flash('error', 'Type, duration and date are required')
    setLoading(l => ({ ...l, add: true }))
    const isEdit = editingWorkout !== null
    const url = isEdit ? `${API}/api/workouts/${editingWorkout.id}` : `${API}/api/workouts`
    try {
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...workoutForm, durationMinutes: parseInt(workoutForm.durationMinutes) })
      })
      if (res.ok) {
        setWorkoutForm({ type: '', durationMinutes: '', date: '', notes: '' })
        setShowAdd(false)
        setEditingWorkout(null)
        flash('success', isEdit ? 'Workout updated!' : 'Workout logged!')
        loadWorkouts()
      } else {
        flash('error', isEdit ? 'Failed to update workout' : 'Failed to add workout')
      }
    } catch { flash('error', 'Could not connect to server') }
    finally { setLoading(l => ({ ...l, add: false })) }
  }

  function startEdit(w) {
    setWorkoutForm({ type: w.type || '', durationMinutes: String(w.durationMinutes || ''), date: w.date || '', notes: w.notes || '' })
    setEditingWorkout(w)
    setShowAdd(true)
  }

  async function deleteWorkout(id) {
    try {
      await fetch(`${API}/api/workouts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      setWorkouts(w => w.filter(x => x.id !== id))
    } catch { flash('error', 'Delete failed') }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setToken(null); setUsername(''); setWorkouts([])
    setView('login'); setShowAdd(false); setEditingWorkout(null)
  }

  const Banner = () => (
      <>
        {error   && <div className="banner banner-error">⚠ {error}</div>}
        {success  && <div className="banner banner-success">✓ {success}</div>}
      </>
  )

  // ── AUTH SCREENS ──
  if (!token) return (
      <>
        <style>{STYLES}</style>
        <div className="app-wrap">
          <div className="auth-wrap">
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div className="logo" style={{ justifyContent: 'center', marginBottom: 8 }}>
                <div className="logo-icon">💪</div>
                <span className="logo-text">FITLOG</span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Track every rep. Own every day.</p>
            </div>

            <div className="auth-card">
              <Banner />
              {view === 'login' ? (
                  <>
                    <div className="auth-title">Welcome back</div>
                    <div className="auth-subtitle">Sign in to your account</div>
                    <div className="field">
                      <label>Username</label>
                      <input placeholder="your_username" value={loginForm.username}
                             onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
                             onKeyDown={e => e.key === 'Enter' && login()} />
                    </div>
                    <div className="field">
                      <label>Password</label>
                      <input type="password" placeholder="••••••••" value={loginForm.password}
                             onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                             onKeyDown={e => e.key === 'Enter' && login()} />
                    </div>
                    <button className="btn btn-primary" onClick={login} disabled={loading.login}>
                      {loading.login ? <><span className="spinner" /> Signing in…</> : 'Sign in →'}
                    </button>
                    <div className="auth-switch">
                      New here?{' '}
                      <button onClick={() => { setView('register'); setError('') }}>Create account</button>
                    </div>
                  </>
              ) : (
                  <>
                    <div className="auth-title">Create account</div>
                    <div className="auth-subtitle">Start tracking your workouts</div>
                    <div className="field">
                      <label>Username</label>
                      <input placeholder="your_username" value={registerForm.username}
                             onChange={e => setRegisterForm({ ...registerForm, username: e.target.value })} />
                    </div>
                    <div className="field">
                      <label>Email</label>
                      <input type="email" placeholder="you@example.com" value={registerForm.email}
                             onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} />
                    </div>
                    <div className="field">
                      <label>Password</label>
                      <input type="password" placeholder="••••••••" value={registerForm.password}
                             onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })}
                             onKeyDown={e => e.key === 'Enter' && register()} />
                    </div>
                    <button className="btn btn-primary" onClick={register} disabled={loading.register}>
                      {loading.register ? <><span className="spinner" /> Creating account…</> : 'Create account →'}
                    </button>
                    <div className="auth-switch">
                      Already have an account?{' '}
                      <button onClick={() => { setView('login'); setError('') }}>Sign in</button>
                    </div>
                  </>
              )}
            </div>
          </div>
        </div>
      </>
  )

  // ── DASHBOARD ──
  const mins      = totalMinutes(workouts)
  const hrs       = Math.floor(mins / 60)
  const rem       = mins % 60
  const chartData = getLast7Days(workouts)
  const chartMax  = Math.max(...chartData.map(d => d.mins), 1)

  return (
      <>
        <style>{STYLES}</style>
        <div className="app-wrap">

          {/* Header */}
          <div className="header">
            <div className="logo">
              <div className="logo-icon">💪</div>
              <span className="logo-text">FITLOG</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div className="user-pill">
                <div className="avatar">{(username || 'U')[0].toUpperCase()}</div>
                <span className="username-label">{username}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={logout}>Sign out</button>
            </div>
          </div>

          <Banner />

          {/* Stats */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-number">{workouts.length}</div>
              <div className="stat-label">Workouts</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{hrs}h {rem}m</div>
              <div className="stat-label">Total time</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{uniqueTypes(workouts)}</div>
              <div className="stat-label">Activity types</div>
            </div>
          </div>

          {/* Weekly Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <span className="chart-header-title">Weekly Activity</span>
              <span className="chart-header-sub">last 7 days · min</span>
            </div>
            <div className="chart-area">
              {chartData.map((day, i) => (
                <div className="chart-col" key={i}>
                  <span className="chart-val">{day.mins > 0 ? day.mins : ''}</span>
                  <div
                    className="chart-bar"
                    style={{
                      height: `${Math.max((day.mins / chartMax) * 100, day.mins > 0 ? 5 : 2)}%`,
                      background: day.mins > 0
                        ? 'linear-gradient(to top, var(--accent), var(--accent2))'
                        : 'var(--border)'
                    }}
                    title={`${day.mins} min`}
                  />
                  <span className="chart-day">{day.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add Workout */}
          <div className="section-header">
            <span className="section-title">My Workouts</span>
            <button
                className={`btn btn-sm ${showAdd ? 'btn-ghost' : 'btn-accent-ghost'}`}
                onClick={() => {
                  if (showAdd) { setEditingWorkout(null); setWorkoutForm({ type: '', durationMinutes: '', date: '', notes: '' }) }
                  setShowAdd(s => !s)
                }}
            >
              {showAdd ? '✕ Cancel' : '+ Log workout'}
            </button>
          </div>

          {showAdd && (
              <div className="add-panel">
                <div style={{ fontWeight: 700, marginBottom: 20, fontSize: '1rem' }}>{editingWorkout ? 'Edit workout' : 'New workout'}</div>
                <div className="form-grid">
                  <div className="field">
                    <label>Activity type</label>
                    <input placeholder="e.g. Running, Gym, Yoga" value={workoutForm.type}
                           onChange={e => setWorkoutForm({ ...workoutForm, type: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Duration (minutes)</label>
                    <input type="number" min="1" placeholder="45" value={workoutForm.durationMinutes}
                           onChange={e => setWorkoutForm({ ...workoutForm, durationMinutes: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Date</label>
                    <input type="date" value={workoutForm.date}
                           onChange={e => setWorkoutForm({ ...workoutForm, date: e.target.value })} />
                  </div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}>
                    <label>Notes (optional)</label>
                    <textarea placeholder="How did it go? Any PRs?" value={workoutForm.notes}
                              onChange={e => setWorkoutForm({ ...workoutForm, notes: e.target.value })} />
                  </div>
                </div>
                <button className="btn btn-primary" style={{ marginTop: 4 }} onClick={saveWorkout} disabled={loading.add}>
                  {loading.add ? <><span className="spinner" /> Saving…</> : editingWorkout ? 'Update workout →' : 'Save workout →'}
                </button>
              </div>
          )}

          {/* Workout list */}
          {loading.load ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>
                <span className="spinner" style={{ width: 20, height: 20, borderWidth: 3, borderTopColor: 'var(--accent)' }} />
              </div>
          ) : workouts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏋️</div>
                <div className="empty-text">No workouts yet</div>
                <div className="empty-sub">Hit "+ Log workout" to add your first session</div>
              </div>
          ) : (
              <div className="workout-list">
                {[...workouts].reverse().map(w => (
                    <div className="workout-card" key={w.id}>
                      <div className="workout-left">
                        <div className="workout-type">
                          <span>{typeEmoji(w.type)}</span>
                          <span>{w.type}</span>
                          <span className="type-badge">{w.type?.toLowerCase()}</span>
                        </div>
                        <div className="workout-meta">
                          <span>⏱ {w.durationMinutes} min</span>
                          <span>📅 {w.date}</span>
                        </div>
                        {w.notes && <div className="workout-notes">{w.notes}</div>}
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button className="btn btn-edit-ghost" onClick={() => startEdit(w)}>Edit</button>
                        <button className="btn btn-danger-ghost" onClick={() => deleteWorkout(w.id)}>Delete</button>
                      </div>
                    </div>
                ))}
              </div>
          )}
        </div>
      </>
  )
}
