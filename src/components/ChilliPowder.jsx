import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, FlaskConical, PackageCheck, Factory } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import ComplianceSection from './ComplianceSection';
import chilliHero from '../assets/red-chilli-hero.webp';

const SITE_URL = 'https://govindubrothers.com';

const grades = [
    {
        name: 'Teja S17 Powder (Hot)',
        badge: 'High Heat',
        badgeColor: 'bg-red-600',
        description:
            'Ground from Guntur-Warangal Teja S17 chillies — among the hottest commercial varieties in the world. Preferred for oleoresin-grade heat in Asian markets and hot blends.',
        specs: { 'Heat (SHU)': '75,000–100,000', 'ASTA Colour': '60–90', Moisture: '≤ 10%', Mesh: '40–60' },
    },
    {
        name: 'Sannam S4 Powder (Medium)',
        badge: 'All-Purpose',
        badgeColor: 'bg-orange-500',
        description:
            'The global standard for seasoning and spice mixes. Balanced pungency with rich red colour, widely used by food manufacturers in the USA, UK and Gulf.',
        specs: { 'Heat (SHU)': '25,000–40,000', 'ASTA Colour': '90–110', Moisture: '≤ 10%', Mesh: '40–60' },
    },
    {
        name: 'High-Colour Powder (Kashmiri Style)',
        badge: 'High Colour',
        badgeColor: 'bg-red-800',
        description:
            'Low-heat, deep-red powder ground from high-ASTA varieties like Wrinkle 273 and Byadgi-type chillies — for buyers who need colour without pungency.',
        specs: { 'Heat (SHU)': '5,000–15,000', 'ASTA Colour': '120–160', Moisture: '≤ 10%', Mesh: '40–60' },
    },
    {
        name: 'Custom Blends & Crushed Chilli',
        badge: 'Made to Spec',
        badgeColor: 'bg-brand-green',
        description:
            'Blended to your target SHU and ASTA values, plus crushed chilli flakes (with or without seeds) for pizza chains, sauce makers and seasoning houses.',
        specs: { 'Heat (SHU)': 'To spec', 'ASTA Colour': 'To spec', Moisture: '≤ 10%', Mesh: 'Custom' },
    },
];

const faqs = [
    {
        question: 'How do you control aflatoxin and pesticide residues in chilli powder?',
        answer:
            'Raw chillies are sourced from trusted farm networks, dried on raised platforms, and every production lot is lab-tested for aflatoxin, Sudan dyes and pesticide residues before grinding. A certificate of analysis accompanies every shipment, and we test to the standards of the destination market — including EU and US limits.',
    },
    {
        question: 'Can you supply steam-sterilized chilli powder?',
        answer:
            'Yes. For US, EU and Japanese buyers requiring reduced microbial loads, we offer steam-sterilized chilli powder that meets typical specifications for total plate count, yeast, mould and salmonella absence.',
    },
    {
        question: 'What packaging do you offer for chilli powder exports?',
        answer:
            'Standard export packing is 25 kg multi-wall paper or PP bags with food-grade liners. We also offer 50 g to 1 kg retail packs with private-label printing, and bulk totes for industrial buyers.',
    },
    {
        question: 'What is the minimum order quantity for chilli powder?',
        answer:
            'One 20-ft container (approximately 12–14 MT of chilli powder) is our standard MOQ. Trial orders and mixed containers (whole chilli plus powder) can be discussed.',
    },
    {
        question: 'Can you match our existing chilli powder specification?',
        answer:
            'Send us your spec sheet — target SHU, ASTA colour, mesh size, moisture and micro limits — and we will counter-sample from matching lots. We routinely blend to hit precise heat and colour values batch after batch.',
    },
];

const complianceItems = [
    { name: 'APEDA Registration (RCMC)', status: 'active', description: 'Registered exporter with India\'s agricultural export development authority.' },
    { name: 'FSSAI License', status: 'active', description: 'Licensed under India\'s national food safety authority for spice processing and export.' },
    { name: 'Importer-Exporter Code (IEC)', status: 'active', description: 'Government of India IEC held for direct export shipments worldwide.' },
    { name: 'Spices Board Registration', status: 'process', description: 'Registration with the Spices Board of India (CRES) for value-added spice exports.' },
    { name: 'US FDA Registration', status: 'process', description: 'Facility registration and Prior Notice support for US-bound spice shipments.' },
    { name: 'Halal & Steam Sterilization', status: 'process', description: 'Halal certification and validated steam-sterilization capability for micro-sensitive markets.' },
];

