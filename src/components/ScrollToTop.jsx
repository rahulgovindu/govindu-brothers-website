import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Resets scroll position when navigating between routes.
// Skips hash navigations (e.g. /contact#enquiry) so in-page anchors still work.
const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) return;
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
};

export default ScrollToTop;
