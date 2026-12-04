import { Link } from 'react-router-dom'
import './Footer.css'
import useScrollTo from '../../hooks/useScrollTo'

const Footer = () => {
  const scrollTo = useScrollTo()

  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-mark">g</span>
            <span>
              great<b>stack</b>
            </span>
          </div>
          <p>
            greatstack is your one-stop shop for the things you love. Quality products, honest
            prices and a smooth shopping experience from cart to doorstep.
          </p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              f
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              𝕏
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              ◎
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <button onClick={() => scrollTo('shop')}>Shop</button>
            </li>
            <li>
              <button onClick={() => scrollTo('categories')}>Categories</button>
            </li>
            <li>
              <Link to="/orders">My orders</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Get in touch</h3>
          <ul>
            <li>📞 +92-333-678-8989</li>
            <li>✉️ contact@greatstack.com</li>
            <li>📍 Karachi, Pakistan</li>
          </ul>
        </div>
      </div>

      <hr />
      <p className="footer-copy">© {new Date().getFullYear()} greatstack.com — All rights reserved.</p>
    </footer>
  )
}

export default Footer
