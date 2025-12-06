import Footer from "./components/Footer"
import Header from "./components/header/Header"
import Hero from "./components/Hero"
import Products from "./components/products/Products"
import Sidebar from "./components/sidebar/Sidebar"
import { useState } from "react";
import { CartProvider } from "./context/CartContext"

function App() {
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
        <Header onSearch={(value) => setSearchQuery(value)} />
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
        <Footer />
      </CartProvider>
    </>
  )
}

export default App
