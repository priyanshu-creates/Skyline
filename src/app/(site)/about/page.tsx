import * as Icons from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { StatsStrip } from '@/components/skyline/StatsStrip';
import { sanityFetch } from '@/sanity/lib/fetch';
import { allTeamMembersQuery, companyInfoQuery } from '@/sanity/queries';

export const revalidate = 60;

type TeamMember = {
    _id: string;
    name: string;
    role: string;
    specialization?: string;
    experience?: string;
    initials?: string;
    photoUrl?: string;
};

type CompanyInfo = {
    story?: string;
    storyQuote?: string;
    storyFollowup?: string;
    aboutHeroImageUrl?: string;
    aboutHeroImageAlt?: string;
    aboutStoryImageUrl?: string;
    aboutStoryImageAlt?: string;
    values?: { icon: string; title: string; desc: string }[];
};

export default async function AboutPage() {
    const [team, company] = await Promise.all([
        sanityFetch<TeamMember[]>(allTeamMembersQuery, {}, 60, ['teamMember']),
        sanityFetch<CompanyInfo>(companyInfoQuery, {}, 60, ['companyInfo']),
    ]);

    const values = company?.values ?? [];
    const aboutHeroImage =
        company?.aboutHeroImageUrl ||
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80';
    const aboutStoryImage =
        company?.aboutStoryImageUrl ||
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';

    return (
        <div className="bg-brand-bg">
            <div className="relative pt-40 pb-32 mb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={aboutHeroImage}
                        alt={company?.aboutHeroImageAlt || 'Skyline Office'}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-navy/80 mix-blend-multiply" />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Building Trust in Every Transaction</h1>
                    </AnimatedSection>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <AnimatedSection staggerIdx={1}>
                        <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-multi">
                            <img src={aboutStoryImage} alt={company?.aboutStoryImageAlt || 'Team'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                    </AnimatedSection>
                    <AnimatedSection staggerIdx={3}>
                        <h2 className="font-serif text-3xl md:text-5xl text-brand-navy mb-8">Our Story</h2>
                        <div className="space-y-6 text-brand-muted leading-relaxed">
                            {company?.story && <p>{company.story}</p>}
                            {company?.storyQuote && (
                                <blockquote className="font-serif italic text-2xl text-brand-navy border-l-4 border-brand-gold pl-6 py-2 my-8">
                                    &ldquo;{company.storyQuote}&rdquo;
                                </blockquote>
                            )}
                            {company?.storyFollowup && <p>{company.storyFollowup}</p>}
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            <StatsStrip />

            <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h2 className="font-serif text-4xl md:text-5xl text-brand-navy mb-4">Meet Our Agents</h2>
                    </AnimatedSection>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((agent, i) => (
                        <AnimatedSection key={agent._id} staggerIdx={i + 2}>
                            <div className="bg-white p-6 rounded-3xl shadow-multi text-center h-full flex flex-col group">
                                {agent.photoUrl ? (
                                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-brand-surface group-hover:ring-brand-gold transition-colors duration-300">
                                        <img src={agent.photoUrl} alt={agent.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                ) : (
                                    <div className="w-24 h-24 rounded-full bg-brand-surface mx-auto mb-6 flex items-center justify-center font-serif text-3xl font-bold text-brand-navy group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
                                        {agent.initials || agent.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                )}
                                <h3 className="font-serif text-xl font-bold text-brand-navy mb-1">{agent.name}</h3>
                                <p className="text-sm text-brand-muted mb-4">{agent.role}</p>

                                <div className="mt-auto pt-6 flex flex-col items-center">
                                    {agent.specialization && (
                                        <span className="bg-brand-surface text-brand-navy text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full mb-2">
                                            {agent.specialization}
                                        </span>
                                    )}
                                    {agent.experience && <span className="text-xs text-brand-muted">{agent.experience}</span>}
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            {values.length > 0 && (
                <div className="bg-brand-surface py-24">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {values.map((val, i) => {
                                const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[val.icon] ?? Icons.ShieldCheck;
                                return (
                                    <AnimatedSection key={i} staggerIdx={i + 1}>
                                        <div className="bg-white p-8 rounded-3xl shadow-multi h-full">
                                            <div className="w-14 h-14 bg-brand-navy/10 rounded-full flex items-center justify-center mb-6">
                                                <Icon className="w-6 h-6 text-brand-gold" />
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-brand-navy mb-4">{val.title}</h3>
                                            <p className="text-brand-muted leading-relaxed">{val.desc}</p>
                                        </div>
                                    </AnimatedSection>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
