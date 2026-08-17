import React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, User, ArrowRight } from 'lucide-react'
import SEO from './SEO'
import NewsletterForm from './NewsletterForm'
import { blogPosts } from '../data/blogPosts'
import { blogSchema, breadcrumb } from '../utils/schemas'

const categoryColors = {
  'Milestones': 'bg-green-100 text-green-800',
  'Trade Notes': 'bg-amber-100 text-amber-800',
  'Market Guide': 'bg-blue-100 text-blue-800',
  'Market Insight': 'bg-purple-100 text-purple-800',
  'Product Spotlight': 'bg-red-100 text-red-800',
  'Seasonal Exports': 'bg-orange-100 text-orange-800',
  'Staple Foods': 'bg-teal-100 text-teal-800',
}

const getCategoryColor = (category) =>
  categoryColors[category] || 'bg-gray-100 text-gray-800'

const Blog = () => {
  const [featured, ...rest] = blogPosts

  return (
    <div className="min-h-screen py-16 bg-gray-50">
      <SEO
        title="Indian Export Trade Notes & Market Guides"
        description="First-hand trade notes and market guides from Govindu Brothers: Gulfood Dubai, Pettah Market Colombo, our first container milestone, and practical import guidance on rice, chilli and mango exports from India."
        keywords="agricultural export blog, Red Chilli India, Gulfood Dubai, Pettah Market Colombo, Basmati Rice export, parboiled rice West Africa, Govindu Brothers blog"
        url="/blog"
      />

      {/* Blog + ItemList of every post, plus breadcrumb. Gives answer engines a
          single machine-readable index of the site's first-hand content. */}
      <script type="application/ld+json">
        {JSON.stringify(blogSchema(blogPosts))}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(breadcrumb([{ name: 'Blog', path: '/blog' }]))}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">
            Industry Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            First-hand trade notes from the markets we work in, and practical guides
            for importers of Indian agricultural products.
          </p>
        </div>

        {/* Featured post */}
        <Link to={`/blog/${featured.id}`} className="block group mb-12">
          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow border-none">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {featured.image && (
                <div className="h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    width="1200"
                    height="900"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${getCategoryColor(featured.category)}`}>
                    {featured.category}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="h-4 w-4" /> {featured.date}
                  </span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-brand-green transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-600 mb-6">{featured.summary}</p>
                <span className="text-brand-green font-semibold flex items-center gap-2">
                  Read the story <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Card>
        </Link>

        {/* All other posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {rest.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="block group h-full">
              <Card className="flex flex-col hover:shadow-xl transition-shadow border-none shadow-md overflow-hidden h-full">
                {post.image && (
                  <div className="h-44 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      width="600"
                      height="400"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {post.date}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 leading-tight group-hover:text-brand-green transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-gray-600 mb-4 flex-grow">{post.summary}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" /> {post.author.split(',')[0]}
                    </span>
                    <span className="text-brand-green font-medium flex items-center gap-1">
                      Read more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-brand-green mb-4">
              Stay Connected
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Get new trade notes and market guides in your inbox — no spam, just
              ground-level insight from the markets we work in.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
