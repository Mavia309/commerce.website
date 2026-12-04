import { useContext } from 'react'
import './PromoBanners.css'
import { StoreContext } from '../../context/StoreContext'
import useScrollTo from '../../hooks/useScrollTo'
import { imgUrl } from '../../data/products'

const banners = [
  {
    tag: 'Limited offer',
    title: 'Up to 30% off Electronics',
    text: 'Headphones, smart watches, speakers and more.',
    cta: 'Shop electronics',
    category: 'Electronics',
    image: 'p1-1',
    className: 'banner-blue',
  },
  {
    tag: 'Trending now',
    title: 'Cozy picks for your home',
    text: 'Blankets, mugs, lamps and plants to refresh your space.',
    cta: 'Shop home',
    category: 'Home',
    image: 'p11-1',
    className: 'banner-warm',
  },
]

const PromoBanners = () => {
  const { setCategory, setSearch } = useContext(StoreContext)
  const scrollTo = useScrollTo()

  const open = (category) => {
    setSearch('')
    setCategory(category)
    scrollTo('shop')
  }

  return (
    <section className="promo-banners">
      {banners.map((b) => (
        <div className={`promo ${b.className}`} key={b.title}>
          <div className="promo-text">
            <span>{b.tag}</span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
            <button className="btn btn-primary" onClick={() => open(b.category)}>
              {b.cta} →
            </button>
          </div>
          <img src={imgUrl(b.image)} alt="" loading="lazy" />
        </div>
      ))}
    </section>
  )
}

export default PromoBanners
