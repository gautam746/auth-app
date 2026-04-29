import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// NOTE: Tera backend abhi /auth/login endpoint nahi deta.
// Jab tu login endpoint add karega Spring Boot mein, tab
// neeche ka import uncomment karna:
// import { loginUser } from '../api/auth'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const showToast = (msg, type) => {
    setToast({ msg, type })
    if (type !== 'error') setTimeout(() => setToast(null), 3000)
  }

  const handleSubmit = async () => {
    if (!form.email || !form.password)
      return showToast('Please fill in all fields', 'error')

    setLoading(true)
    setToast(null)

    // ─── Simulated login (replace with real API call later) ───────────────
    // const res = await loginUser(form)
    // sessionStorage.setItem('user', JSON.stringify(res.data))
    // ──────────────────────────────────────────────────────────────────────

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 900))

    // Check if user registered in this session (sessionStorage)
    const saved = sessionStorage.getItem('user')
    if (saved) {
      const user = JSON.parse(saved)
      if (user.email === form.email) {
        showToast('Welcome back! 🚀', 'success')
        setTimeout(() => navigate('/dashboard'), 1500)
        setLoading(false)
        return
      }
    }

    showToast('Account not found. Please register first.', 'info')
    setLoading(false)
  }

  return (
    <div className="page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="card">
        <div className="logo-ring">👋</div>
        <h1 className="card-title">Welcome Back</h1>
        <p className="card-sub">Sign in to your account</p>

        <div className="field-group">
          <label>Email Address</label>
          <div className="input-wrap">
            <span className="input-icon">✉️</span>
            <input
              type="email"
              name="email"
              placeholder="gautam@example.com"
              value={form.email}
              onChange={handleChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>
        </div>

        <div className="field-group">
          <label>Password</label>
          <div className="input-wrap">
            <span className="input-icon">🔑</span>
            <input
              type="password"
              name="password"
              placeholder="Your password"
              value={form.password}
              onChange={handleChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" />Signing In...</> : 'Sign In →'}
        </button>

        {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

        <p className="switch-link">
          Don't have an account?
          <Link to="/register">Register</Link>
        </p>

        <p className="api-note">
          API → <span>localhost:8080/auth/login</span> (add in backend)
        </p>
      </div>
    </div>
  )
}
