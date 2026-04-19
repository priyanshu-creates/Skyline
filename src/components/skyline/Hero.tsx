'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { sanitizeLabelValueItems, sanitizeLink, sanitizeStatItems } from '@/lib/content';

type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type LabelValueItem = {
  label: string;
  value: string;
};

type StatItem = {
  value: string;
  label: string;
};

type HeroContent = {
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  searchItems?: LabelValueItem[];
  cta?: LinkItem;
  stats?: StatItem[];
};

const defaultSearchItems: LabelValueItem[] = [
  { label: 'Location', value: 'New Town, Kolkata' },
  { label: 'Price Range', value: '₹ 1.5 Cr - 5+ Cr' },
  { label: 'Property Type', value: 'Luxury Apartments' },
];

const defaultStats: StatItem[] = [
  { value: '10', label: 'Cities' },
  { value: '27,725', label: 'Properties' },
  { value: '5,827', label: 'Happy clients' },
];

export function Hero({ content }: { content?: HeroContent | null }) {
  const heroRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const backgroundImage =
    content?.backgroundImageUrl ||
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2400';
  const backgroundImageAlt = content?.backgroundImageAlt || 'Modern House';
  const configuredSearchItems = sanitizeLabelValueItems(content?.searchItems);
  const configuredStats = sanitizeStatItems(content?.stats);
  const configuredCta = sanitizeLink(content?.cta);
  const searchItems = configuredSearchItems.length ? configuredSearchItems.slice(0, 3) : defaultSearchItems;
  const stats = configuredStats.length ? configuredStats : defaultStats;
  const cta: LinkItem = {
    label: configuredCta?.label || 'Browse Listings',
    href: '/listings',
    openInNewTab: false,
  };

  useGSAP(() => {
    if (!heroRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Image scale in
      gsap.fromTo(imageRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 2, ease: "power2.out" }
      );

      // Fade up content
      gsap.fromTo(
        ['.hero-text', searchRef.current, statsRef.current],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power2.out", delay: 0.2 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, { scope: heroRef });

  return (
    <section ref={heroRef} className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden font-sans">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Simple subtle contrast overlay for text legibility */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        />
        <img
          ref={imageRef}
          src={backgroundImage}
          alt={backgroundImageAlt}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex-grow flex flex-col justify-center mt-24">
        <div ref={contentRef} className="max-w-5xl mt-12 mb-8">
          <h1 className="hero-text text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold text-white mb-6 tracking-tight leading-[1.1]">
            <span className="block lg:whitespace-nowrap">{content?.titleLine1 || 'Premium Real Estate'}</span>
            <span className="block text-white/70 text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-semibold mt-1">
              {content?.titleLine2 || 'in Kolkata'}
            </span>
          </h1>

          <p className="hero-text text-white/80 text-lg md:text-xl max-w-[500px] mb-12 font-medium">
            {content?.description || 'Discover luxurious homes, commercial spaces, and premium investment opportunities tailored to your lifestyle.'}
          </p>

          {/* Search/Filter Bar */}
          <div ref={searchRef} className="hero-text flex flex-col sm:flex-row items-center w-full max-w-[700px] bg-white/10 backdrop-blur-md border border-white/20 p-2 opacity-0">
            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 py-4">
              {searchItems.map((item) => (
                <div key={`${item.label}-${item.value}`} className="flex flex-col">
                  <span className="text-white/70 text-sm mb-1">{item.label}</span>
                  <span className="text-white/60 font-light truncate">{item.value}</span>
                </div>
              ))}
            </div>
            <Link
              href={cta.href}
              className="h-16 w-16 sm:w-[72px] shrink-0 bg-white hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer ml-auto mt-4 sm:mt-0"
              aria-label={cta.label}
            >
              <ArrowRight className="text-black" strokeWidth={1.5} size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-16">
        <div ref={statsRef} className="flex flex-wrap opacity-0 divide-x-2 divide-white/20 border-l-2 border-white/20 gap-y-8">
          {stats.map((stat, index) => (
            <div key={`${stat.label}-${index}`} className={index === 0 ? 'flex flex-col pl-6 pr-10' : 'flex flex-col px-10'}>
              <span className="text-4xl md:text-5xl text-white">{stat.value}</span>
              <span className="text-white/60 text-xs mt-2 font-medium tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
