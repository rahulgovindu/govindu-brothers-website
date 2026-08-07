import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import ErrorBoundary from './components/ErrorBoundary';
import ConsentBanner from './components/ConsentBanner';
import ScrollToTop from './components/ScrollToTop';

// Lazy load components
const Home = lazy(() => import('./components/Home'))
const About = lazy(() => import('./components/About'))
const Products = lazy(() => import('./components/Products'))
const Contact = lazy(() => import('./components/Contact'))
const Certifications = lazy(() => import('./components/Certifications'))
const Career = lazy(() => import('./components/Career'))
const Blog = lazy(() => import('./components/Blog'))
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'))
const RedChilli = lazy(() => import('./components/RedChilli'))
const BasmatiRice = lazy(() => import('./components/BasmatiRice'))
const ParboiledRice = lazy(() => import('./components/ParboiledRice'))
const ChilliPowder = lazy(() => import('./components/ChilliPowder'))
const ExportMarkets = lazy(() => import('./components/ExportMarkets'))
const BasmatiRiceAr = lazy(() => import('./components/BasmatiRiceAr'))
const ParboiledRiceAr = lazy(() => import('./components/ParboiledRiceAr'))
const ParboiledRiceFr = lazy(() => import('./components/ParboiledRiceFr'))
const NotFound = lazy(() => import('./components/NotFound'))
const TermsOfService = lazy(() => import('./components/TermsOfService'))
const BlogPost = lazy(() => import('./components/BlogPost'))

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin"></div>
  </div>
)

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-brand-green focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-grow pt-20">
          <Suspense fallback={<LoadingSpinner />}>
            <ErrorBoundary>
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/red-chilli" element={<RedChilli />} />
              <Route path="/basmati-rice" element={<BasmatiRice />} />
              <Route path="/parboiled-rice" element={<ParboiledRice />} />
              <Route path="/chilli-powder" element={<ChilliPowder />} />
              <Route path="/export-markets" element={<ExportMarkets />} />
              <Route path="/ar/basmati-rice" element={<BasmatiRiceAr />} />
              <Route path="/ar/parboiled-rice" element={<ParboiledRiceAr />} />
              <Route path="/fr/parboiled-rice" element={<ParboiledRiceFr />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/career" element={<Career />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTopButton />
        <ConsentBanner />
      </div>
    </Router>
  )
}

export default App


