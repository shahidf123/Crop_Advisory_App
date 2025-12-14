import Papa from 'papaparse'

// Load crop data from CSV
let cropData = null

const loadCropData = async () => {
  if (cropData) return cropData

  try {
    const response = await fetch('/crop_data.csv')
    const csvText = await response.text()
    const parsed = Papa.parse(csvText, { header: true })
    cropData = parsed.data.filter(row => row.crop) // Filter out empty rows
    return cropData
  } catch (error) {
    console.error('Error loading crop data:', error)
    // Return default data if CSV fails to load
    return getDefaultCropData()
  }
}

const getDefaultCropData = () => {
  return [
    { crop: 'Wheat', minTemp: 15, maxTemp: 25, minRainfall: 30, maxRainfall: 100, soilMoisture: 50, season: 'Rabi' },
    { crop: 'Rice', minTemp: 20, maxTemp: 35, minRainfall: 100, maxRainfall: 200, soilMoisture: 80, season: 'Kharif' },
    { crop: 'Corn', minTemp: 18, maxTemp: 27, minRainfall: 50, maxRainfall: 150, soilMoisture: 60, season: 'Kharif' },
    { crop: 'Sugarcane', minTemp: 20, maxTemp: 30, minRainfall: 100, maxRainfall: 250, soilMoisture: 70, season: 'Kharif' },
    { crop: 'Cotton', minTemp: 21, maxTemp: 30, minRainfall: 50, maxRainfall: 100, soilMoisture: 50, season: 'Kharif' },
    { crop: 'Potato', minTemp: 15, maxTemp: 25, minRainfall: 30, maxRainfall: 80, soilMoisture: 60, season: 'Rabi' },
    { crop: 'Tomato', minTemp: 18, maxTemp: 27, minRainfall: 40, maxRainfall: 100, soilMoisture: 65, season: 'Rabi' },
    { crop: 'Barley', minTemp: 12, maxTemp: 22, minRainfall: 25, maxRainfall: 75, soilMoisture: 45, season: 'Rabi' },
    { crop: 'Mustard', minTemp: 10, maxTemp: 25, minRainfall: 30, maxRainfall: 80, soilMoisture: 50, season: 'Rabi' },
    { crop: 'Soybean', minTemp: 20, maxTemp: 30, minRainfall: 60, maxRainfall: 120, soilMoisture: 60, season: 'Kharif' },
      { crop: 'Groundnut', minTemp: 20, maxTemp: 30, minRainfall: 50, maxRainfall: 100, soilMoisture: 55, season: 'Kharif' },
    { crop: 'Chickpea', minTemp: 10, maxTemp: 25, minRainfall: 30, maxRainfall: 60, soilMoisture: 40, season: 'Rabi' },
    { crop: 'Pigeon Pea (Arhar)', minTemp: 18, maxTemp: 30, minRainfall: 60, maxRainfall: 150, soilMoisture: 55, season: 'Kharif' },
    { crop: 'Green Gram (Moong)', minTemp: 25, maxTemp: 35, minRainfall: 50, maxRainfall: 100, soilMoisture: 50, season: 'Kharif' },
    { crop: 'Black Gram (Urad)', minTemp: 25, maxTemp: 35, minRainfall: 60, maxRainfall: 120, soilMoisture: 55, season: 'Kharif' },
    { crop: 'Peas', minTemp: 10, maxTemp: 20, minRainfall: 40, maxRainfall: 80, soilMoisture: 50, season: 'Rabi' },
    { crop: 'Onion', minTemp: 13, maxTemp: 25, minRainfall: 30, maxRainfall: 80, soilMoisture: 55, season: 'Rabi' },
    { crop: 'Garlic', minTemp: 12, maxTemp: 24, minRainfall: 30, maxRainfall: 70, soilMoisture: 50, season: 'Rabi' },
    { crop: 'Sunflower', minTemp: 20, maxTemp: 30, minRainfall: 40, maxRainfall: 100, soilMoisture: 50, season: 'Kharif' },
    { crop: 'Sesame (Til)', minTemp: 25, maxTemp: 35, minRainfall: 40, maxRainfall: 80, soilMoisture: 45, season: 'Kharif' },
    { crop: 'Jowar (Sorghum)', minTemp: 25, maxTemp: 35, minRainfall: 40, maxRainfall: 100, soilMoisture: 45, season: 'Kharif' },
    { crop: 'Bajra (Pearl Millet)', minTemp: 25, maxTemp: 40, minRainfall: 30, maxRainfall: 75, soilMoisture: 40, season: 'Kharif' },
    { crop: 'Ragi (Finger Millet)', minTemp: 20, maxTemp: 30, minRainfall: 50, maxRainfall: 100, soilMoisture: 45, season: 'Kharif' },
    { crop: 'Cabbage', minTemp: 15, maxTemp: 25, minRainfall: 40, maxRainfall: 90, soilMoisture: 60, season: 'Rabi' },
    { crop: 'Cauliflower', minTemp: 15, maxTemp: 25, minRainfall: 40, maxRainfall: 90, soilMoisture: 60, season: 'Rabi' },
    { crop: 'Brinjal (Eggplant)', minTemp: 20, maxTemp: 30, minRainfall: 50, maxRainfall: 120, soilMoisture: 65, season: 'Kharif' },
    { crop: 'Chilli', minTemp: 18, maxTemp: 30, minRainfall: 50, maxRainfall: 120, soilMoisture: 60, season: 'Kharif' },
    { crop: 'Banana', minTemp: 20, maxTemp: 35, minRainfall: 100, maxRainfall: 250, soilMoisture: 80, season: 'Kharif' },
    { crop: 'Papaya', minTemp: 22, maxTemp: 35, minRainfall: 100, maxRainfall: 200, soilMoisture: 75, season: 'Kharif' }
  ]
}

