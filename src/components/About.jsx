import React from 'react'
import { Award, Target, Eye, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import rahulGovinduImg from '../assets/rahul-govindu.webp'
import SEO from './SEO'
import { breadcrumb, FOUNDER_ID, ORG_ID, SITE_URL, WEBSITE_ID } from '../utils/schemas'

const About = () => {
  const certifications = [
    'GST',
    'MSME',
    'APEDA (RCMC)',
    'IEC',
    'FSSAI',
    'SPICE BOARD'
  ]

  const values = [
    {
      icon: <Award className="h-8 w-8 text-brand-green" />,
      title: 'Quality Assurance',
      description: 'Strict sourcing and packaging protocols'
    },
    {
      icon: <Target className="h-8 w-8 text-brand-green" />,
      title: 'Global Compliance',
      description: 'Phytosanitary & export documentation adherence'
    },
    {
      icon: <Users className="h-8 w-8 text-brand-green" />,
      title: 'Farmer-Centric Model',
      description: 'Direct procurement from FPOs and producers'
    },
    {
      icon: <Eye className="h-8 w-8 text-brand-green" />,
      title: 'Transparent Practices',
      description: 'No hidden charges or intermediaries'
    }
  ]

  return (
    <div className="py-16">
      <SEO
        title="About — Indian Agricultural Exporter in Warangal, Telangana"
        description="Govindu Brothers Enterprises is an APEDA-registered agricultural exporter in Warangal, Telangana, founded by Rahul Govindu. We source directly from farmers and ship rice and chilli worldwide."
        keywords="About Govindu Brothers, Rahul Govindu founder, Indian exporter Warangal, Telangana agricultural exporter, company values, export certifications"
        url="/about"
      />

      {/* AboutPage whose mainEntity is the Organization, with the founder's
          Person node called out — this is the page answer engines land on when
          asked "who are Govindu Brothers". */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#page`,
          "url": `${SITE_URL}/about`,
          "name": "About Govindu Brothers Enterprises",
          "description":
            "Background, mission and leadership of Govindu Brothers Enterprises, an APEDA-registered Indian agricultural exporter based in Warangal, Telangana.",
          "isPartOf": { "@id": WEBSITE_ID },
          "mainEntity": { "@id": ORG_ID },
          "about": [{ "@id": ORG_ID }, { "@id": FOUNDER_ID }],
          "inLanguage": "en"
        })}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(breadcrumb([{ name: 'About', path: '/about' }]))}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-6">
            About Govindu Brothers Enterprises
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A Hyderabad-based export company committed to delivering high-quality Indian
            agricultural and industrial products to global markets.
          </p>
        </div>

        {/* Company Overview */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title text-3xl font-bold mb-6">
                Empowering Farmers, Enabling Trade
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded with the vision to empower rural producers and bridge the gap in
                  international trade, we strive to build transparent, efficient, and
                  sustainable supply chains.
                </p>
                <p>
                  We specialize in the export of commodities like rice, bananas, mango pulp,
                  biopesticides, and specialty agricultural inputs. Backed by a strong
                  understanding of international trade regulations and market dynamics,
                  Govindu Brothers Enterprises aims to be a trusted name in India's growing
                  export ecosystem.
                </p>
                <p>
                  At the core of our operations is a commitment to <strong className="text-brand-green">
                    quality, credibility, and rural empowerment</strong>.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 text-brand-green">Our Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-3">
                      {value.icon}
                    </div>
                    <h4 className="font-semibold mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="pt-0">
                <h3 className="section-title text-2xl font-bold mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-700">
                  To make India a trusted global supplier of agricultural and agro-industrial
                  products by empowering rural producers and ensuring international quality standards.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8">
              <CardContent className="pt-0">
                <h3 className="section-title text-2xl font-bold mb-4">
                  Our Mission
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Reduce post-harvest wastage through value-driven logistics</li>
                  <li>• Ensure fair returns to farmers and producers</li>
                  <li>• Enhance India's global credibility through quality and consistency</li>
                  <li>• Align our practices with Sustainable Development Goals (SDGs)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Managing Director Profile */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Profile Image - Optimized Size */}
              <div className="lg:col-span-5 relative bg-gray-50 flex items-center justify-center p-8">
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white ring-2 ring-brand-green/20">
                  <img
                    src={rahulGovinduImg}
                    alt="Rahul Govindu - Managing Director"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="600"
                    className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content - Takes up 7 columns */}
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Rahul Govindu</h2>
                  <p className="text-xl text-brand-green font-medium">Managing Director</p>
                </div>

                <div className="space-y-4 text-gray-600 mb-8">
                  <p>
                    Rahul Govindu, the Managing Director of Govindu Brothers Enterprises, is a
                    dynamic entrepreneur with a background in Electronics and Communications
                    Engineering and a postgraduate degree in Political Science & International Relations.
                  </p>
                  <p>
                    Over six years of preparing for India's premier civil services — where
                    agricultural trade and international relations were his areas of deep study —
                    and mentoring aspirants as a faculty member, he built the knowledge base this
                    company now runs on. Agricultural trade went from his examination syllabus to
                    his business plan.
                  </p>
                  <p>
                    Through Govindu Brothers Enterprises, he strives to bridge the gap between
                    Indian producers and global markets by ensuring quality, transparency, and
                    sustainable value chains.
                  </p>
                  <p>
                    He is also the founder of{' '}
                    <a
                      href="https://www.thewayforward.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-green underline font-medium"
                    >
                      The Way Forward
                    </a>
                    , a platform helping India's government-exam aspirants rebuild their careers —
                    the same discipline that built this company, paid forward.
                  </p>
                </div>

                {/* Achievements Highlight */}
                <div className="bg-green-50 rounded-xl p-6 border border-green-100 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full shadow-sm text-brand-green">
                      <Target className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Strategic Impact</h4>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Analysed <span className="font-bold text-brand-green">300+ products</span> across sectors including Agriculture, Pharmacy, and Chemical & Fertilisers.
                        Rahul has helped companies realize trade potential with international markets,
                        driving <span className="font-bold text-brand-green">3X growth</span> for clients in Spices Trading, Pharmaceuticals, and Agrochemicals.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Founder's Vision */}
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-3">
                    <Eye className="h-5 w-5 text-brand-green" />
                    Founder's Vision
                  </h3>
                  <p className="text-gray-600 italic border-l-4 border-brand-green pl-4">
                    "To elevate India's rural economy through ethical exports, reducing wastage,
                    ensuring fair pricing for farmers, and creating world-class supply chains."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="text-center">
          <h2 className="section-title text-3xl font-bold mb-8">
            Our Certifications
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-4 hover:shadow-lg transition-shadow">
                <CardContent className="pt-0">
                  <div className="text-center">
                    <Award className="h-8 w-8 text-brand-green mx-auto mb-2" />
                    <p className="font-semibold text-sm">{cert}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default About

