import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanityFetch } from '@/sanity/lib/fetch';
import { allBlogPostsQuery } from '@/sanity/queries';

export const revalidate = 60;

type BlogPost = {
    _id: string;
    slug: string;
    title: string;
    category: string;
    dateDisplay?: string;
    readTime?: string;
    excerpt?: string;
    imageUrl?: string;
    externalImageUrl?: string;
    featured?: boolean;
};

export default async function BlogPage() {
    const posts = await sanityFetch<BlogPost[]>(allBlogPostsQuery, {}, 60, ['blogPost']);
    if (!posts.length) {
        return (
            <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center text-brand-muted">No posts yet.</div>
            </div>
        );
    }
    const [featured, ...rest] = posts;

    return (
        <div className="pt-32 pb-24 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="mb-16">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h1 className="font-serif text-5xl md:text-6xl text-brand-navy mb-6">
                            Property Insights
                        </h1>
                    </AnimatedSection>
                </div>

                <AnimatedSection staggerIdx={2} className="mb-16">
                    <Link href={`/blog/${featured.slug}`} className="block group bg-white rounded-3xl overflow-hidden shadow-multi transition-transform duration-300 hover:scale-[1.01]">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="aspect-[4/3] md:aspect-auto overflow-hidden relative">
                                <img src={featured.imageUrl || featured.externalImageUrl} alt={featured.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                            </div>
                            <div className="p-8 md:p-12 flex flex-col justify-center">
                                <div className="bg-brand-navy text-brand-gold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full font-bold self-start mb-6">
                                    {featured.category}
                                </div>
                                <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-navy mb-6 leading-tight group-hover:text-brand-gold transition-colors">
                                    {featured.title}
                                </h2>
                                <p className="text-brand-muted text-base leading-relaxed mb-8">
                                    {featured.excerpt}
                                </p>
                                <div className="flex items-center text-sm font-medium text-brand-navy">
                                    Read Article <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-2" />
                                </div>
                            </div>
                        </div>
                    </Link>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rest.map((post, i) => (
                        <AnimatedSection key={post._id} staggerIdx={i + 3}>
                            <Link href={`/blog/${post.slug}`} className="block group bg-white rounded-3xl overflow-hidden shadow-multi hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                                <div className="relative aspect-[16/9] overflow-hidden">
                                    <img src={post.imageUrl || post.externalImageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                                    <div className="absolute top-4 left-4 bg-brand-surface text-brand-navy text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full font-bold">
                                        {post.category}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4 leading-snug group-hover:text-brand-gold transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-brand-muted text-sm leading-relaxed mb-6 flex-grow">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between border-t border-brand-muted/10 pt-6 mt-auto">
                                        <span className="text-xs font-semibold text-brand-muted uppercase tracking-widest">{post.dateDisplay}</span>
                                        <span className="text-xs text-brand-muted flex items-center">
                                            {post.readTime}
                                            <ArrowRight className="w-4 h-4 ml-2 text-brand-gold group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </AnimatedSection>
                    ))}
                </div>

            </div>
        </div>
    );
}