const ChilliPowder = () => {
    return (
        <div className="min-h-screen">
            <SEO
                title="Chilli Powder Exporter from India — Teja, Sannam & High-Colour Grades"
                description="Indian red chilli powder exporter (HS Code 09042211). Teja S17 hot powder, Sannam S4 medium, Kashmiri-style high-colour and custom SHU/ASTA blends. Aflatoxin tested, steam-sterilized options, 25kg bulk and private label."
                keywords="chilli powder exporter India, red chilli powder supplier, Teja chilli powder, Sannam S4 powder, chilli powder HS code 09042211, high ASTA chilli powder, bulk chilli powder 25kg, steam sterilized chilli powder"
                url="/chilli-powder"
            />

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    name: 'Red Chilli Powder (Teja S17, Sannam S4, High-Colour, Custom Blends)',
                    image: `${SITE_URL}/og-image.jpg`,
                    description:
                        'Indian red chilli powder for export: Teja S17 hot grade, Sannam S4 all-purpose, Kashmiri-style high-colour and custom SHU/ASTA blends. Aflatoxin tested with COA per shipment.',
                    brand: { '@type': 'Brand', name: 'Govindu Brothers Enterprises' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'HS Code', value: '09042211' },
                        { '@type': 'PropertyValue', name: 'Heat Range', value: '5,000–100,000 SHU' },
                        { '@type': 'PropertyValue', name: 'ASTA Colour', value: '60–160' },
                        { '@type': 'PropertyValue', name: 'Moisture', value: 'Max 10%' },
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
                        { '@type': 'ListItem', position: 3, name: 'Chilli Powder', item: `${SITE_URL}/chilli-powder` },
                    ],
                })}
            </script>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={chilliHero}
                        alt="Red chilli powder and dried Indian chillies"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-red-600 text-white mb-4">HS Code: 09042211</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl">
                        Chilli Powder Exporter from India
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        Teja S17 hot grade, Sannam S4 all-purpose and Kashmiri-style high-colour powder —
                        blended to your exact SHU and ASTA targets, aflatoxin-tested on every lot.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Chilli%20Powder#enquiry">
                                Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                            <Link to="/red-chilli">Whole Dried Chillies</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Grades */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">Powder Grades</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Ground in food-grade facilities from the same Guntur-Warangal belt chillies we
                            export whole — so heat and colour stay consistent lot after lot.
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

            {/* Why us */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Spice-Grade Quality Control
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'Aflatoxin Tested', text: 'Every lot tested for aflatoxin, Sudan dyes and pesticide residues to destination-market limits.' },
                            { icon: <Flame className="h-8 w-8 text-brand-green" />, title: 'Blended to Spec', text: 'Target SHU and ASTA values hit consistently through controlled lot blending.' },
                            { icon: <Factory className="h-8 w-8 text-brand-green" />, title: 'Steam Sterilization', text: 'Optional steam treatment for microbe-sensitive US, EU and Japanese buyers.' },
                            { icon: <PackageCheck className="h-8 w-8 text-brand-green" />, title: 'Bulk & Retail Packs', text: '25kg lined bags for industry; 50g–1kg private-label packs for retail programs.' },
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
                note="Spices face the strictest import scrutiny of any food category. We test to the rules of your market — not just ours."
            />

            {/* FAQ */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Chilli Powder Export FAQs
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
            <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-brand-green mb-4">
                        Send Your Spec Sheet — Get a Counter-Sample
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        Tell us your SHU, ASTA, mesh and micro requirements. We respond with matching lot
                        samples, a full COA format and delivered pricing.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Chilli%20Powder#enquiry">Send Enquiry</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-brand-green text-brand-green hover:bg-green-50">
                            <Link to="/red-chilli">Explore Whole Chillies</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ChilliPowder;
