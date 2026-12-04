import { useContext } from 'react'
import { Link } from 'react-router-dom'
import './Orders.css'
import { StoreContext } from '../../context/StoreContext'
import { formatDate, money } from '../../utils'
import { imgUrl } from '../../data/products'

const Orders = () => {
  const { user, myOrders, setShowLogin } = useContext(StoreContext)

  if (!user) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">🔐</div>
        <h2>Sign in to see your orders</h2>
        <p>Log in to view your order history and track your purchases.</p>
        <button className="btn btn-primary" onClick={() => setShowLogin(true)}>
          Sign in
        </button>
      </div>
    )
  }

  if (myOrders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">📦</div>
        <h2>No orders yet</h2>
        <p>When you place an order it will show up here.</p>
        <Link to="/" className="btn btn-primary">
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="page-title">My orders</h1>
      <div className="orders-list">
        {myOrders.map((o) => (
          <article className="card order-card" key={o.id}>
            <header>
              <div>
                <b>{o.id}</b>
                <small>Placed on {formatDate(o.date)}</small>
              </div>
              <span className={`status ${o.status.toLowerCase()}`}>{o.status}</span>
            </header>

            <ul>
              {o.items.map((i) => (
                <li key={i.id}>
                  <span className="emo">
                    {i.image ? <img src={imgUrl(i.image)} alt="" /> : i.emoji}
                  </span>
                  <p>
                    {i.name} <small>× {i.qty}</small>
                  </p>
                  <b>{money(i.price * i.qty)}</b>
                </li>
              ))}
            </ul>

            <footer>
              <span>
                {o.payment.method} {o.payment.detail}
              </span>
              <span>
                Total: <b>{money(o.total)}</b>
              </span>
              <Link to={`/order-success/${o.id}`} className="btn btn-ghost">
                View details
              </Link>
            </footer>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Orders
