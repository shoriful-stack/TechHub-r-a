# E-Commerce Product Cart (React + Context API)

A modern, responsive shopping cart application built with React and Context API. Users can browse products, add/remove items from the cart, update quantities (with stock validation), filter and sort products, and see live order summaries. This project demonstrates state management, API integration, and interactive UI patterns for e-commerce apps.

# Key highlights
- Responsive UI using Tailwind CSS
- Centralized cart state with Context API + custom hooks
- Cart operations: add, remove, update quantity (with stock limit)
- Product utilities: search, filter by category/price/rating, sort (price or newest/oldest)
- Live order summary with subtotal, shipping, tax, and total
- Accessible and interactive controls for quantity, filters, and sorting

## 🖼 Screenshots

### 1. Home Page

![Home Page](https://i.ibb.co.com/84LdhGJ5/Tech-Hub-LWS-Assignment-12-06-2025-11-55-PM.png)

### 2. Cart & Order Summary

![Cart & Order Summary](https://i.ibb.co.com/xKTCQZKY/Tech-Hub-LWS-Assignment-12-06-2025-11-57-PM.png)

---

# Table of contents
- Features
- Tech stack
- How it works (overview of state & flow)
- Installation & setup

---

## Features

- Browse products with images, price, stock, rating, and description
- Add products to cart
- Remove products from cart
- Update product quantity within stock limits
- Live order summary with subtotal, shipping, tax, and total
- Sort products by newest/oldest or price (low to high / high to low)
- Filter products by category, price range, and rating
- Search products by title or description
- Responsive layout for desktop and mobile

---

## Tech stack

- Frontend: React.js
- State management: Context API + custom hooks
- Styling: Tailwind CSS
- Build tools: Vite

---

## How it works (overview)

- Product data is fetched via REST API endpoints (`/products`, `/products/search`, `/products/filter`) with optional sorting and filtering.
- Cart state is managed centrally via Context API and custom hooks (`useCart`) that handle actions: `addToCart`, `removeFromCart`, `updateQuantity`.
- Quantity updates are validated against product stock using the API.
- Sorting, filtering, and searching are applied through query parameters when fetching products.
- The order summary dynamically calculates subtotal, shipping, tax, and total based on the current cart state.

---

## Installation & local setup

### Prerequisites
- Node.js (recommended LTS) — v18+
- npm (bundled with Node) or Yarn or pnpm
- Git


1) Clone the repository
  git clone https://github.com/shoriful-stack/tech-hub-r-a.git

2) Change into project directory
  cd tech-hub-r-a

3) Install dependencies
- Using npm:
  npm install
- Using Yarn:
  yarn install
- Using pnpm:
  pnpm install

4) Inspect package.json
- Check the scripts section to see which commands are provided (start/dev/build). Example:
  - "dev" or "start" for local development
  - "build" for production build
  - "test" for tests (if present)
If you are unsure, open package.json and look for the "scripts" field.

5) Start the development server
- If project uses Vite:
  npm run dev
- Or with Yarn:
  yarn dev

Open http://localhost:5173 to view the app.

6) Build for production
  npm run build
or
  yarn build

---

## Useful commands

- Install deps: npm install | yarn install | pnpm install
- Start dev server: npm run dev
- Build: npm run build
---

## 🔮 Future Improvements

- Drag & drop to rearrange cart items

- Persist cart in backend database (MongoDB/MySQL)

- Add user authentication and profiles

- Integrate payment gateway (Stripe, PayPal)

- Add theme controller

- Product reviews and ratings system