const getSeason = (month) => {
  // Kharif: June-October (6-10), Rabi: November-March (11,12,1,2,3), Zaid: April-May (4,5)
  if (month >= 6 && month <= 10) return 'Kharif'
  if (month === 11 || month === 12 || month === 1 || month === 2 || month === 3) return 'Rabi'
  return 'Zaid'
}

const calculateSuitability = (crop, formData, weather) => {
  let score = 100
  const reasons = []

  // Temperature check
  const temp = weather.temperature
  const minTemp = parseFloat(crop.minTemp) || 0
  const maxTemp = parseFloat(crop.maxTemp) || 50
  if (temp < minTemp || temp > maxTemp) {
    const tempDiff = temp < minTemp ? minTemp - temp : temp - maxTemp
    score -= Math.min(tempDiff * 2, 30)
    reasons.push(`Temperature ${temp}°C is ${temp < minTemp ? 'below' : 'above'} optimal range (${minTemp}-${maxTemp}°C)`)
  }

  // Rainfall check (dynamic adaptation)
  const rainfall = weather.rainfall
  const minRainfall = parseFloat(crop.minRainfall) || 0
  const maxRainfall = parseFloat(crop.maxRainfall) || 300
  if (rainfall < minRainfall) {
    const rainDiff = minRainfall - rainfall
    score -= Math.min(rainDiff, 25)
    reasons.push(`Low rainfall (${rainfall}mm), needs irrigation`)
  } else if (rainfall > maxRainfall) {
    const rainDiff = rainfall - maxRainfall
    score -= Math.min(rainDiff / 2, 20)
    reasons.push(`High rainfall (${rainfall}mm) may cause waterlogging`)
  }

  // Soil moisture check
  const soilMoisture = parseFloat(formData.soilMoisture)
  const optimalMoisture = parseFloat(crop.soilMoisture) || 50
  const moistureDiff = Math.abs(soilMoisture - optimalMoisture)
  if (moistureDiff > 20) {
    score -= Math.min(moistureDiff, 20)
    reasons.push(`Soil moisture (${soilMoisture}%) is not optimal (recommended: ${optimalMoisture}%)`)
  }

  // Season check
  const currentSeason = getSeason(parseInt(formData.month))
  const cropSeason = crop.season || 'Any'
  if (cropSeason !== 'Any' && cropSeason !== currentSeason) {
    score -= 15
    reasons.push(`Not the ideal season (current: ${currentSeason}, crop prefers: ${cropSeason})`)
  }

  // Present crop compatibility (avoid same crop for next season)
  if (formData.presentCrop && formData.presentCrop.toLowerCase() === crop.crop.toLowerCase()) {
    score -= 15
    reasons.push('Crop rotation recommended - avoid planting same crop consecutively')
  }

  return { score: Math.max(0, Math.min(100, score)), reasons }
}

