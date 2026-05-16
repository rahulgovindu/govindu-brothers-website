import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MapPin, Phone, Mail, Clock, Send, Building, User, Globe, CheckCircle, AlertCircle } from 'lucide-react'
import SEO from './SEO'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    phone: '',
    subject: '',
    message: '',
    company_website: '' // honeypot — must stay empty for real users
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', or null
  const loadedAtRef = React.useRef(Date.now())

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSelectChange = (value, name) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Send form data to PHP backend (with spam-trap metadata)
      const response = await fetch('/contact_form_handler.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          form_loaded_seconds: Math.round((Date.now() - loadedAtRef.current) / 1000)
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSubmitStatus('success')
        // Reset form on success
        setFormData({
          name: '',
          email: '',
          country: '',
          phone: '',
          subject: '',
          message: '',
          company_website: ''
        })
      } else {
        setSubmitStatus('error')
        console.error('Form submission error:', result.error)
      }
    } catch (error) {
      setSubmitStatus('error')
      console.error('Network error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France',
    'Netherlands', 'Belgium', 'Italy', 'Spain', 'UAE', 'Saudi Arabia', 'Qatar',
    'Kuwait', 'Oman', 'Bahrain', 'Singapore', 'Malaysia', 'Japan', 'South Korea',
    'India', 'Other'
  ]

  const subjects = [
    'Product Inquiry',
    'Export Requirements',
    'Quality Specifications',
    'Pricing Information',
    'Partnership Opportunities',
    'Bulk Orders',
    'Certification Queries',
    'General Information',
    'Other'
  ]

  const faqs = [
    {
      question: "How can I request a quote for bulk orders?",
      answer: "You can request a quote by filling out the enquiry form on this page or by emailing us directly at info@govindubrothers.com with your product requirements and quantity."
    },
    {
      question: "Which countries do you currently export to?",
      answer: "We export to major markets including the USA, UK, Europe, UAE, and Southeast Asia. We are compliant with international export regulations for these regions."
    },
    {
      question: "What is your typical response time for enquiries?",
      answer: "We strive to respond to all valid business enquiries within 24-48 hours during business days."
    }
  ]

  // Prefill the form from query params (e.g. a "Request a Quote" click on a
  // product card) and scroll to the enquiry section when linked with #enquiry.
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get('product');
    const subjectParam = params.get('subject');
    if (product || subjectParam) {
      setFormData(prev => ({
        ...prev,
        subject: subjectParam && subjects.includes(subjectParam) ? subjectParam : prev.subject,
        message: product
          ? `I would like to request an export quote for: ${product}.\n\nQuantity required:\nDestination country/port:\nPackaging preference:\nAdditional details:`
          : prev.message,
      }));
    }
    if (window.location.hash === '#enquiry') {
      const element = document.getElementById('enquiry');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen py-16">
      <SEO
        title="Contact Us"
        description="Get in touch with Govindu Brothers Enterprises for your agricultural export needs. Contact information for our Hyderabad and Warangal offices."
        keywords="Contact Govindu Brothers, export enquiry, agricultural trade contact, bulk order quote, Hyderabad export company address"
        url="/contact"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://govindubrothers.com"
          }, {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact",
            "item": "https://govindubrothers.com/contact"
          }]
        })}
      </script>

      {/* FAQ Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with us for all your agricultural export needs.
            We're here to help you with product inquiries, export requirements, and business partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-brand-green mb-6">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-8">
                We're committed to providing excellent customer service and building
                long-term partnerships. Reach out to us through any of the following channels.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              {/* Registered Office */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-brand-green">
                    <Building className="h-6 w-6" />
                    Registered Office
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-brand-green mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Address</p>
                        <p className="text-gray-600">
                          11-23-2142/1, Ekashila Nagar<br />
                          Deshaipet Road, Warangal<br />
                          Telangana - 506002, India
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-brand-green" />
                      <div>
                        <p className="font-medium text-gray-900">Phone</p>
                        <p className="text-gray-600">+91 93461 56892</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-brand-green" />
                      <div>
                        <p className="font-medium text-gray-900">Email</p>
                        <p className="text-gray-600">info@govindubrothers.com</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Corporate Office */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-brand-green">
                    <Building className="h-6 w-6" />
                    Office Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-brand-green mt-1" />
                      <div>
                        <p className="font-medium text-gray-900">Address</p>
                        <p className="text-gray-600">
                          2-17-39, #202<br />
                          Bank Colony, Near Kanaka Durga Temple<br />
                          Uppal, Hyderabad - 500039<br />
                          Telangana, India
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-brand-green" />
                      <div>
                        <p className="font-medium text-gray-900">Phone</p>
                        <p className="text-gray-600">+91 93461 56892</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-brand-green" />
                      <div>
                        <p className="font-medium text-gray-900">Email</p>
                        <p className="text-gray-600">office@govindubrothers.com</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-brand-green">
                    <Clock className="h-6 w-6" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">Monday - Friday</span>
                      <span className="text-gray-600">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">Saturday</span>
                      <span className="text-gray-600">9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">Sunday</span>
                      <span className="text-gray-600">Closed</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-3">
                      * All times are in Indian Standard Time (IST)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry">
            <Card className="shadow-lg">
              <CardHeader>

                <CardTitle className="flex items-center gap-3 text-brand-green text-2xl">
                  <Send className="h-6 w-6" />
                  Send Us An Enquiry
                </CardTitle>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent>
                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-green-800 font-medium">Thank you for your enquiry!</p>
                      <p className="text-green-700 text-sm">We will get back to you soon.</p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="text-red-800 font-medium">Something went wrong</p>
                      <p className="text-red-700 text-sm">Please try again or contact us directly.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot — hidden from users; bots tend to fill it */}
                  <input
                    type="text"
                    name="company_website"
                    value={formData.company_website}
                    onChange={handleInputChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="form-input"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        required
                        className="form-input"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="country" className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Country *
                      </Label>
                      <Select
                        onValueChange={(value) => handleSelectChange(value, 'country')}
                        required
                        disabled={isSubmitting}
                        value={formData.country}
                      >
                        <SelectTrigger className="form-input">
                          <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        required
                        className="form-input"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Subject *
                    </Label>
                    <Select
                      onValueChange={(value) => handleSelectChange(value, 'subject')}
                      required
                      disabled={isSubmitting}
                      value={formData.subject}
                    >
                      <SelectTrigger className="form-input">
                        <SelectValue placeholder="Select enquiry subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please provide details about your enquiry, including product requirements, quantities, and any specific questions..."
                      rows={6}
                      required
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-green hover:bg-green-700 text-white py-3"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="loading-spinner w-4 h-4"></div>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Enquiry
                      </div>
                    )}
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact FAQ */}
        <div className="mt-16 bg-white">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
              Common Questions
            </h2>
          </div>
          <div className="space-y-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-brand-green mb-4">
            Ready to Start Your Export Journey?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Join hundreds of satisfied customers who trust Govindu Brothers Enterprises
            for their agricultural export needs. Contact us today to discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-brand-green hover:bg-green-700 text-white"
              onClick={() => window.location.href = 'tel:+919346156892'}
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </Button>
            <Button
              variant="outline"
              className="border-brand-green text-brand-green hover:bg-green-50"
              onClick={() => window.location.href = 'mailto:info@govindubrothers.com'}
            >
              <Mail className="mr-2 h-4 w-4" />
              Email Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact

