import React, { useEffect, useState } from 'react';

const CONSENT_KEY = 'gb-consent';
const GA_ID = 'G-86MXC8BPTT';

function loadAnalytics() {
    if (document.getElementById('ga-script')) return;
    const script = document.createElement('script');
    script.id = 'ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
}

const ConsentBanner = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(CONSENT_KEY);
        if (stored === 'accepted') {
            loadAnalytics();
        } else if (stored !== 'declined') {
            setVisible(true);
        }
    }, []);

    const decide = (accepted) => {
        localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'declined');
        setVisible(false);
        if (accepted) loadAnalytics();
    };

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-label="Cookie consent"
            className="fixed bottom-0 inset-x-0 z-[60] bg-white border-t border-gray-200 shadow-lg p-4"
        >
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-4">
                <p className="text-sm text-gray-700 flex-grow">
                    We use cookies for anonymous analytics to improve this website. No marketing
                    cookies are set. See our{' '}
                    <a href="/privacy-policy" className="text-brand-green underline">Privacy Policy</a>.
                </p>
                <div className="flex gap-3 shrink-0">
                    <button
                        onClick={() => decide(false)}
                        className="px-4 py-2 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                        Decline
                    </button>
                    <button
                        onClick={() => decide(true)}
                        className="px-4 py-2 text-sm rounded-md bg-brand-green text-white hover:bg-green-700"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConsentBanner;
