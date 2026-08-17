import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ship, Container, Handshake, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import parboiledRice from '../assets/parboiled_rice.jpg';
import { ORG_ID, SITE_URL } from '../utils/schemas';

const alternates = [
    { hrefLang: 'en', href: '/parboiled-rice' },
    { hrefLang: 'ar', href: '/ar/parboiled-rice' },
    { hrefLang: 'fr', href: '/fr/parboiled-rice' },
    { hrefLang: 'x-default', href: '/parboiled-rice' },
];

const grades = [
    {
        name: 'Riz Étuvé IR64 — 5% Brisures',
        badge: 'Qualité Export',
        badgeColor: 'bg-brand-green',
        description:
            'La référence des marchés ouest-africains. Riz long grain étuvé, couleur dorée uniforme, trié par Sortex double passage, avec une qualité de cuisson constante toute l\'année.',
        specs: { Brisures: '5% max', Humidité: '≤ 14%', 'Matières étrangères': '≤ 0,1%' },
    },
    {
        name: 'Riz Étuvé IR64 — 25% Brisures',
        badge: 'Qualité Économique',
        badgeColor: 'bg-blue-600',
        description:
            'Grade compétitif pour les appels d\'offres et les marchés de grande consommation — même ligne d\'étuvage et de nettoyage, avec une tolérance de brisures plus élevée.',
        specs: { Brisures: '25% max', Humidité: '≤ 14%', 'Matières étrangères': '≤ 0,5%' },
    },
    {
        name: 'Riz Étuvé Swarna',
        badge: 'Grain Moyen',
        badgeColor: 'bg-amber-600',
        description:
            'Riz étuvé à grain moyen des deltas de l\'Andhra Pradesh et du Telangana — un grade de base éprouvé pour l\'Afrique de l\'Ouest et de l\'Est.',
        specs: { Brisures: '5–15%', Humidité: '≤ 14%', 'Matières étrangères': '≤ 0,25%' },
    },
];

const faqs = [
    {
        question: 'Quels volumes pouvez-vous fournir ?',
        answer:
            'D\'un conteneur de 20 pieds (environ 24–25 tonnes) jusqu\'à des programmes mensuels multi-conteneurs. Pour les expéditions en vrac vers les ports ouest-africains, nous cotons selon vos volumes cibles et vos fenêtres d\'expédition.',
    },
    {
        question: 'Vers quels ports expédiez-vous en Afrique de l\'Ouest ?',
        answer:
            'Nous expédions depuis Kakinada, Chennai et Nhava Sheva vers Cotonou, Abidjan, Lomé, Conakry, Freetown, Monrovia et d\'autres ports, en FOB, CFR ou CIF — avec transbordement via Lomé ou Abidjan pour le Burkina Faso et le Niger.',
    },
    {
        question: 'Quelles conditions de paiement acceptez-vous ?',
        answer:
            'La lettre de crédit irrévocable (LC) à vue est notre standard. Nous connaissons les exigences documentaires des banques francophones de la région et fournissons des jeux de documents complets et conformes : facture, connaissement, certificat d\'origine, certificat phytosanitaire et certificat d\'analyse.',
    },
    {
        question: 'L\'inspection avant embarquement (SGS, Intertek) est-elle possible ?',
        answer:
            'Oui. Nous organisons l\'inspection avant embarquement par SGS, Intertek ou Bureau Veritas au port de chargement, selon la réglementation de votre pays ou à la demande de l\'acheteur.',
    },
    {
        question: 'Proposez-vous des sacs à votre marque (marque privée) ?',
        answer:
            'Oui — sacs tissés PP et BOPP de 5 à 50 kg imprimés à votre marque, en français, anglais ou portugais. La création graphique est incluse et nous gardons vos sacs en stock pour les programmes réguliers.',
    },
];

