import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import logo from '../assets/GB-Logo-Final-1.jpg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Red Chilli', href: '/red-chilli' },
    { name: 'Mango', href: '/mango' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Career', href: '/career' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src={logo}
                alt="Govindu Brothers Enterprises"
                className="h-10 w-10 rounded-full object-cover"
                width="40"
                height="40"
              />
              <div className="flex flex-col">
                <span className="navbar-brand text-lg font-bold">
                  Govindu Brothers Enterprises
                </span>
                <span className="text-xs text-gray-600 hidden sm:block">
                  Empowering Farmers | Enabling Global Trade
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-2.5 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.href)
                  ? 'text-brand-green bg-green-50'
                  : 'text-gray-700 hover:text-brand-green hover:bg-green-50'
                  }`}
              >
                {item.name}
              </Link>
            ))}
            {/* Primary conversion CTA */}
            <Button asChild className="bg-brand-green hover:bg-green-700 text-white ml-2">
              <Link to="/contact#enquiry">Get a Quote</Link>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(item.href)
                    ? 'text-brand-green bg-green-50'
                    : 'text-gray-700 hover:text-brand-green hover:bg-green-50'
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild className="w-full bg-brand-green hover:bg-green-700 text-white mt-2">
                <Link to="/contact#enquiry" onClick={() => setIsMenuOpen(false)}>
                  Get a Quote
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
