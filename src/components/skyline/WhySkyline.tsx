import React from 'react';
import * as Icons from 'lucide-react';
import { ShieldCheck, Award, Users, Headphones } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanitizeFeatureCards } from '@/lib/content';

type Feature = {
  iconName?: string;
  title: string;
  description: string;
};

type SectionIntro = {
  eyebrow?: string;
  title?: string;
};

const defaultFeatures: Feature[] = [
  { iconName: 'ShieldCheck', title: 'Verified Listings Only', description: 'Every property is physically verified by our agents before listing' },
  { iconName: 'Award', title: 'RERA Registered', description: 'Fully compliant with West Bengal RERA regulations - no surprises' },
  { iconName: 'Users', title: 'Expert Local Agents', description: 'Agents with 5+ years of hyperlocal market knowledge' },
  { iconName: 'Headphones', title: 'End-to-End Assistance', description: 'From site visits to registration - we handle everything' },
];

const defaultImage =
  'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=1000&q=80';

export function WhySkyline({
  intro,
  imageUrl,
  imageAlt,
  features,
}: {
  intro?: SectionIntro | null;
  imageUrl?: string;
  imageAlt?: string;
  features?: Feature[] | null;
}) {
  const configuredFeatures = sanitizeFeatureCards(features);
  const items = configuredFeatures.length ? configuredFeatures : defaultFeatures;
  const iconMap = {
    ShieldCheck,
    Award,
    Users,
    Headphones,
  } as const;
  const heroImage = imageUrl || defaultImage;

  const resolveIcon = (iconName?: string) => {
    if (!iconName) return ShieldCheck;
    const exact = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return exact || iconMap[iconName as keyof typeof iconMap] || ShieldCheck;
  };

  return (
    <section className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="mb-16">
          <AnimatedSection blurIn staggerIdx={1}>
            <span className="text-brand-gold tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
              {intro?.eyebrow || 'WHY CHOOSE US'}
            </span>
          </AnimatedSection>
          <AnimatedSection blurIn staggerIdx={3}>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-navy">
              {intro?.title || 'The Skyline Difference'}
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <AnimatedSection staggerIdx={1}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-multi">
              <img
                src={heroImage}
                alt={imageAlt || 'Skyline agent showing property'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((feature, i) => {
              const Icon = resolveIcon(feature.iconName);

              return (
                <AnimatedSection key={`${feature.title}-${i}`} staggerIdx={2 + i}>
                  <div className="bg-brand-surface border border-white/50 rounded-3xl p-6 shadow-multi hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 rounded-full bg-brand-navy/10 flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5 text-brand-gold" />
                    </div>
                    <h3 className="font-sans font-medium text-lg text-brand-navy mb-3">{feature.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
