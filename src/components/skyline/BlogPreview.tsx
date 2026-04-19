'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanitizeLink } from '@/lib/content';

export type BlogPreviewPost = {
  _id: string;
  slug: string;
  title: string;
  category?: string;
  dateDisplay?: string;
  readTime?: string;
  excerpt?: string;
  imageUrl?: string;
  externalImageUrl?: string;
};

type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type SectionIntro = {
  eyebrow?: string;
  title?: string;
  cta?: LinkItem;
};

export function BlogPreview({
  posts,
  intro,
}: {
  posts: BlogPreviewPost[];
  intro?: SectionIntro | null;
}) {
  const cta: LinkItem = sanitizeLink(intro?.cta) || { label: 'View All Articles', href: '/blog' };

  return (
    <section className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex justify-between items-end mb-16">
          <div>
            <AnimatedSection blurIn staggerIdx={1}>
              <span className="text-brand-gold tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
                {intro?.eyebrow || 'PROPERTY INSIGHTS'}
              </span>
            </AnimatedSection>
            <AnimatedSection blurIn staggerIdx={3}>
              <h2 className="font-serif text-4xl md:text-5xl text-brand-navy">
                {intro?.title || 'From Our Blog'}
              </h2>
            </AnimatedSection>
          </div>

          <div className="hidden md:block pb-2">
            <AnimatedSection staggerIdx={5}>
              {cta.href.startsWith('/') ? (
                <Link href={cta.href} className="inline-flex items-center text-sm font-semibold text-brand-navy hover:text-brand-gold transition-colors">
                  {cta.label}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              ) : (
                <a
                  href={cta.href}
                  target={cta.openInNewTab ? '_blank' : undefined}
                  rel={cta.openInNewTab ? 'noreferrer' : undefined}
                  className="inline-flex items-center text-sm font-semibold text-brand-navy hover:text-brand-gold transition-colors"
                >
                  {cta.label}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              )}
            </AnimatedSection>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <AnimatedSection key={post._id} staggerIdx={i + 2}>
              <Link href={`/blog/${post.slug}`} className="block group bg-white rounded-3xl overflow-hidden shadow-multi hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={post.imageUrl || post.externalImageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-brand-navy text-brand-gold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full font-bold">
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

        <div className="md:hidden mt-12 text-center">
          {cta.href.startsWith('/') ? (
            <Link href={cta.href} className="inline-flex items-center text-sm font-semibold text-brand-navy border border-brand-navy rounded-full px-6 py-3">
              {cta.label}
            </Link>
          ) : (
            <a
              href={cta.href}
              target={cta.openInNewTab ? '_blank' : undefined}
              rel={cta.openInNewTab ? 'noreferrer' : undefined}
              className="inline-flex items-center text-sm font-semibold text-brand-navy border border-brand-navy rounded-full px-6 py-3"
            >
              {cta.label}
            </a>
          )}
        </div>

      </div>
    </section>
  );
}
