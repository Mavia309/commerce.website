import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import './OrderSuccess.css'
import { StoreContext } from '../../context/StoreContext'
import { formatDate, money } from '../../utils'
import { imgUrl } from '../../data/products'

const OrderSuccess = () => {
  const { id } = useParams()
  const { orders } = useContext(StoreContext)
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">📭</div>
        <h2>Order not found</h2>
        <p>We could not find this order on this device.</p>
        <Link to="/" className="btn btn-primary">
          Back to shop
        </Link>
      </div>
    )
  }

  const a = order.address

  return (
    <div className="success">
      <div className="success-head">
        <div className="check">✓</div>
        <h1>Thank you for your order!</h1>
        <p>
          Your order <b>{order.id}</b> has been placed. A confirmation was sent to <b>{a.email}</b>.
        </p>
      </div>

      <div className="success-grid">
        <div className="card">
          <h2>Items</h2>
          <ul className="success-items">
            {order.items.map((i) => (
              <li key={i.id}>
                <span className="emo">
                  {i.image ? <img src={imgUrl(i.image)} alt="" /> : i.emoji}
                </span>
                <div>
                  <p>{i.name}</p>
                  <small>Qty {i.qty}</small>
                </div>
                <b>{money(i.price * i.qty)}</b>
              </li>
            ))}
          </ul>
          <div className="sum-line">
            <span>Subtotal</span>
            <span>{money(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="sum-line green">
              <span>Discount ({order.promo})</span>
              <span>-{money(order.discount)}</span>
            </div>
          )}
          <div className="sum-line">
            <span>Delivery</span>
            <span>{order.delivery === 0 ? 'Free' : money(order.delivery)}</span>
          </div>
          <div className="sum-line grand">
            <b>Total</b>
            <b>{money(order.total)}</b>
          </div>
        </div>

        <div className="card details">
          <h2>Details</h2>
          <dl>
            <dt>Order date</dt>
            <dd>{formatDate(order.date)}</dd>
            <dt>Status</dt>
            <dd>
              <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
            </dd>
            <dt>Payment</dt>
            <dd>
              {order.payment.method} {order.payment.detail}
            </dd>
            <dt>Ship to</dt>
            <dd>
              {a.firstName} {a.lastName}
              <br />
              {a.street}, {a.city}, {a.state} {a.zip}
              <br />
              {a.country}
              <br />
              {a.phone}
            </dd>
          </dl>
        </div>
      </div>

      <div className="success-actions">
        <Link to="/orders" className="btn btn-ghost">
          View my orders
        </Link>
        <Link to="/" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess
