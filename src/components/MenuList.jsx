import { useEffect, useState } from 'react'
import { getMenuItems } from '../api'

export default function MenuList({ onAdd }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const data = await getMenuItems()
        setItems(data)
      } catch (err) {
        console.error('load menu error', err)
      }
    }
    load()
  }, [])

  if (!items.length) return <div className="panel"><h3>Menu</h3><p>No menu items found. Add items via the code or call the seed function (local dev).</p></div>

  return (
    <div className="panel">
      <h3>Menu</h3>
      <ul className="menu-list">
        {items.map(item => (
          <li key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <div className="price">${item.price?.toFixed?.(2) ?? item.price}</div>
            </div>
            <div className="actions">
              <button onClick={() => onAdd(item)}>Add</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
