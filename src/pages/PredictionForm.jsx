import { useState, useEffect } from 'react'
import { predictCrop } from '../utils/CropModel'
import { fetchWeatherData } from '../utils/WeatherAPI'
import { reverseGeocode } from '../utils/LocationAPI'
import ResultCard from '../components/ResultCard'

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    location: '',
    latitude: '',
    longitude: '',
    month: new Date().getMonth() + 1,
    date: new Date().getDate(),
    soilMoisture: '',
    presentCrop: '',
  })

  const [weather, setWeather] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Auto-fetch location if GPS is available
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude.toFixed(6)
          const lon = position.coords.longitude.toFixed(6)
          
          // Auto-fill coordinates
          setFormData(prev => ({
            ...prev,
            latitude: lat,
            longitude: lon,
          }))
          
          // Auto-fill location name using reverse geocoding
          try {
            const locationName = await reverseGeocode(lat, lon)
            setFormData(prev => ({
              ...prev,
              location: locationName,
            }))
          } catch (err) {
            console.error('Error getting location name:', err)
          }
        },
        (err) => {
          console.error('Error getting location:', err)
        }
      )
    }
  }, [])

  useEffect(() => {
    // Auto-fetch weather when location is available
    if (formData.latitude && formData.longitude) {
      fetchWeatherForLocation()
    }
  }, [formData.latitude, formData.longitude])

  const fetchWeatherForLocation = async () => {
    try {
      const weatherData = await fetchWeatherData(formData.latitude, formData.longitude)
      setWeather(weatherData)
      
      // Auto-fill soil moisture based on weather
      if (weatherData.soilMoisture) {
        setFormData(prev => ({
          ...prev,
          soilMoisture: weatherData.soilMoisture.toString(),
        }))
      }
    } catch (err) {
      console.error('Error fetching weather:', err)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setPrediction(null)

    try {
      // Fetch latest weather if not already fetched
      let currentWeather = weather
      if (!currentWeather && formData.latitude && formData.longitude) {
        currentWeather = await fetchWeatherData(formData.latitude, formData.longitude)
        setWeather(currentWeather)
      }

      // Use mock weather if API fails
      if (!currentWeather) {
        currentWeather = {
          temperature: 28,
          humidity: 65,
          rainfall: 0,
          soilMoisture: 50, // Default soil moisture
        }
      }
      
      // Ensure soil moisture is set if not already in form
      if (!formData.soilMoisture && currentWeather.soilMoisture) {
        setFormData(prev => ({
          ...prev,
          soilMoisture: currentWeather.soilMoisture.toString(),
        }))
      }

      const result = await predictCrop({
        ...formData,
        weather: currentWeather,
      })

      setPrediction(result)
    } catch (err) {
      setError('Error making prediction. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Crop Prediction</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Enter Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder={formData.location ? formData.location : "Auto-detected from map or enter city/village name"}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                {formData.location && formData.latitude && (
                  <p className="text-xs text-gray-500 mt-1">
                    ✓ Location auto-detected from GPS coordinates
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Latitude</label>
                  <input
                    type="number"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    step="any"
                    placeholder="Auto-detected"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Longitude</label>
                  <input
                    type="number"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    step="any"
                    placeholder="Auto-detected"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Month</label>
                  <select
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <option key={m} value={m}>
                        {new Date(2000, m - 1).toLocaleString('default', { month: 'long' })}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Date</label>
                  <input
                    type="number"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min="1"
                    max="31"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Soil Moisture (%)</label>
                <input
                  type="number"
                  name="soilMoisture"
                  value={formData.soilMoisture}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  required
                  placeholder="Auto-detected from weather"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                {weather?.soilMoisture && (
                  <p className="text-xs text-gray-500 mt-1">
                    Auto-calculated from weather conditions
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Present Crop</label>
                <select
                  name="presentCrop"
                  value={formData.presentCrop}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select present crop</option>
                  <option value="wheat">Wheat</option>
                  <option value="rice">Rice</option>
                  <option value="corn">Corn</option>
                  <option value="sugarcane">Sugarcane</option>
                  <option value="cotton">Cotton</option>
                  <option value="potato">Potato</option>
                  <option value="tomato">Tomato</option>
                  <option value="barley">Barley</option>
                  <option value="mustard">Mustard</option>
                  <option value="soybean">Soybean</option>
                  <option value="groundnut">Groundnut</option>
                  <option value="chickpea">Chickpea</option>
                  <option value="pigeon_pea">Pigeon Pea (Arhar)</option>
                  <option value="green_gram">Green Gram (Moong)</option>
                  <option value="black_gram">Black Gram (Urad)</option>
                  <option value="peas">Peas</option>
                  <option value="onion">Onion</option>
                  <option value="garlic">Garlic</option>
                  <option value="sunflower">Sunflower</option>
                  <option value="sesame">Sesame (Til)</option>
                  <option value="jowar">Jowar (Sorghum)</option>
                  <option value="bajra">Bajra (Pearl Millet)</option>
                  <option value="ragi">Ragi (Finger Millet)</option>
                  <option value="cabbage">Cabbage</option>
                  <option value="cauliflower">Cauliflower</option>
                  <option value="brinjal">Brinjal (Eggplant)</option>
                  <option value="chilli">Chilli</option>
                  <option value="banana">Banana</option>
                  <option value="papaya">Papaya</option>

                  <option value="none">None (New Field)</option>
                </select>
              </div>

              {weather && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Current Weather</h3>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-gray-600">Temp</p>
                      <p className="font-semibold">{weather.temperature}°C</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Humidity</p>
                      <p className="font-semibold">{weather.humidity}%</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Rainfall</p>
                      <p className="font-semibold">{weather.rainfall}mm</p>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Predicting...' : 'Predict Crop'}
              </button>
            </form>
          </div>

          {/* Results */}
          <div>
            {prediction && <ResultCard prediction={prediction} />}
            {!prediction && (
              <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
                <p>Fill the form and click "Predict Crop" to see recommendations</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PredictionForm



