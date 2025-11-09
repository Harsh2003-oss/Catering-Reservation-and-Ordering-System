import { useState } from 'react'
import { addReservation } from '../api'

export default function ReservationForm() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState(1)
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  async function submit(e) {
    e.preventDefault()
    setMsg('')
    if (!name || !date || !phone) {
      setMsg('Please fill name, date and phone')
      return
    }
    setLoading(true)
    try {
      const doc = await addReservation({
        name,
        date,
        guests: Number(guests),
        phone,
        createdAt: new Date().toISOString(),
        status: 'pending',
      })
      setMsg('Reservation created: ' + doc.id)
      setName('')
      setDate('')
      setGuests(1)
      setPhone('')
    } catch (err) {
      console.error(err)
      setMsg('Error creating reservation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <h2>Make a Reservation</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />

        <label>Phone</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} />

        <label>Date & time</label>
        <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} />

        <label>Guests</label>
        <input type="number" min={1} value={guests} onChange={e => setGuests(e.target.value)} />

        <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Reserve'}</button>
      </form>
      {msg && <p className="message">{msg}</p>}
    </div>
  )
}
