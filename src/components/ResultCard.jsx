const ResultCard = ({ prediction }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Prediction Results</h2>

      {/* Present Crop Info */}
      {prediction.presentCrop && prediction.presentCrop !== 'None' && (
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-800 mb-1">Present Crop</h3>
          <p className="text-xl font-bold text-blue-700">{prediction.presentCrop}</p>
        </div>
      )}

      {/* Recommended Next Crop */}
      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4">
        <h3 className="text-lg font-bold text-green-800 mb-2">Recommended Next Crop</h3>
        <p className="text-3xl font-bold text-green-700 mb-2">{prediction.recommendedCrop}</p>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-sm text-gray-600">Suitability Score:</span>
          <span className={`text-xl font-bold ${getScoreColor(prediction.suitabilityScore)}`}>
            {prediction.suitabilityScore}%
          </span>
        </div>
        {prediction.nextCropMessage && (
          <p className="text-sm text-green-700 mt-2 italic">{prediction.nextCropMessage}</p>
        )}
      </div>

      {/* Reason */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Reason</h3>
        <p className="text-gray-600">{prediction.reason}</p>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">Sowing Time</p>
          <p className="font-semibold text-gray-800">{prediction.sowingTime}</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">Water Needs</p>
          <p className="font-semibold text-gray-800">{prediction.waterNeeds}</p>
        </div>
      </div>

      {/* Alternatives */}
      {prediction.alternatives && prediction.alternatives.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Alternative Crops</h3>
          <div className="space-y-2">
            {prediction.alternatives.map((alt, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg flex justify-between items-center">
                <span className="font-semibold text-gray-800">{alt.crop}</span>
                <span className={`text-sm font-bold ${getScoreColor(alt.score)}`}>
                  {alt.score}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weather Warnings */}
      {prediction.weatherWarnings && prediction.weatherWarnings.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-400 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚠️ Weather Warnings</h3>
          <ul className="list-disc list-inside space-y-1 text-yellow-700">
            {prediction.weatherWarnings.map((warning, index) => (
              <li key={index}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ResultCard



