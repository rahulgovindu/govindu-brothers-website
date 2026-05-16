import React from 'react';
import { Helmet } from 'react-helmet-async';

// Single source of truth for the canonical site origin.
// The live site is served on the www host, so canonical/OG URLs must use www.
export const SITE_URL = 'https://www.govindubrothers.com';
const SITE_NAME = 'Govindu Brothers Enterprises';
const DEFAULT_IMAGE = '/slider-spices.png';

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website',
    schema,
    noindex = false,
}) => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Indian Agricultural Exporter`;
    const defaultDescription =
        'Govindu Brothers Enterprises is an APEDA & FSSAI registered exporter of premium Indian red chillies, mangoes, spices, rice and pulses. Request an export quote today.';
    const defaultKeywords =
        'Govindu Brothers, red chilli exporter India, mango exporter India, Indian spices exporter, agricultural exports, APEDA registered exporter';

    const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;
    const metaImage = image
        ? (image.startsWith('http') ? image : `${SITE_URL}${image}`)
        : `${SITE_URL}${DEFAULT_IMAGE}`;
    const metaDescription = description || defaultDescription;
    const schemaList = schema ? (Array.isArray(schema) ? schema : [schema]) : [];

    return (
        <Helmet>
            {/* Standard metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <link rel="canonical" href={fullUrl} />
            <meta
                name="robots"
                content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
            />
            <meta name="theme-color" content="#2e7d32" />

            {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />
            <meta property="og:image:alt" content={SITE_NAME} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={fullUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />

            {/* Page-level structured data */}
            {schemaList.map((entry, i) => (
                <script key={i} type="application/ld+json">
                    {JSON.stringify(entry)}
                </script>
            ))}
        </Helmet>
    );
};

export default SEO;
