# Agriculture Crop Prediction & Shopping Website

A comprehensive agriculture website built with React, Vite, and Tailwind CSS that provides crop prediction, weather information, and an online store for pesticides and fertilizers.

## Features

### 🏠 Home Page
- **Image Carousel**: 5 farming images with navigation
- **Feature Cards**:
  - Weather news card with live weather data
  - Present-time crops information
  - Crop prediction card with quick access
  - Popular fertilizers showcase
- **Scrolling Links Section**: Horizontal scrolling links for quick access to various services
- **Responsive Footer**: Quick links, contact details, social media icons

### 🌾 Crop Prediction System
- **Input Fields**:
  - Location (city/village)
  - GPS coordinates (auto-detected)
  - Month and date
  - Soil moisture percentage
  - Previous crop selection
- **Auto Weather Fetch**: Automatically fetches weather data based on GPS coordinates
- **Dynamic Prediction**: Adapts to real-time rainfall and weather conditions
- **Output Includes**:
  - Recommended crop with suitability score
  - Alternative crop options
  - Detailed reasoning
  - Sowing time recommendations
  - Water needs assessment
  - Weather warnings

### 🛒 Shopping System
- **Pesticide Store**: Browse and purchase various pesticides
- **Fertilizer Store**: Browse and purchase fertilizers
- **Shopping Cart**: 
  - Add/remove items
  - Quantity management
  - Price calculation
  - Checkout functionality

### 🎨 UI Features
- Modern, responsive design
- Mobile-friendly interface
- Language toggle (English/Hindi)
- Cart icon with item count in navbar
- Clean and farmer-friendly interface

## Technology Stack

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **React Router**: Navigation
- **PapaParse**: CSV parsing for crop data

## Project Structure

```
agriculture/
├── public/
│   └── crop_data.csv          # Crop database
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Footer.jsx         # Footer component
│   │   ├── Logo.jsx           # Logo component
│   │   ├── WeatherCard.jsx    # Weather display card
│   │   ├── CropsInfoCard.jsx  # Crops information card
│   │   ├── PredictionCard.jsx # Prediction feature card
│   │   ├── FertilizersCard.jsx # Fertilizers showcase
│   │   ├── ScrollingLinks.jsx # Scrolling links section
│   │   ├── ResultCard.jsx     # Prediction results display
│   │   ├── PesticideCard.jsx  # Pesticide product card
│   │   └── FertilizerCard.jsx # Fertilizer product card
│   ├── pages/
│   │   ├── Home.jsx           # Home page
│   │   ├── About.jsx          # About page
│   │   ├── Contact.jsx        # Contact page
│   │   ├── PredictionForm.jsx # Crop prediction form
│   │   ├── PesticideStore.jsx # Pesticide store page
│   │   ├── FertilizerStore.jsx # Fertilizer store page
│   │   └── Cart.jsx           # Shopping cart page
│   ├── context/
│   │   └── CartContext.jsx     # Cart state management
│   ├── utils/
│   │   ├── WeatherAPI.js       # Weather API integration
│   │   └── CropModel.js        # Crop prediction logic
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Crop Data

The crop prediction system uses a CSV file (`public/crop_data.csv`) containing crop information including:
- Temperature ranges
- Rainfall requirements
- Soil moisture preferences
- Seasonal information

You can modify this CSV file to add more crops or update existing data.

## Weather API

Currently, the weather API uses mock data. To use a real weather API:

1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Update `src/utils/WeatherAPI.js` with your API key
3. Uncomment the fetch code and remove mock data

## Features in Detail

### Crop Prediction Algorithm
The prediction system evaluates crops based on:
- Temperature compatibility
- Rainfall requirements (dynamically adapts to real-time data)
- Soil moisture levels
- Seasonal suitability
- Crop rotation considerations

### Shopping Cart
- Persistent storage using localStorage
- Real-time cart count in navbar
- Quantity management
- Price calculation
- Item removal

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Vistavolt Web Designing Website. All Rights Reserved.

## Contributing

This is a demonstration project. Feel free to fork and modify for your needs.




