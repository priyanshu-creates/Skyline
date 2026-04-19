'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';

export type Listing = {
    _id: string;
    slug: string;
    title: string;
    location: string;
    priceDisplay: string;
    specs: string;
    status: string;
    type: string;
    heroImageUrl?: string;
    externalImageUrl?: string;
};

export function ListingsClient({ listings }: { listings: Listing[] }) {
    const [activeTab, setActiveTab] = useState('All');
    const tabs = ['All', 'Flat', 'Villa', 'Commercial', 'Plot'];

    const filtered = activeTab === 'All' ? listings : listings.filter(l => l.type === activeTab);

    return (
        <div className="pt-28 pb-12 bg-brand-bg relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <AnimatedSection blurIn staggerIdx={1}>
                    <h1 className="font-serif text-4xl md:text-5xl text-brand-navy mb-8">
                        Explore Properties
                    </h1>
                </AnimatedSection>

                <AnimatedSection staggerIdx={2} className="sticky top-24 z-30">
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-multi mb-4 flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex p-1 bg-brand-surface rounded-full relative mr-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors ${activeTab === tab ? 'text-brand-navy' : 'text-brand-muted hover:text-brand-navy'}`}
                                >
                                    {tab}
                                </button>
                            ))}
                            <div
                                className="absolute top-1 bottom-1 bg-white rounded-full transition-all duration-300 shadow-sm"
                                style={{
                                    width: `calc(100% / ${tabs.length})`,
                                    left: `calc(100% / ${tabs.length} * ${tabs.indexOf(activeTab)})`
                                }}
                            />
                        </div>

                        <select className="bg-transparent text-brand-navy outline-none border border-brand-muted/20 rounded-full px-4 py-2 text-sm">
                            <option>Location</option>
                            <option>New Town</option>
                            <option>Salt Lake</option>
                        </select>

                        <select className="bg-transparent text-brand-navy outline-none border border-brand-muted/20 rounded-full px-4 py-2 text-sm">
                            <option>Budget</option>
                            <option>Under 50L</option>
                            <option>50L - 1Cr</option>
                        </select>

                        <button className="bg-brand-navy text-white rounded-full p-2 hover:bg-brand-gold transition-colors">
                            <SlidersHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                </AnimatedSection>

                <p className="text-brand-muted text-sm mb-8">Showing {filtered.length} properties</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filtered.map((prop, i) => (
                        <AnimatedSection key={prop._id} staggerIdx={i + 1}>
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
                                    <Link href={`/listings/${prop.slug}`} className="inline-flex items-center text-sm font-semibold text-brand-navy hover:text-brand-gold transition-colors group/link">
                                        View Details
                                        <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/link:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

            </div>
        </div>
    );
}
