import React from 'react'
import SEO from './SEO'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, Shield, AlertCircle, Scale } from 'lucide-react'

const TermsOfService = () => {
    const lastUpdated = 'January 20, 2025'

    return (
        <div className="py-16 bg-gray-50 min-h-screen">
            <SEO
                title="Terms of Service"
                description="Read the Terms of Service for Govindu Brothers Enterprises. Understand the rules and regulations governing the use of our website and services."
                keywords="Terms of Service, User Agreement, Govindu Brothers Legal, Export Terms, Website Usage Policy"
                url="/terms-of-service"
            />
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [{
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://govindubrothers.com"
                    }, {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Terms of Service",
                        "item": "https://govindubrothers.com/terms-of-service"
                    }]
                })}
            </script>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
                    <p className="text-gray-600">Last Updated: {lastUpdated}</p>
                </div>

                <div className="space-y-8">
                    {/* Introduction */}
                    <Card>
                        <CardContent className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-green/10 p-3 rounded-lg">
                                    <FileText className="h-6 w-6 text-brand-green" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        By accessing or using the website of Govindu Brothers Enterprises ("we," "us," or "our"),
                                        you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree
                                        with any part of these terms, you must not access the website.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Intellectual Property */}
                    <Card>
                        <CardContent className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-green/10 p-3 rounded-lg">
                                    <Shield className="h-6 w-6 text-brand-green" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">2. Intellectual Property Rights</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        The content on this website, including but not limited to text, graphics, logos, images,
                                        and software, is the property of Govindu Brothers Enterprises and is protected by copyright
                                        and other intellectual property laws.
                                    </p>
                                    <ul className="list-disc pl-5 space-y-2 text-gray-700">
                                        <li>You may clearly view and print pages for personal, non-commercial use.</li>
                                        <li>You must not republish material from this website without prior written consent.</li>
                                        <li>You must not reproduce, duplicate, or copy material for commercial purposes.</li>
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Products and Services */}
                    <Card>
                        <CardContent className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-green/10 p-3 rounded-lg">
                                    <AlertCircle className="h-6 w-6 text-brand-green" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">3. Products and Services</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        All products displayed on our website are subject to availability. We reserve the right
                                        to discontinue any product at any time. Prices for our products are subject to change
                                        without notice. We make every effort to display as accurately as possible the colors
                                        and images of our products.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Limitation of Liability */}
                    <Card>
                        <CardContent className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-green/10 p-3 rounded-lg">
                                    <Scale className="h-6 w-6 text-brand-green" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">4. Limitation of Liability</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        In no event shall Govindu Brothers Enterprises, nor its directors, employees, partners,
                                        agents, suppliers, or affiliates, be liable for any indirect, incidental, special,
                                        consequential, or punitive damages, including without limitation, loss of profits,
                                        data, use, goodwill, or other intangible losses, resulting from your access to or use
                                        of or inability to access or use the service.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Info */}
                    <div className="text-center mt-12 bg-white p-8 rounded-lg shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                        <p className="text-gray-600 mb-4">
                            If you have any questions about these Terms, please contact us at:
                        </p>
                        <a
                            href="mailto:info@govindubrothers.com"
                            className="text-brand-green font-bold hover:underline text-lg"
                        >
                            info@govindubrothers.com
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TermsOfService
