import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import ProductArt from '../../components/ProductArt/ProductArt'
import { money } from '../../utils'
import { FREE_SHIPPING_MIN, PROMOS } from '../../config'

const Cart = () => {
  const {
    cartLines,
    addToCart,
    removeFromCart,
    deleteFromCart,
    subtotal,
    discount,
    delivery,
    total,
    promo,
    applyPromo,
    removePromo,
    user,
    setShowLogin,
    notify,
  } = useContext(StoreContext)
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [promoMsg, setPromoMsg] = useState(null)

  if (cartLines.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you have not added anything yet. Explore our products and find something you love.</p>
        <Link to="/" className="btn btn-primary">
          Start shopping
        </Link>
      </div>
    )
  }

  const onApply = (e) => {
    e.preventDefault()
    const res = applyPromo(code)
    setPromoMsg(res)
    if (res.ok) setCode('')
  }

  const checkout = () => {
    if (!user) {
      notify('Please sign in to continue to checkout', 'info')
      setShowLogin(true)
      return
    }
    navigate('/checkout')
  }

  const remaining = Math.max(0, FREE_SHIPPING_MIN - (subtotal - discount))
  const progress = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_MIN) * 100)

  return (
    <div className="cart">
      <h1 className="page-title">Shopping cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-items-title">
            <p>Item</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>

          {cartLines.map(({ product, qty }) => (
            <div className="cart-row" key={product.id}>
              <Link to={`/product/${product.id}`} className="cart-art">
                <ProductArt product={product} size="sm" />
              </Link>
              <Link to={`/product/${product.id}`} className="cart-name">
                {product.name}
                <small>{product.category}</small>
              </Link>
              <p className="cart-price">{money(product.price)}</p>
              <div className="qty-counter cart-qty">
                <button onClick={() => removeFromCart(product.id)} aria-label="Decrease">
                  −
                </button>
                <span>{qty}</span>
                <button onClick={() => addToCart(product.id)} aria-label="Increase">
                  +
                </button>
              </div>
              <p className="cart-line-total">{money(product.price * qty)}</p>
              <button className="cross" onClick={() => deleteFromCart(product.id)} aria-label="Remove item">
                ✕
              </button>
            </div>
          ))}

          <Link to="/" className="continue-link">
            ← Continue shopping
          </Link>
        </div>

        <aside className="cart-summary">
          <div className="card">
            <h2>Order summary</h2>

            <div className="ship-progress">
              <p>
                {remaining > 0 ? (
                  <>
                    Add <b>{money(remaining)}</b> more for <b>free delivery</b>
                  </>
                ) : (
                  <>🎉 You have unlocked <b>free delivery</b>!</>
                )}
              </p>
              <div className="bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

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

            <button className="btn btn-primary btn-block" onClick={checkout}>
              PROCEED TO CHECKOUT
            </button>
          </div>

          <div className="card promo-card">
            <p>Have a promo code?</p>
            {promo ? (
              <div className="promo-applied">
                <span>
                  ✅ <b>{promo}</b> — {PROMOS[promo].label}
                </span>
                <button onClick={removePromo}>Remove</button>
              </div>
            ) : (
              <form onSubmit={onApply}>
                <input
                  className="input"
                  type="text"
                  placeholder="Enter code (try GREAT10)"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value)
                    setPromoMsg(null)
                  }}
                />
                <button type="submit" className="btn btn-ghost">
                  Apply
                </button>
              </form>
            )}
            {promoMsg && !promoMsg.ok && <small className="promo-error">{promoMsg.message}</small>}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Cart
