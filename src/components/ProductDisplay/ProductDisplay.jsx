import { useContext, useMemo, useState } from 'react'
import './ProductDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import ProductCard from '../ProductCard/ProductCard'

const ProductDisplay = () => {
  const { products, category, setCategory, search, setSearch } = useContext(StoreContext)
  const [sort, setSort] = useState('featured')

  const list = useMemo(() => {
    const q = search.trim().toLowerCase()
    let l = products.filter(
      (p) =>
        (category === 'ALL' || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)),
    )
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating)
    return l
  }, [products, category, search, sort])

  const filtered = category !== 'ALL' || search.trim() !== ''
  const reset = () => {
    setCategory('ALL')
    setSearch('')
  }

  return (
    <section className="product-display" id="shop">
      <div className="section-head">
        <div>
          <h2>
            {search.trim()
              ? `Results for “${search.trim()}”`
              : category === 'ALL'
                ? 'Top picks for you'
                : category}
          </h2>
          <p>
            {list.length} product{list.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="product-tools">
          {filtered && (
            <button className="btn btn-ghost clear-btn" onClick={reset}>
              Clear filters ✕
            </button>
          )}
          <select
            className="input sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <div className="empty-emoji">🔎</div>
          <h2>No products found</h2>
          <p>We could not find anything matching your search. Try a different keyword or category.</p>
          <button className="btn btn-primary" onClick={reset}>
            Show all products
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductDisplay
