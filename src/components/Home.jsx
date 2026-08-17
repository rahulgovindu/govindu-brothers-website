import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Globe, Users, Award, Truck, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
// import ImageSlider from './ImageSlider' // Removed
import alphonsoMango from '../assets/alphonso_mango.jpg'
import kesarMango from '../assets/kesar_mango.webp'
import grapes from '../assets/grapes.jpg'
import pomegranate from '../assets/pomegranate.jpg'
import coconut from '../assets/coconut.jpg'
import cavendishBanana from '../assets/cavendish_banana.jpg'

import SEO from './SEO'
import { faqPage, SITE_URL, ORG_ID, WEBSITE_ID } from '../utils/schemas'

const Home = () => {
  const slides = [
    { image: '/slider-farming.webp', title: 'Empowering Farmers' },
    { image: '/slider-spices.webp', title: 'Rich Indian Spices' },
    { image: '/slider-shipping.webp', title: 'Global Logistics' },
    { image: '/slider-fruits.webp', title: 'Fresh Fruits' },
    { image: '/slider-air-freight.webp', title: 'Fast Delivery' }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    // Respect users who prefer reduced motion: no auto-advance
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [slides.length, isPaused])

  const features = [
    {
      icon: <Globe className="h-8 w-8 text-brand-green" />,
      title: 'Global Reach',
      description: 'Exporting quality Indian agricultural products to international markets'
    },
    {
      icon: <Users className="h-8 w-8 text-brand-green" />,
      title: 'Farmer-Centric',
      description: 'Direct procurement from FPOs ensuring fair returns to farmers'
    },
    {
      icon: <Award className="h-8 w-8 text-brand-green" />,
      title: 'Quality Assurance',
      description: 'Strict sourcing and packaging protocols with global compliance'
    },
    {
      icon: <Truck className="h-8 w-8 text-brand-green" />,
      title: 'End-to-End Supply',
      description: 'Complete supply chain management from procurement to shipping'
    }
  ]

  const featuredProducts = [
    {
      name: 'Alphonso Mango',
      image: alphonsoMango,
      description: 'Premium quality Alphonso mangoes with rich aroma and vibrant color'
    },
    {
      name: 'Kesar Mango',
      image: kesarMango,
      description: 'Queen of Mangoes with perfect balance of sweetness and tanginess'
    },
    {
      name: 'Fresh Grapes',
      image: grapes,
      description: 'High-quality grapes in green, red, and black varieties'
    },
    {
      name: 'Pomegranate',
      image: pomegranate,
      description: 'Fresh pomegranates rich in antioxidants and nutrients'
    },
    {
      name: 'Coconut',
      image: coconut,
      description: 'Semi-husked coconuts harvested at perfect maturity'
    },
    {
      name: 'Cavendish Banana',
      image: cavendishBanana,
      description: 'Premium G9 variety bananas from South India plantations'
    }
  ]

  const missionPoints = [
    'To reduce post-harvest wastage through value-driven logistics',
    'Ensure fair returns to farmers and producers',
    'Enhance India\'s global credibility through quality and consistency',
    'Align our practices with Sustainable Development Goals (SDGs)'
  ]

  // Answer-engine oriented: each answer opens with the direct answer and states
  // the specific figure, code or authority, so it can be quoted standalone.
  // Every claim here must match the detail pages — do not add terms we cannot honour.
  const faqs = [
    {
      question: "What does Govindu Brothers Enterprises export?",
      answer: "Govindu Brothers Enterprises exports Indian basmati rice (HS 10063020), parboiled rice (HS 10063010), whole dry red chillies (HS 09042110) and chilli powder (HS 09042211). We also supply fresh fruits, vegetables, pulses and other spices on enquiry."
    },
    {
      question: "Where is Govindu Brothers Enterprises based?",
      answer: "We are based in Warangal, Telangana, India — inside the Telangana chilli belt and close to the Guntur trade. Our registered address is 11-23-2142/1, Ekashila Nagar, Deshaipet Road, Warangal 506002."
    },
    {
      question: "What is your minimum order quantity?",
      answer: "One 20-ft FCL container is our standard minimum. That is roughly 18–20 MT for basmati rice, 12–14 MT for chilli powder and 6–7 MT for whole dry red chillies. Trial and mixed containers can be discussed."
    },
    {
      question: "Which ports do you ship from and on what terms?",
      answer: "We ship from Nhava Sheva (Mumbai), Mundra, Chennai and Kakinada on FOB, CFR or CIF terms. Payment is normally by irrevocable letter of credit at sight, or agreed advance and balance terms for established buyers."
    },
    {
      question: "Which markets do you supply?",
      answer: "We supply the GCC (Saudi Arabia, UAE, Kuwait, Qatar, Oman), West Africa (Benin, Côte d'Ivoire, Togo, Guinea), Sri Lanka, the European Union, the United Kingdom, the United States and Canada."
    },
    {
      question: "Is Govindu Brothers Enterprises a registered exporter?",
      answer: "Yes. We hold APEDA Registration-cum-Membership Certificate RCMC/APEDA/1947/2025-2026, FSSAI licence 13625999000512, Import Export Code ABCFG6280D and Udyam registration UDYAM-TS-31-0036072."
    },
    {
      question: "Do you offer private-label or own-brand packing?",
      answer: "Yes. We pack under the buyer's own brand, including destination-compliant labelling such as Arabic labels with Hijri and Gregorian dates for Gulf markets and French or Portuguese bags for West Africa."
    },
    {
      question: "Do you provide lab testing and pre-shipment inspection?",
      answer: "Yes. We arrange per-batch testing at accredited labs, including pesticide residue testing against EU and UK maximum residue limits, and can arrange pre-shipment inspection at the load port where the buyer or destination requires it."
    }
  ]

  return (
    <div className="min-h-screen">
      <SEO
        title="Indian Rice & Red Chilli Exporter"
        description="APEDA-registered Indian agricultural exporter in Warangal, Telangana. Basmati and parboiled rice, whole dry red chillies and chilli powder shipped to the GCC, West Africa, the EU and North America."
        keywords="Indian agricultural exporter, basmati rice exporter India, parboiled rice supplier, dry red chilli exporter, chilli powder exporter, APEDA registered exporter, Govindu Brothers"
        url="/"
      />

      {/* Preload the LCP hero image so it starts downloading before JS renders it */}
      <Helmet>
        <link rel="preload" as="image" href={slides[0].image} fetchpriority="high" />
      </Helmet>

      {/* Organization / WebSite / Person are injected site-wide from index.html
          (see vite.config.js) — this page only adds what is specific to it. */}

      {/* WebPage node: marks the headline and intro as assistant-readable */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: 'Govindu Brothers Enterprises — Indian Rice & Red Chilli Exporter',
          description:
            'APEDA-registered Indian agricultural exporter supplying basmati and parboiled rice, dry red chillies and chilli powder to global markets.',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': ORG_ID },
          primaryImageOfPage: { '@id': `${SITE_URL}/#logo` },
          inLanguage: 'en',
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.speakable-intro'],
          },
        })}
      </script>

      {/* JSON-LD Schema for FAQs */}
      <script type="application/ld+json">
        {JSON.stringify(faqPage(faqs, '/'))}
      </script>

      {/* Hero Section with Inline Image Slider */}
      <section
        className="relative overflow-hidden"
        style={{ height: '600px', backgroundColor: '#111' }}
        aria-roledescription="carousel"
        aria-label="Highlights of our export business"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0"
            style={{
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: 0
            }}
            aria-hidden={index !== currentSlide}
          >
            <img
              src={slide.image}
              alt={slide.title}
              width="1600"
              height="600"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        ))}

        {/* Text Overlay */}
        <div
          className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
        >
          <div className="text-center text-white px-4 max-w-4xl mx-auto pointer-events-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-brand-green">Empowering Farmers</span>
              <br />
              Enabling Global Trade
            </h1>
            <p className="speakable-intro text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Govindu Brothers Enterprises is an APEDA-registered agricultural exporter
              in Warangal, Telangana, shipping Indian basmati and parboiled rice, dry red
              chillies and chilli powder to buyers worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-brand-green hover:bg-green-700 text-white"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <div className="flex gap-4 mt-4 sm:mt-0 text-sm font-semibold text-white/90">
                <span className="border px-2 py-1 rounded">APEDA Registered</span>
                <span className="border px-2 py-1 rounded">FSSAI Licensed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 z-40">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 border border-white/50 ${index === currentSlide ? 'bg-white scale-125' : 'bg-transparent hover:bg-white/30'
                }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide}
            />
          ))}
          <button
            onClick={() => setIsPaused((p) => !p)}
            className="ml-3 text-white/80 hover:text-white"
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </section>

      {/* Use Cases / Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We bridge the gap between Indian producers and global markets through
              quality, transparency, and sustainable value chains.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our premium selection of fresh fruits, vegetables, and commodities
              sourced from India's finest farms.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={product.image}
                    alt={product.name}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-brand-green text-brand-green hover:bg-green-50"
                  >
                    <Link to="/products">View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (AEO Optimized) */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-8">
              Our Mission
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              {missionPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-green rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg">{point}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <blockquote className="text-2xl md:text-3xl font-semibold text-brand-green italic">
                "We don't just export goods — we export India's quality, resilience, and potential."
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

