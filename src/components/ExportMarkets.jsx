import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import { breadcrumb, collectionPage, ORG_ID } from '../utils/schemas';

const SITE_URL = 'https://govindubrothers.com';

// Each market block: the real import requirements + where we stand.
// When a certification is obtained, update the matching item in the
// product pages' complianceItems and the wording here.
const markets = [
    {
        id: 'usa',
        region: 'United States & Canada',
        flagEmoji: '🇺🇸 🇨🇦',
        headline: 'FDA-ready documentation for North American importers',
        summary:
            'The US is one of the largest markets for Indian basmati and chilli powder, served through ethnic-food distributors and repackers. Canada follows a similar structure under CFIA.',
        requirements: [
            'US FDA Food Facility Registration and a US Agent for foreign facilities',
            'Prior Notice filing for every shipment entering the US',
            'FSMA Foreign Supplier Verification Program (FSVP) documentation for your importer',
            'Canada: CFIA Safe Food for Canadians (SFCR) licensed importer + bilingual EN/FR labels',
        ],
        ourReadiness:
            'We prepare complete FSVP support files — specs, process flow, hazard analysis, COAs and traceability — so your compliance team can onboard us as a verified foreign supplier without friction.',
        products: ['Basmati Rice', 'Chilli Powder', 'Whole Spices'],
    },
    {
        id: 'uk-eu',
        region: 'United Kingdom & European Union',
        flagEmoji: '🇬🇧 🇪🇺',
        headline: 'MRL-tested supply for the strictest residue regimes',
        summary:
            'UK basmati brands and EU consolidators buy on documented purity and pesticide compliance. The UK Basmati Code of Practice and EU maximum residue limits (notably tricyclazole) are the gate.',
        requirements: [
            'Basmati authenticity per the UK Rice Association Code of Practice (variety purity ≥ 93%)',
            'EU/UK pesticide MRL compliance — tricyclazole, buprofezin, thiamethoxam among the watch-list',
            'For spices: aflatoxin limits and Sudan-dye absence testing at accredited labs',
            'Full lot traceability from farm cluster to container',
        ],
        ourReadiness:
            'We contract against EU/UK MRL panels with per-batch accredited lab testing and issue variety-purity documentation for basmati. Buyers receive the COA before the vessel sails.',
        products: ['Basmati Rice', 'Chilli Powder', 'Turmeric'],
    },
    {
        id: 'gcc',
        region: 'GCC — Saudi Arabia, UAE, Kuwait, Qatar, Oman',
        flagEmoji: '🇸🇦 🇦🇪',
        headline: 'Halal, Arabic labelling and SFDA-aligned supply',
        summary:
            'The Gulf is the largest basmati region in the world, led by Saudi Arabia — also the world\'s biggest sella buyer. Business runs through family conglomerates, private-label packers and foodstuff distributors.',
        requirements: [
            'Saudi Arabia: SFDA facility/product registration through your importer',
            'Halal certification recognized by the destination authority',
            'Arabic (or bilingual) labels with Hijri/Gregorian production and expiry dates',
            'UAE: ESMA/MOIAT conformity for foodstuff plus Dubai Municipality label approval',
        ],
        ourReadiness:
            'We supply Arabic-label private-label packs (1kg–40kg), support SFDA product registration files, and structure offers for both local distribution and Jebel Ali re-export programs.',
        products: ['Basmati Rice (Sella focus)', 'Parboiled Rice', 'Chilli Powder', 'Whole Spices'],
    },
    {
        id: 'west-africa',
        region: 'West Africa — Benin, Côte d\'Ivoire, Togo, Guinea & More',
        flagEmoji: '🌍',
        headline: 'High-volume parboiled programs with clean documents',
        summary:
            'West Africa is the fastest-growing parboiled rice region, importing through port-city trading houses in Cotonou, Abidjan, Lomé and Conakry — with re-export corridors serving the Sahel.',
        requirements: [
            'Pre-shipment inspection (SGS/Intertek/Bureau Veritas) per destination mandate',
            'Clean LC documentary sets accepted by regional and francophone banks',
            'Phytosanitary certificate and fumigation per destination regulation',
            'Bag markings and private labels in French or Portuguese where required',
        ],
        ourReadiness:
            'IR64 5%/25% parboiled programs from Kakinada and Chennai with PSI arranged at load port, francophone-compatible documentation, and French/Portuguese private-label bags.',
        products: ['Parboiled Rice (IR64, Swarna)', 'Chilli Powder'],
    },
];

