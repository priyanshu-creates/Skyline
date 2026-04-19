import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanityFetch } from '@/sanity/lib/fetch';
import { neighbourhoodBySlugQuery, neighbourhoodSlugsQuery } from '@/sanity/queries';

export const revalidate = 60;

type NeighbourhoodDetail = {
    _id: string;
    name: string;
    slug: string;
    tagline?: string;
    description?: string;
    priceRange?: string;
    propertyCount?: number;
    highlights?: string[];
    heroImageUrl?: string;
    externalImageUrl?: string;
    properties?: {
        _id: string;
        slug: string;
        title: string;
        location?: string;
        priceDisplay?: string;
        specs?: string;
        type?: string;
        heroImageUrl?: string;
        externalImageUrl?: string;
    }[];
};

export async function generateStaticParams() {
    const slugs = await sanityFetch<string[]>(neighbourhoodSlugsQuery, {}, false);
    return slugs.map((slug) => ({ slug }));
}

export default async function NeighbourhoodDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const area = await sanityFetch<NeighbourhoodDetail | null>(neighbourhoodBySlugQuery, { slug }, 60, ['neighbourhood']);
    if (!area) notFound();

    const heroImg = area.heroImageUrl || area.externalImageUrl;

    return (
        <div className="bg-brand-bg">

            <div className="relative pt-40 pb-32 mb-16 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    {heroImg && <img src={heroImg} alt={area.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                    <div className="absolute inset-0 bg-brand-navy/70 mix-blend-multiply" />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <Link href="/neighbourhoods" className="inline-flex items-center text-sm text-white/80 hover:text-white mb-8">
                        <ArrowLeft className="w-4 h-4 mr-2" /> All Neighbourhoods
                    </Link>
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">{area.name}</h1>
                    </AnimatedSection>
                    {area.tagline && (
                        <AnimatedSection blurIn staggerIdx={3}>
                            <p className="text-xl text-white/80 max-w-2xl">{area.tagline}</p>
                        </AnimatedSection>
                    )}
                    <div className="flex gap-6 mt-10 text-white">
                        {area.priceRange && (
                            <div>
                                <div className="text-xs uppercase tracking-widest text-white/60">Price Range</div>
                                <div className="font-serif text-2xl">{area.priceRange}</div>
                            </div>
                        )}
                        {typeof area.propertyCount === 'number' && (
                            <div>
                                <div className="text-xs uppercase tracking-widest text-white/60">Active Listings</div>
                                <div className="font-serif text-2xl">{area.propertyCount}</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">

                {area.description && (
                    <AnimatedSection staggerIdx={1}>
                        <p className="text-lg text-brand-muted leading-relaxed max-w-3xl mb-16">{area.description}</p>
                    </AnimatedSection>
                )}

                {area.highlights && area.highlights.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                        {area.highlights.map(h => (
                            <div key={h} className="bg-white p-6 rounded-2xl shadow-multi">
                                <span className="text-brand-navy font-medium">{h}</span>
                            </div>
                        ))}
                    </div>
                )}

                {area.properties && area.properties.length > 0 && (
                    <>
                        <h2 className="font-serif text-3xl md:text-4xl text-brand-navy mb-10">Properties in {area.name}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {area.properties.map((prop, i) => (
                                <AnimatedSection key={prop._id} staggerIdx={i + 1}>
                                    <Link href={`/listings/${prop.slug}`} className="bg-white rounded-3xl overflow-hidden shadow-multi block group hover:scale-[1.02] transition-transform duration-300">
                                        <div className="relative aspect-[4/3] overflow-hidden">
                                            <img src={prop.heroImageUrl || prop.externalImageUrl} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                                            {prop.type && (
                                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-brand-navy text-xs px-3 py-1 rounded-full font-medium">
                                                    {prop.type}
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <div className="font-serif text-2xl font-bold text-brand-navy mb-2">{prop.priceDisplay}</div>
                                            <h3 className="font-sans font-medium text-lg mb-3">{prop.title}</h3>
                                            <div className="flex items-center text-brand-muted text-sm mb-4">
                                                <MapPin className="w-4 h-4 text-brand-gold mr-1" />
                                                {prop.location}
                                            </div>
                                            <div className="text-sm text-brand-muted border-t border-brand-muted/10 pt-4">
                                                {prop.specs}
                                            </div>
                                        </div>
                                    </Link>
                                </AnimatedSection>
                            ))}
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}
