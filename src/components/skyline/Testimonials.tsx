import React from 'react';
import { AnimatedSection } from '@/lib/animations';

export type Testimonial = {
  _id: string;
  quote: string;
  author: string;
  detail?: string;
  type?: string;
};

function TestimonialColumn({ items, direction = 'down' }: { items: Testimonial[]; direction?: 'down' | 'up' }) {
  const animationClass = direction === 'down' ? 'animate-scroll-down' : 'animate-scroll-up';

  return (
    <div className="flex flex-col space-y-6 relative h-full">
      <div className={`flex flex-col space-y-6 will-change-transform ${animationClass}`}>
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-multi relative">
            <p className="font-serif italic text-brand-muted text-lg mb-6 leading-relaxed">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div>
              <p className="font-medium text-brand-navy mb-1">{item.author}</p>
              <div className="flex items-center justify-between mt-4 border-t border-brand-muted/10 pt-4">
                <p className="text-xs text-brand-muted">{item.detail}</p>
                {item.type && (
                  <span className="bg-brand-gold/10 text-brand-gold text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                    {item.type}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type SectionIntro = {
  eyebrow?: string;
  title?: string;
};

export function Testimonials({
  testimonials,
  intro,
}: {
  testimonials: Testimonial[];
  intro?: SectionIntro | null;
}) {
  if (!testimonials.length) return null;
  const c1 = testimonials.slice(0, 3);
  const c2 = testimonials.slice(2, 5).length ? testimonials.slice(2, 5) : testimonials.slice(0, 3);
  const c3 = testimonials.slice(4, 6).concat(testimonials.slice(0, 1));

  return (
    <section className="py-24 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">
          <AnimatedSection blurIn staggerIdx={1}>
            <span className="text-brand-gold tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
              {intro?.eyebrow || 'CLIENT STORIES'}
            </span>
          </AnimatedSection>
          <AnimatedSection blurIn staggerIdx={3}>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-navy">
              {intro?.title || 'Over 1,200 Families Trust Skyline'}
            </h2>
          </AnimatedSection>
        </div>

        <div className="relative h-[600px] overflow-hidden pause-on-hover px-4 -mx-4">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-bg to-transparent z-10 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
            <div className="hidden md:block h-full overflow-hidden">
              <TestimonialColumn items={c1} direction="down" />
            </div>
            <div className="h-full overflow-hidden">
              <TestimonialColumn items={c2} direction="up" />
            </div>
            <div className="hidden md:block h-full overflow-hidden">
              <TestimonialColumn items={c3} direction="down" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
