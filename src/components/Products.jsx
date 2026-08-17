import { Link } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import SEO from './SEO'
import { abs, breadcrumb, collectionPage, ORG_ID, SITE_URL } from '../utils/schemas'

// Import images (retained)
import alphonsoMango from '../assets/alphonso_mango.jpg'
import kesarMango from '../assets/kesar_mango.jpg'
import grapes from '../assets/grapes.jpg'
import pomegranate from '../assets/pomegranate.jpg'
import coconut from '../assets/coconut.jpg'
import cavendishBanana from '../assets/cavendish_banana.jpg'
import elephantFootYam from '../assets/elephant_foot_yam.webp'
import drumstick from '../assets/drumstick_vegetable.jpg'
import garlic from '../assets/garlic.jpg'
import ginger from '../assets/ginger.webp'
import lemon from '../assets/lemon.jpg'
import tomato from '../assets/tomato.jpg'
import greenChilli from '../assets/green_chilli.jpg'
import potato from '../assets/potato.webp'
import basmatiRice from '../assets/basmati_rice.webp'
import nonBasmatiRice from '../assets/non_basmati_rice.jpg'
import parboiledRice from '../assets/parboiled_rice.jpg'
import chanaDal from '../assets/chana_dal.jpg'
import turmericPowder from '../assets/turmeric_powder.jpg'
import turmericDry from '../assets/turmeric_dry_v2.webp'
import greenCardamom from '../assets/green_cardamom.jpg'
import blackCardamom from '../assets/black_cardamom.jpg'
import blackPepper from '../assets/black_pepper.webp'
import whitePepper from '../assets/white_pepper.jpg'
import pigeonPeas from '../assets/pigeon_peas_raw.jpg'
import mungDal from '../assets/mung_dal.jpg'
import masoorDal from '../assets/masoor_dal.jpg'
import groundNuts from '../assets/ground_nuts.jpg'
import soybeans from '../assets/soybeans.jpg'
import cashewNuts from '../assets/cashew_nuts_raw_v2.png'

