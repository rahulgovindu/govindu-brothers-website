import React from 'react'
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Facebook',
      icon: <Facebook className="h-5 w-5" />,
      url: 'https://www.facebook.com/profile.php?id=61567005898127',
      color: 'hover:text-blue-600'
    },
    {
      name: 'X (Twitter)',
      icon: <Twitter className="h-5 w-5" />,
      url: 'https://x.com/GovinduBrothers',
      color: 'hover:text-blue-400'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="h-5 w-5" />,
      url: 'https://www.linkedin.com/company/govindu-brothers-enterprises',
      color: 'hover:text-blue-700'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="h-5 w-5" />,
      url: 'https://www.instagram.com/govindubrothersenterprises/',
      color: 'hover:text-pink-600'
    },
    {
      name: 'YouTube',
      icon: <Youtube className="h-5 w-5" />,
      url: 'https://www.youtube.com/@GovinduBrothersEnterprises',
      color: 'hover:text-red-600'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Export Markets', href: '/export-markets' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Contact', href: '/contact' }
  ]

  const productCategories = [
    { name: 'Basmati Rice', href: '/basmati-rice' },
    { name: 'Parboiled Rice', href: '/parboiled-rice' },
    { name: 'Red Chillies', href: '/red-chilli' },
    { name: 'Chilli Powder', href: '/chilli-powder' },
    { name: 'Fresh Fruits', href: '/products#fruits' },
    { name: 'Spices & Pulses', href: '/products#spices' }
  ]

  const companyLinks = [
    { name: 'Career', href: '/career' },
    { name: 'Blog', href: '/blog' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Certifications', href: '/certifications' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Information */}
          <div className="lg:col-span-1">
            <h3 className="text-brand-green text-2xl font-bold mb-4">
              Govindu Brothers Enterprises
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering Farmers | Enabling Global Trade
            </p>
            <p className="text-gray-400 text-sm mb-6">
              Leading agricultural export company committed to delivering premium quality
              products from India's finest farms to global markets.
            </p>

            {/* Social Media Links */}
            <div>
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 transition-colors ${social.color}`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-green transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2">
              {productCategories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-gray-400 hover:text-brand-green transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-green mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    11-23-2142/1, Ekashila Nagar<br />
                    Deshaipet Road, Warangal<br />
                    Telangana - 506002, India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-brand-green flex-shrink-0" />
                <a
                  href="tel:+919346156892"
                  className="text-gray-300 hover:text-brand-green transition-colors"
                >
                  +91 93461 56892
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-green flex-shrink-0" />
                <a
                  href="mailto:info@govindubrothers.com"
                  className="text-gray-300 hover:text-brand-green transition-colors"
                >
                  info@govindubrothers.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Company Links */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {companyLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-brand-green transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>
                © {currentYear} Govindu Brothers Enterprises. All rights reserved.
              </p>
            </div>
            <div className="text-gray-400 text-sm">
              <p>
                Designed with ❤️ for sustainable agriculture by <a href="https://www.rosemediahouse.in" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">Rose Media House</a>
              </p>
            </div>
          </div>
        </div>

        {/* Certifications Footer */}
        <div className="border-t border-gray-800 mt-6 pt-6">
          <div className="text-center">
            <p className="text-gray-400 text-xs mb-2">
              Certified by APEDA | FSSAI Licensed | GST Registered | IEC Holder | MSME Registered
            </p>
            <p className="text-gray-500 text-xs">
              Committed to quality, safety, and sustainable agricultural practices
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

