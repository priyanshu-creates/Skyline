'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';

export type BentoArea = {
  _id: string;
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  heroImageUrl?: string;
  externalImageUrl?: string;
};

type SectionIntro = {
  eyebrow?: string;
  title?: string;
};

export function NeighbourhoodsBento({
  areas,
  intro,
}: {
  areas: BentoArea[];
  intro?: SectionIntro | null;
}) {
  if (!areas.length) return null;
  const [first, ...rest] = areas;
  const smallAreas = rest.slice(0, 3);

  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="mb-16">
          <AnimatedSection blurIn staggerIdx={1}>
            <span className="text-brand-gold tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
              {intro?.eyebrow || 'EXPLORE BY AREA'}
            </span>
          </AnimatedSection>
          <AnimatedSection blurIn staggerIdx={3}>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-navy">
              {intro?.title || "Kolkata's Finest Neighbourhoods"}
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">

          <AnimatedSection staggerIdx={1} className="md:col-span-2 lg:col-span-2 row-span-2 h-full block">
            <Link href={`/neighbourhoods/${first.slug}`} className="relative group rounded-3xl overflow-hidden h-full block shadow-multi">
              <img src={first.heroImageUrl || first.externalImageUrl} alt={first.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="font-serif text-3xl md:text-4xl text-white mb-2">{first.name}</h3>
                <p className="text-white/70 mb-4">{first.tagline || first.description}</p>
                <span className="inline-flex items-center text-sm font-medium text-white group-hover:text-brand-gold transition-colors">
                  View Properties <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </AnimatedSection>

          {smallAreas.map((area, i) => (
            <AnimatedSection key={area._id} staggerIdx={i + 2} className="h-full block">
              <Link href={`/neighbourhoods/${area.slug}`} className="relative group rounded-3xl overflow-hidden h-full block shadow-multi col-span-1">
                <img src={area.heroImageUrl || area.externalImageUrl} alt={area.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="font-serif text-2xl text-white mb-1">{area.name}</h3>
                  <p className="text-white/70 text-sm mb-4">{area.tagline || area.description}</p>
                  <span className="inline-flex items-center text-xs font-medium text-white group-hover:text-brand-gold transition-colors">
                    View Properties <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}

        </div>

      </div>
    </section>
  );
}
