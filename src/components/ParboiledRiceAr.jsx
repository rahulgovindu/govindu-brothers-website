import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Ship, Container, Handshake, FlaskConical } from 'lucide-react';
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
        name: 'IR64 مسلوق — كسر 5%',
        badge: 'الدرجة القياسية',
        badgeColor: 'bg-brand-green',
        description:
            'الدرجة الأكثر تداولاً في أسواق الخليج وأفريقيا. حبة طويلة بلون ذهبي موحّد، منظّفة بفرز Sortex المزدوج وبجودة طهي ثابتة على مدار العام.',
        specs: { 'الكسر': '5% حد أقصى', 'الرطوبة': '≤ 14%', 'الشوائب': '≤ 0.1%' },
    },
    {
        name: 'IR64 مسلوق — كسر 25%',
        badge: 'درجة اقتصادية',
        badgeColor: 'bg-blue-600',
        description:
            'درجة تنافسية السعر للمناقصات وأسواق الاستهلاك الكبير — خط المعالجة والتنظيف نفسه مع نسبة كسر أعلى.',
        specs: { 'الكسر': '25% حد أقصى', 'الرطوبة': '≤ 14%', 'الشوائب': '≤ 0.5%' },
    },
    {
        name: 'سونا ماسوري (خام ومسلوق)',
        badge: 'الحبة المتوسطة',
        badgeColor: 'bg-purple-600',
        description:
            'حبة متوسطة خفيفة منخفضة النشا من دلتا أندرا براديش وتيلانجانا — الخيار المفضّل للجاليات الآسيوية حول العالم.',
        specs: { 'الكسر': '5% حد أقصى', 'الرطوبة': '≤ 13.5%', 'الشوائب': '≤ 0.1%' },
    },
];

const faqs = [
    {
        question: 'ما هي الكميات التي يمكنكم توريدها؟',
        answer:
            'من حاوية واحدة 20 قدم (حوالي 24–25 طناً مترياً) إلى برامج شهرية متعددة الحاويات، مع خيارات شحن سائب للمشترين ذوي الأحجام الكبيرة.',
    },
    {
        question: 'ما هي شروط الدفع المقبولة؟',
        answer:
            'الاعتماد المستندي غير القابل للإلغاء (LC) عند الاطلاع هو الأساس، مع إمكانية ترتيب دفعة مقدمة ورصيد للعلاقات التجارية القائمة. نقدّم مجموعات مستندات نظيفة ومكتملة تقبلها البنوك الإقليمية.',
    },
    {
        question: 'هل يمكنكم مطابقة مواصفة أو عينة موجودة لدينا؟',
        answer:
            'نعم. أرسلوا مواصفتكم الحالية أو عينة فعلية ونرد بعينة مطابقة من دفعات متوفرة قبل التعاقد، مع إمكانية ترتيب فحص ما قبل الشحن عبر SGS أو Intertek أو Bureau Veritas.',
    },
    {
        question: 'هل توفرون أكياساً بالعلامة التجارية الخاصة؟',
        answer:
            'نعم — أكياس منسوجة من 5 إلى 50 كجم مطبوعة بعلامتكم وباللغة العربية أو الإنجليزية أو الفرنسية، مع دعم كامل لتصميم الأكياس.',
    },
];

