import React, { useState, useEffect } from 'react'

const ImageSlider = () => {
  const slides = [
    {
      image: '/slider-farming.png',
      title: 'Empowering Farmers',
    },
    {
      image: '/slider-spices.png',
      title: 'Rich Indian Spices',
    },
    {
      image: '/slider-shipping.png',
      title: 'Global Logistics',
    },
    {
      image: '/slider-fruits.png',
      title: 'Fresh Fruits',
    },
    {
      image: '/slider-air-freight.png',
      title: 'Fast Delivery',
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [slides.length])

  return (
    // Clean background (dark) to prevent "black screen" if loading delays
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-lg shadow-2xl bg-yellow-500">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              console.error(`Failed to load image: ${slide.image}`);
              e.target.style.display = 'none';
            }}
          />
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 border border-white/50 ${index === currentSlide ? 'bg-white scale-125' : 'bg-transparent hover:bg-white/30'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageSlider
