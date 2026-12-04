import './Features.css'
import { FREE_SHIPPING_MIN } from '../../config'

const items = [
  { icon: '🚚', title: 'Free shipping', text: `On orders over $${FREE_SHIPPING_MIN}` },
  { icon: '🔒', title: 'Secure payment', text: 'Card, wallet or cash on delivery' },
  { icon: '↩️', title: '30-day returns', text: 'Hassle-free, no questions asked' },
  { icon: '💬', title: '24/7 support', text: 'We are always here to help' },
]

const Features = () => (
  <section className="features">
    {items.map((f) => (
      <div className="feature" key={f.title}>
        <span>{f.icon}</span>
        <div>
          <b>{f.title}</b>
          <p>{f.text}</p>
        </div>
      </div>
    ))}
  </section>
)

export default Features
