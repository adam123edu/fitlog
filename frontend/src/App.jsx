import { useState } from 'react'

const API = 'http://localhost:8080'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [view, setView] = useState('login')
  const [workouts, setWorkouts] = useState([])
  const [error, setError] = useState('')

  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [registerForm, setRegisterForm] = useState({ username: '', email: '', password: '' })
  const [workoutForm, setWorkoutForm] = useState({ type: '', durationMinutes: '', date: '', notes: '' })

  async function login() {
    const res = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginForm)
    })
    if (res.ok) {
      const data = await res.json()
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setView('workouts')
      loadWorkouts(data.token)
    } else {
      setError('Invalid username or password')
    }
  }

  async function register() {
    const res = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerForm)
    })
    if (res.ok) {
      const data = await res.json()
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setView('workouts')
      loadWorkouts(data.token)
    } else {
      setError('Registration failed')
    }
  }

  async function loadWorkouts(t) {
    const res = await fetch(`${API}/api/workouts`, {
      headers: { 'Authorization': `Bearer ${t || token}` }
    })
    if (res.ok) {
      const data = await res.json()
      setWorkouts(data)
    }
  }

  async function addWorkout() {
    const res = await fetch(`${API}/api/workouts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        ...workoutForm,
        durationMinutes: parseInt(workoutForm.durationMinutes)
      })
    })
    if (res.ok) {
      setWorkoutForm({ type: '', durationMinutes: '', date: '', notes: '' })
      loadWorkouts()
    }
  }

  async function deleteWorkout(id) {
    await fetch(`${API}/api/workouts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    })
    loadWorkouts()
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
    setView('login')
  }

  if (token && view === 'login') {
    loadWorkouts()
    setView('workouts')
  }

  return (
      <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
        <h1>Workout Tracker</h1>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!token && view === 'login' && (
            <div>
              <h2>Login</h2>
              <input placeholder="Username" value={loginForm.username}
                     onChange={e => setLoginForm({ ...loginForm, username: e.target.value })} /><br /><br />
              <input type="password" placeholder="Password" value={loginForm.password}
                     onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} /><br /><br />
              <button onClick={login}>Login</button>
              <button onClick={() => setView('register')} style={{ marginLeft: 10 }}>Register</button>
            </div>
        )}

        {!token && view === 'register' && (
            <div>
              <h2>Register</h2>
              <input placeholder="Username" value={registerForm.username}
                     onChange={e => setRegisterForm({ ...registerForm, username: e.target.value })} /><br /><br />
              <input placeholder="Email" value={registerForm.email}
                     onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} /><br /><br />
              <input type="password" placeholder="Password" value={registerForm.password}
                     onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })} /><br /><br />
              <button onClick={register}>Register</button>
              <button onClick={() => setView('login')} style={{ marginLeft: 10 }}>Back to login</button>
            </div>
        )}

        {token && (
            <div>
              <button onClick={logout} style={{ float: 'right' }}>Logout</button>
              <h2>Add Workout</h2>
              <input placeholder="Type (e.g. Running)" value={workoutForm.type}
                     onChange={e => setWorkoutForm({ ...workoutForm, type: e.target.value })} /><br /><br />
              <input type="number" placeholder="Duration (minutes)" value={workoutForm.durationMinutes}
                     onChange={e => setWorkoutForm({ ...workoutForm, durationMinutes: e.target.value })} /><br /><br />
              <input type="date" value={workoutForm.date}
                     onChange={e => setWorkoutForm({ ...workoutForm, date: e.target.value })} /><br /><br />
              <input placeholder="Notes (optional)" value={workoutForm.notes}
                     onChange={e => setWorkoutForm({ ...workoutForm, notes: e.target.value })} /><br /><br />
              <button onClick={addWorkout}>Add Workout</button>

              <h2>My Workouts</h2>
              {workouts.length === 0 && <p>No workouts yet.</p>}
              {workouts.map(w => (
                  <div key={w.id} style={{ border: '1px solid #ddd', padding: 10, marginBottom: 10, borderRadius: 4 }}>
                    <strong>{w.type}</strong> — {w.durationMinutes} min — {w.date}
                    {w.notes && <p style={{ margin: '4px 0' }}>{w.notes}</p>}
                    <button onClick={() => deleteWorkout(w.id)} style={{ marginTop: 6 }}>Delete</button>
                  </div>
              ))}
            </div>
        )}
      </div>
  )
}

export default App