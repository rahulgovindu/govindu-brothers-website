import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Wheat, Ship, PackageCheck, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from './SEO';
import basmatiRice from '../assets/basmati_rice.webp';
import { ORG_ID } from '../utils/schemas';

const SITE_URL = 'https://govindubrothers.com';

const alternates = [
    { hrefLang: 'en', href: '/basmati-rice' },
    { hrefLang: 'ar', href: '/ar/basmati-rice' },
    { hrefLang: 'x-default', href: '/basmati-rice' },
];

const varieties = [
    {
        name: 'بسمتي 1121 مبخّر (ستيم)',
        badge: 'الأكثر طلباً',
        badgeColor: 'bg-brand-green',
        description:
            'أطول حبة بسمتي في العالم. يُعالج بالبخار للحفاظ على الرائحة العطرية، وتتضاعف الحبة طولاً عند الطهي وتبقى متفرقة غير متلاصقة — الخيار الأول للبرياني والكبسة والمندي.',
        specs: { 'متوسط طول الحبة': '+8.35 ملم', 'الرطوبة': '≤ 12.5%', 'النقاوة': '95% حد أدنى', 'الكسر': '≤ 1%' },
    },
    {
        name: 'بسمتي 1121 سيلا ذهبي',
        badge: 'المفضّل خليجياً',
        badgeColor: 'bg-amber-500',
        description:
            'أرز بسمتي مسلوق جزئياً بلونه الذهبي المميز. حبة قوية لا تتكسر ولا تلتصق، مثالية للمطاعم وخدمات الضيافة — الصنف الأعلى مبيعاً في السعودية والأردن.',
        specs: { 'متوسط طول الحبة': '+8.30 ملم', 'الرطوبة': '≤ 12.5%', 'النقاوة': '95% حد أدنى', 'الكسر': '≤ 1%' },
    },
    {
        name: 'بسمتي 1121 سيلا أبيض / كريمي',
        badge: 'للمطاعم',
        badgeColor: 'bg-orange-500',
        description:
            'المعالجة نفسها بدون اللون الذهبي — قيمة غذائية محفوظة وطهي ثابت مع مظهر أبيض كلاسيكي يفضّله المستهلكون في العراق والكويت والإمارات.',
        specs: { 'متوسط طول الحبة': '+8.30 ملم', 'الرطوبة': '≤ 12.5%', 'النقاوة': '95% حد أدنى', 'الكسر': '≤ 1%' },
    },
    {
        name: 'بوسا بسمتي (1509 / 1401)',
        badge: 'قيمة ممتازة',
        badgeColor: 'bg-blue-600',
        description:
            'رائحة عطرية واستطالة ممتازة بسعر تنافسي. متوفر مبخّراً وسيلا وسيلا ذهبياً — مناسب للعلامات التجارية الخاصة وعبوات التجزئة.',
        specs: { 'متوسط طول الحبة': '+7.40 ملم', 'الرطوبة': '≤ 12.5%', 'النقاوة': '95% حد أدنى', 'الكسر': '≤ 2%' },
    },
];

const faqs = [
    {
        question: 'ما الفرق بين البسمتي المبخّر (ستيم) والسيلا؟',
        answer:
            'البسمتي المبخّر يعالج بالبخار بعد الضرب فيحافظ على لون أبيض ناصع وقوام ناعم. أما السيلا فيُسلق جزئياً داخل القشرة، ما يقوّي الحبة ويحفظ العناصر الغذائية ويجعلها شبه مستحيلة الالتصاق — لذلك تفضّله المطاعم وخدمات التموين. اللون الذهبي في السيلا الذهبي ناتج عن المعالجة نفسها دون أي إضافات.',
    },
    {
        question: 'ما هي الحد الأدنى لكمية الطلب؟',
        answer:
            'حاوية 20 قدم (حوالي 18–20 طناً مترياً) هي الحد الأدنى القياسي. لعبوات التجزئة بالعلامة الخاصة يمكن مناقشة شحنات تجريبية أصغر.',
    },
    {
        question: 'هل توفرون عبوات بالعلامة التجارية الخاصة وملصقات عربية؟',
        answer:
            'نعم — عبوات استهلاكية من 1 إلى 10 كجم وأكياس 25–50 كجم، مع طباعة كاملة لعلامتكم التجارية وملصقات عربية أو ثنائية اللغة تشمل تواريخ الإنتاج والانتهاء بالتقويمين الهجري والميلادي، بما يتوافق مع متطلبات هيئة الغذاء والدواء السعودية وبلديات الخليج.',
    },
    {
        question: 'ما هي شروط الشحن والدفع؟',
        answer:
            'نشحن من موانئ نهافا شيفا وموندرا وتشيناي بشروط FOB أو CFR أو CIF. الدفع عادةً باعتماد مستندي غير قابل للإلغاء (LC) عند الاطلاع، أو بشروط دفعة مقدمة متفق عليها للعملاء الدائمين.',
    },
];

const complianceItems = [
    { name: 'تسجيل APEDA (هيئة تنمية الصادرات الزراعية الهندية)', status: 'active' },
    { name: 'ترخيص FSSAI (هيئة سلامة الغذاء الهندية)', status: 'active' },
    { name: 'رمز المصدّر-المستورد (IEC)', status: 'active' },
    { name: 'شهادة الحلال', status: 'active' },
    { name: 'دعم تسجيل منتجات هيئة الغذاء والدواء السعودية (SFDA)', status: 'active' },
    { name: 'فحص مخبري لكل دفعة (شهادة تحليل COA)', status: 'active' },
];

const BasmatiRiceAr = () => {
    return (
        <div className="min-h-screen" dir="rtl">
            <SEO
                title="مصدّر أرز بسمتي من الهند — بسمتي 1121 مبخّر وسيلا ذهبي"
                description="مصدّر أرز بسمتي هندي فاخر: بسمتي 1121 مبخّر، سيلا ذهبي، سيلا أبيض وبوسا. معتّق 12-24 شهراً، طول حبة +8.35 ملم، عبوات بالعلامة الخاصة وملصقات عربية، شحن إلى السعودية والخليج والعراق."
                keywords="مصدر ارز بسمتي, ارز بسمتي هندي, بسمتي 1121 سيلا, ارز سيلا ذهبي, مورد ارز بسمتي بالجملة, ارز بسمتي للسعودية"
                url="/ar/basmati-rice"
                lang="ar"
                dir="rtl"
                alternates={alternates}
            />

            {/* Arabic variant of the product. It carries its own @id and links to
                the English node via sameAs, so the two are understood as one
                product in two languages rather than duplicate offerings. */}
            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    '@id': `${SITE_URL}/ar/basmati-rice#product`,
                    name: 'أرز بسمتي هندي (1121 مبخّر، سيلا ذهبي، سيلا أبيض، بوسا)',
                    description:
                        'أرز بسمتي هندي فاخر للتصدير: 1121 مبخّر، سيلا ذهبي، سيلا أبيض وبوسا. معتّق 12-24 شهراً، منظّف بالسورتكس ومفحوص مخبرياً.',
                    url: `${SITE_URL}/ar/basmati-rice`,
                    image: [`${SITE_URL}/og-image.jpg`],
                    sku: '10063020',
                    inLanguage: 'ar',
                    sameAs: `${SITE_URL}/basmati-rice`,
                    brand: { '@id': ORG_ID },
                    manufacturer: { '@id': ORG_ID },
                    countryOfOrigin: { '@type': 'Country', name: 'IN' },
                    additionalProperty: [
                        { '@type': 'PropertyValue', name: 'HS Code', value: '10063020' },
                        { '@type': 'PropertyValue', name: 'متوسط طول الحبة', value: '8.35 مم (1121)' },
                        { '@type': 'PropertyValue', name: 'الرطوبة', value: '12.5% كحد أقصى' },
                        { '@type': 'PropertyValue', name: 'التعتيق', value: '12-24 شهراً' },
                    ],
                    offers: {
                        '@type': 'Offer',
                        url: `${SITE_URL}/ar/basmati-rice`,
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
                    '@id': `${SITE_URL}/ar/basmati-rice#faq`,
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
                        { '@type': 'ListItem', position: 3, name: 'أرز بسمتي', item: `${SITE_URL}/ar/basmati-rice` },
                    ],
                })}
            </script>

            {/* Language switcher */}
            <div className="bg-gray-100 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex gap-4">
                    <Link to="/basmati-rice" className="text-gray-600 hover:text-brand-green">English</Link>
                    <span className="font-semibold text-brand-green">العربية</span>
                </div>
            </div>

            {/* Hero */}
            <section className="relative bg-gray-900 text-white">
                <div className="absolute inset-0">
                    <img
                        src={basmatiRice}
                        alt="حبوب أرز بسمتي هندي فاخر"
                        fetchPriority="high"
                        decoding="async"
                        width="1600"
                        height="600"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <Badge className="bg-brand-green text-white mb-4">الرمز الجمركي: 10063020</Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl leading-tight">
                        مصدّر أرز بسمتي من الهند
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-8">
                        بسمتي 1121 مبخّر وسيلا ذهبي وسيلا أبيض وبوسا — معتّق من 12 إلى 24 شهراً، منظّف
                        بفرز Sortex ومفحوص مخبرياً. عبوات استهلاكية وأكياس جملة مع دعم كامل للعلامة
                        التجارية الخاصة والملصقات العربية.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                            <Link to="/contact?product=Basmati%20Rice#enquiry">
                                اطلب عرض سعر <ArrowLeft className="mr-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Varieties */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">أصناف البسمتي لدينا</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            كل درجة مطابقة لاستخدام عملائنا الفعلي — من مطابخ الضيافة الخليجية إلى رفوف
                            التجزئة الفاخرة.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {varieties.map((v) => (
                            <Card key={v.name} className="hover:shadow-lg transition-shadow flex flex-col">
                                <CardHeader>
                                    <Badge className={`w-fit ${v.badgeColor} text-white mb-2`}>{v.badge}</Badge>
                                    <CardTitle className="text-xl">{v.name}</CardTitle>
                                    <CardDescription className="leading-relaxed">{v.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="mt-auto">
                                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t pt-4">
                                        {Object.entries(v.specs).map(([k, val]) => (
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
                            لماذا يثق بنا مستوردو الأرز؟
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Wheat className="h-8 w-8 text-brand-green" />, title: 'تعتيق 12–24 شهراً', text: 'أرز معتّق بشكل صحيح لأقصى استطالة وطهي غير متلاصق — يُتحقق منه لكل دفعة.' },
                            { icon: <FlaskConical className="h-8 w-8 text-brand-green" />, title: 'فحص مخبري للدفعات', text: 'فحص الرطوبة والنقاوة ومتبقيات المبيدات مع شهادة تحليل (COA) ترافق كل شحنة.' },
                            { icon: <PackageCheck className="h-8 w-8 text-brand-green" />, title: 'علامة تجارية خاصة', text: 'عبوات من 1 إلى 50 كجم بعلامتكم التجارية وملصقات عربية معتمدة.' },
                            { icon: <Ship className="h-8 w-8 text-brand-green" />, title: 'FOB / CFR / CIF', text: 'شحن من نهافا شيفا وموندرا وتشيناي مع مستندات تصدير كاملة ونظيفة.' },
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

            {/* Compliance */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">الشهادات والامتثال</h2>
                        <p className="text-lg text-gray-600">
                            كل عرض تجاري يتضمن المستندات السارية — وشهادة التحليل تصلكم قبل إبحار الشحنة.
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {complianceItems.map((c) => (
                            <li key={c.name} className="flex items-center justify-between border-b border-gray-100 pb-3">
                                <span className="text-gray-800">{c.name}</span>
                                {c.status === 'active' ? (
                                    <Badge className="bg-green-100 text-green-800 border-none">معتمد</Badge>
                                ) : (
                                    <Badge className="bg-amber-100 text-amber-800 border-none">قيد الإصدار</Badge>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-gray-50">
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
                    <h2 className="text-3xl font-bold text-brand-green mb-4">
                        احصل على عرض سعر خلال 48 ساعة
                    </h2>
                    <p className="text-lg text-gray-700 mb-8">
                        أخبرنا بالصنف والدرجة والتعبئة وميناء الوصول — نرد بعرض متكامل يشمل المواصفات
                        ونموذج شهادة التحليل وجدول الشحن. نتواصل بالعربية والإنجليزية.
                    </p>
                    <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                        <Link to="/contact?product=Basmati%20Rice#enquiry">أرسل استفسارك</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default BasmatiRiceAr;
