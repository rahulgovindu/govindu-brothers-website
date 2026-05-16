import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge' // Badge is causing a crash
import { Calendar, User, ArrowRight, BookOpen, TrendingUp, Globe, Clock, Sprout } from 'lucide-react'
import SEO from './SEO'

const Blog = () => {
  const upcomingTopics = [
    {
      title: 'Red Chilli Export: Guntur Teja & Sannam S4',
      category: 'Product Spotlight',
      description: 'Why India’s Guntur chillies rule the global spice market.',
      estimatedDate: 'Coming Soon'
    },
    {
      title: 'The King of Fruits: Indian Mango Exports',
      category: 'Seasonal Exports',
      description: 'Delivering Alphonso, Kesar, and Banginapalli mangoes to the world.',
      estimatedDate: 'Coming Soon'
    },
    {
      title: 'Premium Rice Sourcing: Basmati & Sona Masoori',
      category: 'Staple Foods',
      description: 'Sourcing the finest grain quality for international markets.',
      estimatedDate: 'Coming Soon'
    }
  ]

  const categories = [
    { name: 'Product Spotlight', icon: <Sprout className="h-5 w-5" />, color: 'bg-green-100 text-green-800' },
    { name: 'Seasonal Exports', icon: <Calendar className="h-5 w-5" />, color: 'bg-orange-100 text-orange-800' },
    { name: 'Staple Foods', icon: <Globe className="h-5 w-5" />, color: 'bg-blue-100 text-blue-800' },
    { name: 'Market Analysis', icon: <TrendingUp className="h-5 w-5" />, color: 'bg-purple-100 text-purple-800' },
  ]

  const getCategoryColor = (category) => {
    const categoryObj = categories.find(cat => cat.name === category)
    return categoryObj ? categoryObj.color : 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen py-16 bg-gray-50">
      <SEO
        title="Blog & Industry Insights"
        description="Stay updated with the latest trends in agricultural exports. Expert insights on Red Chilli, Mangoes, Rice, and sustainable farming from Govindu Brothers."
        keywords="agricultural export blog, Red Chilli India, Mango export tips, Basmati Rice export, farming insights, Govindu Brothers blog"
        url="/blog"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Industry Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deep dives into the world of agricultural exports, market trends, and product expertise.
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mb-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="bg-brand-green text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-brand-green mb-4">
              Blog Coming Soon!
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              We're preparing valuable content about agricultural exports, sustainable farming practices,
              market insights, and industry trends. Our blog will feature expert articles, case studies,
              and practical guides to help stakeholders in the agricultural sector.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Subscribe for Updates
              </h3>
              <p className="text-gray-600 mb-4">
                Be the first to know when we publish new articles and insights.
              </p>
              <Button
                className="bg-brand-green hover:bg-green-700 text-white"
                onClick={() => window.location.href = 'mailto:info@govindubrothers.com?subject=Blog Subscription'}
              >
                <ArrowRight className="mr-2 h-4 w-4" />
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </div>

        {/* Upcoming Topics Grid */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brand-green mb-4">
              Upcoming Topics
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Here's a preview of the valuable content we're preparing for our readers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {upcomingTopics.map((topic, index) => (
              <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow border-none shadow-md overflow-hidden h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    {/* Workaround: Use span instead of Badge */}
                    <span className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap ${getCategoryColor(topic.category)}`}>
                      {topic.category}
                    </span>
                    <span className="text-sm text-gray-500 font-medium">
                      {topic.estimatedDate}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 leading-tight mb-2">
                    {topic.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow">
                  <p className="text-gray-600">
                    {topic.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Stay Connected
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Join our mailing list to receive updates about new blog posts,
              industry insights, and company news directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                className="bg-brand-green hover:bg-green-700 text-white"
                onClick={() => window.location.href = 'mailto:info@govindubrothers.com?subject=Newsletter Subscription'}
              >
                Subscribe to Newsletter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
