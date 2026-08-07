import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error('Unhandled error in page:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong</h1>
                    <p className="text-gray-600 mb-6">
                        Please reload the page. If the problem persists, contact us at{' '}
                        <a href="mailto:info@govindubrothers.com" className="text-brand-green underline">
                            info@govindubrothers.com
                        </a>.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-brand-green text-white px-6 py-2 rounded-md hover:bg-green-700"
                    >
                        Reload page
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
