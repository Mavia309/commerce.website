import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import { DELIVERY_FEE, FREE_SHIPPING_MIN, PROMOS } from '../config'

export const StoreContext = createContext(null)

/* ---------- localStorage helpers (demo persistence) ---------- */
const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable */
  }
}

async function hashPassword(password) {
  const salted = `greatstack::${password}`
  try {
    if (window.crypto?.subtle) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted))
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
    }
  } catch {
    /* fall through */
  }
  return btoa(encodeURIComponent(salted))
}

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => read('gs_cart', {}))
  const [promo, setPromo] = useState(() => read('gs_promo', null))
  const [user, setUser] = useState(() => read('gs_user', null))
  const [orders, setOrders] = useState(() => read('gs_orders', []))
  const [showLogin, setShowLogin] = useState(false)
  const [category, setCategory] = useState('ALL')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    write('gs_cart', cartItems)
  }, [cartItems])
  useEffect(() => {
    write('gs_promo', promo)
  }, [promo])
  useEffect(() => {
    write('gs_user', user)
  }, [user])
  useEffect(() => {
    write('gs_orders', orders)
  }, [orders])

  /* ---------- toast ---------- */
  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }, [])
  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  /* ---------- cart ---------- */
  const addToCart = (id, qty = 1) =>
    setCartItems((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }))

  const removeFromCart = (id) =>
    setCartItems((prev) => {
      const next = { ...prev }
      const q = (prev[id] || 0) - 1
      if (q <= 0) delete next[id]
      else next[id] = q
      return next
    })

  const deleteFromCart = (id) =>
    setCartItems((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })

  const clearCart = () => {
    setCartItems({})
    setPromo(null)
  }

  const cartLines = useMemo(
    () =>
      Object.entries(cartItems)
        .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
        .filter((l) => l.product && l.qty > 0),
    [cartItems],
  )

  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0)
  const subtotal = cartLines.reduce((s, l) => s + l.product.price * l.qty, 0)

  const promoDef = promo ? PROMOS[promo] : null
  let discount = 0
  if (promoDef?.type === 'percent') discount = (subtotal * promoDef.value) / 100
  if (promoDef?.type === 'flat') discount = Math.min(promoDef.value, subtotal)
  const afterDiscount = subtotal - discount
  const freeShip = promoDef?.type === 'ship' || afterDiscount >= FREE_SHIPPING_MIN
  const delivery = subtotal === 0 || freeShip ? 0 : DELIVERY_FEE
  const total = afterDiscount + delivery

  const applyPromo = (code) => {
    const c = code.trim().toUpperCase()
    if (!c) return { ok: false, message: 'Enter a promo code' }
    if (!PROMOS[c]) return { ok: false, message: 'Invalid promo code' }
    setPromo(c)
    return { ok: true, message: `${c} applied: ${PROMOS[c].label}` }
  }
  const removePromo = () => setPromo(null)

  /* ---------- auth (demo: stored in the browser) ---------- */
  const signup = async (name, email, password) => {
    const users = read('gs_users', [])
    const e = email.trim().toLowerCase()
    if (users.some((u) => u.email === e)) {
      return { ok: false, error: 'An account with this email already exists. Please log in.' }
    }
    const account = {
      id: Date.now().toString(36),
      name: name.trim(),
      email: e,
      hash: await hashPassword(password),
    }
    write('gs_users', [...users, account])
    setUser({ id: account.id, name: account.name, email: account.email })
    notify(`Welcome to greatstack, ${account.name.split(' ')[0]}!`)
    return { ok: true }
  }

  const login = async (email, password) => {
    const users = read('gs_users', [])
    const e = email.trim().toLowerCase()
    const account = users.find((u) => u.email === e)
    if (!account) return { ok: false, error: 'No account found with this email. Please sign up.' }
    if (account.hash !== (await hashPassword(password))) {
      return { ok: false, error: 'Incorrect password. Please try again.' }
    }
    setUser({ id: account.id, name: account.name, email: account.email })
    notify(`Welcome back, ${account.name.split(' ')[0]}!`)
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    notify('You have been signed out', 'info')
  }

  /* ---------- orders ---------- */
  const placeOrder = ({ address, payment }) => {
    const order = {
      id: `GS-${Math.floor(100000 + Math.random() * 900000)}`,
      email: user?.email,
      date: new Date().toISOString(),
      items: cartLines.map(({ product, qty }) => ({
        id: product.id,
        name: product.name,
        emoji: product.emoji,
        image: product.images?.[0] || null,
        category: product.category,
        price: product.price,
        qty,
      })),
      subtotal,
      discount,
      delivery,
      total,
      promo,
      address,
      payment,
      status: payment.method === 'Cash on Delivery' ? 'Confirmed' : 'Paid',
    }
    setOrders((prev) => [order, ...prev])
    return order
  }

  const myOrders = user ? orders.filter((o) => o.email === user.email) : []

  const contextValue = {
    products,
    cartItems,
    cartLines,
    cartCount,
    addToCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    subtotal,
    discount,
    delivery,
    total,
    promo,
    applyPromo,
    removePromo,
    user,
    signup,
    login,
    logout,
    showLogin,
    setShowLogin,
    orders,
    myOrders,
    placeOrder,
    category,
    setCategory,
    search,
    setSearch,
    toast,
    notify,
  }

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>
}

export default StoreContextProvider
