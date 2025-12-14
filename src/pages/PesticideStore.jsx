import { useState } from 'react'
import { useCart } from '../context/CartContext'
import PesticideCard from '../components/PesticideCard'

const PesticideStore = () => {
  const { addToCart } = useCart()
  const [searchTerm, setSearchTerm] = useState('')

  const pesticides = [
    {
      id: 1,
      name: 'Neem Oil',
      price: 450,
      description: 'Organic pesticide effective against aphids, mites, and whiteflies',
      image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=300',
      category: 'Organic',
    },
    {
      id: 2,
      name: 'Chlorpyrifos',
      price: 850,
      description: 'Broad-spectrum insecticide for controlling various pests',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Chemical',
    },
    {
      id: 3,
      name: 'Mancozeb',
      price: 650,
      description: 'Fungicide for preventing fungal diseases in crops',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300',
      category: 'Fungicide',
    },
    {
      id: 4,
      name: 'Bacillus Thuringiensis',
      price: 750,
      description: 'Biological insecticide safe for beneficial insects',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
      category: 'Biological',
    },
    {
      id: 5,
      name: 'Glyphosate',
      price: 1200,
      description: 'Herbicide for weed control in agricultural fields',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=300',
      category: 'Herbicide',
    },
    {
      id: 6,
      name: 'Imidacloprid',
      price: 950,
      description: 'Systemic insecticide for sucking pests',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Chemical',
    },
  ]

  const filteredPesticides = pesticides.filter((pesticide) =>
    pesticide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pesticide.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Pesticide Store</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search pesticides..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 mx-auto block px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPesticides.map((pesticide) => (
          <PesticideCard
            key={pesticide.id}
            pesticide={pesticide}
            onAddToCart={() => addToCart({ ...pesticide, type: 'pesticide' })}
          />
        ))}
      </div>

      {filteredPesticides.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          <p>No pesticides found matching your search.</p>
        </div>
      )}
    </div>
  )
}

export default PesticideStore




