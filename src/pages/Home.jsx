import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import WeatherCard from '../components/WeatherCard'
import CropsInfoCard from '../components/CropsInfoCard'
import PredictionCard from '../components/PredictionCard'
import FertilizersCard from '../components/FertilizersCard'
import ScrollingLinks from '../components/ScrollingLinks'

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const farmingImages = [
    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
    'https://images.unsplash.com/photo-1574943320219-553eb6a48f5a?w=800'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % farmingImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Image Carousel/Grid */}
      <div className="relative h-96 overflow-hidden">
        <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}>
          {farmingImages.map((img, index) => (
            <div key={index} className="min-w-full h-96">
              <img
                src={img}
                alt={`Farming ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/800x400/4ade80/ffffff?text=Farming+Image+${index + 1}`
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {farmingImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-gray-400'}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev - 1 + farmingImages.length) % farmingImages.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev + 1) % farmingImages.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Feature Cards */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <WeatherCard />
          <CropsInfoCard />
          <PredictionCard />
          <FertilizersCard />
        </div>
      </div>

      {/* Scrolling Links Section */}
      <ScrollingLinks />

      {/* Additional Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to AgriPredict</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your one-stop solution for crop prediction, weather information, and agricultural supplies.
            Get accurate predictions, buy quality pesticides and fertilizers, and stay informed about
            the latest farming trends and government schemes.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home




