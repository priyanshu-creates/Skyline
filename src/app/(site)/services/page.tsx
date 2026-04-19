import * as Icons from 'lucide-react';
import { Search, Banknote, ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanityFetch } from '@/sanity/lib/fetch';
import { allServicesQuery, companyInfoQuery } from '@/sanity/queries';

export const revalidate = 60;

type Service = {
    _id: string;
    title: string;
    slug?: string;
    iconName?: string;
    shortDescription?: string;
    steps?: { num: string; title: string; desc: string }[];
    imageUrl?: string;
    externalImageUrl?: string;
};

type CompanyInfo = {
    bankPartners?: string[];
};

export default async function ServicesPage() {
    const [services, company] = await Promise.all([
        sanityFetch<Service[]>(allServicesQuery, {}, 60, ['service']),
        sanityFetch<CompanyInfo>(companyInfoQuery, {}, 60, ['companyInfo']),
    ]);

    const bankPartners = company?.bankPartners ?? [];

    return (
        <div className="pt-32 pb-24 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <span className="text-brand-gold tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
                            OUR SERVICES
                        </span>
                    </AnimatedSection>
                    <AnimatedSection blurIn staggerIdx={3}>
                        <h1 className="font-serif text-5xl md:text-6xl text-brand-navy mb-6">
                            Comprehensive Real Estate Solutions
                        </h1>
                    </AnimatedSection>
                    <AnimatedSection blurIn staggerIdx={5}>
                        <p className="text-lg text-brand-muted">
                            From finding your dream home to securing the best possible price for your property, our expert agents guide you through every step.
                        </p>
                    </AnimatedSection>
                </div>

                <div className="space-y-32">

                    {services.map((service, idx) => {
                        const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[service.iconName || 'Search'] ?? Search;
                        const reversed = idx % 2 === 1;
                        const img = service.imageUrl || service.externalImageUrl;

                        return (
                            <div key={service._id} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <AnimatedSection staggerIdx={reversed ? 3 : 1} className={reversed ? 'order-1 lg:order-2' : ''}>
                                    <div className="rounded-3xl overflow-hidden aspect-square shadow-multi relative">
                                        {img && <img src={img} alt={service.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                                        <div className="absolute inset-0 bg-brand-navy/10" />
                                    </div>
                                </AnimatedSection>
                                <AnimatedSection staggerIdx={reversed ? 1 : 3} className={reversed ? 'order-2 lg:order-1' : ''}>
                                    <div className="flex items-center mb-6">
                                        <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center mr-4 shrink-0">
                                            <Icon className="w-6 h-6 text-brand-gold" />
                                        </div>
                                        <h2 className="font-serif text-3xl md:text-4xl text-brand-navy">{service.title}</h2>
                                    </div>
                                    {service.shortDescription && (
                                        <p className="text-brand-muted mb-8 leading-relaxed">{service.shortDescription}</p>
                                    )}
                                    {service.steps && service.steps.length > 0 && (
                                        <div className="relative pl-8 border-l border-brand-muted/20 space-y-8">
                                            {service.steps.map((step, i) => (
                                                <div key={i} className="relative">
                                                    <div className="absolute -left-[49px] top-0 w-8 h-8 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center font-bold text-sm ring-4 ring-brand-bg">
                                                        {step.num}
                                                    </div>
                                                    <h4 className="font-medium text-brand-navy mb-1">{step.title}</h4>
                                                    <p className="text-sm text-brand-muted">{step.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </AnimatedSection>
                            </div>
                        );
                    })}

                    {bankPartners.length > 0 && (
                        <div className="max-w-4xl mx-auto">
                            <AnimatedSection staggerIdx={1}>
                                <div className="bg-brand-navy rounded-[40px] p-12 text-center shadow-multi relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgb(201, 168, 76) 0%, transparent 40%)' }} />
                                    <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                                        <Banknote className="w-8 h-8 text-brand-gold" />
                                    </div>
                                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 relative z-10">Home Loan Assistance</h2>
                                    <p className="text-white/80 max-w-2xl mx-auto mb-12 relative z-10">
                                        We&apos;ve partnered with India&apos;s leading banks to ensure you get the best interest rates and a smooth, hassle-free loan sanction process.
                                    </p>

                                    <div className="flex flex-wrap justify-center gap-6 mb-12 relative z-10">
                                        {bankPartners.map((bank, i) => (
                                            <div key={i} className="bg-white/10 px-6 py-3 rounded-full text-white font-medium backdrop-blur-sm">
                                                {bank}
                                            </div>
                                        ))}
                                    </div>

                                    <button className="bg-brand-gold text-brand-navy font-bold px-8 py-4 rounded-full relative z-10 hover:scale-[1.02] transition-transform">
                                        Talk to a Loan Expert
                                    </button>
                                </div>
                            </AnimatedSection>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