const ParboiledRiceAr = () => {
    return (
        <div className="min-h-screen" dir="rtl">
            <SEO
                title="مصدّر أرز مسلوق (سيلا) من الهند — IR64 كسر 5% و25%"
                description="مصدّر أرز مسلوق هندي: IR64 كسر 5% و25% وسونا ماسوري. منظّف بفرز Sortex، شحن بالحاويات أو سائب إلى الخليج وأفريقيا وآسيا. دفع باعتماد مستندي وأكياس بالعلامة الخاصة."
                keywords="ارز مسلوق هندي, مورد ارز IR64, ارز سيلا بالجملة, مصدر ارز هندي للخليج, ارز سونا ماسوري"
                url="/ar/parboiled-rice"
                lang="ar"
                dir="rtl"
                alternates={alternates}
            />

            {/* Arabic variant of the product — sameAs links it to the English node */}
            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    '@id': `${SITE_URL}/ar/parboiled-rice#product`,
                    name: 'أرز مسلوق هندي (IR64 كسر 5% و25%، سونا ماسوري)',
                    description:
                        'أرز مسلوق هندي للتصدير: IR64 كسر 5% و25%، سوارنا وسونا ماسوري. منظّف بفرز Sortex، شحن بالحاويات أو سائب.',
                    url: `${SITE_URL}/ar/parboiled-rice`,
                    image: [`${SITE_URL}/og-image.jpg`],
                    sku: '10063010',
                    inLanguage: 'ar',
                    sameAs: `${SITE_URL}/parboiled-rice`,
                    brand: { '@id': ORG_ID },
                    manufacturer: { '@id': ORG_ID },
                    countryOfOrigin: { '@type': 'Country', name: 'IN' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'HS Code', value: '10063010' },
                        { '@type': 'PropertyValue', name: 'نسبة الكسر', value: '5% / 25%' },
                        { '@type': 'PropertyValue', name: 'الرطوبة', value: '14% كحد أقصى' },
                        { '@type': 'PropertyValue', name: 'التنظيف', value: 'فرز لوني Sortex' },
                    ],
                    offers: {
                        '@type': 'Offer',
                        url: `${SITE_URL}/ar/parboiled-rice`,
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
                    '@id': `${SITE_URL}/ar/parboiled-rice#faq`,
                    inLanguage: 'ar',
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
                        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE_URL },
                        { '@type': 'ListItem', position: 2, name: 'المنتجات', item: `${SITE_URL}/products` },
                        { '@type': 'ListItem', position: 3, name: 'أرز مسلوق', item: `${SITE_URL}/ar/parboiled-rice` },
                    ],
                })}
            </script>

            {/* Language switcher */}
            <div className="bg-gray-100 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex gap-4">
                    <Link to="/parboiled-rice" className="text-gray-600 hover:text-brand-green">English</Link>
                    <span className="font-semibold text-brand-green">العربية</span>
                    <Link to="/fr/parboiled-rice" className="text-gray-600 hover:text-brand-green">Français</Link>
                </div>
            </div>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={parboiledRice}
                        alt="حبوب أرز مسلوق هندي"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-brand-green text-white mb-4">الرمز الجمركي: 10063010</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl leading-tight">
                        مصدّر أرز مسلوق من الهند
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        IR64 بكسر 5% و25% وسونا ماسوري — تنظيف Sortex ودرجات ثابتة، بالحاويات أو الشحن
                        السائب إلى الخليج وأفريقيا وآسيا.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Parboiled%20Rice#enquiry">
                                اطلب عرض سعر <ArrowLeft className="mr-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                            <Link to="/ar/basmati-rice">تبحث عن البسمتي؟</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Grades */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">الدرجات والمواصفات</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            مواصفات نتعاقد عليها — ونطابقها بعينات ما قبل الشحن عند الطلب.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {grades.map((g) => (
                            <Card key={g.name} className="hover:shadow-lg transition-shadow flex flex-col">
                                <CardHeader>
                                    <Badge className={`w-fit ${g.badgeColor} text-white mb-2`}>{g.badge}</Badge>
                                    <CardTitle className="text-xl">{g.name}</CardTitle>
                                    <CardDescription className="leading-relaxed">{g.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="mt-auto">
                                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t pt-4">
                                        {Object.entries(g.specs).map(([k, val]) => (
                                            <React.Fragment key={k}>
                                                <dt className="text-gray-500">{k}</dt>
                                                <dd className="text-gray-900 font-medium text-left">{val}</dd>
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
                            مورّد مبني للتجارة الخليجية والأفريقية
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Container className="h-8 w-8 text-brand-green" />, title: 'حاويات وشحن سائب', text: 'برامج حاويات 20 و40 قدماً وشحنات سائبة للمشترين الكبار.' },
                            { icon: <Ship className="h-8 w-8 text-brand-green" />, title: 'خطوط شحن منتظمة', text: 'من كاكينادا وتشيناي ونهافا شيفا إلى موانئ الخليج وأفريقيا.' },
                            { icon: <Handshake className="h-8 w-8 text-brand-green" />, title: 'اعتمادات مستندية', text: 'ممارسة مستندية نظيفة باعتماد LC عند الاطلاع.' },
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'جودة موثّقة', text: 'فرز Sortex وضبط رطوبة وفحص ما قبل الشحن اختيارياً.' },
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
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">الأسئلة الشائعة</h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="border-b border-gray-200 pb-4">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-brand-green mb-4">أرسلوا مواصفتكم</h2>
                    <p className="text-lg text-gray-700 mb-8">
                        الدرجة ونسبة الكسر والتعبئة وميناء الوصول والكمية المستهدفة — نرد بعرض عملي وخطة
                        شحن خلال 48 ساعة. نتواصل بالعربية والإنجليزية.
                    </p>
                    <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                        <Link to="/contact?product=Parboiled%20Rice#enquiry">أرسل استفسارك</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default ParboiledRiceAr;
