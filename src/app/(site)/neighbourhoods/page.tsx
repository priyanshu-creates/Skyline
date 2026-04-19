import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanityFetch } from '@/sanity/lib/fetch';
import { allNeighbourhoodsQuery } from '@/sanity/queries';

export const revalidate = 60;

type Neighbourhood = {
    _id: string;
    name: string;
    slug: string;
    tagline?: string;
    description?: string;
    priceRange?: string;
    propertyCount?: number;
    heroImageUrl?: string;
    externalImageUrl?: string;
};

export default async function NeighbourhoodsPage() {
    const areas = await sanityFetch<Neighbourhood[]>(allNeighbourhoodsQuery, {}, 60, ['neighbourhood']);

    return (
        <div className="pt-32 pb-24 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="mb-16 max-w-3xl">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h1 className="font-serif text-5xl md:text-6xl text-brand-navy mb-6">
                            Discover Your Neighbourhood
                        </h1>
                    </AnimatedSection>
                    <AnimatedSection blurIn staggerIdx={3}>
                        <p className="text-xl text-brand-muted">
                            Explore Kolkata&apos;s finest neighbourhoods. Find the right area for your lifestyle and budget — from premium Alipore to emerging Rajarhat.
                        </p>
                    </AnimatedSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {areas.map((area, i) => (
                        <AnimatedSection key={area._id} staggerIdx={i + 2} className="h-full block">
                            <Link href={`/neighbourhoods/${area.slug}`} className="relative group rounded-3xl overflow-hidden block shadow-multi aspect-[4/3]">
                                <img src={area.heroImageUrl || area.externalImageUrl} alt={area.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6 w-full">
                                    <div className="flex justify-between items-end mb-2">
                                        <h3 className="font-serif text-3xl text-white">{area.name}</h3>
                                        {area.priceRange && (
                                            <span className="bg-brand-gold text-brand-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-1">
                                                {area.priceRange}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-white/80 text-sm mb-4 leading-relaxed">{area.tagline || area.description}</p>
                                    <div className="flex justify-between items-center text-sm font-medium border-t border-white/20 pt-4">
                                        <span className="text-white/60">{area.propertyCount ?? 0} properties active</span>
                                        <span className="text-white group-hover:text-brand-gold transition-colors flex items-center">
                                            Explore <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </AnimatedSection>
                    ))}
                </div>

            </div>
        </div>
    );
}
