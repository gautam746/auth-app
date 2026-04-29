import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = sessionStorage.getItem('user')
    if (!saved) {
      navigate('/login')
    } else {
      setUser(JSON.parse(saved))
    }
  }, [navigate])

  const handleLogout = () => {
    sessionStorage.removeItem('user')
    navigate('/login')
  }

  if (!user) return null

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="card dashboard-card">
        <div className="avatar">{initials}</div>
        <h2>{user.name}</h2>
        <p>You're successfully logged in!</p>

        <div className="info-row">
          <span className="label">Email</span>
          <span className="value">{user.email}</span>
        </div>
        <div className="info-row">
          <span className="label">Status</span>
          <span className="value" style={{ color: '#34d399' }}>● Active</span>
        </div>
        <div className="info-row">
          <span className="label">Backend</span>
          <span className="value">Spring Boot + MySQL</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}
