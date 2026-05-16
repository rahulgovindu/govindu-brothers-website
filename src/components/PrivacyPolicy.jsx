import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Lock, Users, Mail, Phone } from 'lucide-react'
import SEO from './SEO'

const PrivacyPolicy = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: <Eye className="h-6 w-6" />,
      content: [
        'Personal Information: We may collect personal information such as your name, email address, phone number, company name, and address when you voluntarily provide it to us through our website forms, email communications, or business interactions.',
        'Business Information: We collect information about your business needs, product requirements, and trade preferences to better serve your requirements.',
        'Technical Information: We automatically collect certain technical information when you visit our website, including your IP address, browser type, operating system, and pages visited.',
        'Communication Records: We maintain records of our communications with you, including emails, phone calls, and meeting notes for business purposes.'
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: <Users className="h-6 w-6" />,
      content: [
        'Business Operations: To process your inquiries, provide product information, and facilitate business transactions.',
        'Customer Service: To respond to your questions, provide customer support, and maintain business relationships.',
        'Marketing Communications: To send you information about our products, services, and industry updates (with your consent).',
        'Legal Compliance: To comply with applicable laws, regulations, and legal processes.',
        'Business Improvement: To analyze and improve our services, website functionality, and customer experience.'
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing and Disclosure',
      icon: <Shield className="h-6 w-6" />,
      content: [
        'We do not sell, trade, or rent your personal information to third parties.',
        'We may share your information with trusted business partners and service providers who assist us in operating our business, subject to confidentiality agreements.',
        'We may disclose your information when required by law, court order, or government regulation.',
        'In the event of a business merger, acquisition, or sale, your information may be transferred as part of the business assets.'
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: <Lock className="h-6 w-6" />,
      content: [
        'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.',
        'We use secure communication channels and encryption technologies where appropriate.',
        'Access to personal information is restricted to authorized personnel who need the information to perform their job functions.',
        'We regularly review and update our security practices to ensure the protection of your information.'
      ]
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      icon: <Shield className="h-6 w-6" />,
      content: [
        'We retain your personal information for as long as necessary to fulfill the purposes for which it was collected.',
        'Business records are maintained in accordance with applicable legal and regulatory requirements.',
        'When information is no longer needed, we securely delete or anonymize it.',
        'You may request deletion of your personal information, subject to legal and business requirements.'
      ]
    },
    {
      id: 'your-rights',
      title: 'Your Rights',
      icon: <Users className="h-6 w-6" />,
      content: [
        'Access: You have the right to request access to the personal information we hold about you.',
        'Correction: You may request correction of inaccurate or incomplete personal information.',
        'Deletion: You may request deletion of your personal information, subject to legal requirements.',
        'Objection: You may object to certain processing of your personal information.',
        'Portability: You may request a copy of your personal information in a structured, machine-readable format.'
      ]
    },
    {
      id: 'cookies',
      title: 'Cookies and Tracking Technologies',
      icon: <Eye className="h-6 w-6" />,
      content: [
        'Our website may use cookies and similar tracking technologies to enhance your browsing experience.',
        'Cookies help us understand how you use our website and improve its functionality.',
        'You can control cookie settings through your browser preferences.',
        'Some features of our website may not function properly if cookies are disabled.'
      ]
    },
    {
      id: 'third-party-links',
      title: 'Third-Party Links',
      icon: <Shield className="h-6 w-6" />,
      content: [
        'Our website may contain links to third-party websites for your convenience.',
        'We are not responsible for the privacy practices or content of these external sites.',
        'We encourage you to review the privacy policies of any third-party websites you visit.',
        'This privacy policy applies only to information collected by Govindu Brothers Enterprises.'
      ]
    },
    {
      id: 'policy-updates',
      title: 'Policy Updates',
      icon: <Shield className="h-6 w-6" />,
      content: [
        'We may update this privacy policy from time to time to reflect changes in our practices or legal requirements.',
        'Updated policies will be posted on our website with the effective date.',
        'We encourage you to review this policy periodically to stay informed about how we protect your information.',
        'Continued use of our services after policy updates constitutes acceptance of the revised terms.'
      ]
    }
  ]

  return (
    <div className="min-h-screen py-16">
      <SEO
        title="Privacy Policy"
        description="Govindu Brothers Enterprises Privacy Policy. Read about how we collect, use, and protect your personal information and your rights regarding your data."
        keywords="privacy policy, data protection, personal information, GDPR, cookie policy, Govindu Brothers privacy"
        url="/privacy-policy"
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
            "name": "Privacy Policy",
            "item": "https://govindubrothers.com/privacy-policy"
          }]
        })}
      </script>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At Govindu Brothers Enterprises, we are committed to protecting your privacy
            and ensuring the security of your personal information. This privacy policy
            explains how we collect, use, and safeguard your information.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            <p>Last Updated: January 2025</p>
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mb-12">
          <div className="text-center">
            <div className="bg-brand-green text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Our Commitment to Privacy
            </h2>
            <p className="text-lg text-gray-700">
              Govindu Brothers Enterprises ("we," "our," or "us") respects your privacy and is
              committed to protecting your personal information. This privacy policy describes
              our practices regarding the collection, use, and disclosure of information we
              receive from users of our website and business services.
            </p>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <Card key={section.id} className="overflow-hidden">
              <CardHeader className="bg-gray-50">
                <CardTitle className="flex items-center gap-3 text-xl text-brand-green">
                  <div className="text-brand-green">
                    {section.icon}
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx} className="text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Contact Us About Privacy
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              If you have any questions, concerns, or requests regarding this privacy policy
              or our data practices, please contact us using the information below.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="h-5 w-5 text-brand-green" />
                <div className="text-left">
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">privacy@govindubrothers.com</p>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="h-5 w-5 text-brand-green" />
                <div className="text-left">
                  <p className="font-semibold text-gray-900">Phone</p>
                  <p className="text-gray-600">+91 9000000000</p>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                <strong>Postal Address:</strong><br />
                Govindu Brothers Enterprises<br />
                11-23-2142/1, Ekashila Nagar<br />
                Deshaipet Road, Warangal<br />
                Telangana - 506002, India
              </p>
            </div>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            This privacy policy is governed by the laws of India. Any disputes arising from
            this policy will be subject to the jurisdiction of the courts in Warangal, Telangana.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy

