import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Award, Globe, ShieldCheck, Calendar, Droplets, MapPin, Box, Truck, Plane, Snowflake } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import alphonsoMango from '../assets/alphonso_mango.jpg';
import kesarMango from '../assets/kesar_mango.webp';
import SEO from './SEO';
import { productSchema, breadcrumbSchema, faqSchema } from '../utils/schemas';

const varieties = [
    {
        name: 'Alphonso (Hapus)',
        image: alphonsoMango,
        badge: 'The King',
        badgeColor: 'bg-amber-500',
        tagline: 'India\'s most exported mango.',
        origin: 'Ratnagiri, Konkan',
        season: 'April - June',
        brix: '18 - 22°',
        size: '200 - 300 g',
    },
    {
        name: 'Kesar',
        image: kesarMango,
        badge: 'The Queen',
        badgeColor: 'bg-orange-500',
        tagline: 'Bright saffron pulp, intense aroma.',
        origin: 'Junagadh, Gujarat',
        season: 'May - July',
        brix: '18 - 21°',
        size: '150 - 250 g',
    },
    {
        name: 'Banginapalli (Benishan)',
        image: null,
        badge: 'GI Tagged',
        badgeColor: 'bg-yellow-600',
        tagline: 'Large, golden, thin-skinned, very juicy.',
        origin: 'Andhra Pradesh',
        season: 'April - June',
        brix: '16 - 18°',
        size: '250 - 400 g',
    },
    {
        name: 'Totapuri',
        image: null,
        badge: 'Pulp Grade',
        badgeColor: 'bg-lime-600',
        tagline: 'Tangy-sweet, ideal for pulp & juice.',
        origin: 'South India',
        season: 'May - July',
        brix: '14 - 16°',
        size: '300 - 500 g',
    },
];

const faqs = [
    {
        question: 'Which mango varieties does Govindu Brothers export?',
        answer: 'We export Alphonso (Hapus), Kesar, Banginapalli (Benishan) and Totapuri mangoes — both as fresh fruit and, for Totapuri, as processing-grade fruit for pulp.',
    },
    {
        question: 'How do you keep mangoes fresh during international shipping?',
        answer: 'We use pre-cooling, Vapour Heat Treatment (VHT) or Hot Water Treatment (HWT) where the destination requires it, controlled-atmosphere reefer containers for sea freight, and express air freight for the most sensitive markets.',
    },
    {
        question: 'What is the minimum order quantity for mango exports?',
        answer: 'Order quantities depend on the variety, destination and freight mode. Share your requirement through the enquiry form and our team will respond with quantities, packaging and pricing within 24-48 hours.',
    },
];