const ParboiledRiceFr = () => {
    return (
        <div className="min-h-screen">
            <SEO
                title="Exportateur de Riz Étuvé d'Inde — IR64 5% et 25% Brisures"
                description="Exportateur indien de riz étuvé (Code SH 10063010) : IR64 5% et 25% brisures, Swarna. Trié Sortex, expédié en conteneurs ou en vrac vers Cotonou, Abidjan, Lomé, Conakry. Paiement par LC, sacs à votre marque."
                keywords="riz étuvé Inde, exportateur riz étuvé, riz IR64 5% brisures, fournisseur riz Afrique de l'Ouest, riz étuvé Cotonou Abidjan, riz en vrac Inde"
                url="/fr/parboiled-rice"
                lang="fr"
                alternates={alternates}
            />

            {/* Variante française du produit — sameAs la relie au nœud anglais */}
            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    '@id': `${SITE_URL}/fr/parboiled-rice#product`,
                    name: 'Riz étuvé indien (IR64 5% et 25% brisures, Swarna, Sona Masoori)',
                    description:
                        "Riz étuvé indien à l'export : IR64 5% et 25% brisures, Swarna et Sona Masoori. Trié Sortex, expédié en conteneurs ou en vrac.",
                    url: `${SITE_URL}/fr/parboiled-rice`,
                    image: [`${SITE_URL}/og-image.jpg`],
                    sku: '10063010',
                    inLanguage: 'fr',
                    sameAs: `${SITE_URL}/parboiled-rice`,
                    brand: { '@id': ORG_ID },
                    manufacturer: { '@id': ORG_ID },
                    countryOfOrigin: { '@type': 'Country', name: 'IN' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'Code SH', value: '10063010' },
                        { '@type': 'PropertyValue', name: 'Brisures', value: '5% / 25%' },
                        { '@type': 'PropertyValue', name: 'Humidité', value: '14% maximum' },
                        { '@type': 'PropertyValue', name: 'Nettoyage', value: 'Trié par couleur Sortex' },
                    ],
                    offers: {
                        '@type': 'Offer',
                        url: `${SITE_URL}/fr/parboiled-rice`,
                        availability: 'https://schema.org/InStock',
                        priceCurrency: 'USD',
                        seller: { '@id': ORG_ID },
                        eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
                    },
                })}
            </script>

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    '@id': `${SITE_URL}/fr/parboiled-rice#faq`,
                    inLanguage: 'fr',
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
                        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
                        { '@type': 'ListItem', position: 2, name: 'Produits', item: `${SITE_URL}/products` },
                        { '@type': 'ListItem', position: 3, name: 'Riz étuvé', item: `${SITE_URL}/fr/parboiled-rice` },
                    ],
                })}
            </script>

            {/* Language switcher */}
            <div className="bg-gray-100 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex gap-4">
                    <Link to="/parboiled-rice" className="text-gray-600 hover:text-brand-green">English</Link>
                    <Link to="/ar/parboiled-rice" className="text-gray-600 hover:text-brand-green">العربية</Link>
                    <span className="font-semibold text-brand-green">Français</span>
                </div>
            </div>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={parboiledRice}
                        alt="Grains de riz étuvé indien"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-brand-green text-white mb-4">Code SH : 10063010</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl">
                        Exportateur de Riz Étuvé d'Inde
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        IR64 5% et 25% brisures, Swarna — trié Sortex, calibrage constant, expédié en
                        conteneurs ou en vrac vers l'Afrique de l'Ouest. Documentation conforme aux
                        banques de la région.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Parboiled%20Rice#enquiry">
                                Demander un Devis <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Grades */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">Qualités & Spécifications</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Les spécifications sur lesquelles nous contractons — vérifiables par
                            contre-échantillon avant embarquement.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                            Un Fournisseur Conçu pour le Commerce Ouest-Africain
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Container className="h-8 w-8 text-brand-green" />, title: 'Conteneurs & Vrac', text: 'Programmes FCL 20/40 pieds et lots en vrac pour les gros acheteurs.' },
                            { icon: <Ship className="h-8 w-8 text-brand-green" />, title: 'Lignes Régulières', text: 'Départs réguliers vers Cotonou, Abidjan, Lomé, Conakry, Freetown et Monrovia.' },
                            { icon: <Handshake className="h-8 w-8 text-brand-green" />, title: 'Paiement par LC', text: 'Pratique documentaire propre, compatible avec les banques francophones.' },
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'Qualité Vérifiée', text: 'Tri Sortex, contrôle d\'humidité et inspection SGS/Intertek sur demande.' },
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

            {/* FAQ */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">Questions Fréquentes</h2>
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
                        Envoyez-nous Votre Spécification
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        Qualité, taux de brisures, emballage, port de destination et volume cible — nous
                        répondons sous 48 heures avec une offre complète. Nous communiquons en français
                        et en anglais, y compris par WhatsApp.
                    </p>
                    <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                        <Link to="/contact?product=Parboiled%20Rice#enquiry">Envoyer une Demande</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default ParboiledRiceFr;
