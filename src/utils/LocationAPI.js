// Reverse geocoding utility for Indian cities
export const reverseGeocode = async (latitude, longitude) => {
  try {
    // Using Nominatim (OpenStreetMap) - free and works for all locations including India
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'AgricultureApp/1.0' // Required by Nominatim
      }
    })
    
    if (!response.ok) {
      throw new Error('Geocoding failed')
    }
    
    const data = await response.json()
    
    // Extract location name - prioritize city, then town, then village, then state
    const address = data.address || {}
    const locationName = 
      address.city || 
      address.town || 
      address.village || 
      address.county || 
      address.state_district || 
      address.state || 
      'Unknown Location'
    
    // Format: City, State (for Indian locations)
    const state = address.state || ''
    const formattedLocation = state ? `${locationName}, ${state}` : locationName
    
    return formattedLocation
  } catch (error) {
    console.error('Error in reverse geocoding:', error)
    // Fallback: return coordinates-based name
    return `Location (${parseFloat(latitude).toFixed(4)}, ${parseFloat(longitude).toFixed(4)})`
  }
}

// Check if coordinates are within India
export const isInIndia = (latitude, longitude) => {
  // India's approximate boundaries
  const minLat = 6.5  // Southernmost point
  const maxLat = 37.1 // Northernmost point
  const minLon = 68.1 // Westernmost point
  const maxLon = 97.4 // Easternmost point
  
  return latitude >= minLat && latitude <= maxLat && 
         longitude >= minLon && longitude <= maxLon
}

