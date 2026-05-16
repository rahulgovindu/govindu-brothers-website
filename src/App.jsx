import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import { organizationSchema, websiteSchema, localBusinessSchema } from './utils/schemas';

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
const Mango = lazy(() => import('./components/Mango'))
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
      <Helmet>
        {/* Site-wide structured data — present on every page */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pt-20">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/red-chilli" element={<RedChilli />} />
              <Route path="/mango" element={<Mango />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/career" element={<Career />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTopButton />
      </div>
    </Router>
  )
}

export default App


