const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">About Us</h1>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              AgriPredict is dedicated to empowering farmers with cutting-edge technology and 
              data-driven insights. We aim to revolutionize agriculture by providing accurate 
              crop predictions, real-time weather information, and easy access to quality 
              agricultural supplies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">What We Offer</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>AI-powered crop prediction based on location, weather, and soil conditions</li>
              <li>Real-time weather updates and alerts</li>
              <li>Comprehensive marketplace for pesticides and fertilizers</li>
              <li>Access to government schemes and agricultural resources</li>
              <li>Mandi rates and market information</li>
              <li>Soil health card services</li>
              <li>Crop insurance information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Technology</h2>
            <p className="text-gray-600 leading-relaxed">
              We use advanced machine learning algorithms combined with real-time weather data 
              and historical crop patterns to provide accurate predictions. Our system adapts 
              dynamically to changing weather conditions, ensuring farmers get the most relevant 
              recommendations for their specific location and time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Contact Information</h2>
            <p className="text-gray-600 leading-relaxed">
              For any queries or support, please reach out to us through our contact page. 
              We're here to help farmers succeed and grow.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About




