import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Award, Shield, CheckCircle, FileText } from 'lucide-react'
import SEO from './SEO'

// Import certification images
import apedaRcmc from '../assets/APEDA_RCMC.webp'
import fssaiLicense from '../assets/FSSAI_License.webp'
import gst from '../assets/GST.webp'
import iec from '../assets/IEC.webp'
import msme from '../assets/MSME.webp'

const Certifications = () => {
  const certifications = [
    {
      id: 'apeda-rcmc',
      title: 'APEDA Registration-cum-Membership Certificate',
      description: 'Authorized by Agricultural and Processed Food Products Export Development Authority for export of agricultural products',
      image: apedaRcmc,
      authority: 'APEDA',
      registrationNumber: 'RCMC/APEDA/1947/2025-2026',
      validUpto: '20/07/2030',
      category: 'Export Authorization',
      icon: <Award className="h-6 w-6" />
    },
    {
      id: 'fssai-license',
      title: 'FSSAI License',
      description: 'Food Safety and Standards Authority of India license for food business operations',
      image: fssaiLicense,
      authority: 'FSSAI',
      registrationNumber: '13625999000512',
      validUpto: '21/07/2026',
      category: 'Food Safety',
      icon: <Shield className="h-6 w-6" />
    },
    {
      id: 'gst-certificate',
      title: 'GST Registration Certificate',
      description: 'Goods and Services Tax registration for business operations in India',
      image: gst,
      authority: 'Government of India',
      registrationNumber: '36ABCFG6280D1ZJ',
      validUpto: 'Not Applicable',
      category: 'Tax Registration',
      icon: <FileText className="h-6 w-6" />
    },
    {
      id: 'iec-certificate',
      title: 'Import Export Code (IEC)',
      description: 'Mandatory registration for import and export business operations',
      image: iec,
      authority: 'DGFT',
      registrationNumber: 'ABCFG6280D',
      validUpto: 'Permanent',
      category: 'Import Export',
      icon: <CheckCircle className="h-6 w-6" />
    },
    {
      id: 'msme-certificate',
      title: 'MSME Registration Certificate',
      description: 'Micro, Small and Medium Enterprises registration for business benefits',
      image: msme,
      authority: 'Ministry of MSME',
      registrationNumber: 'UDYAM-TS-31-0036072',
      validUpto: 'Permanent',
      category: 'MSME Registration',
      icon: <Award className="h-6 w-6" />
    }
  ]

  const getCategoryColor = (category) => {
    const colors = {
      'Export Authorization': 'bg-green-100 text-green-800',
      'Food Safety': 'bg-blue-100 text-blue-800',
      'Tax Registration': 'bg-purple-100 text-purple-800',
      'Import Export': 'bg-orange-100 text-orange-800',
      'MSME Registration': 'bg-indigo-100 text-indigo-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen py-16">
      <SEO
        title="Certifications & Compliance"
        description="Govindu Brothers Enterprises holds all necessary certifications including APEDA, FSSAI, GST, IEC, and MSME, ensuring full compliance with international export standards."
        keywords="Govindu Brothers certifications, APEDA registered exporter, FSSAI license, IEC code India, agricultural export compliance, quality assurance"
        url="/certifications"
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
            "name": "Certifications",
            "item": "https://govindubrothers.com/certifications"
          }]
        })}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Our Certifications
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Govindu Brothers Enterprises holds all necessary certifications and registrations
            to ensure compliance with national and international standards for agricultural
            export business operations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {certifications.map((cert) => (
            <Card key={cert.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                {/* Certificate Image */}
                <div className="relative">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                    className="w-full h-64 md:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={getCategoryColor(cert.category)}>
                      {cert.category}
                    </Badge>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <CardHeader className="p-0 mb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-brand-green">
                          {cert.icon}
                        </div>
                        <CardTitle className="text-lg text-brand-green">
                          {cert.title}
                        </CardTitle>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {cert.description}
                      </p>
                    </CardHeader>

                    <CardContent className="p-0 space-y-3">
                      <div className="grid grid-cols-1 gap-2 text-sm">
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Authority:</span>
                          <span className="text-gray-600">{cert.authority}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Registration No:</span>
                          <span className="text-gray-600 text-right">{cert.registrationNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Valid Upto:</span>
                          <span className="text-gray-600">{cert.validUpto}</span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Compliance Statement */}
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Commitment to Compliance
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Our comprehensive certifications demonstrate our unwavering commitment to quality,
              safety, and regulatory compliance. We maintain the highest standards in all our
              operations to ensure that our products meet international quality requirements
              and our business practices adhere to all applicable laws and regulations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="bg-brand-green text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Quality Assurance</h3>
                <p className="text-gray-600 text-sm">
                  Certified processes ensuring product quality and safety standards
                </p>
              </div>
              <div className="text-center">
                <div className="bg-brand-green text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Regulatory Compliance</h3>
                <p className="text-gray-600 text-sm">
                  Full compliance with national and international trade regulations
                </p>
              </div>
              <div className="text-center">
                <div className="bg-brand-green text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Industry Recognition</h3>
                <p className="text-gray-600 text-sm">
                  Recognized by leading authorities in agricultural export sector
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certifications

