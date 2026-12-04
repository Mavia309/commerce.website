import { useContext, useState } from 'react'
import './Newsletter.css'
import { StoreContext } from '../../context/StoreContext'
import { isEmail } from '../../utils'

const Newsletter = () => {
  const { notify } = useContext(StoreContext)
  const [email, setEmail] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!isEmail(email)) return notify('Please enter a valid email', 'error')
    notify('Thanks for subscribing! Use code GREAT10 for 10% off 🎁')
    setEmail('')
  }

  return (
    <section className="newsletter">
      <div>
        <h2>Get 10% off your first order</h2>
        <p>
          Subscribe for exclusive deals and new arrivals. Use code <b>GREAT10</b> at checkout.
        </p>
      </div>
      <form onSubmit={onSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn btn-accent">
          Subscribe
        </button>
      </form>
    </section>
  )
}

export default Newsletter
