import { useContext } from 'react'
import './ExploreMenu.css'
import { StoreContext } from '../../context/StoreContext'
import { categories } from '../../data/products'

const ExploreMenu = () => {
  const { category, setCategory } = useContext(StoreContext)

  const pick = (name) => setCategory((prev) => (prev === name ? 'ALL' : name))

  return (
    <section className="explore-menu" id="categories">
      <div className="section-head">
        <div>
          <h2>Shop by category</h2>
          <p>Pick a category to filter products. Tap again to see everything.</p>
        </div>
      </div>

      <div className="explore-menu-list">
        {categories.map((c) => (
          <button
            key={c.name}
            onClick={() => pick(c.name)}
            className={`explore-menu-item ${category === c.name ? 'active' : ''}`}
          >
            <span className="explore-icon">
              <img src={c.image} alt="" loading="lazy" />
            </span>
            <p>{c.name}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ExploreMenu
