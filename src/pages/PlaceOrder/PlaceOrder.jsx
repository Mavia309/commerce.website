import { useContext, useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import ProductArt from '../../components/ProductArt/ProductArt'
import { expiryValid, formatCard, formatExpiry, isEmail, luhn, money } from '../../utils'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  street: '',
  city: '',
  state: '',
  zip: '',
  country: '',
  phone: '',
}

const Field = ({ label, error, children, className = '' }) => (
  <label className={`field ${error ? 'has-error' : ''} ${className}`}>
    <span>{label}</span>
    {children}
    {error && <em>{error}</em>}
  </label>
)

const PlaceOrder = () => {
  const { cartLines, subtotal, discount, delivery, total, promo, user, setShowLogin, placeOrder, clearCart, notify } =
    useContext(StoreContext)
  const navigate = useNavigate()
  const placed = useRef(false)

  const [form, setForm] = useState(initialForm)
  const [method, setMethod] = useState('card')
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvc: '' })
  const [wallet, setWallet] = useState({ provider: 'Easypaisa', number: '' })
  const [errors, setErrors] = useState({})
  const [processing, setProcessing] = useState(false)

  // Prefill from the signed-in account
  useEffect(() => {
    if (!user) return
    const [first, ...rest] = user.name.split(' ')
    setForm((f) => ({
      ...f,
      firstName: f.firstName || first,
      lastName: f.lastName || rest.join(' '),
      email: f.email || user.email,
    }))
  }, [user])

  if (cartLines.length === 0 && !placed.current) return <Navigate to="/cart" replace />

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }
  const setCardField = (key, value) => {
    setCard((c) => ({ ...c, [key]: value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!isEmail(form.email)) e.email = 'Enter a valid email'
    if (!form.street.trim()) e.street = 'Street address is required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!form.zip.trim()) e.zip = 'Required'
    if (!form.country.trim()) e.country = 'Required'
    if (form.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number'

    if (method === 'card') {
      if (!card.name.trim()) e.cardName = 'Enter the name on the card'
      if (!luhn(card.number)) e.cardNumber = 'Enter a valid card number'
      if (!expiryValid(card.expiry)) e.cardExpiry = 'Invalid or expired'
      if (!/^\d{3,4}$/.test(card.cvc)) e.cardCvc = 'Invalid CVC'
    }
    if (method === 'wallet') {
      const d = wallet.number.replace(/\D/g, '')
      if (d.length < 10 || d.length > 13) e.walletNumber = 'Enter a valid mobile number'
    }
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (processing) return

    if (!user) {
      notify('Please sign in to place your order', 'error')
      setShowLogin(true)
      return
    }

    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      notify('Please fix the highlighted fields', 'error')
      setTimeout(() => document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
      return
    }

    setProcessing(true)
    // Simulated payment processing. Replace with a real payment gateway call (see README).
    await new Promise((r) => setTimeout(r, 1700))

    let payment = { method: 'Cash on Delivery', detail: '' }
    if (method === 'card') {
      payment = { method: 'Card', detail: `•••• ${card.number.replace(/\D/g, '').slice(-4)}` }
    } else if (method === 'wallet') {
      payment = { method: wallet.provider, detail: wallet.number }
    }

    const order = placeOrder({ address: form, payment })
    placed.current = true
    clearCart()
    notify('Order placed successfully 🎉')
    navigate(`/order-success/${order.id}`)
  }

  const methods = [
    { id: 'card', icon: '💳', title: 'Credit / Debit card', text: 'Visa, Mastercard, etc.' },
    { id: 'wallet', icon: '📱', title: 'Mobile wallet', text: 'Easypaisa or JazzCash' },
    { id: 'cod', icon: '💵', title: 'Cash on delivery', text: 'Pay when you receive' },
  ]

  return (
    <form className="place-order" onSubmit={onSubmit} noValidate>
      <div className="place-order-left">
        <h1 className="page-title">Checkout</h1>

        {!user && (
          <div className="signin-banner">
            <span>🔐 Sign in to place your order and track it later.</span>
            <button type="button" className="btn btn-primary" onClick={() => setShowLogin(true)}>
              Sign in
            </button>
          </div>
        )}

        <section className="card">
          <h2 className="block-title">1. Delivery information</h2>
          <div className="grid-2">
            <Field label="First name" error={errors.firstName}>
              <input type="text" value={form.firstName} onChange={setField('firstName')} placeholder="John" />
            </Field>
            <Field label="Last name" error={errors.lastName}>
              <input type="text" value={form.lastName} onChange={setField('lastName')} placeholder="Doe" />
            </Field>
          </div>
          <Field label="Email address" error={errors.email}>
            <input type="email" value={form.email} onChange={setField('email')} placeholder="you@example.com" />
          </Field>
          <Field label="Street address" error={errors.street}>
            <input type="text" value={form.street} onChange={setField('street')} placeholder="House #, street, area" />
          </Field>
          <div className="grid-2">
            <Field label="City" error={errors.city}>
              <input type="text" value={form.city} onChange={setField('city')} placeholder="Karachi" />
            </Field>
            <Field label="State / Province" error={errors.state}>
              <input type="text" value={form.state} onChange={setField('state')} placeholder="Sindh" />
            </Field>
          </div>
          <div className="grid-2">
            <Field label="Zip code" error={errors.zip}>
              <input type="text" value={form.zip} onChange={setField('zip')} placeholder="74000" />
            </Field>
            <Field label="Country" error={errors.country}>
              <input type="text" value={form.country} onChange={setField('country')} placeholder="Pakistan" />
            </Field>
          </div>
          <Field label="Phone" error={errors.phone}>
            <input type="tel" value={form.phone} onChange={setField('phone')} placeholder="+92 300 1234567" />
          </Field>
        </section>

        <section className="card">
          <h2 className="block-title">2. Payment method</h2>
          <div className="pay-methods">
            {methods.map((m) => (
              <label key={m.id} className={`pay-option ${method === m.id ? 'selected' : ''}`}>
                <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                <span className="pay-icon">{m.icon}</span>
                <span>
                  <b>{m.title}</b>
                  <small>{m.text}</small>
                </span>
              </label>
            ))}
          </div>

          {method === 'card' && (
            <div className="pay-details">
              <Field label="Name on card" error={errors.cardName}>
                <input
                  type="text"
                  value={card.name}
                  onChange={(e) => {
                    setCardField('name', e.target.value)
                    setErrors((er) => ({ ...er, cardName: undefined }))
                  }}
                  placeholder="JOHN DOE"
                  autoComplete="cc-name"
                />
              </Field>
              <Field label="Card number" error={errors.cardNumber}>
                <input
                  type="text"
                  inputMode="numeric"
                  value={card.number}
                  onChange={(e) => {
                    setCardField('number', formatCard(e.target.value))
                    setErrors((er) => ({ ...er, cardNumber: undefined }))
                  }}
                  placeholder="4242 4242 4242 4242"
                  autoComplete="cc-number"
                />
              </Field>
              <div className="grid-2">
                <Field label="Expiry (MM/YY)" error={errors.cardExpiry}>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={card.expiry}
                    onChange={(e) => {
                      setCardField('expiry', formatExpiry(e.target.value))
                      setErrors((er) => ({ ...er, cardExpiry: undefined }))
                    }}
                    placeholder="12/29"
                    autoComplete="cc-exp"
                  />
                </Field>
                <Field label="CVC" error={errors.cardCvc}>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={card.cvc}
                    onChange={(e) => {
                      setCardField('cvc', e.target.value.replace(/\D/g, ''))
                      setErrors((er) => ({ ...er, cardCvc: undefined }))
                    }}
                    placeholder="123"
                    autoComplete="cc-csc"
                  />
                </Field>
              </div>
              <p className="hint">🧪 Demo mode: use test card 4242 4242 4242 4242, any future date, any CVC. No real payment is taken.</p>
            </div>
          )}

          {method === 'wallet' && (
            <div className="pay-details">
              <div className="wallet-toggle">
                {['Easypaisa', 'JazzCash'].map((p) => (
                  <button
                    type="button"
                    key={p}
                    className={wallet.provider === p ? 'on' : ''}
                    onClick={() => setWallet((w) => ({ ...w, provider: p }))}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <Field label={`${wallet.provider} mobile number`} error={errors.walletNumber}>
                <input
                  type="tel"
                  value={wallet.number}
                  onChange={(e) => {
                    setWallet((w) => ({ ...w, number: e.target.value }))
                    setErrors((er) => ({ ...er, walletNumber: undefined }))
                  }}
                  placeholder="03XX XXXXXXX"
                />
              </Field>
              <p className="hint">You will receive a confirmation prompt on your phone to approve the payment (simulated in demo mode).</p>
            </div>
          )}

          {method === 'cod' && (
            <div className="pay-details">
              <p className="hint">💵 Pay in cash when your order arrives. Please keep the exact amount ready.</p>
            </div>
          )}
        </section>
      </div>

      <aside className="place-order-right">
        <div className="card summary-card">
          <h2>Order summary</h2>

          <ul className="summary-items">
            {cartLines.map(({ product, qty }) => (
              <li key={product.id}>
                <ProductArt product={product} size="sm" />
                <div>
                  <p>{product.name}</p>
                  <small>
                    {qty} × {money(product.price)}
                  </small>
                </div>
                <b>{money(product.price * qty)}</b>
              </li>
            ))}
          </ul>

          <div className="sum-row">
            <p>Subtotal</p>
            <p>{money(subtotal)}</p>
          </div>
          {discount > 0 && (
            <div className="sum-row discount">
              <p>Discount ({promo})</p>
              <p>-{money(discount)}</p>
            </div>
          )}
          <div className="sum-row">
            <p>Delivery fee</p>
            <p>{delivery === 0 ? 'Free' : money(delivery)}</p>
          </div>
          <hr />
          <div className="sum-row total">
            <b>Total</b>
            <b>{money(total)}</b>
          </div>

          <button type="submit" className="btn btn-primary btn-block pay-btn" disabled={processing}>
            {processing ? (
              <>
                <span className="spinner" /> Processing...
              </>
            ) : method === 'cod' ? (
              'PLACE ORDER'
            ) : (
              `PAY ${money(total)}`
            )}
          </button>
          <p className="secure-note">🔒 Your information is encrypted and secure.</p>
        </div>
      </aside>
    </form>
  )
}

export default PlaceOrder
