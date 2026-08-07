import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, Globe, ShieldCheck, Thermometer, Droplets, MapPin, Box, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import redChilliHero from '../assets/red-chilli-hero.webp';
import tejaS17 from '../assets/teja-s17.webp';
import sannamS4 from '../assets/sannam-s4.webp';
import wrinkle273 from '../assets/wrinkle-273.webp';
import chilli341 from '../assets/chilli-341.webp';
import SEO from './SEO';

const RedChilli = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <SEO
                title="Premium Indian Red Chillies"
                description="Export quality Indian Red Chillies including Teja S17, Sannam S4, and Wrinkle 273. Sourced from Warangal and Guntur for global markets."
                keywords="Indian Red Chilli export, Teja S17 chilli, Sannam S4 chilli, Guntur chilli, dry red chilli exporters India, Warangal chilli market"
                url="/red-chilli"
            />

            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Product",
                    "name": "Indian Red Chilli (Teja S17, Sannam S4)",
                    "description": "Premium quality dry red chillies sourced from Guntur and Warangal, available in Teja S17, Sannam S4, and other varieties.",
                    "image": [redChilliHero],
                    "brand": {
                        "@type": "Brand",
                        "name": "Govindu Brothers"
                    },
                    "offers": {
                        "@type": "AggregateOffer",
                        "availability": "https://schema.org/InStock",
                        "priceCurrency": "USD",
                        "offerCount": "4"
                    }
                })}
            </script>

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={redChilliHero}
                        alt="Premium Indian Red Chillies"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 to-black/60" />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center text-white">
                    <Badge className="bg-orange-500 hover:bg-orange-600 border-none px-4 py-1 text-base mb-6 animate-fade-in">
                        Strategic Export Product
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display tracking-tight leading-tight">
                        The Red Gold of India
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
                        Premium quality Red Chillies sourced directly from the heartlands of Telangana and Andhra Pradesh.
                        Delivering spice to Sri Lanka, Malaysia, Thailand, Singapore, Bangladesh, Indonesia, and China.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                            <Link to="/contact?product=Red%20Chillies#enquiry">Request Quotation</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-brand-green hover:bg-white/10 hover:text-white font-semibold px-8 py-6 text-lg rounded-full backdrop-blur-sm">
                            View Specifications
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
                            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-display">Sourced from the Spice Capitals</h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                We maintain direct procurement networks in the world's most renowned chilli markets.
                                Our strategic presence in <strong>Warangal</strong> and <strong>Khammam</strong> (Telangana) and
                                <strong>Guntur</strong> (Andhra Pradesh) ensures we secure the finest lots at the peak of harvest.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="bg-red-50 p-2 rounded-lg text-red-600 mt-1">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Direct Origin Sourcing</h4>
                                        <p className="text-sm text-gray-600">Eliminating middlemen to guarantee traceability and competitive pricing.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-red-50 p-2 rounded-lg text-red-600 mt-1">
                                        <ShieldCheck className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Rigorous Quality Control</h4>
                                        <p className="text-sm text-gray-600">Stringent checks for moisture, aflatoxin, and pesticide residues.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-red-50 p-2 rounded-lg text-red-600 mt-1">
                                        <Globe className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Global Export Standards</h4>
                                        <p className="text-sm text-gray-600">Compliant with import regulations of major Asian markets.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-red-50 p-6 rounded-2xl text-center transform translate-y-8">
                                <div className="text-4xl font-bold text-red-600 mb-2">3+</div>
                                <div className="text-gray-600 font-medium">Major Sourcing Hubs</div>
                            </div>
                            <div className="bg-brand-green/10 p-6 rounded-2xl text-center">
                                <div className="text-4xl font-bold text-brand-green mb-2">7+</div>
                                <div className="text-gray-600 font-medium">Export Destinations</div>
                            </div>
                            <div className="bg-orange-50 p-6 rounded-2xl text-center transform translate-y-8">
                                <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
                                <div className="text-gray-600 font-medium">Traceability</div>
                            </div>
                            <div className="bg-blue-50 p-6 rounded-2xl text-center">
                                <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                                <div className="text-gray-600 font-medium">Support</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Varieties Catalogue */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="text-red-600 font-bold tracking-wider uppercase mb-2">Product Portfolio</div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">Signature Varieties</h2>
                        <p className="text-gray-600 text-lg">
                            Explore our range of premium Indian red chillies, each selected for its unique characteristics of heat, color, and flavor profile.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Teja S17 */}
                        <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-none shadow-md overflow-hidden">
                            <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden">
                                <img src={tejaS17} alt="Teja S17 Chilli" loading="lazy" width="300" height="225" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <CardHeader>
                                <Badge className="w-fit bg-red-600 mb-2">High Pungency</Badge>
                                <CardTitle className="text-xl font-bold">Teja S17</CardTitle>
                                <CardDescription>The fiery favorite of international markets.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Thermometer size={14} /> Heat (SHU)</span>
                                    <span className="font-semibold text-gray-900">75k - 100k</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Droplets size={14} /> Color (ASTA)</span>
                                    <span className="font-semibold text-gray-900">50 - 70</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1">
                                    <span className="text-gray-500 flex items-center gap-2"><Award size={14} /> Type</span>
                                    <span className="font-semibold text-gray-900">Stem / Stemless</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Sannam S4 */}
                        <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-none shadow-md overflow-hidden">
                            <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden">
                                <img src={sannamS4} alt="Sannam S4 Chilli" loading="lazy" width="300" height="225" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <CardHeader>
                                <Badge className="w-fit bg-orange-500 mb-2">Medium Pungency</Badge>
                                <CardTitle className="text-xl font-bold">Sannam S4/334</CardTitle>
                                <CardDescription>The global standard for general use.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Thermometer size={14} /> Heat (SHU)</span>
                                    <span className="font-semibold text-gray-900">25k - 35k</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Droplets size={14} /> Color (ASTA)</span>
                                    <span className="font-semibold text-gray-900">40 - 50</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1">
                                    <span className="text-gray-500 flex items-center gap-2"><Award size={14} /> Type</span>
                                    <span className="font-semibold text-gray-900">Stem / Stemless</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Wrinkle 273 */}
                        <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-none shadow-md overflow-hidden">
                            <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden">
                                <img src={wrinkle273} alt="Wrinkle 273 Chilli" loading="lazy" width="300" height="225" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <CardHeader>
                                <Badge className="w-fit bg-red-800 mb-2">High Color</Badge>
                                <CardTitle className="text-xl font-bold">Wrinkle 273</CardTitle>
                                <CardDescription>Deep red color for premium extracts.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Thermometer size={14} /> Heat (SHU)</span>
                                    <span className="font-semibold text-gray-900">25k - 30k</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Droplets size={14} /> Color (ASTA)</span>
                                    <span className="font-semibold text-gray-900">90 - 110</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1">
                                    <span className="text-gray-500 flex items-center gap-2"><Award size={14} /> Type</span>
                                    <span className="font-semibold text-gray-900">Wrinkled</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 341 Variety */}
                        <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-none shadow-md overflow-hidden">
                            <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center overflow-hidden">
                                <img src={chilli341} alt="341 Chilli Variety" loading="lazy" width="300" height="225" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <CardHeader>
                                <Badge className="w-fit bg-red-700 mb-2">Semi-Wrinkle</Badge>
                                <CardTitle className="text-xl font-bold">341 Variety</CardTitle>
                                <CardDescription>Perfect balance of heat and color.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Thermometer size={14} /> Heat (SHU)</span>
                                    <span className="font-semibold text-gray-900">45k - 55k</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1 border-b border-gray-100">
                                    <span className="text-gray-500 flex items-center gap-2"><Droplets size={14} /> Color (ASTA)</span>
                                    <span className="font-semibold text-gray-900">70 - 80</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-1">
                                    <span className="text-gray-500 flex items-center gap-2"><Award size={14} /> Type</span>
                                    <span className="font-semibold text-gray-900">Semi-Wrinkle</span>
                                </div>
                            </CardContent>
                        </Card>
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
                                We adhere to strict quality parameters to ensure our products meet international food safety standards. Custom specifications available upon request.
                            </p>
                            <Card>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Parameter</TableHead>
                                            <TableHead>Standard Limit</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell className="font-medium">Moisture</TableCell>
                                            <TableCell>12% Max</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">Foreign Matter</TableCell>
                                            <TableCell>1% Max</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">Loose Seeds</TableCell>
                                            <TableCell>2% Max</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">Broken / Damaged</TableCell>
                                            <TableCell>2% Max</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">Aflatoxin</TableCell>
                                            <TableCell>As per importing country norms</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </Card>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">Packaging & Logistics</h3>
                            <p className="text-gray-600 mb-6">
                                Our packaging solutions are designed to preserve freshness, pungency, and color during transit.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Box className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Jute Bags</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 5kg / 10kg / 25kg</li>
                                        <li>• Eco-friendly option</li>
                                        <li>• Traditional appeal</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Box className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">PP Bags</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 5kg / 10kg / 25kg / 50kg</li>
                                        <li>• Moisture resistant</li>
                                        <li>• Durable for long transit</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <Truck className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Container Load</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• 20ft: Approx 6-7 MT</li>
                                        <li>• 40ft: Approx 13-14 MT</li>
                                    </ul>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <ShieldCheck className="h-8 w-8 text-brand-green mb-3" />
                                    <h4 className="font-bold text-gray-900 mb-2">Certification</h4>
                                    <ul className="text-sm text-gray-600 space-y-1">
                                        <li>• Phytosanitary Certificate</li>
                                        <li>• Certificate of Origin</li>
                                        <li>• Third-party Lab Reports</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-brand-green py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">Ready to Order Premium Indian Red Chillies?</h2>
                    <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                        Get the best market rates and assured quality for your export requirements.
                    </p>
                    <Button size="lg" className="bg-white text-brand-green hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full shadow-lg">
                        Contact Us Today
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default RedChilli;
