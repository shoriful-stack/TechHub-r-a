import Footer from "./components/Footer"
import Header from "./components/header/Header"
import Hero from "./components/Hero"
import Products from "./components/products/Products"
import Sidebar from "./components/sidebar/Sidebar"

function App() {

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
        <Hero />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Sidebar />
          <Products />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
