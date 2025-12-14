const FertilizerCard = ({ fertilizer, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <img
        src={fertilizer.image}
        alt={fertilizer.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300/4ade80/ffffff?text=Fertilizer'
        }}
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{fertilizer.name}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            {fertilizer.category}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4">{fertilizer.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">₹{fertilizer.price}</span>
          <button
            onClick={onAddToCart}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default FertilizerCard




