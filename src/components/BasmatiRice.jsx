import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wheat, Ship, PackageCheck, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import ComplianceSection from './ComplianceSection';
import basmatiRice from '../assets/basmati_rice.webp';

const SITE_URL = 'https://govindubrothers.com';

const varieties = [
    {
        name: '1121 Steam Basmati',
        badge: 'Flagship',
        badgeColor: 'bg-brand-green',
        description:
            'The world\'s longest basmati grain. Steamed to lock in aroma; grains stay separate and double in length on cooking. First choice for biryani and pilaf across the Gulf and North America.',
        specs: { 'Avg. Grain Length': '8.35 mm+', Moisture: '≤ 12.5%', Purity: '95% min', Broken: '≤ 1%' },
    },
    {
        name: '1121 Golden Sella',
        badge: 'Gulf Favourite',
        badgeColor: 'bg-amber-500',
        description:
            'Parboiled basmati with a signature golden hue. Firm, non-sticky grains that hold up to restaurant and catering (HORECA) use — the highest-volume choice in Saudi Arabia and Jordan.',
        specs: { 'Avg. Grain Length': '8.30 mm+', Moisture: '≤ 12.5%', Purity: '95% min', Broken: '≤ 1%' },
    },
    {
        name: '1121 White / Creamy Sella',
        badge: 'HORECA',
        badgeColor: 'bg-orange-500',
        description:
            'Parboiled without the golden tint — the nutrition retention and firm cooking of sella with a classic white appearance preferred in Iraq, Kuwait and the UAE.',
        specs: { 'Avg. Grain Length': '8.30 mm+', Moisture: '≤ 12.5%', Purity: '95% min', Broken: '≤ 1%' },
    },
    {
        name: 'Pusa Basmati (1509 / 1401)',
        badge: 'Value Pick',
        badgeColor: 'bg-blue-600',
        description:
            'Excellent aroma and elongation at a sharper price point. Available as steam, sella and golden sella — well suited to private-label retail packs and price-sensitive tenders.',
        specs: { 'Avg. Grain Length': '7.40 mm+', Moisture: '≤ 12.5%', Purity: '95% min', Broken: '≤ 2%' },
    },
    {
        name: 'Traditional Basmati',
        badge: 'Premium Aroma',
        badgeColor: 'bg-purple-600',
        description:
            'GI-tagged traditional basmati from the Himalayan foothills with the strongest natural aroma. Aged 12–24 months for connoisseur and specialty retail markets in the UK and EU.',
        specs: { 'Avg. Grain Length': '7.20 mm+', Moisture: '≤ 12.5%', Purity: '95% min', Broken: '≤ 2%' },
    },
];

const faqs = [
    {
        question: 'What is the difference between steam and sella (parboiled) basmati?',
        answer:
            'Steam basmati is steamed after milling, keeping a bright white grain and delicate texture. Sella basmati is parboiled in the husk, which hardens the grain, retains nutrients, and makes it almost impossible to overcook — ideal for restaurants and catering. Golden sella gets its colour from the parboiling process, not from any additive.',
    },
    {
        question: 'What is your minimum order quantity (MOQ) for basmati rice export?',
        answer:
            'Our standard MOQ is one 20-ft FCL container (approximately 18–20 MT). For private-label retail packs we can discuss smaller trial shipments depending on destination and packaging.',
    },
    {
        question: 'Which packaging options do you offer?',
        answer:
            'Consumer packs from 1 kg to 10 kg and bulk bags of 25–50 kg, in BOPP laminated, non-woven, PP and jute bags. We support full private-label packing with your brand, artwork and destination-language labelling, including Arabic labels for GCC markets.',
    },
    {
        question: 'How is your basmati rice aged and quality-checked?',
        answer:
            'Our basmati is aged 12–24 months for cooking performance, Sortex colour-sorted for uniformity, and every batch is lab-tested for moisture, purity and pesticide residues, with a certificate of analysis (COA) issued per shipment.',
    },
    {
        question: 'Which ports do you ship basmati rice from, and on what terms?',
        answer:
            'We ship primarily from Nhava Sheva (Mumbai), Mundra and Chennai on FOB, CFR or CIF terms. Payment is typically by irrevocable letter of credit (LC) at sight or agreed advance/balance terms for established buyers.',
    },
];

const complianceItems = [
    { name: 'APEDA Registration (RCMC)', status: 'active', description: 'Registered rice exporter with India\'s Agricultural & Processed Food Products Export Development Authority.' },
    { name: 'FSSAI License', status: 'active', description: 'Licensed under India\'s national food safety authority for processing and export of food products.' },
    { name: 'Importer-Exporter Code (IEC)', status: 'active', description: 'Government of India IEC held for direct export shipments worldwide.' },
    { name: 'Halal Certification', status: 'process', description: 'Halal certification for GCC and Southeast Asian markets, covering processing and packing.' },
    { name: 'US FDA Registration & FSVP Support', status: 'process', description: 'Facility registration, Prior Notice filing and FSVP documentation support for US importers.' },
    { name: 'EU MRL Batch Testing', status: 'process', description: 'Per-batch pesticide residue testing (including tricyclazole) against EU and UK MRLs at accredited labs.' },
];

