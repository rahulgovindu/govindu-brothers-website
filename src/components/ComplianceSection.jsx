import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Reusable "Certifications & Compliance" block for product landing pages.
// status: 'active'   -> we hold this today (shown as Certified)
// status: 'process'  -> being obtained; swap to 'active' and add docUrl when the
//                       actual certificate document is available.
const ComplianceSection = ({ items, note }) => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
                        Certifications & Compliance
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        {note || 'Every shipment is backed by the registrations and testing your import authority expects.'}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <Card key={item.name} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between gap-3 mb-3">
                                    <div className="flex items-center gap-2">
                                        {item.status === 'active' ? (
                                            <ShieldCheck className="h-6 w-6 text-brand-green shrink-0" />
                                        ) : (
                                            <Clock className="h-6 w-6 text-amber-500 shrink-0" />
                                        )}
                                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                    </div>
                                    {item.status === 'active' ? (
                                        <Badge className="bg-green-100 text-green-800 border-none shrink-0">Certified</Badge>
                                    ) : (
                                        <Badge className="bg-amber-100 text-amber-800 border-none shrink-0">In Process</Badge>
                                    )}
                                </div>
                                <p className="text-sm text-gray-600">{item.description}</p>
                                {item.docUrl && (
                                    <a
                                        href={item.docUrl}
                                        className="text-sm text-brand-green underline mt-2 inline-block"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View certificate
                                    </a>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <p className="text-center text-sm text-gray-500 mt-8">
                    Certificates and certificates of analysis (COA) are shared with every commercial offer.{' '}
                    <Link to="/certifications" className="text-brand-green underline">
                        View our current registrations
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default ComplianceSection;
