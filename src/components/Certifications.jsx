import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Award, Shield, CheckCircle, FileText } from 'lucide-react'
import SEO from './SEO'
import { breadcrumb, credentials, faqPage, ORG_ID, SITE_URL } from '../utils/schemas'

// Mirrors the visible FAQ section further down the page.
const certFaqs = [
  {
    question: 'Is Govindu Brothers Enterprises an APEDA-registered exporter?',
    answer:
      'Yes. Govindu Brothers Enterprises holds APEDA Registration-cum-Membership Certificate RCMC/APEDA/1947/2025-2026, issued by the Agricultural and Processed Food Products Export Development Authority and valid until 20 July 2030.',
  },
  {
    question: 'What is your FSSAI licence number?',
    answer:
      'Our FSSAI licence number is 13625999000512, issued by the Food Safety and Standards Authority of India and valid until 21 July 2026.',
  },
  {
    question: 'What is your Import Export Code (IEC)?',
    answer:
      'Our Import Export Code, issued by the Directorate General of Foreign Trade, is ABCFG6280D. It is a permanent registration.',
  },
  {
    question: 'What is your GST number?',
    answer:
      'Our GSTIN is 36ABCFG6280D1ZJ, registered in Telangana, India.',
  },
  {
    question: 'Can you provide certificates for a shipment?',
    answer:
      'Yes. Alongside these company registrations we provide per-shipment documentation including phytosanitary certificates, certificates of origin, certificates of analysis and third-party lab reports. Pre-shipment inspection can be arranged at the load port where the buyer or destination requires it.',
  },
]

// Import certification images
import apedaRcmc from '../assets/APEDA_RCMC.webp'
import fssaiLicense from '../assets/FSSAI_License.webp'
import gst from '../assets/GST.webp'
import iec from '../assets/IEC.webp'
import msme from '../assets/MSME.webp'

// Registration numbers and validity live in src/utils/schemas.js so the page,
// the Organization's hasCredential list and llms.txt can never disagree.
// This map only supplies the presentation bits.
const presentation = {
  'apeda-rcmc': { image: apedaRcmc, icon: <Award className="h-6 w-6" /> },
  'fssai-license': { image: fssaiLicense, icon: <Shield className="h-6 w-6" /> },
  'gst-certificate': { image: gst, icon: <FileText className="h-6 w-6" /> },
  'iec-certificate': { image: iec, icon: <CheckCircle className="h-6 w-6" /> },
  'msme-certificate': { image: msme, icon: <Award className="h-6 w-6" /> },
}

const Certifications = () => {
  const certifications = credentials.map((c) => ({ ...c, ...presentation[c.id] }))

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
        title="Export Certifications — APEDA, FSSAI, IEC, GST & MSME"
        description="Govindu Brothers Enterprises holds APEDA RCMC/APEDA/1947/2025-2026, FSSAI licence 13625999000512, Import Export Code ABCFG6280D, GSTIN 36ABCFG6280D1ZJ and Udyam registration UDYAM-TS-31-0036072. Registration numbers published in full."
        keywords="Govindu Brothers certifications, APEDA registered exporter, APEDA RCMC number, FSSAI license number, IEC code India, agricultural export compliance, Udyam registration exporter"
        url="/certifications"
      />

      {/* Each licence as an EducationalOccupationalCredential tied to the issuing
          authority. Publishing verifiable registration numbers in machine-readable
          form is the strongest trust signal an exporter can give a search or
          answer engine. */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/certifications#credentials`,
          "name": "Regulatory registrations and licences",
          "numberOfItems": credentials.length,
          "itemListElement": credentials.map((c, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "item": {
              "@type": "EducationalOccupationalCredential",
              "@id": `${SITE_URL}/certifications#${c.id}`,
              "name": c.title,
              "description": c.description,
              "credentialCategory": c.category,
              "identifier": c.registrationNumber,
              "url": `${SITE_URL}/certifications`,
              "about": { "@id": ORG_ID },
              "recognizedBy": {
                "@type": "GovernmentOrganization",
                "name": c.authorityFullName,
                "alternateName": c.authority
              }
            }
          }))
        })}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(faqPage(certFaqs, '/certifications'))}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(breadcrumb([{ name: 'Certifications', path: '/certifications' }]))}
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

        {/* FAQ — must stay visible: the FAQPage schema above mirrors it */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-brand-green mb-6 text-center">
            Compliance FAQs
          </h2>
          <div className="space-y-4">
            {certFaqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certifications