const BasmatiRice = () => {
    return (
        <div className="min-h-screen">
            <SEO
                title="Basmati Rice Exporter from India — 1121 Steam, Golden Sella & Pusa"
                description="Premium basmati rice exporter from India (HS Code 10063020). 1121 Steam, Golden Sella, White Sella, Pusa and Traditional basmati. Aged 12-24 months, 8.35mm+ grains, private-label packing, worldwide shipping."
                keywords="basmati rice exporter India, 1121 basmati rice supplier, golden sella basmati, 1121 steam basmati, basmati rice HS code 10063020, private label basmati rice, basmati rice bulk supplier"
                url="/basmati-rice"
                alternates={[
                    { hrefLang: 'en', href: '/basmati-rice' },
                    { hrefLang: 'ar', href: '/ar/basmati-rice' },
                    { hrefLang: 'x-default', href: '/basmati-rice' },
                ]}
            />

            {/* Language switcher */}
            <div className="bg-gray-100 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex gap-4">
                    <span className="font-semibold text-brand-green">English</span>
                    <Link to="/ar/basmati-rice" className="text-gray-600 hover:text-brand-green">العربية</Link>
                </div>
            </div>

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    name: 'Basmati Rice (1121 Steam, Sella, Pusa, Traditional)',
                    image: `${SITE_URL}/og-image.jpg`,
                    description:
                        'Premium Indian basmati rice for export: 1121 Steam, Golden Sella, White Sella, Pusa and Traditional varieties. Aged 12-24 months, Sortex cleaned, lab tested.',
                    brand: { '@type': 'Brand', name: 'Govindu Brothers Enterprises' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'HS Code', value: '10063020' },
                        { '@type': 'PropertyValue', name: 'Average Grain Length', value: '8.35 mm (1121)' },
                        { '@type': 'PropertyValue', name: 'Moisture', value: 'Max 12.5%' },
                        { '@type': 'PropertyValue', name: 'Ageing', value: '12-24 months' },
                    ],
                })}
            </script>

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: faqs.map((faq) => ({
                        '@type': 'Question',
                        name: faq.question,
                        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                    })),
                })}
            </script>

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
                        { '@type': 'ListItem', position: 3, name: 'Basmati Rice', item: `${SITE_URL}/basmati-rice` },
                    ],
                })}
            </script>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={basmatiRice}
                        alt="Premium Indian basmati rice grains"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-brand-green text-white mb-4">HS Code: 10063020</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl">
                        Basmati Rice Exporter from India
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        1121 Steam, Golden Sella, White Sella, Pusa and Traditional basmati — aged 12–24
                        months, Sortex cleaned and lab tested. Consumer packs and bulk, with full
                        private-label support.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Basmati%20Rice#enquiry">
                                Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                            <Link to="/export-markets">Export Market Compliance</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Varieties */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">Our Basmati Varieties</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Every grade is matched to how our buyers actually use it — from Gulf HORECA
                            kitchens to premium retail shelves in the UK and North America.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {varieties.map((v) => (
                            <Card key={v.name} className="hover:shadow-lg transition-shadow flex flex-col">
                                <CardHeader>
                                    <Badge className={`w-fit ${v.badgeColor} text-white mb-2`}>{v.badge}</Badge>
                                    <CardTitle className="text-xl">{v.name}</CardTitle>
                                    <CardDescription>{v.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="mt-auto">
                                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t pt-4">
                                        {Object.entries(v.specs).map(([k, val]) => (
                                            <React.Fragment key={k}>
                                                <dt className="text-gray-500">{k}</dt>
                                                <dd className="text-gray-900 font-medium text-right">{val}</dd>
                                            </React.Fragment>
                                        ))}
                                    </dl>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why us */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Built for Serious Rice Importers
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Wheat className="h-8 w-8 text-brand-green" />, title: 'Aged 12–24 Months', text: 'Properly aged paddy for maximum elongation and non-sticky cooking — verified per lot.' },
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'Lab Tested Batches', text: 'Moisture, purity and pesticide-residue testing with a COA accompanying every shipment.' },
                            { icon: <PackageCheck className="h-8 w-8 text-brand-green" />, title: 'Private Label Ready', text: '1kg–50kg packs in BOPP, non-woven, PP or jute with your brand and destination-language labels.' },
                            { icon: <Ship className="h-8 w-8 text-brand-green" />, title: 'FOB / CFR / CIF', text: 'Shipments from Nhava Sheva, Mundra and Chennai with complete export documentation.' },
                        ].map((f) => (
                            <Card key={f.title} className="text-center p-6">
                                <CardContent className="pt-6">
                                    <div className="flex justify-center mb-4">{f.icon}</div>
                                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{f.title}</h3>
                                    <p className="text-gray-600 text-sm">{f.text}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <ComplianceSection
                items={complianceItems}
                note="Basmati exports live and die on compliance. Here is exactly where we stand — and every commercial offer includes the current documents."
            />

            {/* FAQ */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Basmati Export FAQs
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="border-b border-gray-200 pb-4">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-brand-green mb-4">
                        Get a Basmati Offer Within 48 Hours
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        Tell us your variety, grade, packaging and destination port — we respond with a
                        complete offer including specs, COA format and shipment schedule.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Basmati%20Rice#enquiry">Send Enquiry</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-brand-green text-brand-green hover:bg-green-50">
                            <Link to="/parboiled-rice">Also Exporting: Parboiled Rice</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BasmatiRice;
