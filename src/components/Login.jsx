import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSignIn = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage({ type: 'error', text: error.message })
    setLoading(false)
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else {
      setMessage({ type: 'info', text: 'Account created. Check your email to confirm, then sign in above.' })
    }
    setLoading(false)
  }

  return (
    <div className="login-shell">
      <div className="card login-card">
        <div className="login-mark">PR</div>
        <h1>Sign in</h1>
        <p className="login-sub">Staff access to patient records</p>

        <form onSubmit={handleSignIn}>
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@clinic.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="login-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleSignUp} disabled={loading}>
              Create an account
            </button>
          </div>
        </form>

        {message && <div className={`login-message ${message.type}`}>{message.text}</div>}
      </div>
    </div>
  )
}