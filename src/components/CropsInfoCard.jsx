const CropsInfoCard = () => {
  const crops = [
    { name: 'Wheat', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=200', season: 'Rabi' },
    { name: 'Rice', image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=200', season: 'Kharif' },
    { name: 'Corn', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=200', season: 'Kharif' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Present-Time Crops</h3>
      <div className="space-y-4">
        {crops.map((crop, index) => (
          <div key={index} className="flex items-center space-x-3">
            <img
              src={crop.image}
              alt={crop.name}
              className="w-16 h-16 rounded-lg object-cover"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/64/4ade80/ffffff?text=${crop.name}`
              }}
            />
            <div>
              <p className="font-semibold text-gray-800">{crop.name}</p>
              <p className="text-sm text-gray-600">{crop.season} Season</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CropsInfoCard