const ExportMarkets = () => {
    return (
        <div className="min-h-screen">
            <SEO
                title="Export Markets & Compliance — USA, UK/EU, GCC, West Africa"
                description="How Govindu Brothers ships compliant Indian rice and spices to the USA (FDA/FSVP), UK & EU (Basmati Code of Practice, MRLs), GCC (SFDA, Halal, Arabic labels) and West Africa (PSI, LC documentation)."
                keywords="basmati rice import requirements USA, FSVP rice supplier India, EU MRL basmati tricyclazole, SFDA rice registration, Halal basmati exporter, parboiled rice West Africa supplier, rice import compliance"
                url="/export-markets"
            />

            {/* Each region modelled as a Service with an explicit areaServed.
                This is the page that should surface for "Indian rice exporter
                that meets EU MRLs" or "SFDA-compliant basmati supplier", so the
                regional requirements need to be machine-readable, not just prose. */}
            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    '@id': `${SITE_URL}/export-markets#markets`,
                    name: 'Export markets served',
                    numberOfItems: markets.length,
                    itemListElement: markets.map((m, i) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        item: {
                            '@type': 'Service',
                            '@id': `${SITE_URL}/export-markets#${m.id}`,
                            name: `Indian agricultural exports to ${m.region}`,
                            description: `${m.headline}. ${m.summary}`,
                            serviceType: 'Agricultural commodity export',
                            provider: { '@id': ORG_ID },
                            areaServed: { '@type': 'Place', name: m.region },
                            url: `${SITE_URL}/export-markets`,
                            hasOfferCatalog: {
                                '@type': 'OfferCatalog',
                                name: `Products supplied to ${m.region}`,
                                itemListElement: m.products.map((p, j) => ({
                                    '@type': 'Offer',
                                    position: j + 1,
                                    itemOffered: { '@type': 'Product', name: p },
                                })),
                            },
                            additionalProperty: m.requirements.map((r) => ({
                                '@type': 'PropertyValue',
                                name: 'Import requirement',
                                value: r,
                            })),
                        },
                    })),
                })}
            </script>

            <script type="application/ld+json">
                {JSON.stringify(collectionPage({
                    path: '/export-markets',
                    name: 'Export Markets & Compliance Requirements',
                    description:
                        'Import requirements by region — FDA/FSVP for North America, EU and UK maximum residue limits, SFDA and Halal for the GCC, and pre-shipment inspection for West Africa — and how Govindu Brothers meets them.',
                }))}
            </script>

            <script type="application/ld+json">
                {JSON.stringify(breadcrumb([{ name: 'Export Markets', path: '/export-markets' }]))}
            </script>

            {/* Hero */}
            <section className="bg-gray-900 text-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex justify-center mb-6">
                        <Globe2 className="h-14 w-14 text-brand-green" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Export Markets & Compliance
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                        Every market has its own gate — FDA, MRLs, SFDA, Halal, PSI. Here is exactly what
                        each requires, and how we meet it shipment after shipment.
                    </p>
                </div>
            </section>

            {/* Market sections */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {markets.map((m) => (
                        <Card key={m.id} id={m.id} className="overflow-hidden shadow-md scroll-mt-24">
                            <CardHeader className="bg-gray-50 border-b">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="text-2xl" aria-hidden="true">{m.flagEmoji}</span>
                                    <CardTitle className="text-2xl text-gray-900">{m.region}</CardTitle>
                                </div>
                                <p className="text-brand-green font-semibold text-lg mt-1">{m.headline}</p>
                            </CardHeader>
                            <CardContent className="p-6 md:p-8">
                                <p className="text-gray-600 mb-6">{m.summary}</p>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-4">
                                            What this market requires
                                        </h3>
                                        <ul className="space-y-3">
                                            {m.requirements.map((r) => (
                                                <li key={r} className="flex items-start gap-3">
                                                    <CheckCircle2 className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
                                                    <span className="text-gray-700 text-sm">{r}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="bg-green-50 rounded-lg p-6">
                                        <h3 className="font-semibold text-brand-green mb-3">How we deliver it</h3>
                                        <p className="text-gray-700 text-sm mb-4">{m.ourReadiness}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {m.products.map((p) => (
                                                <Badge key={p} className="bg-white text-brand-green border border-brand-green/30">
                                                    {p}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Product links */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                            Explore Our Export Products
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: 'Basmati Rice', to: '/basmati-rice', desc: '1121 Steam, Golden & White Sella, Pusa' },
                            { name: 'Parboiled Rice', to: '/parboiled-rice', desc: 'IR64 5% & 25% broken, Swarna, Sona Masoori' },
                            { name: 'Red Chillies', to: '/red-chilli', desc: 'Teja S17, Sannam S4, Wrinkle 273 whole' },
                            { name: 'Chilli Powder', to: '/chilli-powder', desc: 'Hot, all-purpose and high-colour grades' },
                        ].map((p) => (
                            <Card key={p.to} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{p.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{p.desc}</p>
                                    <Button asChild variant="outline" className="w-full border-brand-green text-brand-green hover:bg-green-50">
                                        <Link to={p.to}>
                                            View Details <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-brand-green mb-4">
                        Importing to a Market Not Listed Here?
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        We prepare destination-specific documentation for every shipment. Tell us your
                        market and product — we'll map the requirements together.
                    </p>
                    <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                        <Link to="/contact#enquiry">
                            Discuss Your Market <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default ExportMarkets;
