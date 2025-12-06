import Footer from "./components/Footer"
import Header from "./components/header/Header"
import Hero from "./components/Hero"
import Products from "./components/products/Products"
import Sidebar from "./components/sidebar/Sidebar"
import { useState } from "react";
import { CartProvider } from "./context/CartContext"
import Cart from "./components/cart/Cart"

function App() {
  const [route, setRoute] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: [],
    minPrice: "",
    maxPrice: "",
    minRating: ""
  });

  return (
    <>
      <CartProvider>
        <Header onSearch={(value) => setSearchQuery(value)}
          onNavigate={setRoute} />
        {route === "home" ? (
          <main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
            <Hero />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Sidebar filters={filters} setFilters={setFilters} />
              <Products
                searchValue={searchQuery}
                filters={filters}
              />
            </div>
          </main>
        ) : null}
        {route === "cart" ? <Cart onNavigate={setRoute} /> : null}
        <Footer />
      </CartProvider>
    </>
  )
}

export default App
