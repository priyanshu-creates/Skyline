import React from 'react';
import { AnimatedSection } from '@/lib/animations';

export function StatsStrip() {
  const stats = [
    { number: '500+', label: 'Properties Listed' },
    { number: '1,200+', label: 'Happy Clients' },
    { number: '10 Years', label: 'Experience' },
    { number: '12', label: 'Neighbourhoods Covered' },
  ];

  return (
    <section className="bg-brand-navy py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-white/10">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} staggerIdx={i} className="text-center md:px-4">
              <div className="font-serif text-4xl md:text-5xl text-brand-gold mb-2">
                {stat.number}
              </div>
              <div className="font-sans text-xs md:text-sm text-white/70 tracking-[0.2em] uppercase">
                {stat.label}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
