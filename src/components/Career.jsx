import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Briefcase, TrendingUp, Heart, Mail, Phone, Globe, ShieldCheck, Network, CircleDollarSign, Cpu, Megaphone } from 'lucide-react'
import SEO from './SEO'

const Career = () => {
  const benefits = [
    {
      icon: <TrendingUp className="h-8 w-8 text-brand-green" />,
      title: 'Growth Opportunities',
      description: 'Accelerate your career with diverse learning opportunities and professional development programs'
    },
    {
      icon: <Users className="h-8 w-8 text-brand-green" />,
      title: 'Collaborative Environment',
      description: 'Work with passionate professionals in a supportive and inclusive workplace culture'
    },
    {
      icon: <Briefcase className="h-8 w-8 text-brand-green" />,
      title: 'Meaningful Work',
      description: 'Contribute to empowering farmers and enabling global trade in agricultural products'
    },
    {
      icon: <Heart className="h-8 w-8 text-brand-green" />,
      title: 'Work-Life Balance',
      description: 'Enjoy flexible working arrangements and comprehensive employee benefits'
    }
  ]

  const departments = [
    { name: 'Export Operations', icon: <Globe className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Quality Assurance', icon: <ShieldCheck className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Supply Chain Management', icon: <Network className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Business Development', icon: <TrendingUp className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Finance & Accounts', icon: <CircleDollarSign className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Human Resources', icon: <Users className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Information Technology', icon: <Cpu className="h-8 w-8 text-brand-green mb-3" /> },
    { name: 'Marketing & Communications', icon: <Megaphone className="h-8 w-8 text-brand-green mb-3" /> }
  ]

  return (
    <div className="min-h-screen py-16">
      <SEO
        title="Careers | Join Our Team"
        description="Join Govindu Brothers Enterprises and build a rewarding career in the agricultural export industry. We offer growth, collaboration, and meaningful work."
        keywords="Govindu Brothers careers, agricultural export jobs, jobs in Hyderabad export company, career opportunities, join our team"
        url="/career"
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
            "name": "Careers",
            "item": "https://govindubrothers.com/career"
          }]
        })}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Join Our Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of our mission to empower farmers and enable global trade.
            Build your career with a company that values innovation, integrity, and impact.
          </p>
        </div>

        {/* Recruitment Status */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mb-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="bg-brand-green text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Users className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-brand-green mb-4">
              We Are Recruiting Soon!
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Govindu Brothers Enterprises is expanding our team to support our growing
              operations and global reach. We are looking for talented individuals who
              share our passion for agricultural excellence and sustainable trade practices.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Stay Updated on Career Opportunities
              </h3>
              <p className="text-gray-600 mb-4">
                Visit this page regularly for updates on new job openings and recruitment announcements.
              </p>
              <Button
                className="bg-brand-green hover:bg-green-700 text-white"
                onClick={() => window.location.href = 'mailto:careers@govindubrothers.com'}
              >
                <Mail className="mr-2 h-4 w-4" />
                Express Interest
              </Button>
            </div>
          </div>
        </div>

        {/* Why Join Us */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brand-green mb-4">
              Why Join Govindu Brothers Enterprises?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer more than just a job – we provide a platform for professional
              growth and the opportunity to make a meaningful impact in the agricultural sector.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Departments */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brand-green mb-4">
              Departments & Functions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We have opportunities across various departments and functions,
              from operations to technology, offering diverse career paths.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {departments.map((department, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border border-gray-100">
                <CardContent className="pt-2 flex flex-col items-center justify-center h-full">
                  {department.icon}
                  <h3 className="font-semibold text-gray-900">{department.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Interested in joining our team? We'd love to hear from you!
              Send us your resume and a cover letter expressing your interest.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2 flex items-center justify-center space-x-3">
                <Mail className="h-5 w-5 text-brand-green" />
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">careers@govindubrothers.com</p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-600">
                We are an equal opportunity employer committed to diversity and inclusion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Career

