import { useState } from 'react'
import { addOrder } from '../api'

export default function OrderForm({ items = [], setItems = () => {} }) {
  // local UI state
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  function updateQty(index, qty) {
    setItems(prev => prev.map((it, i) => i === index ? { ...it, qty: Number(qty) } : it))
  }

  async function submit(e) {
    e.preventDefault()
    if (!customerName || !phone || !items.length) {
      setMsg('Fill customer, phone and add items')
      return
    }
    setLoading(true)
    try {
      await addOrder({
        customerName,
        phone,
        items,
        createdAt: new Date().toISOString(),
        status: 'new',
      })
      setMsg('Order placed')
      setCustomerName('')
      setPhone('')
      setItems([])
    } catch (err) {
      console.error(err)
      setMsg('Error placing order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <h2>Place an Order</h2>
      <form onSubmit={submit}>
        <label>Customer name</label>
        <input value={customerName} onChange={e => setCustomerName(e.target.value)} />

        <label>Phone</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} />

        <div className="order-items">
          <h4>Items</h4>
          {items.length === 0 && <p>No items added yet. Use the menu to add.</p>}
          {items.map((it, i) => (
            <div className="order-item" key={i}>
              <span>{it.name} (${it.price})</span>
              <input type="number" min={1} value={it.qty} onChange={e => updateQty(i, e.target.value)} />
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading}>{loading ? 'Placing...' : 'Place Order'}</button>
      </form>
      {msg && <p className="message">{msg}</p>}
    </div>
  )
  
}
