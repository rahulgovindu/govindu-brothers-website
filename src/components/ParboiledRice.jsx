import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ship, Container, Handshake, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import ComplianceSection from './ComplianceSection';
import parboiledRice from '../assets/parboiled_rice.jpg';

const SITE_URL = 'https://govindubrothers.com';

const grades = [
    {
        name: 'IR64 Parboiled 5% Broken',
        badge: 'Export Standard',
        badgeColor: 'bg-brand-green',
        description:
            'The workhorse of West African and Gulf markets. Long-grain, Sortex-cleaned parboiled rice with uniform golden colour and consistent cooking quality, shipped in high volume year-round.',
        specs: { Broken: '5% max', Moisture: '≤ 14%', 'Foreign Matter': '≤ 0.1%', Sortex: 'Double pass' },
    },
    {
        name: 'IR64 Parboiled 25% Broken',
        badge: 'Value Grade',
        badgeColor: 'bg-blue-600',
        description:
            'Price-competitive grade for tender business and high-volume staple markets. Same parboiling and cleaning line as our 5% grade, with a higher broken tolerance.',
        specs: { Broken: '25% max', Moisture: '≤ 14%', 'Foreign Matter': '≤ 0.5%', Sortex: 'Single pass' },
    },
    {
        name: 'Swarna Parboiled',
        badge: 'Staple Choice',
        badgeColor: 'bg-amber-600',
        description:
            'Medium-grain parboiled rice from the deltas of Andhra Pradesh and Telangana. A trusted staple grade for Bangladesh, Sri Lanka and East African markets.',
        specs: { Broken: '5–15%', Moisture: '≤ 14%', 'Foreign Matter': '≤ 0.25%', Sortex: 'On request' },
    },
    {
        name: 'Sona Masoori (Raw & Parboiled)',
        badge: 'Premium Staple',
        badgeColor: 'bg-purple-600',
        description:
            'Lightweight, low-starch medium grain preferred by South Asian diaspora communities worldwide. Available raw, steamed or parboiled in retail and bulk packs.',
        specs: { Broken: '5% max', Moisture: '≤ 13.5%', 'Foreign Matter': '≤ 0.1%', Sortex: 'Double pass' },
    },
];

const faqs = [
    {
        question: 'What quantities of parboiled rice can you supply?',
        answer:
            'We supply from single 20-ft containers (approx. 24–25 MT of parboiled rice) up to multi-container monthly programs. For bulk and breakbulk enquiries to West African ports we quote against your target volumes and shipment windows.',
    },
    {
        question: 'Which ports and shipping terms do you work with for West Africa?',
        answer:
            'We ship from Kakinada, Chennai and Nhava Sheva to Cotonou, Abidjan, Lomé, Conakry, Freetown, Monrovia and other West African ports on FOB, CFR or CIF terms, with transshipment options via Lomé and Abidjan for landlocked destinations like Burkina Faso and Niger.',
    },
    {
        question: 'What payment terms do you accept for parboiled rice shipments?',
        answer:
            'Irrevocable letter of credit (LC) at sight is standard. For established relationships we work with agreed advance/balance structures. We understand documentary requirements for francophone West African banks and provide complete, clean document sets.',
    },
    {
        question: 'Can you match a sample or an existing specification?',
        answer:
            'Yes. Send us your current specification or a physical sample and we counter-sample from matching lots before contract. Pre-shipment inspection by SGS, Intertek or Bureau Veritas can be arranged at buyer request.',
    },
    {
        question: 'Do you offer private-label bags for parboiled rice?',
        answer:
            'Yes — 5 kg to 50 kg woven PP and BOPP bags printed with your brand, in English, French, Portuguese or Arabic. Artwork support is included, and we hold bag stock for repeat programs.',
    },
];

const complianceItems = [
    { name: 'APEDA Registration (RCMC)', status: 'active', description: 'Registered rice exporter with India\'s agricultural export authority — required for all Indian rice shipments.' },
    { name: 'FSSAI License', status: 'active', description: 'Licensed under India\'s national food safety authority for processing and export of food products.' },
    { name: 'Importer-Exporter Code (IEC)', status: 'active', description: 'Government of India IEC held for direct export shipments worldwide.' },
    { name: 'Phytosanitary & Fumigation', status: 'active', description: 'Phytosanitary certificate and fumigation (per destination regulation) arranged for every shipment.' },
    { name: 'Halal Certification', status: 'process', description: 'Halal certification covering processing and packing for Gulf and Southeast Asian buyers.' },
    { name: 'Pre-Shipment Inspection', status: 'process', description: 'Standing arrangements with SGS / Intertek / Bureau Veritas for buyer-nominated PSI at load port.' },
];

