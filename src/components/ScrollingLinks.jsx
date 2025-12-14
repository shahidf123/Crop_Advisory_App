const ScrollingLinks = () => {
  const links = [
    { name: 'Mandi Rates', icon: '📊', href: '#' },
    { name: 'Fasal Rates', icon: '💰', href: '#' },
    { name: 'Urea Calculator', icon: '🧮', href: '#' },
    { name: 'Govt Schemes', icon: '🏛️', href: '#' },
    { name: 'Weather Alerts', icon: '🌦️', href: '#' },
    { name: 'Soil Health Card', icon: '🌱', href: '#' },
    { name: 'Crop Insurance', icon: '🛡️', href: '#' },
    { name: 'Market Prices', icon: '📈', href: '#' },
    { name: 'Farming Tips', icon: '💡', href: '#' },
    { name: 'Expert Advice', icon: '👨‍🌾', href: '#' },
  ]

  return (
    <div className="bg-gray-100 py-8 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Quick Access Links</h2>
        <div className="flex space-x-4 animate-scroll">
          {[...links, ...links].map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="flex-shrink-0 bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition min-w-[150px] text-center"
            >
              <div className="text-3xl mb-2">{link.icon}</div>
              <div className="text-sm font-semibold text-gray-800">{link.name}</div>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

export default ScrollingLinks




