// Structured data (JSON-LD) for Govindu Brothers Enterprises.
// NAP (Name / Address / Phone) here MUST stay identical to the Contact page
// and Google Business Profile — inconsistent NAP suppresses local rankings.

export const SITE_URL = 'https://www.govindubrothers.com';

const PHONE = '+91-93461-56892';
const EMAIL = 'info@govindubrothers.com';

export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Govindu Brothers Enterprises',
    alternateName: 'Govindu Brothers',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpg`,
    description:
        'APEDA and FSSAI registered exporter of premium Indian agricultural products — red chillies, mangoes, spices, rice and pulses — to global markets.',
    foundingLocation: 'Warangal, Telangana, India',
    sameAs: [
        'https://www.facebook.com/profile.php?id=61567005898127',
        'https://www.instagram.com/govindubrothersenterprises',
        'https://www.linkedin.com/company/govindu-brothers-enterprises',
    ],
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE,
        email: EMAIL,
        contactType: 'sales',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Hindi', 'Telugu'],
    },
    address: {
        '@type': 'PostalAddress',
        streetAddress: '11-23-2142/1, Ekashila Nagar, Deshaipet Road',
        addressLocality: 'Warangal',
        addressRegion: 'Telangana',
        postalCode: '506002',
        addressCountry: 'IN',
    },
};

export const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'Govindu Brothers Enterprises',
    image: `${SITE_URL}/slider-spices.png`,
    url: SITE_URL,
    telephone: PHONE,
    email: EMAIL,
    priceRange: '$$',
    address: organizationSchema.address,
    geo: {
        '@type': 'GeoCoordinates',
        latitude: 17.9784,
        longitude: 79.5941,
    },
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
        },
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '14:00',
        },
    ],
    areaServed: 'Worldwide',
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Govindu Brothers Enterprises',
    url: SITE_URL,
    potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/products?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
    },
};

// BreadcrumbList builder — pass [{ name, path }] in order from Home to current page.
export const breadcrumbSchema = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
    })),
});

// Product schema builder for individual product / category pages.
export const productSchema = ({ name, description, image, url, category }) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : undefined,
    category,
    brand: { '@type': 'Brand', name: 'Govindu Brothers' },
    url: url ? `${SITE_URL}${url}` : SITE_URL,
    offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD' },
        seller: { '@type': 'Organization', name: 'Govindu Brothers Enterprises' },
        url: `${SITE_URL}/contact#enquiry`,
    },
});

export const faqSchema = (faqs) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
});
