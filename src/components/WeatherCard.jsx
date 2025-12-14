import { useState, useEffect } from 'react'

const WeatherCard = () => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Using OpenWeatherMap API (free tier)
    // In production, use environment variable for API key
    const fetchWeather = async () => {
      try {
        // Default location: Delhi, India
        const apiKey = 'demo_key' // Replace with actual API key
        const city = 'Delhi'
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`
        
        // Since we don't have a real API key, we'll use mock data
        // In production, uncomment the fetch and handle errors
        /*
        const response = await fetch(url)
        const data = await response.json()
        setWeather(data)
        */
        
        // Mock data for demonstration
        setTimeout(() => {
          setWeather({
            main: { temp: 28, humidity: 65 },
            weather: [{ main: 'Clear', description: 'clear sky' }],
            name: 'Delhi'
          })
          setLoading(false)
        }, 500)
      } catch (error) {
        console.error('Error fetching weather:', error)
        // Fallback mock data
        setWeather({
          main: { temp: 28, humidity: 65 },
          weather: [{ main: 'Clear', description: 'clear sky' }],
          name: 'Delhi'
        })
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4">Weather News</h3>
      {loading ? (
        <div className="animate-pulse">Loading weather...</div>
      ) : weather ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-3xl font-bold">{Math.round(weather.main.temp)}°C</p>
              <p className="text-sm opacity-90">{weather.name}</p>
            </div>
            <div className="text-4xl">☀️</div>
          </div>
          <div className="space-y-2 text-sm">
            <p>Condition: {weather.weather[0].description}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p className="mt-4 text-xs opacity-75">
              Good weather for farming activities
            </p>
          </div>
        </div>
      ) : (
        <p>Weather data unavailable</p>
      )}
    </div>
  )
}

export default WeatherCard




