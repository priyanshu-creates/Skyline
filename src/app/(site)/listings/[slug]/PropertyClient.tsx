'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, CheckCircle2, ChevronRight, Phone, MessageCircle, Calendar } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';

export type PropertyDetail = {
    _id: string;
    title: string;
    slug: string;
    location?: string;
    priceDisplay?: string;
    price?: number;
    specs?: string;
    status?: string;
    type?: string;
    bhk?: string;
    sqft?: number;
    floor?: string;
    description?: string;
    amenities?: string[];
    heroImageUrl?: string;
    externalImageUrl?: string;
    galleryUrls?: string[];
    locationImageUrl?: string;
    locationImageAlt?: string;
    neighbourhood?: { name: string; slug: string } | null;
    agent?: { name: string; role: string; phone?: string; email?: string; initials?: string; photoUrl?: string } | null;
};

export function PropertyClient({ property }: { property: PropertyDetail }) {
    const [activeTab, setActiveTab] = useState('overview');
    const amenities = property.amenities?.length ? property.amenities : ['Gym', 'Swimming Pool', '24hr Security', 'Power Backup', 'Covered Parking', 'Club House', 'Kids Play Area', 'CCTV', 'Lift', 'Intercom'];
    const img = property.heroImageUrl || property.externalImageUrl || '';
    const gallery = property.galleryUrls?.filter(Boolean)?.length ? property.galleryUrls.filter(Boolean) : [img, img, img, img];

    return (
        <div className="pt-28 pb-24 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="mb-6 text-sm text-brand-muted flex items-center">
                    <Link href="/" className="hover:text-brand-navy transition-colors">Home</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <Link href="/listings" className="hover:text-brand-navy transition-colors">Listings</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span className="text-brand-navy truncate">{property.title}</span>
                </div>

                <AnimatedSection staggerIdx={1}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        <div className="col-span-1 md:col-span-2 relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-auto">
                            <img src={img} alt={property.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 col-span-1">
                            {gallery.slice(0, 4).map((galleryImage, idx) => (
                                <div key={`${galleryImage}-${idx}`} className="relative rounded-3xl overflow-hidden aspect-square">
                                    <img src={galleryImage} alt={`${property.title} ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">

                    <div className="lg:col-span-2">

                        {/* Property header — animated in */}
                        <AnimatedSection staggerIdx={2}>
                            <div className="mb-8">
                                <div className="font-serif text-4xl text-brand-navy font-bold mb-4">{property.priceDisplay}</div>
                                <h1 className="font-serif text-3xl md:text-4xl text-brand-foreground mb-4">{property.title}</h1>
                                <div className="flex items-center text-brand-muted mb-6">
                                    <MapPin className="w-5 h-5 text-brand-gold mr-2" />
                                    {property.location}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-brand-muted text-sm pb-8 border-b border-brand-muted/20">
                                    {property.bhk && <span>{property.bhk}</span>}
                                    {property.sqft && <><span className="inline-block w-1 h-1 rounded-full bg-brand-muted" /><span>{property.sqft} sqft</span></>}
                                    {property.floor && <><span className="inline-block w-1 h-1 rounded-full bg-brand-muted" /><span>{property.floor} floor</span></>}
                                    {property.status && <><span className="inline-block w-1 h-1 rounded-full bg-brand-muted" /><span>{property.status}</span></>}
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Tab nav — completely outside AnimatedSection so GSAP never interferes */}
                        <div className="flex border-b border-brand-muted/20 mb-8 overflow-x-auto">
                            {(['Overview', 'Amenities', 'Location', 'EMI Calculator'] as const).map(tab => {
                                const key = tab.toLowerCase().replace(/ /g, '-');
                                const active = activeTab === key;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => setActiveTab(key)}
                                        style={{ position: 'relative', flexShrink: 0, paddingBottom: '12px', paddingTop: '4px', paddingLeft: '16px', paddingRight: '16px' }}
                                        className={`whitespace-nowrap text-sm font-medium transition-colors ${active ? 'text-brand-navy' : 'text-brand-muted hover:text-brand-navy'}`}
                                    >
                                        {tab}
                                        {active && (
                                            <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', borderRadius: '2px 2px 0 0', display: 'block', backgroundColor: 'var(--color-brand-gold, #C9A84C)' }} />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Tab content */}
                        <div>
                            {activeTab === 'overview' && (
                                <div className="space-y-6 text-brand-muted leading-relaxed">
                                    <p>{property.description || 'Experience luxury living. This exquisitely designed property offers premium fittings and a sprawling layout designed for optimal cross-ventilation.'}</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                                        {[
                                            { label: 'Possession', value: property.status || 'Ready to Move' },
                                            { label: 'Neighbourhood', value: property.neighbourhood?.name || '—' },
                                            { label: 'Type', value: property.type || '—' },
                                            { label: 'Floor', value: property.floor || '—' },
                                        ].map(item => (
                                            <div key={item.label} className="bg-brand-surface p-4 rounded-2xl">
                                                <div className="text-xs text-brand-muted mb-1">{item.label}</div>
                                                <div className="font-medium text-brand-navy">{item.value}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'amenities' && (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                                    {amenities.map(amenity => (
                                        <div key={amenity} className="flex items-center text-brand-muted">
                                            <CheckCircle2 className="w-5 h-5 text-brand-gold mr-3 flex-shrink-0" />
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'location' && (
                                <div className="space-y-6">
                                    {property.locationImageUrl ? (
                                        <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-inner">
                                            <img
                                                src={property.locationImageUrl}
                                                alt={property.locationImageAlt || `${property.title} location`}
                                                className="w-full h-full object-cover"
                                                referrerPolicy="no-referrer"
                                            />
                                        </div>
                                    ) : (
                                        <div className="bg-[#E5E3DF] w-full h-[400px] rounded-3xl flex items-center justify-center text-brand-muted shadow-inner">
                                            Add a location or map image in Sanity
                                        </div>
                                    )}
                                    <div>
                                        <h4 className="font-medium text-brand-navy mb-4">Nearby Landmarks</h4>
                                        <ul className="space-y-3 text-brand-muted">
                                            <li className="flex justify-between"><span>{property.neighbourhood?.name || 'Metro Station'}</span> <span>1.2 km</span></li>
                                            <li className="flex justify-between"><span>School Hub</span> <span>2.5 km</span></li>
                                            <li className="flex justify-between"><span>Medical Center</span> <span>3.0 km</span></li>
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'emi-calculator' && (
                                <div className="bg-brand-surface p-8 rounded-3xl">
                                    <div className="text-center mb-8">
                                        <div className="text-sm text-brand-muted mb-2">Estimated EMI</div>
                                        <div className="font-serif text-4xl text-brand-gold font-bold">₹83,212/mo</div>
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-6">

                            <AnimatedSection staggerIdx={3}>
                                <div className="bg-white p-6 rounded-3xl shadow-multi">
                                    <div className="flex items-center mb-6">
                                        {property.agent?.photoUrl ? (
                                            <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                                                <img src={property.agent.photoUrl} alt={property.agent.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                            </div>
                                        ) : (
                                            <div className="w-16 h-16 rounded-full bg-brand-gold/20 text-brand-navy flex items-center justify-center font-serif text-xl font-bold mr-4">
                                                {property.agent?.initials || 'SP'}
                                            </div>
                                        )}
                                        <div>
                                            <h4 className="font-serif font-bold text-brand-navy text-lg">{property.agent?.name || 'Skyline Advisor'}</h4>
                                            <div className="text-sm text-brand-muted">{property.agent?.role || 'Property Advisor'}</div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <button className="w-full flex justify-center items-center py-3 rounded-full bg-brand-navy text-brand-gold hover:opacity-90 transition-opacity font-medium">
                                            <Calendar className="w-4 h-4 mr-2" /> Schedule Visit
                                        </button>
                                        <button className="w-full flex justify-center items-center py-3 rounded-full bg-[#25D366] text-white hover:opacity-90 transition-opacity font-medium">
                                            <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                                        </button>
                                        <button className="w-full flex justify-center items-center py-3 rounded-full border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-brand-gold transition-colors font-medium">
                                            <Phone className="w-4 h-4 mr-2" /> {property.agent?.phone || '+91 98300 12345'}
                                        </button>
                                    </div>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection staggerIdx={4}>
                                <div className="bg-brand-surface p-6 rounded-3xl shadow-multi">
                                    <h4 className="font-serif font-bold text-brand-navy text-xl mb-6">Request Callback</h4>
                                    <form className="space-y-4">
                                        <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-white bg-white/50 focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                                        <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-white bg-white/50 focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                                        <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-white bg-white/50 focus:outline-none focus:ring-2 focus:ring-brand-gold text-brand-navy" />
                                        <button type="button" className="w-full py-3 rounded-full bg-brand-gold text-brand-navy font-bold hover:scale-[1.02] transition-transform">
                                            Submit Details
                                        </button>
                                    </form>
                                </div>
                            </AnimatedSection>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
