import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import PredictionForm from './pages/PredictionForm'
import PesticideStore from './pages/PesticideStore'
import FertilizerStore from './pages/FertilizerStore'
import Cart from './pages/Cart'

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/predict" element={<PredictionForm />} />
              <Route path="/pesticides" element={<PesticideStore />} />
              <Route path="/fertilizers" element={<FertilizerStore />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App




