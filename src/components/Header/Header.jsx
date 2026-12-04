import './Header.css'
import useScrollTo from '../../hooks/useScrollTo'
import { imgUrl } from '../../data/products'

const Header = () => {
  const scrollTo = useScrollTo()

  return (
    <section className="hero">
      <div className="hero-text">
        <span className="hero-pill">✨ New season deals are live</span>
        <h1>
          Everything you love, <span>all in one stack.</span>
        </h1>
        <p>
          Discover electronics, fashion, home essentials, beauty, sports gear and books at prices
          you will love. Fast delivery, secure checkout and easy returns.
        </p>
        <div className="hero-actions">
          <button className="btn btn-accent" onClick={() => scrollTo('shop')}>
            Shop now →
          </button>
          <button className="btn hero-ghost" onClick={() => scrollTo('categories')}>
            Browse categories
          </button>
        </div>
        <ul className="hero-stats">
          <li>
            <b>18+</b>
            <span>Products</span>
          </li>
          <li>
            <b>4.7★</b>
            <span>Avg. rating</span>
          </li>
          <li>
            <b>24/7</b>
            <span>Support</span>
          </li>
        </ul>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-blob" />
        <img className="hero-main-img" src={imgUrl('p13-1', 'full')} alt="" fetchpriority="high" />
        <div className="hero-card c1">
          <img src={imgUrl('p5-1')} alt="" />
          <div>
            <b>Running Shoes</b>
            <small>$99.99</small>
          </div>
        </div>
        <div className="hero-card c2">
          <img src={imgUrl('p1-1')} alt="" />
          <div>
            <b>Headphones</b>
            <small>$129.99</small>
          </div>
        </div>
        <div className="hero-card c3">
          <span className="hero-rating">⭐ 4.7</span>
          <div>
            <b>Loved by shoppers</b>
            <small>2,000+ reviews</small>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header
