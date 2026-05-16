import { Link } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MessageSquare } from 'lucide-react'
import SEO from './SEO'
import { productCategories, getAllProducts } from '../data/products'
import { breadcrumbSchema } from '../utils/schemas'

const Products = () => {
  const productsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: getAllProducts().map((product, index) => ({
      '@type': 'Product',
      position: index + 1,
      name: product.name,
      description: product.description,
      image: [product.image],
      brand: { '@type': 'Brand', name: 'Govindu Brothers' },
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'USD',
      },
    })),
  }

  const ProductCard = ({ product }) => (
    <Card className="product-card overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow duration-300 border-none shadow-md">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={`${product.name} — export quality from Govindu Brothers Enterprises`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardHeader>
        <CardTitle className="text-brand-green text-xl">{product.name}</CardTitle>
        <p className="text-gray-600 text-sm line-clamp-2 min-h-[2.5rem]">{product.description}</p>
      </CardHeader>

      <CardContent className="flex-grow flex flex-col">
        <div className="space-y-3 flex-grow">
          <div className="grid grid-cols-1 gap-2 bg-gray-50 p-3 rounded-lg">
            {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
              <div key={key} className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-1 last:pb-0">
                <span className="font-medium text-gray-700">{key}</span>
                <span className="text-gray-600 text-right">{value}</span>
              </div>
            ))}
          </div>
          {Object.entries(product.specifications).length > 4 && (
            <details className="mt-3 group">
              <summary className="cursor-pointer text-brand-green font-medium text-sm hover:underline flex items-center gap-1 outline-none">
                View Detailed Specs
              </summary>
              <div className="mt-2 space-y-2 bg-gray-50 p-3 rounded-lg animate-in slide-in-from-top-2 duration-200">
                {Object.entries(product.specifications).slice(4).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm border-b border-gray-200 last:border-0 pb-1 last:pb-0">
                    <span className="font-medium text-gray-700">{key}</span>
                    <span className="text-gray-600 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
        {/* Per-product conversion CTA — deep-links to the enquiry form, prefilled */}
        <Button asChild className="w-full mt-4 bg-brand-green hover:bg-green-700 text-white">
          <Link to={`/contact?product=${encodeURIComponent(product.name)}&subject=Product%20Inquiry#enquiry`}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Request a Quote
          </Link>
        </Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <SEO
        title="Our Products — Indian Spices, Fruits, Rice & Pulses"
        description="Explore Govindu Brothers Enterprises' range of premium Indian agricultural products: red chillies, mangoes, fresh fruits, vegetables, basmati rice, spices and pulses for global export."
        keywords="Indian spices exporter, fresh fruits export, basmati rice export, turmeric exporter, alphonso mango export, red chilli supplier India"
        url="/products"
        schema={[
          productsSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ]),
        ]}
      />

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-green mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of premium agricultural products,
            sourced directly from India's finest farms and processed to international standards.
          </p>
        </div>

        <Tabs defaultValue={productCategories[0]?.id} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 mb-8 h-auto">
            {productCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-brand-green data-[state=active]:text-white"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-brand-green mb-4">{category.heading}</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">{category.blurb}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-brand-green mb-4">
              Quality Assurance & Certifications
            </h3>
            <p className="text-gray-600 mb-6">
              All our products are certified and comply with international quality standards
              including APEDA, FSSAI, and other relevant certifications.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {['APEDA Certified', 'FSSAI Licensed', 'ISO Compliant', 'Export Quality'].map((label) => (
                <Badge key={label} variant="outline" className="border-brand-green text-brand-green">
                  {label}
                </Badge>
              ))}
            </div>
            <Button asChild className="bg-brand-green hover:bg-green-700 text-white">
              <Link to="/contact#enquiry">Request an Export Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
