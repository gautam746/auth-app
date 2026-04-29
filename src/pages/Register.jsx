import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/auth'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null) // { msg, type }

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const showToast = (msg, type) => {
    setToast({ msg, type })
    if (type !== 'error') setTimeout(() => setToast(null), 3500)
  }

  const validate = () => {
    if (!form.name.trim())      return showToast('Please enter your name', 'error')
    if (!form.email.includes('@')) return showToast('Enter a valid email address', 'error')
    if (form.password.length < 6)  return showToast('Password must be at least 6 characters', 'error')
    return true
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    setToast(null)
    try {
      const res = await registerUser(form)
      // Save name + email for dashboard (no JWT yet — just session storage)
      sessionStorage.setItem('user', JSON.stringify({ name: form.name, email: form.email }))
      showToast('🎉 ' + res.data + ' Redirecting...', 'success')
      setTimeout(() => navigate('/dashboard'), 1800)
    } catch (err) {
      const msg = err.response?.data || 'Registration failed. Email may already exist.'
      showToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="card">
        <div className="logo-ring">🔐</div>
        <h1 className="card-title">Create Account</h1>
        <p className="card-sub">Join us — it only takes a minute</p>

        <div className="field-group">
          <label>Full Name</label>
          <div className="input-wrap">
            <span className="input-icon">👤</span>
            <input
              type="text"
              name="name"
              placeholder="Gautam Sharma"
              value={form.name}
              onChange={handleChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>
        </div>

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
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
          </div>
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" />Creating Account...</> : 'Create Account →'}
        </button>

        {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

        <p className="switch-link">
          Already have an account?
          <Link to="/login">Sign In</Link>
        </p>

        <p className="api-note">
          API → <span>localhost:8080/auth/register</span>
        </p>
      </div>
    </div>
  )
}
