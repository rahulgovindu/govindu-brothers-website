import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from './SEO';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            {/* noindex: the 404 body is served for every unknown path, so letting
                it be indexed would put an unbounded number of dead URLs in the
                index under one duplicated title. */}
            <SEO
                title="Page Not Found"
                description="The page you are looking for does not exist."
                url="/404"
                noindex
            />

            <div className="max-w-md w-full text-center p-8 bg-white rounded-lg shadow-xl">
                <h1 className="text-9xl font-bold text-brand-green mb-4">404</h1>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
                <p className="text-gray-600 mb-8">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" variant="outline" className="border-brand-green text-brand-green hover:bg-green-50">
                        <Link to="/">
                            <Home className="mr-2 h-4 w-4" />
                            Go Home
                        </Link>
                    </Button>
                    <Button asChild size="lg" className="bg-brand-green hover:bg-green-700 text-white">
                        <Link to="/products">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Browse Products
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