const ParboiledRice = () => {
    return (
        <div className="min-h-screen">
            <SEO
                title="Parboiled Rice Exporter from India — IR64 5% & 25% Broken, Swarna"
                description="Indian parboiled rice exporter (HS Code 10063010). IR64 5% and 25% broken, Swarna parboiled and Sona Masoori. Sortex cleaned, container and bulk shipments to West Africa, Gulf and Asia. LC terms accepted."
                keywords="parboiled rice exporter India, IR64 parboiled rice 5% broken, parboiled rice supplier West Africa, Swarna parboiled rice, rice HS code 10063010, sella rice bulk supplier, Sona Masoori exporter"
                url="/parboiled-rice"
                alternates={[
                    { hrefLang: 'en', href: '/parboiled-rice' },
                    { hrefLang: 'ar', href: '/ar/parboiled-rice' },
                    { hrefLang: 'fr', href: '/fr/parboiled-rice' },
                    { hrefLang: 'x-default', href: '/parboiled-rice' },
                ]}
            />

            {/* Language switcher */}
            <div className="bg-gray-100 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex gap-4">
                    <span className="font-semibold text-brand-green">English</span>
                    <Link to="/ar/parboiled-rice" className="text-gray-600 hover:text-brand-green">العربية</Link>
                    <Link to="/fr/parboiled-rice" className="text-gray-600 hover:text-brand-green">Français</Link>
                </div>
            </div>

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    name: 'Parboiled Rice (IR64 5%/25% Broken, Swarna, Sona Masoori)',
                    image: `${SITE_URL}/og-image.jpg`,
                    description:
                        'Indian parboiled rice for export: IR64 5% and 25% broken, Swarna parboiled and Sona Masoori. Sortex cleaned, lab tested, container and bulk shipments.',
                    brand: { '@type': 'Brand', name: 'Govindu Brothers Enterprises' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'HS Code', value: '10063010' },
                        { '@type': 'PropertyValue', name: 'Broken', value: '5% / 25%' },
                        { '@type': 'PropertyValue', name: 'Moisture', value: 'Max 14%' },
                        { '@type': 'PropertyValue', name: 'Cleaning', value: 'Sortex colour sorted' },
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
                        { '@type': 'ListItem', position: 3, name: 'Parboiled Rice', item: `${SITE_URL}/parboiled-rice` },
                    ],
                })}
            </script>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={parboiledRice}
                        alt="Indian parboiled rice grains"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-brand-green text-white mb-4">HS Code: 10063010</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl">
                        Parboiled Rice Exporter from India
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        IR64 5% and 25% broken, Swarna parboiled and Sona Masoori — Sortex cleaned,
                        consistently graded, and shipped in containers or bulk to West Africa, the Gulf
                        and Asia.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Parboiled%20Rice#enquiry">
                                Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                            <Link to="/basmati-rice">Looking for Basmati?</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Grades */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">Grades & Specifications</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Specifications we contract against — and match with pre-shipment samples on request.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {grades.map((g) => (
                            <Card key={g.name} className="hover:shadow-lg transition-shadow flex flex-col">
                                <CardHeader>
                                    <Badge className={`w-fit ${g.badgeColor} text-white mb-2`}>{g.badge}</Badge>
                                    <CardTitle className="text-xl">{g.name}</CardTitle>
                                    <CardDescription>{g.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="mt-auto">
                                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t pt-4">
                                        {Object.entries(g.specs).map(([k, val]) => (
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

            {/* West Africa focus */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            A Supplier Built for African & Gulf Trade
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Parboiled rice is a relationship business. We structure every offer around the
                            realities of your port, bank and season.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Container className="h-8 w-8 text-brand-green" />, title: 'Container & Bulk', text: '20-ft/40-ft FCL programs and breakbulk parcels for high-volume buyers.' },
                            { icon: <Ship className="h-8 w-8 text-brand-green" />, title: 'West Africa Routes', text: 'Regular sailings to Cotonou, Abidjan, Lomé, Conakry, Freetown and Monrovia.' },
                            { icon: <Handshake className="h-8 w-8 text-brand-green" />, title: 'LC-First Payments', text: 'Clean documentary practice with LC at sight; familiar with francophone bank requirements.' },
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'Verified Quality', text: 'Sortex cleaning, moisture control and optional SGS/Intertek pre-shipment inspection.' },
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
                note="Documentation-first exporting: every offer states exactly which certificates and inspections back the shipment."
            />

            {/* FAQ */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Parboiled Rice Export FAQs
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
                        Send Us Your Specification
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        Grade, broken percentage, packing, destination port and target volume — we reply
                        with a workable offer and shipment plan within 48 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Parboiled%20Rice#enquiry">Send Enquiry</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-brand-green text-brand-green hover:bg-green-50">
                            <Link to="/export-markets">See Market Compliance</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ParboiledRice;
