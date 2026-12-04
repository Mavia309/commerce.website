import { useState } from 'react'
import './ProductArt.css'
import { categoryColors, imgUrl } from '../../data/products'

// Product photo with a loading shimmer. Falls back to an emoji tile if the photo is missing.
const ProductArt = ({ product, size = 'md', index = 0 }) => {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const base = product.images?.[index]

  if (!base || failed) {
    const [a, b] = categoryColors[product.category] || ['#e5e7eb', '#9ca3af']
    return (
      <div
        className={`product-art fallback ${size}`}
        style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
        role="img"
        aria-label={product.name}
      >
        <span>{product.emoji}</span>
      </div>
    )
  }

  return (
    <div className={`product-art ${size} ${loaded ? 'loaded' : ''}`}>
      <img
        src={imgUrl(base, size === 'lg' ? 'full' : 'md')}
        alt={product.name}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  )
}

export default ProductArt