const Mango = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <SEO
                title="Indian Mango Exporter — Alphonso & Kesar Mangoes"
                description="Govindu Brothers Enterprises exports premium Indian mangoes — Alphonso, Kesar, Banginapalli and Totapuri — with cold-chain and VHT handling for global markets."
                keywords="Indian mango exporter, Alphonso mango export, Kesar mango supplier, Banginapalli mango, fresh mango export India, mango exporter Telangana"
                url="/mango"
                image="/slider-fruits.png"
                schema={[
                    productSchema({
                        name: 'Indian Mangoes (Alphonso, Kesar, Banginapalli, Totapuri)',
                        description: 'Premium export-quality Indian mangoes with cold-chain and VHT handling for global markets.',
                        image: '/slider-fruits.png',
                        url: '/mango',
                        category: 'Fresh Fruit',
                    }),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Mango', path: '/mango' },
                    ]),
                    faqSchema(faqs),
                ]}
            />

            {/* Hero */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={kesarMango}
                        alt="Premium Indian mangoes for export"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-black/60" />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center text-white">
                    <Badge className="bg-amber-500 hover:bg-amber-600 border-none px-4 py-1 text-base mb-6">
                        Seasonal Export Product
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display tracking-tight leading-tight">
                        The King of Fruits
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
                        Premium Indian mangoes — Alphonso, Kesar, Banginapalli and Totapuri — picked at peak
                        maturity and delivered fresh to markets across the Middle East, Europe and beyond.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                            <Link to="/contact?product=Indian%20Mangoes&subject=Product%20Inquiry#enquiry">Request Quotation</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-brand-green hover:bg-white/10 hover:text-white font-semibold px-8 py-6 text-lg rounded-full backdrop-blur-sm">
                            <a href="#varieties">View Varieties</a>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Sourcing & Strategy */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="text-brand-green font-bold tracking-wider uppercase mb-2">Our Strategic Advantage</div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-display">From the Orchard to Your Port</h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                Mangoes are highly perishable, so timing and handling decide quality. We source
                                directly from established orchards in <strong>Maharashtra</strong>, <strong>Gujarat</strong> and
                                <strong> Andhra Pradesh</strong>, and move fruit through a controlled cold chain
                                within hours of harvest.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-2 rounded-lg text-amber-600 mt-1"><MapPin className="h-5 w-5" /></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Direct Orchard Sourcing</h4>
                                        <p className="text-sm text-gray-600">Traceable, harvest-fresh fruit with no middlemen.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-2 rounded-lg text-amber-600 mt-1"><Snowflake className="h-5 w-5" /></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Cold-Chain Integrity</h4>
                                        <p className="text-sm text-gray-600">Pre-cooling and reefer transit to lock in freshness.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-amber-50 p-2 rounded-lg text-amber-600 mt-1"><ShieldCheck className="h-5 w-5" /></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Treatment & Compliance</h4>
                                        <p className="text-sm text-gray-600">VHT / HWT handling to meet importing-country norms.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-amber-50 p-6 rounded-2xl text-center transform translate-y-8">
                                <div className="text-4xl font-bold text-amber-600 mb-2">4</div>
                                <div className="text-gray-600 font-medium">Premium Varieties</div>
                            </div>
                            <div className="bg-brand-green/10 p-6 rounded-2xl text-center">
                                <div className="text-4xl font-bold text-brand-green mb-2">24-48h</div>
                                <div className="text-gray-600 font-medium">Harvest to Dispatch</div>
                            </div>
                            <div className="bg-orange-50 p-6 rounded-2xl text-center transform translate-y-8">
                                <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
                                <div className="text-gray-600 font-medium">Traceability</div>
                            </div>
                            <div className="bg-blue-50 p-6 rounded-2xl text-center">
                                <div className="text-4xl font-bold text-blue-600 mb-2">Sea + Air</div>
                                <div className="text-gray-600 font-medium">Freight Options</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Varieties */}
            <section id="varieties" className="py-20 bg-gray-50 scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="text-amber-600 font-bold tracking-wider uppercase mb-2">Product Portfolio</div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Signature Varieties</h2>
                        <p className="text-gray-600 text-lg">
                            Each variety is selected for its sweetness, aroma and shelf life — choose the
                            profile that fits your market.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {varieties.map((variety) => (
                            <Card key={variety.name} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-none shadow-md overflow-hidden">
                                <div className="aspect-[4/3] flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-100 to-orange-200">
                                    {variety.image ? (
                                        <img
                                            src={variety.image}
                                            alt={`${variety.name} mango`}
                                            loading="lazy"
                                            width="300"
                                            height="225"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <Sun className="h-16 w-16 text-amber-500" aria-hidden="true" />
                                    )}
                                </div>
                                <CardHeader>
                                    <Badge className={`w-fit ${variety.badgeColor} mb-2`}>{variety.badge}</Badge>
                                    <CardTitle className="text-xl font-bold">{variety.name}</CardTitle>
                                    <CardDescription>{variety.tagline}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                        <span className="text-gray-500 flex items-center gap-2"><MapPin size={14} /> Origin</span>
                                        <span className="font-semibold text-gray-900">{variety.origin}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                        <span className="text-gray-500 flex items-center gap-2"><Calendar size={14} /> Season</span>
                                        <span className="font-semibold text-gray-900">{variety.season}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                        <span className="text-gray-500 flex items-center gap-2"><Droplets size={14} /> Sweetness</span>
                                        <span className="font-semibold text-gray-900">{variety.brix} Brix</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm py-1">
                                        <span className="text-gray-500 flex items-center gap-2"><Award size={14} /> Fruit Size</span>
                                        <span className="font-semibold text-gray-900">{variety.size}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specifications & Packaging */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">Quality Specifications</h3>
                            <p className="text-gray-600 mb-6">
                                Every consignment is graded and inspected to meet international food-safety
                                standards. Custom specifications are available on request.
                            </p>
                            <Card>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Parameter</TableHead>
                                            <TableHead>Standard</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell className="font-medium">Maturity</TableCell><TableCell>Physiologically mature, uniform</TableCell></TableRow>
                                        <TableRow><TableCell className="font-medium">Brix (sweetness)</TableCell><TableCell>14 - 22° by variety</TableCell></TableRow>
                                        <TableRow><TableCell className="font-medium">Defects / Blemishes</TableCell><TableCell>5% Max</TableCell></TableRow>
                                        <TableRow><TableCell className="font-medium">Treatment</TableCell><TableCell>VHT / HWT as per destination</TableCell></TableRow>
                                        <TableRow><TableCell className="font-medium">Pesticide Residue</TableCell><TableCell>As per importing country norms</TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </Card>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">Packaging & Logistics</h3>
                            <p className="text-gray-600 mb-6">
                                Packaging and freight are chosen to protect the fruit and match your market's transit time.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Box className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Corrugated Boxes</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 3 kg / 4 kg / 5 kg</li>
                                        <li>• Ventilated, single-layer</li>
                                        <li>• Custom branding available</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Snowflake className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Reefer Containers</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• Controlled-atmosphere</li>
                                        <li>• Temperature 8 - 13°C</li>
                                        <li>• For sea freight</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Plane className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Air Freight</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 24 - 48h to shelf</li>
                                        <li>• For premium markets</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <ShieldCheck className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Certification</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• Phytosanitary Certificate</li>
                                        <li>• Certificate of Origin</li>
                                        <li>• Treatment & Lab Reports</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-12">
                        <div className="text-amber-600 font-bold tracking-wider uppercase mb-2">Buyer Questions</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-display">Mango Export FAQs</h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="bg-white border border-gray-200 rounded-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-green py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">Planning Your Mango Season Imports?</h2>
                    <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                        Mango is a short, fast-moving season — secure your quantities and rates early.
                    </p>
                    <Button asChild size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full shadow-lg">
                        <Link to="/contact?product=Indian%20Mangoes&subject=Bulk%20Orders#enquiry">Request a Mango Quote</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Mango;
