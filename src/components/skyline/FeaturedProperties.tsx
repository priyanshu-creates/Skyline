'use client';

import Link from 'next/link';
import { Heart, MapPin, ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanitizeLink } from '@/lib/content';

export type FeaturedProperty = {
  _id: string;
  slug: string;
  title: string;
  location?: string;
  priceDisplay?: string;
  specs?: string;
  status?: string;
  type?: string;
  heroImageUrl?: string;
  externalImageUrl?: string;
};

type SectionIntro = {
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: LinkItem;
};

type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

export function FeaturedProperties({
  properties,
  intro,
}: {
  properties: FeaturedProperty[];
  intro?: SectionIntro | null;
}) {
  const cta: LinkItem = sanitizeLink(intro?.cta) || { label: 'View All Properties', href: '/listings' };

  return (
    <section className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="mb-16">
          <AnimatedSection blurIn staggerIdx={1}>
            <span className="text-[#1A1A1A]/70 tracking-[0.4em] text-[12px] font-[600] uppercase mb-4 block" style={{ WebkitTextStroke: '0', WebkitTextFillColor: 'currentColor' }}>
              {intro?.eyebrow || 'FEATURED PROPERTIES'}
            </span>
          </AnimatedSection>
          <AnimatedSection blurIn staggerIdx={3}>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-navy mb-6">
              {intro?.title || 'Handpicked for You'}
            </h2>
          </AnimatedSection>
          <AnimatedSection blurIn staggerIdx={5}>
            <p className="text-brand-muted max-w-2xl">
              {intro?.description || "Our agents curate the finest properties across Kolkata's most sought-after addresses"}
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {properties.map((prop, i) => (
            <AnimatedSection key={prop._id} staggerIdx={i + 2}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-multi group hover:scale-[1.02] transition-transform duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={prop.heroImageUrl || prop.externalImageUrl} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-brand-navy text-xs px-3 py-1 rounded-full font-medium">
                    {prop.type}
                  </div>
                  <button className="absolute top-4 right-4 text-white hover:text-brand-gold transition-colors z-10 p-2">
                    <Heart className="w-6 h-6 " />
                  </button>
                </div>
                <div className="p-6">
                  <div className="font-serif text-2xl font-bold text-brand-navy mb-2">{prop.priceDisplay}</div>
                  <h3 className="font-sans font-medium text-lg mb-3">{prop.title}</h3>
                  <div className="flex items-center text-brand-muted text-sm mb-4">
                    <MapPin className="w-4 h-4 text-brand-gold mr-1" />
                    {prop.location}
                  </div>
                  <div className="text-sm text-brand-muted border-t border-brand-muted/10 pt-4 mb-4">
                    {prop.specs}
                  </div>
                  <Link href={`/listings/${prop.slug}`} className="inline-flex mt-3 text-[13px] font-bold uppercase tracking-[0.1em] items-center text-[#1A1A1A] hover:opacity-70 transition-opacity group/link" style={{ WebkitTextStroke: '0', WebkitTextFillColor: 'currentColor' }}>
                    View Details
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <AnimatedSection staggerIdx={4}>
            {cta.href.startsWith('/') ? (
              <Link href={cta.href} className="inline-flex items-center border-2 border-brand-navy text-brand-navy rounded-full px-8 py-3 font-semibold hover:bg-brand-navy hover:text-brand-gold transition-colors shadow-sm">
                {cta.label}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            ) : (
              <a
                href={cta.href}
                target={cta.openInNewTab ? '_blank' : undefined}
                rel={cta.openInNewTab ? 'noreferrer' : undefined}
                className="inline-flex items-center border-2 border-brand-navy text-brand-navy rounded-full px-8 py-3 font-semibold hover:bg-brand-navy hover:text-brand-gold transition-colors shadow-sm"
              >
                {cta.label}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            )}
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
}
