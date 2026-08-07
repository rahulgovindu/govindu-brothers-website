// Keep phone/address here in sync with Contact.jsx, Footer.jsx and WhatsAppButton.jsx
// (NAP consistency — Google cross-checks these against the visible pages).
export const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Govindu Brothers Enterprises",
    "url": "https://govindubrothers.com",
    "logo": "https://govindubrothers.com/logo.png",
    "sameAs": [
        "https://www.facebook.com/profile.php?id=61567005898127",
        "https://www.instagram.com/govindubrothersenterprises/",
        "https://www.linkedin.com/company/govindu-brothers-enterprises",
        "https://x.com/GovinduBrothers",
        "https://www.youtube.com/@GovinduBrothersEnterprises"
    ],
    "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9346156892",
        "email": "info@govindubrothers.com",
        "contactType": "customer service",
        "areaServed": "Global",
        "availableLanguage": ["English", "Hindi", "Telugu"]
    },
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "11-23-2142/1, Ekashila Nagar, Deshaipet Road",
        "addressLocality": "Warangal",
        "addressRegion": "Telangana",
        "postalCode": "506002",
        "addressCountry": "IN"
    }
};
