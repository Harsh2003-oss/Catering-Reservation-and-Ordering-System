import { useState } from 'react'
import './App.css'
import ReservationForm from './components/ReservationForm'
import MenuList from './components/MenuList'
import OrderForm from './components/OrderForm'
import AdminView from './components/AdminView'

export default function App() {
  const [tab, setTab] = useState('reserve')
  const [orderItems, setOrderItems] = useState([])

  function addToOrder(item) {
    setOrderItems(prev => [...prev, { ...item, qty: 1 }])
    setTab('order')
  }

  return (
    <div className="app-root">
      <header>
        <h1>Catering — Reservations & Orders</h1>
        <nav>
          <button onClick={() => setTab('reserve')}>Reserve</button>
          <button onClick={() => setTab('menu')}>Menu</button>
          <button onClick={() => setTab('order')}>Order</button>
          <button onClick={() => setTab('admin')}>Admin</button>
        </nav>
      </header>

      <main>
        {tab === 'reserve' && <ReservationForm />}
        {tab === 'menu' && <MenuList onAdd={addToOrder} />}
  {tab === 'order' && <OrderForm items={orderItems} setItems={setOrderItems} />}
        {tab === 'admin' && <AdminView />}
      </main>

      <footer>
        <small>Built with Firebase + Vite</small>
      </footer>
    </div>
  )
}
