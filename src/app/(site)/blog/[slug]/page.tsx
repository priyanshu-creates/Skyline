import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PortableText, type PortableTextBlock } from '@portabletext/react';
import { sanityFetch } from '@/sanity/lib/fetch';
import { blogPostBySlugQuery, blogSlugsQuery } from '@/sanity/queries';

export const revalidate = 60;

type BlogPostDetail = {
    _id: string;
    title: string;
    slug: string;
    category?: string;
    dateDisplay?: string;
    readTime?: string;
    excerpt?: string;
    body?: PortableTextBlock[];
    imageUrl?: string;
    externalImageUrl?: string;
    author?: { name: string; role?: string; initials?: string } | null;
};

export async function generateStaticParams() {
    const slugs = await sanityFetch<string[]>(blogSlugsQuery, {}, false);
    return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await sanityFetch<BlogPostDetail | null>(blogPostBySlugQuery, { slug }, 60, ['blogPost']);
    if (!post) notFound();

    return (
        <article className="pt-32 pb-24 bg-brand-bg">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">

                <Link href="/blog" className="inline-flex items-center text-sm text-brand-muted hover:text-brand-navy mb-8">
                    <ArrowLeft className="w-4 h-4 mr-2" /> All Articles
                </Link>

                {post.category && (
                    <div className="inline-block bg-brand-navy text-brand-gold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full font-bold mb-6">
                        {post.category}
                    </div>
                )}

                <h1 className="font-serif text-4xl md:text-5xl text-brand-navy mb-6 leading-tight">
                    {post.title}
                </h1>

                <div className="flex items-center gap-4 text-sm text-brand-muted mb-12">
                    {post.author && (
                        <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-brand-surface text-brand-navy flex items-center justify-center text-xs font-bold mr-2">
                                {post.author.initials || post.author.name.charAt(0)}
                            </div>
                            {post.author.name}
                        </div>
                    )}
                    {post.dateDisplay && <span>·</span>}
                    {post.dateDisplay && <span>{post.dateDisplay}</span>}
                    {post.readTime && <span>·</span>}
                    {post.readTime && <span>{post.readTime}</span>}
                </div>

                {(post.imageUrl || post.externalImageUrl) && (
                    <div className="rounded-3xl overflow-hidden mb-12 aspect-[16/9] shadow-multi">
                        <img src={post.imageUrl || post.externalImageUrl} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                )}

                {post.excerpt && (
                    <p className="text-xl text-brand-muted leading-relaxed mb-12 font-serif italic">
                        {post.excerpt}
                    </p>
                )}

                <div className="prose prose-lg max-w-none text-brand-muted leading-relaxed space-y-6">
                    {post.body ? (
                        <PortableText value={post.body} />
                    ) : (
                        <p>Full article content coming soon.</p>
                    )}
                </div>

            </div>
        </article>
    );
}
