import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import SEO from './SEO';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const BlogPost = () => {
    const { id } = useParams();
    const post = blogPosts.find(p => p.id === id);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <div className="min-h-screen py-16 bg-gray-50">
            <SEO
                title={post.title}
                description={post.summary}
                keywords={post.keywords}
                url={`/blog/${post.id}`}
                image={post.image}
            />

            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    "headline": post.title,
                    "image": post.image
                        ? `https://govindubrothers.com${post.image}`
                        : "https://govindubrothers.com/og-image.jpg",
                    "datePublished": post.dateISO, // YYYY-MM-DD
                    "dateModified": post.dateISO,
                    "author": {
                        "@type": "Organization",
                        "name": post.author
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "Govindu Brothers Enterprises",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://govindubrothers.com/favicon.jpg"
                        }
                    },
                    "description": post.summary
                })}
            </script>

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
                        "name": "Blog",
                        "item": "https://govindubrothers.com/blog"
                    }, {
                        "@type": "ListItem",
                        "position": 3,
                        "name": post.title,
                        "item": `https://govindubrothers.com/blog/${post.id}`
                    }]
                })}
            </script>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Button asChild variant="ghost" className="hover:bg-transparent pl-0 text-gray-600 hover:text-brand-green">
                        <Link to="/blog">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
                        </Link>
                    </Button>
                </div>

                <article className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                    {/* Hero Image would go here if we had one - placeholder support */}
                    {/* <div className="h-64md:h-96 w-full bg-gray-200" style={{backgroundImage: `url(${post.image})`, backgroundSize: 'cover'}} /> */}

                    <div className="p-8 md:p-12">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                            <Badge className="bg-brand-green/10 text-brand-green hover:bg-brand-green/20 border-none px-3 py-1">
                                {post.category}
                            </Badge>
                            <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" /> {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                                <User className="h-4 w-4" /> {post.author}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div
                            className="prose prose-lg max-w-none text-gray-700 space-y-6 prose-headings:text-brand-green prose-a:text-brand-green"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>

                    <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                            Shared by Govindu Brothers Team
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={async () => {
                                if (navigator.share) {
                                    try {
                                        await navigator.share({
                                            title: post.title,
                                            text: post.summary,
                                            url: window.location.href,
                                        });
                                    } catch {
                                        // user cancelled the share sheet
                                    }
                                } else {
                                    await navigator.clipboard.writeText(window.location.href);
                                    alert('Link copied to clipboard');
                                }
                            }}>
                                <Share2 className="h-4 w-4 mr-2" /> Share
                            </Button>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogPost;
