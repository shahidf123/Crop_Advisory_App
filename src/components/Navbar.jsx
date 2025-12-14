import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import Logo from './Logo'

const Navbar = () => {
  const { getCartCount } = useCart()
  const [language, setLanguage] = useState('en')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en')
  }

  const cartCount = getCartCount()

  return (
    <nav className="bg-green-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
            <span className="text-xl font-bold">AgriPredict</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-green-200 transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-green-200 transition">
              About
            </Link>
            <Link to="/contact" className="hover:text-green-200 transition">
              Contact
            </Link>
            <Link to="/predict" className="hover:text-green-200 transition">
              Predict
            </Link>
            <Link to="/pesticides" className="hover:text-green-200 transition">
              Pesticides
            </Link>
            <Link to="/fertilizers" className="hover:text-green-200 transition">
              Fertilizers
            </Link>
            
            <Link to="/cart" className="relative hover:text-green-200 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={toggleLanguage}
              className="px-3 py-1 bg-green-700 rounded hover:bg-green-800 transition text-sm"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link to="/" className="block py-2 hover:text-green-200">Home</Link>
            <Link to="/about" className="block py-2 hover:text-green-200">About</Link>
            <Link to="/contact" className="block py-2 hover:text-green-200">Contact</Link>
            <Link to="/predict" className="block py-2 hover:text-green-200">Predict</Link>
            <Link to="/pesticides" className="block py-2 hover:text-green-200">Pesticides</Link>
            <Link to="/fertilizers" className="block py-2 hover:text-green-200">Fertilizers</Link>
            <Link to="/cart" className="block py-2 hover:text-green-200 flex items-center">
              Cart
              {cartCount > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={toggleLanguage}
              className="block w-full text-left py-2 px-3 bg-green-700 rounded hover:bg-green-800"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar




