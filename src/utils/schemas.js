// ---------------------------------------------------------------------------
// Structured-data single source of truth.
//
// Everything the site emits is one linked entity graph, not a pile of isolated
// blocks. Nodes get stable @id values and reference each other, so Google and
// answer engines (ChatGPT/Claude/Perplexity search) can resolve
// "who published this / who makes this / who is this person" in one hop.
//
// The site-wide nodes (Organization, WebSite, Person) are injected statically in
// index.html so they appear on EVERY prerendered page. Page-specific nodes
// (Product, FAQPage, BlogPosting, BreadcrumbList) are emitted by their own
// components and point back here via @id.
//
// Keep phone/address in sync with Contact.jsx, Footer.jsx and WhatsAppButton.jsx
// (NAP consistency — Google cross-checks these against the visible pages).
// ---------------------------------------------------------------------------

export const SITE_URL = 'https://govindubrothers.com';

/** Absolutise a site-relative path. Schema.org and OG tags both require absolute URLs. */
export const abs = (p) => {
    if (!p) return SITE_URL;
    if (/^https?:\/\//.test(p)) return p;
    return `${SITE_URL}${p.startsWith('/') ? '' : '/'}${p}`;
};

// Stable node identifiers — the joints of the graph.
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about#rahul-govindu`;
export const productId = (path) => `${SITE_URL}${path}#product`;

// ---------------------------------------------------------------------------
// Regulatory credentials — canonical facts.
// Certifications.jsx imports this and maps its own images on by id, so the
// registration numbers live in exactly one place.
// ---------------------------------------------------------------------------
export const credentials = [
    {
        id: 'apeda-rcmc',
        title: 'APEDA Registration-cum-Membership Certificate',
        description:
            'Authorized by the Agricultural and Processed Food Products Export Development Authority for export of agricultural products',
        authority: 'APEDA',
        authorityFullName:
            'Agricultural and Processed Food Products Export Development Authority',
        registrationNumber: 'RCMC/APEDA/1947/2025-2026',
        validUpto: '20/07/2030',
        category: 'Export Authorization',
    },
    {
        id: 'fssai-license',
        title: 'FSSAI License',
        description:
            'Food Safety and Standards Authority of India license for food business operations',
        authority: 'FSSAI',
        authorityFullName: 'Food Safety and Standards Authority of India',
        registrationNumber: '13625999000512',
        validUpto: '21/07/2026',
        category: 'Food Safety',
    },
    {
        id: 'gst-certificate',
        title: 'GST Registration Certificate',
        description: 'Goods and Services Tax registration for business operations in India',
        authority: 'Government of India',
        authorityFullName: 'Goods and Services Tax Network, Government of India',
        registrationNumber: '36ABCFG6280D1ZJ',
        validUpto: 'Not Applicable',
        category: 'Tax Registration',
    },
    {
        id: 'iec-certificate',
        title: 'Import Export Code (IEC)',
        description: 'Mandatory registration for import and export business operations',
        authority: 'DGFT',
        authorityFullName: 'Directorate General of Foreign Trade, Government of India',
        registrationNumber: 'ABCFG6280D',
        validUpto: 'Permanent',
        category: 'Import Export',
    },
    {
        id: 'msme-certificate',
        title: 'MSME Registration Certificate',
        description: 'Micro, Small and Medium Enterprises registration for business benefits',
        authority: 'Ministry of MSME',
        authorityFullName: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
        registrationNumber: 'UDYAM-TS-31-0036072',
        validUpto: 'Permanent',
        category: 'MSME Registration',
    },
];

/** Credentials as schema.org nodes, hung off the Organization. */
const credentialNodes = credentials.map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    '@id': `${SITE_URL}/certifications#${c.id}`,
    name: c.title,
    description: c.description,
    credentialCategory: c.category,
    identifier: c.registrationNumber,
    url: `${SITE_URL}/certifications`,
    recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: c.authorityFullName,
        alternateName: c.authority,
    },
}));

// ---------------------------------------------------------------------------
// The four pillar export lines. Referenced by the Organization's offer catalog
// and by each product page, so the graph agrees with itself.
// ---------------------------------------------------------------------------
export const pillarProducts = [
    { name: 'Basmati Rice', path: '/basmati-rice', hsCode: '10063020' },
    { name: 'Parboiled Rice', path: '/parboiled-rice', hsCode: '10063010' },
    { name: 'Red Chillies', path: '/red-chilli', hsCode: '09042110' },
    { name: 'Chilli Powder', path: '/chilli-powder', hsCode: '09042211' },
];

// ---------------------------------------------------------------------------
// Organization
// ---------------------------------------------------------------------------
export const organizationSchema = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Govindu Brothers Enterprises',
    alternateName: 'Govindu Brothers',
    legalName: 'Govindu Brothers Enterprises',
    url: SITE_URL,
    description:
        'APEDA-registered and FSSAI-licensed exporter of Indian agricultural commodities from Warangal, Telangana. Supplies basmati and parboiled rice, whole dry red chillies and chilli powder to importers, private-label packers and foodstuff distributors in the GCC, West Africa, the European Union, the United Kingdom and North America.',
    slogan: 'Empowering Farmers, Enabling Global Trade',
    logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: abs('/logo.png'),
        contentUrl: abs('/logo.png'),
        caption: 'Govindu Brothers Enterprises',
    },
    image: { '@id': `${SITE_URL}/#logo` },
    // Registration identifiers double as strong entity-disambiguation signals.
    identifier: [
        { '@type': 'PropertyValue', name: 'Import Export Code (IEC)', value: 'ABCFG6280D' },
        { '@type': 'PropertyValue', name: 'GSTIN', value: '36ABCFG6280D1ZJ' },
        { '@type': 'PropertyValue', name: 'FSSAI License', value: '13625999000512' },
        { '@type': 'PropertyValue', name: 'APEDA RCMC', value: 'RCMC/APEDA/1947/2025-2026' },
        { '@type': 'PropertyValue', name: 'Udyam Registration', value: 'UDYAM-TS-31-0036072' },
    ],
    vatID: '36ABCFG6280D1ZJ',
    sameAs: [
        'https://www.facebook.com/profile.php?id=61567005898127',
        'https://www.instagram.com/govindubrothersenterprises/',
        'https://www.linkedin.com/company/govindu-brothers-enterprises',
        'https://x.com/GovinduBrothers',
        'https://www.youtube.com/@GovinduBrothersEnterprises',
    ],
    founder: { '@id': FOUNDER_ID },
    foundingLocation: {
        '@type': 'Place',
        name: 'Warangal, Telangana, India',
    },
    knowsLanguage: ['en', 'hi', 'te'],
    // knowsAbout is a primary AEO signal: it tells answer engines which topics
    // this entity is a credible source on.
    knowsAbout: [
        'Indian basmati rice export',
        'Parboiled rice export',
        'Dry red chilli export',
        'Chilli powder and ASTA colour grading',
        'APEDA export documentation',
        'FSSAI food safety compliance',
        'EU maximum residue limits (MRL) testing',
        'Saudi Arabia SFDA import requirements',
        'Halal certification for food exports',
        'Letter of credit and CAD documentary trade',
        'Container stuffing and FCL ocean freight',
        'Private-label and own-brand food packing',
        'West Africa rice import corridors',
        'GCC re-export trade via Jebel Ali',
    ],
    areaServed: [
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'Kuwait' },
        { '@type': 'Country', name: 'Qatar' },
        { '@type': 'Country', name: 'Oman' },
        { '@type': 'Country', name: 'Benin' },
        { '@type': 'Country', name: "Côte d'Ivoire" },
        { '@type': 'Country', name: 'Togo' },
        { '@type': 'Country', name: 'Guinea' },
        { '@type': 'Country', name: 'Sri Lanka' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Place', name: 'European Union' },
    ],
    hasCredential: credentialNodes,
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': `${SITE_URL}/products#catalog`,
        name: 'Export product catalogue',
        itemListElement: pillarProducts.map((p, i) => ({
            '@type': 'Offer',
            position: i + 1,
            itemOffered: { '@id': productId(p.path) },
            url: abs(p.path),
            availability: 'https://schema.org/InStock',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
        })),
    },
    contactPoint: [
        {
            '@type': 'ContactPoint',
            telephone: '+91-9346156892',
            email: 'info@govindubrothers.com',
            contactType: 'sales',
            areaServed: 'Global',
            availableLanguage: ['English', 'Hindi', 'Telugu'],
        },
        {
            '@type': 'ContactPoint',
            telephone: '+91-9346156892',
            email: 'info@govindubrothers.com',
            contactType: 'customer service',
            areaServed: 'Global',
            availableLanguage: ['English', 'Hindi', 'Telugu'],
        },
    ],
    address: {
        '@type': 'PostalAddress',
        streetAddress: '11-23-2142/1, Ekashila Nagar, Deshaipet Road',
        addressLocality: 'Warangal',
        addressRegion: 'Telangana',
        postalCode: '506002',
        addressCountry: 'IN',
    },
};

// ---------------------------------------------------------------------------
// WebSite — publisher linkage for every page on the site.
// No SearchAction: the site has no search endpoint, and claiming one that does
// not exist is a spec violation.
// ---------------------------------------------------------------------------
export const websiteSchema = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: 'Govindu Brothers Enterprises',
    description:
        'Indian agricultural export company supplying rice, red chillies and chilli powder to global markets.',
    publisher: { '@id': ORG_ID },
    inLanguage: ['en', 'ar', 'fr'],
};

// ---------------------------------------------------------------------------
// Person — the named human behind the first-hand trade content.
// This is what lets an answer engine attribute expertise to a real, verifiable
// person rather than an anonymous brand voice.
// ---------------------------------------------------------------------------
export const founderSchema = {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Rahul Govindu',
    jobTitle: 'Founder',
    description:
        'Founder of Govindu Brothers Enterprises. Works directly in the Indian agri-export trade — sourcing in Warangal and Guntur, and meeting importers and foodstuff traders in the GCC, Sri Lanka and West Africa.',
    worksFor: { '@id': ORG_ID },
    url: `${SITE_URL}/about`,
    image: abs('/rahul-govindu.webp'),
    knowsAbout: [
        'Indian agricultural commodity export',
        'Basmati and parboiled rice specifications',
        'Dry red chilli varieties and grading',
        'GCC and West Africa food import trade',
        'Export documentation and compliance',
    ],
    knowsLanguage: ['en', 'hi', 'te'],
    nationality: { '@type': 'Country', name: 'India' },
};

/**
 * The site-wide graph. Injected statically into index.html so it is present on
 * every prerendered page — page components must NOT re-emit these nodes.
 */
export const siteGraph = {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema, websiteSchema, founderSchema],
};

// ---------------------------------------------------------------------------
// Builders for page-level nodes.
// ---------------------------------------------------------------------------

/**
 * BreadcrumbList. Pass trail WITHOUT Home — it is prepended.
 * breadcrumb([{ name: 'Products', path: '/products' }, { name: 'Basmati Rice', path: '/basmati-rice' }])
 */
export const breadcrumb = (trail) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: abs(item.path),
    })),
});

/**
 * FAQPage. `speakable` marks the answers as voice/assistant-extractable.
 * faqs: [{ question, answer }]
 */
export const faqPage = (faqs, pageUrl) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(pageUrl ? { '@id': `${abs(pageUrl)}#faq`, url: abs(pageUrl) } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
});

/**
 * Product for a pillar export page.
 * specs: [{ name, value }] → additionalProperty
 */
export const productSchema = ({
    path,
    name,
    description,
    image,
    hsCode,
    specs = [],
    material,
    countryOfOrigin = 'IN',
}) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': productId(path),
    name,
    description,
    url: abs(path),
    image: (Array.isArray(image) ? image : [image]).filter(Boolean).map(abs),
    sku: hsCode,
    brand: { '@id': ORG_ID },
    manufacturer: { '@id': ORG_ID },
    countryOfOrigin: { '@type': 'Country', name: countryOfOrigin },
    ...(material ? { material } : {}),
    isPartOf: { '@id': `${SITE_URL}/products#catalog` },
    additionalProperty: [
        ...(hsCode ? [{ '@type': 'PropertyValue', name: 'HS Code', value: hsCode }] : []),
        ...specs.map((s) => ({ '@type': 'PropertyValue', name: s.name, value: s.value })),
    ],
    offers: {
        '@type': 'Offer',
        url: abs(path),
        availability: 'https://schema.org/InStock',
        priceCurrency: 'USD',
        // B2B commodity pricing is quoted per enquiry against live market rates.
        priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'USD',
            valueAddedTaxIncluded: false,
            description:
                'Quoted per shipment on FOB/CFR terms against current market rates. Contact for a formal offer.',
        },
        seller: { '@id': ORG_ID },
        businessFunction: 'http://purl.org/goodrelations/v1#Sell',
        eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
    },
});

/** BlogPosting with a real Person author and full graph linkage. */
export const articleSchema = (post) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/blog/${post.id}#article`,
    headline: post.title,
    name: post.title,
    description: post.summary,
    url: `${SITE_URL}/blog/${post.id}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.id}`,
    image: post.image
        ? { '@type': 'ImageObject', url: abs(post.image), caption: post.title }
        : { '@id': `${SITE_URL}/#logo` },
    datePublished: post.dateISO,
    dateModified: post.dateModifiedISO || post.dateISO,
    articleSection: post.category,
    keywords: post.keywords,
    inLanguage: 'en',
    // The by-line is a named human with first-hand market presence — that is the
    // whole E-E-A-T argument, so it must resolve to the Person node.
    author: { '@id': FOUNDER_ID },
    creator: { '@id': FOUNDER_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    about: { '@id': ORG_ID },
});

/** Blog index: the Blog itself plus an ordered list of its posts. */
export const blogSchema = (posts) => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Blog',
            '@id': `${SITE_URL}/blog#blog`,
            url: `${SITE_URL}/blog`,
            name: 'Govindu Brothers — Trade Notes & Market Guides',
            description:
                'First-hand trade notes and practical import guides from an Indian agricultural exporter: market visits, container milestones, and specification guidance for rice, chilli and mango buyers.',
            inLanguage: 'en',
            publisher: { '@id': ORG_ID },
            author: { '@id': FOUNDER_ID },
            isPartOf: { '@id': WEBSITE_ID },
            blogPost: posts.map((p) => ({
                '@type': 'BlogPosting',
                '@id': `${SITE_URL}/blog/${p.id}#article`,
                headline: p.title,
                url: `${SITE_URL}/blog/${p.id}`,
                datePublished: p.dateISO,
                dateModified: p.dateModifiedISO || p.dateISO,
                description: p.summary,
                articleSection: p.category,
                image: p.image ? abs(p.image) : undefined,
                author: { '@id': FOUNDER_ID },
                publisher: { '@id': ORG_ID },
            })),
        },
        {
            '@type': 'ItemList',
            '@id': `${SITE_URL}/blog#list`,
            name: 'Articles',
            numberOfItems: posts.length,
            itemListOrder: 'https://schema.org/ItemListOrderDescending',
            itemListElement: posts.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${SITE_URL}/blog/${p.id}`,
                name: p.title,
            })),
        },
    ],
});

/**
 * CollectionPage wrapper for index-style pages (products, markets, blog).
 * `speakable` lets assistants read the page summary aloud.
 */
export const collectionPage = ({ path, name, description }) => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${abs(path)}#page`,
    url: abs(path),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
});