const Products = () => {
  const productData = {
    fruits: [
      {
        id: 'alphonso-mango',
        name: 'Alphonso Mango',
        image: alphonsoMango,
        description: 'Premium quality Alphonso mangoes with rich aroma and vibrant color',
        specifications: {
          'Scientific Name': 'Mangifera indica',
          'Variety': 'Alphonso',
          'Origin': 'Maharashtra, India',
          'Season': 'April - June',
          'Size': '200-350 grams per fruit',
          'Color': 'Golden yellow with red blush',
          'Taste': 'Sweet with rich aroma',
          'Shelf Life': '7-10 days at room temperature',
          'Packaging': '3-5 kg corrugated boxes',
          'Export Markets': 'UAE, USA, UK, Europe'
        }
      },
      {
        id: 'kesar-mango',
        name: 'Kesar Mango',
        image: kesarMango,
        description: 'Queen of Mangoes with perfect balance of sweetness and tanginess',
        specifications: {
          'Scientific Name': 'Mangifera indica',
          'Variety': 'Kesar',
          'Origin': 'Gujarat, India',
          'Season': 'May - July',
          'Size': '150-300 grams per fruit',
          'Color': 'Saffron colored with green tinge',
          'Taste': 'Sweet with distinct flavor',
          'Shelf Life': '8-12 days at room temperature',
          'Packaging': '3-5 kg corrugated boxes',
          'Export Markets': 'Middle East, Europe, North America'
        }
      },
      {
        id: 'grapes',
        name: 'Fresh Grapes',
        image: grapes,
        description: 'High-quality grapes in green, red, and black varieties',
        specifications: {
          'Scientific Name': 'Vitis vinifera',
          'Varieties': 'Thompson Seedless, Red Globe, Black Beauty',
          'Origin': 'Maharashtra, Karnataka',
          'Season': 'December - April',
          'Size': '12-18 mm diameter',
          'Brix Level': '16-20°',
          'Packaging': '4.5 kg telescopic boxes',
          'Shelf Life': '30-45 days under cold storage',
          'Export Markets': 'Europe, Middle East, Southeast Asia'
        }
      },
      {
        id: 'pomegranate',
        name: 'Pomegranate',
        image: pomegranate,
        description: 'Fresh pomegranates rich in antioxidants and nutrients',
        specifications: {
          'Scientific Name': 'Punica granatum',
          'Variety': 'Bhagwa, Arakta',
          'Origin': 'Maharashtra, Karnataka',
          'Season': 'October - February',
          'Size': '250-400 grams per fruit',
          'Color': 'Deep red with glossy skin',
          'Taste': 'Sweet-tart with juicy arils',
          'Shelf Life': '2-3 months under cold storage',
          'Packaging': '4-5 kg corrugated boxes',
          'Export Markets': 'Europe, Middle East, Russia'
        }
      },
      {
        id: 'coconut',
        name: 'Coconut',
        image: coconut,
        description: 'Semi-husked coconuts harvested at perfect maturity',
        specifications: {
          'Scientific Name': 'Cocos nucifera',
          'Type': 'Semi-husked',
          'Origin': 'Tamil Nadu, Kerala',
          'Season': 'Year-round',
          'Size': '1.5-2.5 kg per coconut',
          'Water Content': '200-400 ml per coconut',
          'Shelf Life': '45-60 days',
          'Packaging': 'Mesh bags or loose packing',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'cavendish-banana',
        name: 'Cavendish Banana',
        image: cavendishBanana,
        description: 'Premium G9 variety bananas from South India plantations',
        specifications: {
          'Scientific Name': 'Musa acuminata',
          'Variety': 'Grand Naine (G9)',
          'Origin': 'Tamil Nadu, Andhra Pradesh',
          'Season': 'Year-round',
          'Size': '15-25 cm length',
          'Weight': '120-200 grams per fruit',
          'Color': 'Green to yellow',
          'Packaging': '13.5 kg telescopic boxes',
          'Shelf Life': '15-25 days',
          'Export Markets': 'Middle East, Europe, Far East'
        }
      }
    ],
    vegetables: [
      {
        id: 'elephant-foot-yam',
        name: 'Elephant Foot Yam / Suran',
        image: elephantFootYam,
        description: 'Fresh elephant foot yam with high nutritional value',
        specifications: {
          'Scientific Name': 'Amorphophallus paeoniifolius',
          'Common Names': 'Suran, Jimikand, Elephant Yam',
          'Origin': 'Maharashtra, Gujarat',
          'Season': 'October - March',
          'Size': '2-10 kg per tuber',
          'Color': 'Brown exterior, white interior',
          'Moisture Content': '70-80%',
          'Shelf Life': '2-3 months in cool storage',
          'Packaging': 'Jute bags or PP bags',
          'Export Markets': 'Middle East, Southeast Asia'
        }
      },
      {
        id: 'drumstick',
        name: 'Drumstick',
        image: drumstick,
        description: 'Fresh drumstick pods rich in vitamins and minerals',
        specifications: {
          'Scientific Name': 'Moringa oleifera',
          'Common Names': 'Moringa, Sahjan',
          'Origin': 'Tamil Nadu, Andhra Pradesh',
          'Season': 'Year-round',
          'Size': '30-45 cm length',
          'Color': 'Green',
          'Packaging': '5-10 kg corrugated boxes',
          'Shelf Life': '7-10 days under refrigeration',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'garlic',
        name: 'Garlic',
        image: garlic,
        description: 'Premium quality garlic with strong aroma and flavor',
        specifications: {
          'Scientific Name': 'Allium sativum',
          'Variety': 'G-1, G-50, G-282',
          'Origin': 'Gujarat, Madhya Pradesh',
          'Season': 'March - June',
          'Size': '4-6 cm diameter',
          'Color': 'White to off-white',
          'Packaging': '10-20 kg mesh bags',
          'Shelf Life': '6-8 months in proper storage',
          'Export Markets': 'Middle East, Europe, Southeast Asia'
        }
      },
      {
        id: 'ginger',
        name: 'Ginger',
        image: ginger,
        description: 'Fresh ginger with high oil content and pungency',
        specifications: {
          'Scientific Name': 'Zingiber officinale',
          'Type': 'Fresh, Dried',
          'Origin': 'Kerala, Karnataka',
          'Season': 'November - March',
          'Oil Content': '1.5-2.5%',
          'Moisture': '80-85%',
          'Packaging': '25-30 kg jute bags',
          'Shelf Life': '3-4 months in cool storage',
          'Export Markets': 'Europe, Middle East, USA'
        }
      },
      {
        id: 'lemon',
        name: 'Lemon',
        image: lemon,
        description: 'Fresh lemons with high citric acid content',
        specifications: {
          'Scientific Name': 'Citrus limon',
          'Variety': 'Kagzi, Eureka',
          'Origin': 'Maharashtra, Gujarat',
          'Season': 'Year-round',
          'Size': '40-60 mm diameter',
          'Acidity': '6-8%',
          'Packaging': '4-5 kg corrugated boxes',
          'Shelf Life': '30-45 days under cold storage',
          'Export Markets': 'Middle East, Europe, Bangladesh'
        }
      },
      {
        id: 'tomato',
        name: 'Tomato',
        image: tomato,
        description: 'Fresh tomatoes with excellent taste and color',
        specifications: {
          'Scientific Name': 'Solanum lycopersicum',
          'Variety': 'Hybrid varieties',
          'Origin': 'Maharashtra, Karnataka',
          'Season': 'October - March',
          'Size': '60-80 mm diameter',
          'Color': 'Red to deep red',
          'TSS': '4-6°Brix',
          'Packaging': '5-10 kg corrugated boxes',
          'Shelf Life': '15-20 days under refrigeration',
          'Export Markets': 'Middle East, Southeast Asia'
        }
      },
      {
        id: 'green-chilli',
        name: 'Green Chilli',
        image: greenChilli,
        description: 'Fresh green chillies with moderate to high pungency',
        specifications: {
          'Scientific Name': 'Capsicum annuum',
          'Variety': 'G4, Bullet, Long',
          'Origin': 'Andhra Pradesh, Maharashtra',
          'Season': 'Year-round',
          'Size': '8-15 cm length',
          'Pungency': '30,000-50,000 SHU',
          'Packaging': '5-10 kg corrugated boxes',
          'Shelf Life': '10-15 days under refrigeration',
          'Export Markets': 'Middle East, UK, USA'
        }
      },
      {
        id: 'potato',
        name: 'Potatoes',
        image: potato,
        description: 'High-quality potatoes with excellent cooking properties',
        specifications: {
          'Scientific Name': 'Solanum tuberosum',
          'Variety': 'Jyoti, Chipsona, Atlantic',
          'Origin': 'Punjab, Uttar Pradesh, West Bengal',
          'Season': 'December - April',
          'Size': '40-80 mm diameter',
          'Dry Matter': '18-22%',
          'Color': 'Light yellow to cream',
          'Packaging': '25-50 kg jute/PP bags',
          'Shelf Life': '3-6 months in proper storage',
          'Export Markets': 'Middle East, Southeast Asia, Europe'
        }
      }
    ],
    rice: [
      {
        id: 'basmati-rice',
        name: 'Basmati Rice',
        image: basmatiRice,
        description: 'Premium long-grain aromatic rice with distinctive fragrance',
        specifications: {
          'Scientific Name': 'Oryza sativa',
          'Variety': 'Pusa Basmati 1121, 1509, Traditional',
          'Origin': 'Punjab, Haryana, Uttar Pradesh',
          'Grain Length': '6.61-7.5 mm',
          'Aroma': 'Distinctive basmati fragrance',
          'Moisture': 'Max 14%',
          'Broken Grains': 'Max 5%',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'non-basmati-rice',
        name: 'Non-Basmati Rice',
        image: nonBasmatiRice,
        description: 'High-quality non-basmati rice varieties for daily consumption',
        specifications: {
          'Scientific Name': 'Oryza sativa',
          'Variety': 'IR64, Sona Masuri, Swarna',
          'Origin': 'Andhra Pradesh, Tamil Nadu, West Bengal',
          'Grain Length': '5.0-6.0 mm',
          'Moisture': 'Max 14%',
          'Broken Grains': 'Max 5%',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Africa, Middle East, Southeast Asia'
        }
      },
      {
        id: 'parboiled-rice',
        name: 'Parboiled Rice',
        image: parboiledRice,
        description: 'Nutritious parboiled rice with enhanced vitamin content',
        specifications: {
          'Scientific Name': 'Oryza sativa',
          'Process': 'Steam treatment before milling',
          'Origin': 'Andhra Pradesh, Tamil Nadu',
          'Grain Length': '5.0-6.5 mm',
          'Color': 'Golden to light yellow',
          'Moisture': 'Max 14%',
          'Broken Grains': 'Max 5%',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Africa, Middle East, Europe'
        }
      }
    ],
    spices: [
      {
        id: 'turmeric-powder',
        name: 'Turmeric Powder',
        image: turmericPowder,
        description: 'Premium quality turmeric powder with high curcumin content',
        specifications: {
          'Scientific Name': 'Curcuma longa',
          'Origin': 'Andhra Pradesh, Tamil Nadu',
          'Curcumin Content': '3-7%',
          'Moisture': 'Max 10%',
          'Color': 'Golden yellow',
          'Mesh Size': '80-100 mesh',
          'Packaging': '25 kg PP bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'USA, Europe, Middle East'
        }
      },
      {
        id: 'turmeric-dry',
        name: 'Turmeric Dry',
        image: turmericDry,
        description: 'Dried turmeric fingers with natural color and aroma',
        specifications: {
          'Scientific Name': 'Curcuma longa',
          'Type': 'Dried fingers/bulbs',
          'Origin': 'Andhra Pradesh, Tamil Nadu, Karnataka',
          'Curcumin Content': '2-5%',
          'Moisture': 'Max 10%',
          'Color': 'Deep orange to golden',
          'Size': '2-7 cm length',
          'Packaging': '25-50 kg jute bags',
          'Shelf Life': '2-3 years in dry storage',
          'Export Markets': 'USA, Europe, Middle East, Southeast Asia'
        }
      },
      {
        id: 'green-cardamom',
        name: 'Green Cardamom',
        image: greenCardamom,
        description: 'Premium quality green cardamom with intense aroma',
        specifications: {
          'Scientific Name': 'Elettaria cardamomum',
          'Grade': 'AGEB, AGB, AGS',
          'Origin': 'Kerala, Karnataka, Tamil Nadu',
          'Size': '6-8 mm',
          'Color': 'Green',
          'Oil Content': '4-8%',
          'Packaging': '25 kg corrugated boxes',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'black-cardamom',
        name: 'Black Cardamom',
        image: blackCardamom,
        description: 'Large black cardamom with smoky flavor',
        specifications: {
          'Scientific Name': 'Amomum subulatum',
          'Origin': 'Sikkim, Darjeeling, Nepal',
          'Size': '2-3 cm length',
          'Color': 'Dark brown to black',
          'Flavor': 'Smoky, camphor-like',
          'Packaging': '25 kg jute bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'black-pepper',
        name: 'Black Pepper',
        image: blackPepper,
        description: 'Premium quality black pepper with high piperine content',
        specifications: {
          'Scientific Name': 'Piper nigrum',
          'Grade': 'TGSEB, Malabar Garbled',
          'Origin': 'Kerala, Karnataka',
          'Piperine Content': '5-9%',
          'Moisture': 'Max 12%',
          'Bulk Density': '500-600 g/L',
          'Packaging': '25-50 kg jute bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'USA, Europe, Middle East'
        }
      },
      {
        id: 'white-pepper',
        name: 'White Pepper',
        image: whitePepper,
        description: 'Premium white pepper with mild flavor and aroma',
        specifications: {
          'Scientific Name': 'Piper nigrum',
          'Type': 'Decorticated black pepper',
          'Origin': 'Kerala, Karnataka',
          'Piperine Content': '4-7%',
          'Moisture': 'Max 12%',
          'Color': 'Cream to light brown',
          'Packaging': '25 kg PP bags',
          'Shelf Life': '2-3 years',
          'Export Markets': 'Europe, USA, Southeast Asia'
        }
      }
    ],
    pulses: [
      {
        id: 'chana-dal',
        name: 'Chana Dal',
        image: chanaDal,
        description: 'Split chickpeas with high protein content',
        specifications: {
          'Scientific Name': 'Cicer arietinum',
          'Type': 'Split Bengal gram',
          'Origin': 'Madhya Pradesh, Maharashtra',
          'Protein': '20-25%',
          'Moisture': 'Max 12%',
          'Split': 'Min 98%',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'pigeon-peas',
        name: 'Pigeon Peas (Toor Dal)',
        image: pigeonPeas,
        description: 'Premium quality pigeon peas with excellent cooking properties',
        specifications: {
          'Scientific Name': 'Cajanus cajan',
          'Type': 'Split pigeon peas',
          'Origin': 'Maharashtra, Karnataka, Gujarat',
          'Protein': '20-22%',
          'Moisture': 'Max 12%',
          'Split': 'Min 98%',
          'Color': 'Yellow',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Middle East, Africa, Caribbean'
        }
      },
      {
        id: 'mung-dal',
        name: 'Mung Dal',
        image: mungDal,
        description: 'Split green gram with high nutritional value',
        specifications: {
          'Scientific Name': 'Vigna radiata',
          'Type': 'Split green gram',
          'Origin': 'Rajasthan, Maharashtra',
          'Protein': '24-26%',
          'Moisture': 'Max 12%',
          'Split': 'Min 98%',
          'Color': 'Yellow',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Middle East, Europe, USA'
        }
      },
      {
        id: 'masoor-dal',
        name: 'Masoor Dal',
        image: masoorDal,
        description: 'Red lentils with quick cooking properties',
        specifications: {
          'Scientific Name': 'Lens culinaris',
          'Type': 'Split red lentils',
          'Origin': 'Madhya Pradesh, Uttar Pradesh',
          'Protein': '25-28%',
          'Moisture': 'Max 12%',
          'Split': 'Min 98%',
          'Color': 'Orange-red',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Middle East, Europe, Bangladesh'
        }
      }
    ],
    otherCommodities: [
      {
        id: 'ground-nuts',
        name: 'Ground Nuts',
        image: groundNuts,
        description: 'Premium quality ground nuts with high oil content',
        specifications: {
          'Scientific Name': 'Arachis hypogaea',
          'Type': 'Raw, Blanched, Roasted',
          'Origin': 'Gujarat, Andhra Pradesh',
          'Oil Content': '45-50%',
          'Protein': '25-30%',
          'Moisture': 'Max 8%',
          'Size': '38/42, 40/50, 50/60',
          'Packaging': '25-50 kg jute bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Europe, Middle East, Southeast Asia'
        }
      },
      {
        id: 'soybeans',
        name: 'Soybeans',
        image: soybeans,
        description: 'High-quality soybeans with excellent protein content',
        specifications: {
          'Scientific Name': 'Glycine max',
          'Type': 'Yellow, Black varieties',
          'Origin': 'Madhya Pradesh, Maharashtra',
          'Protein': '35-40%',
          'Oil Content': '18-22%',
          'Moisture': 'Max 12%',
          'Packaging': '25-50 kg PP bags',
          'Shelf Life': '12-18 months',
          'Export Markets': 'Europe, Middle East, Southeast Asia'
        }
      },
      {
        id: 'cashew-nuts',
        name: 'Cashew Nuts',
        image: cashewNuts,
        description: 'Premium quality cashew nuts with excellent taste',
        specifications: {
          'Scientific Name': 'Anacardium occidentale',
          'Grade': 'W180, W210, W240, W320',
          'Origin': 'Kerala, Karnataka, Goa',
          'Moisture': 'Max 5%',
          'Broken': 'Max 5%',
          'Color': 'White to light ivory',
          'Packaging': '10 kg tin containers',
          'Shelf Life': '12 months',
          'Export Markets': 'USA, Europe, Middle East'
        }
      }
    ]
  }

  // Helper to generate schema for all products
  const getAllProducts = () => {
    return [
      ...productData.fruits,
      ...productData.vegetables,
      ...productData.rice,
      ...productData.spices,
      ...productData.pulses,
      ...productData.otherCommodities
    ]
  }

  const ProductCard = ({ product }) => (
    <Card className="product-card overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow duration-300 border-none shadow-md">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width="600"
          height="400"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardHeader>
        <CardTitle className="text-brand-green text-xl">{product.name}</CardTitle>
        <p className="text-gray-600 text-sm line-clamp-2 min-h-[2.5rem]">{product.description}</p>
      </CardHeader>

      <CardContent className="flex-grow">
        <div className="space-y-3">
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
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <SEO
        title="Export Products — Indian Rice, Spices, Fruits & Pulses"
        description="Full export catalogue from Govindu Brothers Enterprises: basmati and parboiled rice, dry red chillies and chilli powder, turmeric, cardamom, pulses, mangoes and fresh produce from India."
        keywords="Indian spices exporter, fresh fruits export, basmati rice export, turmeric powder exporter, green cardamom, alphonso mango export, Indian pulses exporter, Govindu Brothers products"
        url="/products"
      />

      <script type="application/ld+json">
        {JSON.stringify(collectionPage({
          path: '/products',
          name: 'Export Product Catalogue',
          description:
            'Indian agricultural commodities offered for export by Govindu Brothers Enterprises, across rice, spices, fresh produce and pulses.',
        }))}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(breadcrumb([{ name: 'Products', path: '/products' }]))}
      </script>

      {/* Full catalogue as an ItemList. Images must be absolute — Vite rewrites
          the imports to hashed /assets/... paths, which Google rejects as
          relative when they appear inside JSON-LD. */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/products#itemlist`,
          "name": "Export Product Catalogue",
          "numberOfItems": getAllProducts().length,
          "itemListElement": getAllProducts().map((product, index) => ({
            "@type": "Product",
            "position": index + 1,
            "name": product.name,
            "description": product.description,
            "image": [abs(product.image)],
            "countryOfOrigin": { "@type": "Country", "name": "IN" },
            "brand": { "@id": ORG_ID },
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "seller": { "@id": ORG_ID },
              "businessFunction": "http://purl.org/goodrelations/v1#Sell",
              "eligibleCustomerType": "http://purl.org/goodrelations/v1#Business"
            }
          }))
        })}
      </script>

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-green mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of premium agricultural products,
            sourced directly from India's finest farms and processed to international standards.
          </p>
        </div>

        {/* Dedicated export category pages */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { name: 'Basmati Rice', to: '/basmati-rice', tag: 'HS 10063020' },
            { name: 'Parboiled Rice', to: '/parboiled-rice', tag: 'HS 10063010' },
            { name: 'Red Chillies', to: '/red-chilli', tag: 'HS 09042110' },
            { name: 'Chilli Powder', to: '/chilli-powder', tag: 'HS 09042211' },
          ].map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="border border-brand-green/30 rounded-lg p-4 text-center hover:bg-green-50 hover:border-brand-green transition-colors"
            >
              <span className="block font-semibold text-brand-green">{c.name}</span>
              <span className="block text-xs text-gray-500 mt-1">{c.tag}</span>
            </Link>
          ))}
        </div>

        <Tabs defaultValue="fruits" className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="fruits" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Fruits
            </TabsTrigger>
            <TabsTrigger value="vegetables" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Vegetables
            </TabsTrigger>
            <TabsTrigger value="rice" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Rice
            </TabsTrigger>
            <TabsTrigger value="spices" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Spices
            </TabsTrigger>
            <TabsTrigger value="pulses" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Pulses
            </TabsTrigger>
            <TabsTrigger value="otherCommodities" className="data-[state=active]:bg-brand-green data-[state=active]:text-white">
              Other Commodities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fruits" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Fresh Fruits</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Premium quality fresh fruits sourced from the best orchards across India,
                packed with natural goodness and exported to global markets.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.fruits.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vegetables" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Fresh Vegetables</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Farm-fresh vegetables harvested at peak ripeness, ensuring maximum nutrition
                and flavor for international markets.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.vegetables.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rice" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Premium Rice</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                High-quality rice varieties including aromatic Basmati and nutritious
                non-Basmati rice, processed to international standards.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.rice.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="spices" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Aromatic Spices</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Premium quality spices with intense aroma and flavor, sourced from
                India's spice gardens and processed with care.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.spices.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pulses" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Nutritious Pulses</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                High-protein pulses and lentils, carefully processed and graded
                to meet international quality standards.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.pulses.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="otherCommodities" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-brand-green mb-4">Other Commodities</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Premium nuts and oilseeds with excellent nutritional value,
                processed and packaged for global export markets.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productData.otherCommodities.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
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
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="outline" className="border-brand-green text-brand-green">
                APEDA Certified
              </Badge>
              <Badge variant="outline" className="border-brand-green text-brand-green">
                FSSAI Licensed
              </Badge>
              <Badge variant="outline" className="border-brand-green text-brand-green">
                ISO Compliant
              </Badge>
              <Badge variant="outline" className="border-brand-green text-brand-green">
                Export Quality
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products

