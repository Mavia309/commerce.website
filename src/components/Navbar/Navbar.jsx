import { useContext, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'
import { StoreContext } from '../../context/StoreContext'
import useScrollTo from '../../hooks/useScrollTo'

const Navbar = () => {
  const { cartCount, user, logout, setShowLogin, search, setSearch } = useContext(StoreContext)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const userRef = useRef(null)
  const { pathname } = useLocation()
  const scrollTo = useScrollTo()

  useEffect(() => {
    setMenuOpen(false)
    setUserMenu(false)
  }, [pathname])

  useEffect(() => {
    const onClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenu(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const go = (id) => {
    setMenuOpen(false)
    scrollTo(id)
  }

  const onSearch = (e) => {
    e.preventDefault()
    go('shop')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo" aria-label="greatstack home">
          <span className="logo-mark">g</span>
          <span className="logo-text">
            great<b>stack</b>
          </span>
        </Link>

        <nav className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/">Home</Link>
          <button onClick={() => go('shop')}>Shop</button>
          <button onClick={() => go('categories')}>Categories</button>
          <button onClick={() => go('footer')}>Contact</button>
          {user && <Link to="/orders">My Orders</Link>}
        </nav>

        <div className="navbar-right">
          <button
            className="icon-btn search-toggle"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search"
          >
            🔍
          </button>

          <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="user-wrap" ref={userRef}>
              <button className="user-btn" onClick={() => setUserMenu((o) => !o)}>
                <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
                <span className="user-name">{user.name.split(' ')[0]}</span>
              </button>
              {userMenu && (
                <div className="user-menu">
                  <p>{user.email}</p>
                  <Link to="/orders">📦 My Orders</Link>
                  <Link to="/cart">🛒 My Cart</Link>
                  <button onClick={logout}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <button className="btn btn-primary signin-btn" onClick={() => setShowLogin(true)}>
              Sign in
            </button>
          )}

          <button
            className="icon-btn burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <form className={`navbar-search ${searchOpen ? 'open' : ''}`} onSubmit={onSearch}>
        <input
          type="search"
          placeholder="Search products, categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
    </header>
  )
}

export default Navbar
