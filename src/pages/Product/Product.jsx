import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import './Product.css'
import { StoreContext } from '../../context/StoreContext'
import ProductGallery from '../../components/ProductGallery/ProductGallery'
import ProductCard from '../../components/ProductCard/ProductCard'
import Rating from '../../components/Rating/Rating'
import { money } from '../../utils'
import { FREE_SHIPPING_MIN } from '../../config'

const Product = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, addToCart, notify } = useContext(StoreContext)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
  }, [id])

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">😕</div>
        <h2>Product not found</h2>
        <p>This product may have been removed or the link is incorrect.</p>
        <Link to="/" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    )
  }

  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const add = () => {
    addToCart(product.id, qty)
    notify(`${qty} × ${product.name} added to cart`)
  }
  const buyNow = () => {
    addToCart(product.id, qty)
    navigate('/cart')
  }

  return (
    <div className="product-page">
      <nav className="crumbs">
        <Link to="/">Home</Link> / <span>{product.category}</span> / <b>{product.name}</b>
      </nav>

      <div className="product-main">
        <ProductGallery product={product} />

        <div className="product-info">
          <span className="product-cat">{product.category}</span>
          <h1>{product.name}</h1>
          <Rating value={product.rating} count={product.reviews} />

          <div className="product-price">
            <b>{money(product.price)}</b>
            {product.oldPrice && (
              <>
                <s>{money(product.oldPrice)}</s>
                <span className="save-pill">Save {off}%</span>
              </>
            )}
          </div>

          <p className="product-desc">{product.description}</p>

          <div className="product-buy">
            <div className="qty-counter qty-big">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase">
                +
              </button>
            </div>
            <button className="btn btn-primary" onClick={add}>
              🛒 Add to cart
            </button>
            <button className="btn btn-accent" onClick={buyNow}>
              Buy now
            </button>
          </div>

          <ul className="product-perks">
            <li>🚚 Free delivery on orders over ${FREE_SHIPPING_MIN}</li>
            <li>↩️ 30-day easy returns</li>
            <li>🛡️ 1-year warranty</li>
            <li>🔒 Secure checkout</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <div className="section-head">
            <h2>You may also like</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default Product
