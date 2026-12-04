# greatstack — React e-commerce store

A fully responsive e-commerce frontend built with **React + Vite + React Router**, structured like your reference project (`components/`, `pages/`, `context/StoreContext`).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Features

- Home: hero, features strip, category photos, promo banners, product grid with search + sorting
- Real product photos with lazy loading + shimmer, photo gallery with hover-zoom on the product page
- Product details page with quantity, Add to cart, Buy now, related products
- Cart: quantity controls, remove, promo codes, free-delivery progress bar, totals
- Login / Sign up popup with validation (accounts saved in the browser)
- Checkout with delivery form validation and 3 payment methods:
  Card (Luhn check, expiry, CVC), Mobile wallet (Easypaisa / JazzCash), Cash on delivery
- Order success page and "My orders" history
- Cart, account and orders persist in `localStorage`
- Responsive from 320px phones to desktop

## Demo data

- Promo codes: `GREAT10` (10% off), `SAVE5` ($5 off), `FREESHIP` (free delivery)
- Test card: `4242 4242 4242 4242`, any future expiry, any CVC
- Free delivery over $100 (change in `src/config.js`)

## Important: this is a frontend-only demo

Login, orders and payments are **simulated in the browser** so the project works without a server.
Before going live you need a backend:

1. **Auth** – replace `signup/login` in `src/context/StoreContext.jsx` with API calls (JWT or sessions).
   Never store passwords in the browser in production.
2. **Products** – replace `src/data/products.js` with an API / database (MongoDB, Postgres, etc.).
3. **Payments** – use a real gateway (Stripe, PayFast, Safepay, JazzCash/Easypaisa APIs).
   Card details must go straight to the gateway; never send or store full card numbers yourself.
   The simulated payment is the `await new Promise(...)` step in `src/pages/PlaceOrder/PlaceOrder.jsx`.
4. **Orders** – save orders in your database from `placeOrder()` in `StoreContext.jsx`.

## Customising

- Brand name / currency / delivery fee / promo codes: `src/config.js`
- Colours: CSS variables at the top of `src/index.css`
- Products and categories: `src/data/products.js`
- Photos: put `pX-1.webp` (1000px) and `pX-1-md.webp` (520px) in `public/products/`, then list the
  names in the product's `images: []` array in `src/data/products.js`. Category photos are in
  `public/categories/`. The emoji is only a fallback if a photo fails to load.

## Structure

```
src/
  config.js  utils.js
  context/StoreContext.jsx      cart, auth, orders, search, toast
  data/products.js
  hooks/useScrollTo.js
  components/  Navbar Header Features ExploreMenu ProductDisplay ProductCard
               ProductArt Rating LoginPop Newsletter Footer Toast
  pages/       Home Product Cart PlaceOrder OrderSuccess Orders
```
