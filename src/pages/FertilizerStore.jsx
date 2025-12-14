import { useState } from 'react'
import { useCart } from '../context/CartContext'
import FertilizerCard from '../components/FertilizerCard'

const FertilizerStore = () => {
  const { addToCart } = useCart()
  const [searchTerm, setSearchTerm] = useState('')

  const fertilizers = [
    {
      id: 1,
      name: 'NPK 19:19:19',
      price: 1200,
      description: 'Balanced fertilizer with equal nitrogen, phosphorus, and potassium',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
      category: 'NPK',
    },
    {
      id: 2,
      name: 'Urea',
      price: 650,
      description: 'High nitrogen content fertilizer for vegetative growth',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Nitrogen',
    },
    {
      id: 3,
      name: 'DAP (Diammonium Phosphate)',
      price: 850,
      description: 'Rich in phosphorus and nitrogen, ideal for root development',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300',
      category: 'Phosphorus',
    },
    {
      id: 4,
      name: 'Potash (MOP)',
      price: 750,
      description: 'Potassium-rich fertilizer for fruit and flower development',
      image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=300',
      category: 'Potassium',
    },
    {
      id: 5,
      name: 'Compost',
      price: 450,
      description: 'Organic fertilizer improving soil structure and fertility',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
      category: 'Organic',
    },
    {
      id: 6,
      name: 'Vermicompost',
      price: 550,
      description: 'Premium organic fertilizer with beneficial microorganisms',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Organic',
    },
    {
      id: 7,
      name: 'SSP (Single Super Phosphate)',
      price: 600,
      description: 'Phosphorus and sulfur rich fertilizer',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300',
      category: 'Phosphorus',
    },
    {
      id: 8,
      name: 'NPK 15:15:15',
      price: 1100,
      description: 'Standard balanced fertilizer for general crop nutrition',
      image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=300',
      category: 'NPK',
    },
  ]

  const filteredFertilizers = fertilizers.filter((fertilizer) =>
    fertilizer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fertilizer.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Fertilizer Store</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search fertilizers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 mx-auto block px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFertilizers.map((fertilizer) => (
          <FertilizerCard
            key={fertilizer.id}
            fertilizer={fertilizer}
            onAddToCart={() => addToCart({ ...fertilizer, type: 'fertilizer' })}
          />
        ))}
      </div>

      {filteredFertilizers.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          <p>No fertilizers found matching your search.</p>
        </div>
      )}
    </div>
  )
}

export default FertilizerStore




