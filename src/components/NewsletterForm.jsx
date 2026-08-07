import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle, AlertCircle, Mail } from 'lucide-react';

const NewsletterForm = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const res = await fetch('/newsletter_handler.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    website: e.target.elements.website?.value || '', // honeypot
                }),
            });
            const result = await res.json();
            if (res.ok && result.success) {
                setStatus('success');
                setEmail('');
            } else {
                setStatus('error');
                setErrorMsg(result.error || 'Something went wrong. Please try again.');
            }
        } catch {
            setStatus('error');
            setErrorMsg('Network error. Please try again or email us directly.');
        }
    };

    if (status === 'success') {
        return (
            <div role="status" aria-live="polite" className="flex items-center justify-center gap-2 text-green-700 font-medium py-2">
                <CheckCircle className="h-5 w-5" />
                You're on the list — welcome aboard!
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            {/* Honeypot: hidden from humans, tempting for bots */}
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <div className="flex flex-col sm:flex-row gap-3">
                <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for newsletter"
                    disabled={status === 'loading'}
                    className="flex-grow"
                />
                <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-brand-green hover:bg-green-700 text-white shrink-0"
                >
                    <Mail className="mr-2 h-4 w-4" />
                    {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
                </Button>
            </div>
            {status === 'error' && (
                <p role="alert" aria-live="assertive" className="flex items-center gap-2 text-red-600 text-sm mt-3 justify-center">
                    <AlertCircle className="h-4 w-4" /> {errorMsg}
                </p>
            )}
        </form>
    );
};

export default NewsletterForm;
