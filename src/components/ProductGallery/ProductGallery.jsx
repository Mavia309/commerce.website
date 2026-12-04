import { useEffect, useState } from 'react'
import './ProductGallery.css'
import { imgUrl } from '../../data/products'
import ProductArt from '../ProductArt/ProductArt'

// Main photo with hover-zoom (desktop) + thumbnails.
const ProductGallery = ({ product }) => {
  const images = product.images || []
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 })

  useEffect(() => {
    setActive(0)
  }, [product.id])

  if (images.length === 0) return <ProductArt product={product} size="lg" />

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({
      on: true,
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    })
  }

  return (
    <div className="gallery">
      <div
        className={`gallery-main ${zoom.on ? 'zooming' : ''}`}
        onMouseMove={onMove}
        onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
      >
        <img
          key={images[active]}
          src={imgUrl(images[active], 'full')}
          alt={`${product.name} - photo ${active + 1}`}
          style={{ transformOrigin: `${zoom.x}% ${zoom.y}%` }}
          decoding="async"
        />
        {images.length > 1 && (
          <span className="gallery-count">
            {active + 1} / {images.length}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={img}
              className={i === active ? 'on' : ''}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
            >
              <img src={imgUrl(img, 'md')} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