export const predictCrop = async (formData) => {
  const cropDatabase = await loadCropData()
  const weather = formData.weather || {
    temperature: 28,
    humidity: 65,
    rainfall: 0,
  }

  // Calculate suitability for each crop
  const cropScores = cropDatabase.map((crop) => {
    const { score, reasons } = calculateSuitability(crop, formData, weather)
    return {
      crop: crop.crop,
      score,
      reasons,
      season: crop.season,
      minTemp: crop.minTemp,
      maxTemp: crop.maxTemp,
    }
  })

  // Sort by score
  cropScores.sort((a, b) => b.score - a.score)

  // Get recommended crop
  const recommended = cropScores[0]

  // Get alternatives (top 3 excluding recommended)
  const alternatives = cropScores.slice(1, 4).map((c) => ({
    crop: c.crop,
    score: Math.round(c.score),
  }))

  // Generate reason
  const reason = recommended.reasons.length > 0
    ? `Best match for current conditions. ${recommended.reasons[0]}`
    : `Optimal conditions for ${recommended.crop} cultivation.`

  // Determine sowing time
  const month = parseInt(formData.month)
  const monthName = new Date(2000, month - 1).toLocaleString('default', { month: 'long' })
  const sowingTime = `${monthName} - ${recommended.season} season`

  // Determine water needs
  const rainfall = weather.rainfall
  const minRainfall = parseFloat(cropDatabase.find(c => c.crop === recommended.crop)?.minRainfall || 50)
  let waterNeeds = 'Moderate'
  if (rainfall < minRainfall) {
    waterNeeds = 'High (Irrigation required)'
  } else if (rainfall > minRainfall * 2) {
    waterNeeds = 'Low (Adequate rainfall)'
  }

  // Generate weather warnings
  const weatherWarnings = []
  if (weather.rainfall > 150) {
    weatherWarnings.push('Heavy rainfall expected - ensure proper drainage')
  }
  if (weather.temperature > 35) {
    weatherWarnings.push('High temperature - provide shade and extra irrigation')
  }
  if (weather.temperature < 10) {
    weatherWarnings.push('Low temperature - protect crops from frost')
  }
  if (weather.humidity > 80) {
    weatherWarnings.push('High humidity - watch for fungal diseases')
  }

  // Get present crop info
  const presentCrop = formData.presentCrop && formData.presentCrop.toLowerCase() !== 'none' 
    ? formData.presentCrop 
    : null

  // Generate next crop recommendation message
  let nextCropMessage = ''
  if (presentCrop) {
    nextCropMessage = `Based on your present crop (${presentCrop.charAt(0).toUpperCase() + presentCrop.slice(1)}), ${recommended.crop} is recommended as the next crop for optimal crop rotation and soil health.`
  } else {
    nextCropMessage = `${recommended.crop} is recommended as the next crop based on current weather and soil conditions.`
  }

  return {
    recommendedCrop: recommended.crop,
    suitabilityScore: Math.round(recommended.score),
    reason,
    sowingTime,
    waterNeeds,
    alternatives,
    weatherWarnings,
    presentCrop: presentCrop ? presentCrop.charAt(0).toUpperCase() + presentCrop.slice(1) : 'None',
    nextCropMessage,
  }
}



