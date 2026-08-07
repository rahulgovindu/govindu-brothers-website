import React from 'react';
import { Helmet } from 'react-helmet-async';

// alternates: [{ hrefLang: 'en'|'ar'|'fr'|'x-default', href: '/path' }] — rendered
// as hreflang links (absolute URLs). Pass the SAME set on every language version.
// lang/dir set the <html> attributes while the page is mounted (e.g. 'ar' + 'rtl').
const SEO = ({ title, description, keywords, image, url, lang = 'en', dir = 'ltr', alternates }) => {
    const siteTitle = 'Govindu Brothers Enterprises';
    const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
    const defaultDescription = 'Govindu Brothers Enterprises - Empowering Farmers, Enabling Global Trade. Premium quality Indian agricultural products for global markets.';
    const defaultKeywords = 'Govindu Brothers, agricultural exports, Indian spices, fresh fruits, global trade, farmers';
    const defaultImage = '/og-image.jpg';
    const siteUrl = 'https://govindubrothers.com';
    const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
    const metaImage = image ? `${siteUrl}${image}` : `${siteUrl}${defaultImage}`;

    return (
        <Helmet htmlAttributes={{ lang, dir }}>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <link rel="canonical" href={fullUrl} />

            {/* hreflang alternates for multilingual pages */}
            {alternates &&
                alternates.map((alt) => (
                    <link
                        key={alt.hrefLang}
                        rel="alternate"
                        hrefLang={alt.hrefLang}
                        href={`${siteUrl}${alt.href}`}
                    />
                ))}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={fullUrl} />
            <meta property="twitter:title" content={fullTitle} />
            <meta property="twitter:description" content={description || defaultDescription} />
            <meta property="twitter:image" content={metaImage} />
        </Helmet>
    );
};

export default SEO;
