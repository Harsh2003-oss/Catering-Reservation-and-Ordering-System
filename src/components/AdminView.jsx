import { useState } from 'react'
import { getReservations, getOrders, adminSignIn } from '../api'

export default function AdminView() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('admin@local')
  const [password, setPassword] = useState('adminpass')
  const [reservations, setReservations] = useState([])
  const [orders, setOrders] = useState([])
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function login(e) {
    e.preventDefault()
    setErr('')
    try {
      await adminSignIn(email, password)
      setUser({ email })
      await refreshAll()
    } catch (err) {
      console.error(err)
      setErr('Sign in failed')
    }
  }

  async function refreshAll() {
    setLoading(true)
    try {
      const [r, o] = await Promise.all([getReservations(), getOrders()])
      setReservations(r)
      setOrders(o)
    } catch (err) {
      console.error('refresh error', err)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="panel">
        <h3>Admin Sign-in</h3>
        <form onSubmit={login}>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit">Sign in</button>
        </form>
        {err && <p className="message">{err}</p>}
      </div>
    )
  }

  return (
    <div className="panel admin">
      <h3>Admin</h3>
      <div style={{ marginBottom: 8 }}>
        <button onClick={refreshAll} disabled={loading}>{loading ? 'Refreshing...' : 'Refresh'}</button>
      </div>
      <section>
        <h4>Reservations</h4>
        {reservations.length === 0 ? <p>No reservations</p> : (
          <ul>
            {reservations.map(r => (
              <li key={r.id}>{r.name} — {r.date} — {r.guests} guests — {r.phone} — {r.status}</li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <h4>Orders</h4>
        {orders.length === 0 ? <p>No orders</p> : (
          <ul>
            {orders.map(o => (
              <li key={o.id}>{o.customerName} — {o.phone} — {o.items?.length ?? 0} items — {o.status}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
