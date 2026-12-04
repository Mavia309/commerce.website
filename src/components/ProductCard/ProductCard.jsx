import { useContext } from 'react'
import { Link } from 'react-router-dom'
import './ProductCard.css'
import { StoreContext } from '../../context/StoreContext'
import ProductArt from '../ProductArt/ProductArt'
import Rating from '../Rating/Rating'
import { money } from '../../utils'

const ProductCard = ({ product }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)
  const qty = cartItems[product.id] || 0
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        <ProductArt product={product} />
        {off > 0 && <span className="product-badge">-{off}%</span>}
      </Link>

      <div className="product-card-body">
        <span className="product-card-cat">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-card-name">
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.reviews} />

        <div className="product-card-bottom">
          <div className="price">
            <b>{money(product.price)}</b>
            {product.oldPrice && <s>{money(product.oldPrice)}</s>}
          </div>

          {qty === 0 ? (
            <button className="add-btn" onClick={() => addToCart(product.id)}>
              + Add
            </button>
          ) : (
            <div className="qty-counter">
              <button onClick={() => removeFromCart(product.id)} aria-label="Remove one">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => addToCart(product.id)} aria-label="Add one">
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
