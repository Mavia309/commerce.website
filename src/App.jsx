import { useContext, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import LoginPop from './components/LoginPop/LoginPop'
import Toast from './components/Toast/Toast'
import Home from './pages/Home/Home'
import Product from './pages/Product/Product'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import OrderSuccess from './pages/OrderSuccess/OrderSuccess'
import Orders from './pages/Orders/Orders'

const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const NotFound = () => (
  <div className="empty-state">
    <div className="empty-emoji">🧭</div>
    <h2>Page not found</h2>
    <p>The page you are looking for does not exist.</p>
    <Link to="/" className="btn btn-primary">
      Back to home
    </Link>
  </div>
)

const App = () => {
  const { showLogin } = useContext(StoreContext)

  return (
    <>
      {showLogin && <LoginPop />}
      <ScrollToTop />
      <Navbar />
      <main className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<PlaceOrder />} />
          <Route path="/order-success/:id" element={<OrderSuccess />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </>
  )
}

export default App
