'use client';

import Link from 'next/link';
import { Clock, MapPin, Phone } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanitizeLink } from '@/lib/content';

type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type BannerContent = {
  title?: string;
  description?: string;
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  highlights?: string[];
  cta?: LinkItem;
};

const defaultHighlights = [
  'Response within 2 hours',
  '12 neighbourhoods covered',
  'Free consultation',
];

const defaultIcons = [Clock, MapPin, Phone];

export function CTABanner({ content }: { content?: BannerContent | null }) {
  const backgroundImage =
    content?.backgroundImageUrl ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80';
  const highlights = content?.highlights?.length ? content.highlights : defaultHighlights;
  const cta: LinkItem = sanitizeLink(content?.cta) || { label: 'Talk to an Agent', href: '/contact' };

  return (
    <section className="py-24 bg-brand-bg px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection staggerIdx={1}>
          <div className="relative rounded-[40px] overflow-hidden min-h-[500px] flex items-center justify-center shadow-multi">

            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={backgroundImage}
                alt={content?.backgroundImageAlt || 'Luxury living in Kolkata'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-navy/80 mix-blend-multiply" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-16">
              <AnimatedSection blurIn staggerIdx={3}>
                <h2 className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight">
                  {content?.title || 'Ready to Find Your Dream Property?'}
                </h2>
              </AnimatedSection>

              <AnimatedSection blurIn staggerIdx={4}>
                <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
                  {content?.description || "Our agents are available 6 days a week to help you buy, sell or rent in Kolkata."}
                </p>
              </AnimatedSection>

              <AnimatedSection staggerIdx={6} className="flex flex-wrap justify-center gap-6 mb-12">
                {highlights.map((highlight, i) => {
                  const Icon = defaultIcons[i % defaultIcons.length];

                  return (
                  <div key={i} className="flex items-center text-white/90 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                    <Icon className="w-4 h-4 mr-3 text-brand-gold" />
                    <span className="text-sm font-medium tracking-wide">{highlight}</span>
                  </div>
                  );
                })}
              </AnimatedSection>

              <AnimatedSection staggerIdx={8}>
                {cta.href.startsWith('/') ? (
                  <Link href={cta.href} className="inline-block bg-brand-gold text-brand-navy font-semibold px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-lg">
                    {cta.label}
                  </Link>
                ) : (
                  <a
                    href={cta.href}
                    target={cta.openInNewTab ? '_blank' : undefined}
                    rel={cta.openInNewTab ? 'noreferrer' : undefined}
                    className="inline-block bg-brand-gold text-brand-navy font-semibold px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-lg"
                  >
                    {cta.label}
                  </a>
                )}
              </AnimatedSection>
            </div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
