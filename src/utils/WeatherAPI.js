export const fetchWeatherData = async (latitude, longitude) => {
  try {
    // In production, use a real weather API like OpenWeatherMap
    // For now, we'll return mock data based on location
    // const apiKey = process.env.VITE_WEATHER_API_KEY
    // const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
    // const response = await fetch(url)
    // const data = await response.json()
    
    // Mock weather data - in production, replace with actual API call
    // Simulate different weather based on coordinates
    const baseTemp = 25 + (parseFloat(latitude) % 10)
    const baseHumidity = 60 + (parseFloat(longitude) % 20)
    const baseRainfall = Math.random() * 10 // Random rainfall for demo
    
    const weather = {
      temperature: Math.round(baseTemp),
      humidity: Math.round(baseHumidity),
      rainfall: Math.round(baseRainfall * 10) / 10,
    }
    
    // Calculate soil moisture based on weather conditions
    weather.soilMoisture = calculateSoilMoisture(weather)
    
    return weather
  } catch (error) {
    console.error('Error fetching weather:', error)
    // Return default weather data
    const defaultWeather = {
      temperature: 28,
      humidity: 65,
      rainfall: 0,
    }
    defaultWeather.soilMoisture = calculateSoilMoisture(defaultWeather)
    return defaultWeather
  }
}

// Calculate soil moisture percentage based on weather conditions
const calculateSoilMoisture = (weather) => {
  const { temperature, humidity, rainfall } = weather
  
  // Base moisture from humidity (higher humidity = higher soil moisture)
  let moisture = humidity * 0.6 // 60% of humidity contributes to soil moisture
  
  // Rainfall contribution (recent rainfall increases soil moisture)
  // Assume rainfall in last 24-48 hours affects current soil moisture
  // 1mm rainfall ≈ 1% soil moisture increase (capped at reasonable levels)
  const rainfallContribution = Math.min(rainfall * 2, 30) // Max 30% from rainfall
  moisture += rainfallContribution
  
  // Temperature effect (higher temp = more evaporation = lower moisture)
  // For every degree above 25°C, reduce moisture by 0.5%
  // For every degree below 25°C, increase moisture by 0.3%
  const tempEffect = temperature > 25 
    ? (temperature - 25) * 0.5 
    : (25 - temperature) * 0.3
  moisture -= tempEffect
  
  // Ensure moisture is within realistic bounds (20% to 90%)
  moisture = Math.max(20, Math.min(90, Math.round(moisture)))
  
  return moisture
}



