import { Link } from 'react-router-dom'

const PredictionCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
      <h3 className="text-xl font-bold text-gray-800 mb-4 relative z-10">Crop Prediction</h3>
      <p className="text-gray-600 mb-4 relative z-10">
        Get AI-powered crop recommendations based on your location, weather, and soil conditions.
      </p>
      <Link
        to="/predict"
        className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition relative z-10"
      >
        Predict Now
      </Link>
      <div className="mt-4 relative z-10">
        <img
          src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=300"
          alt="Crop Prediction"
          className="w-full h-32 object-cover rounded-lg"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300/4ade80/ffffff?text=Crop+Prediction'
          }}
        />
      </div>
    </div>
  )
}

export default PredictionCard




