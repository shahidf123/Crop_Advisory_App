import { Link } from 'react-router-dom'

const FertilizersCard = () => {
  const fertilizers = [
    { name: 'NPK 19:19:19', benefit: 'Balanced nutrition' },
    { name: 'Urea', benefit: 'Nitrogen boost' },
    { name: 'DAP', benefit: 'Phosphorus rich' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Popular Fertilizers</h3>
      <div className="space-y-3 mb-4">
        {fertilizers.map((fert, index) => (
          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
            <div>
              <p className="font-semibold text-gray-800">{fert.name}</p>
              <p className="text-xs text-gray-600">{fert.benefit}</p>
            </div>
          </div>
        ))}
      </div>
      <Link
        to="/fertilizers"
        className="block text-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        View All
      </Link>
    </div>
  )
}

export default FertilizersCard




