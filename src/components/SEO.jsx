import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, abs } from '../utils/schemas';

// Central <head> manager. Every page renders exactly one of these.
//
// alternates: [{ hrefLang: 'en'|'ar'|'fr'|'x-default', href: '/path' }] — rendered
// as hreflang links (absolute URLs). Pass the SAME set on every language version.
// lang/dir set the <html> attributes while the page is mounted (e.g. 'ar' + 'rtl').
//
// type: 'website' (default) | 'article'. 'article' additionally emits the
// article:* Open Graph properties, which is what Facebook/LinkedIn and several
// answer engines read for freshness and by-line attribution.
//
// noindex: for pages that must stay out of the index (e.g. the 404 route).

const SITE_NAME = 'Govindu Brothers Enterprises';
const TWITTER_HANDLE = '@GovinduBrothers';
const DEFAULT_IMAGE = '/og-image.jpg';
const DEFAULT_IMAGE_W = 1200;
const DEFAULT_IMAGE_H = 630;

// Maps our hrefLang codes onto Open Graph locale codes.
const OG_LOCALES = { en: 'en_US', ar: 'ar_AE', fr: 'fr_FR' };

// Google renders roughly 160 characters of a meta description. Longer copy is
// not penalised, but the search engine picks where to cut it — usually mid-clause.
// Trim to the last complete sentence that fits, falling back to a word boundary,
// so the snippet always ends somewhere we chose. Open Graph keeps the full text:
// social cards and messaging previews allow more room.
const SNIPPET_MAX = 160;
const toSnippet = (text) => {
    if (!text || text.length <= SNIPPET_MAX) return text;
    const window = text.slice(0, SNIPPET_MAX);
    const lastSentence = Math.max(
        window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? ')
    );
    // Only accept a sentence break if it leaves a substantial snippet.
    if (lastSentence > SNIPPET_MAX * 0.6) return window.slice(0, lastSentence + 1);
    const lastSpace = window.lastIndexOf(' ');
    return `${window.slice(0, lastSpace > 0 ? lastSpace : SNIPPET_MAX).replace(/[,;:—-]$/, '')}…`;
};

const SEO = ({
    title,
    description,
    keywords,
    image,
    imageWidth,
    imageHeight,
    imageAlt,
    url,
    lang = 'en',
    dir = 'ltr',
    alternates,
    type = 'website',
    publishedTime,
    modifiedTime,
    author,
    section,
    noindex = false,
}) => {
    // Google's title display is width-based, roughly 65 characters. Blog headlines
    // are already long on their own, so appending the company name would push the
    // meaningful words out of the SERP entirely. Append the brand when it fits and
    // drop it when it does not — if a title at the limit does get clipped, the
    // trailing brand is the right thing to lose, and it is still carried by
    // og:site_name and the Organization node.
    const TITLE_MAX = 65;
    const withBrand = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    const fullTitle = !title ? SITE_NAME : withBrand.length <= TITLE_MAX ? withBrand : title;
    const defaultDescription =
        'Govindu Brothers Enterprises - Empowering Farmers, Enabling Global Trade. Premium quality Indian agricultural products for global markets.';
    const defaultKeywords =
        'Govindu Brothers, agricultural exports, Indian spices, fresh fruits, global trade, farmers';
    const fullDescription = description || defaultDescription;
    const metaDescription = toSnippet(fullDescription);
    const fullUrl = url ? abs(url) : SITE_URL;
    const usingDefaultImage = !image;
    const metaImage = abs(image || DEFAULT_IMAGE);

    // Only declare dimensions we actually know. Lying about them makes Facebook
    // and LinkedIn re-crop or drop the preview.
    const w = imageWidth ?? (usingDefaultImage ? DEFAULT_IMAGE_W : undefined);
    const h = imageHeight ?? (usingDefaultImage ? DEFAULT_IMAGE_H : undefined);

    const ogLocale = OG_LOCALES[lang] || 'en_US';
    const altLocales = (alternates || [])
        .map((a) => OG_LOCALES[a.hrefLang])
        .filter((l) => l && l !== ogLocale);

    return (
        <Helmet htmlAttributes={{ lang, dir }}>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <link rel="canonical" href={fullUrl} />

            {/* Indexing directives. max-image-preview:large is what allows large
                thumbnails in Google Discover and AI Overviews; max-snippet:-1
                lets answer engines quote a full passage instead of a stub. */}
            <meta
                name="robots"
                content={
                    noindex
                        ? 'noindex, nofollow'
                        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
                }
            />

            {/* hreflang alternates for multilingual pages */}
            {alternates &&
                alternates.map((alt) => (
                    <link
                        key={alt.hrefLang}
                        rel="alternate"
                        hrefLang={alt.hrefLang}
                        href={abs(alt.href)}
                    />
                ))}

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={fullDescription} />
            <meta property="og:image" content={metaImage} />
            <meta property="og:image:alt" content={imageAlt || fullTitle} />
            {w && <meta property="og:image:width" content={String(w)} />}
            {h && <meta property="og:image:height" content={String(h)} />}
            <meta property="og:locale" content={ogLocale} />
            {altLocales.map((l) => (
                <meta key={l} property="og:locale:alternate" content={l} />
            ))}

            {/* Article-specific Open Graph */}
            {type === 'article' && publishedTime && (
                <meta property="article:published_time" content={publishedTime} />
            )}
            {type === 'article' && (modifiedTime || publishedTime) && (
                <meta property="article:modified_time" content={modifiedTime || publishedTime} />
            )}
            {type === 'article' && author && (
                <meta property="article:author" content={author} />
            )}
            {type === 'article' && section && (
                <meta property="article:section" content={section} />
            )}
            {type === 'article' && publishedTime && (
                <meta name="publish_date" property="og:publish_date" content={publishedTime} />
            )}

            {/* Twitter / X */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content={TWITTER_HANDLE} />
            <meta name="twitter:creator" content={TWITTER_HANDLE} />
            <meta name="twitter:url" content={fullUrl} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={fullDescription} />
            <meta name="twitter:image" content={metaImage} />
            <meta name="twitter:image:alt" content={imageAlt || fullTitle} />
        </Helmet>
    );
};

export default SEO;
