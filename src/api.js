// Simple localStorage-backed API for reservations, orders and menu items.
// This replaces Firebase for local/demo use.

const KEY_MENU = 'cs_menuItems_v1'
const KEY_RES = 'cs_reservations_v1'
const KEY_ORD = 'cs_orders_v1'
const KEY_ADMIN = 'cs_admin_v1'

function read(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('read error', e)
    return null
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function ensureSeed() {
  // seed menu items and admin
  if (!read(KEY_MENU)) {
    const seed = [
      { id: 'm1', name: 'Buffet - Chicken & Veg', price: 12.5 },
      { id: 'm2', name: 'Roast Beef Platter', price: 15.0 },
      { id: 'm3', name: 'Vegan Salad Bowl', price: 9.75 },
    ]
    write(KEY_MENU, seed)
  }
  if (!read(KEY_RES)) write(KEY_RES, [])
  if (!read(KEY_ORD)) write(KEY_ORD, [])
  if (!read(KEY_ADMIN)) {
    // default admin for local dev
    write(KEY_ADMIN, { email: 'admin@local', password: 'adminpass' })
  }
}

ensureSeed()

function nowId(prefix = '') {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,8)
}

export async function getMenuItems() {
  await new Promise(r => setTimeout(r, 120))
  return read(KEY_MENU) || []
}

export async function addReservation(payload) {
  await new Promise(r => setTimeout(r, 120))
  const list = read(KEY_RES) || []
  const doc = { id: nowId('r_'), ...payload }
  list.unshift(doc)
  write(KEY_RES, list)
  return doc
}

export async function addOrder(payload) {
  await new Promise(r => setTimeout(r, 120))
  const list = read(KEY_ORD) || []
  const doc = { id: nowId('o_'), ...payload }
  list.unshift(doc)
  write(KEY_ORD, list)
  return doc
}

export async function getReservations() {
  await new Promise(r => setTimeout(r, 120))
  return read(KEY_RES) || []
}

export async function getOrders() {
  await new Promise(r => setTimeout(r, 120))
  return read(KEY_ORD) || []
}

export async function adminSignIn(email, password) {
  await new Promise(r => setTimeout(r, 100))
  const admin = read(KEY_ADMIN) || {}
  if (email === admin.email && password === admin.password) return { email }
  throw new Error('invalid credentials')
}

export async function seedMenu(items = []) {
  const existing = read(KEY_MENU) || []
  const merged = [...items.map(it => ({ id: nowId('m_'), ...it })), ...existing]
  write(KEY_MENU, merged)
  return merged
}

export function clearAll() {
  localStorage.removeItem(KEY_MENU)
  localStorage.removeItem(KEY_RES)
  localStorage.removeItem(KEY_ORD)
}
