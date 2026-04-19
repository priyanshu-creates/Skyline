import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/lib/animations';
import { sanityFetch } from '@/sanity/lib/fetch';
import { companyInfoQuery, allTeamMembersQuery } from '@/sanity/queries';
import { ContactForm } from './ContactForm';

export const revalidate = 60;

type CompanyInfo = {
    phone?: string;
    email?: string;
    address?: string;
    hours?: string;
    contactMapImageUrl?: string;
    contactMapImageAlt?: string;
};

type TeamMember = {
    _id: string;
    name: string;
    specialization?: string;
    phone?: string;
    initials?: string;
    photoUrl?: string;
};

export default async function ContactPage() {
    const [company, team] = await Promise.all([
        sanityFetch<CompanyInfo>(companyInfoQuery, {}, 60, ['companyInfo']),
        sanityFetch<TeamMember[]>(allTeamMembersQuery, {}, 60, ['teamMember']),
    ]);

    const featuredAgents = team.slice(0, 3);

    return (
        <div className="pt-32 pb-24 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="mb-16">
                    <AnimatedSection blurIn staggerIdx={1}>
                        <h1 className="font-serif text-5xl md:text-6xl text-brand-navy mb-6">
                            Get in Touch
                        </h1>
                    </AnimatedSection>
                    <AnimatedSection blurIn staggerIdx={3}>
                        <p className="text-xl text-brand-muted max-w-2xl">
                            Whether you&apos;re looking to buy, sell, or rent, our team of experts is here to help. Drop us a line and we&apos;ll respond within 2 hours.
                        </p>
                    </AnimatedSection>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">

                    <AnimatedSection staggerIdx={2}>
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-3xl shadow-multi">
                                <h3 className="font-serif text-2xl text-brand-navy mb-6">Our Office</h3>
                                <div className="space-y-6">
                                    {company?.address && (
                                        <div className="flex items-start">
                                            <MapPin className="w-5 h-5 text-brand-gold mr-4 mt-0.5" />
                                            <div>
                                                <div className="font-medium text-brand-navy mb-1">Address</div>
                                                <div className="text-brand-muted whitespace-pre-line">{company.address}</div>
                                            </div>
                                        </div>
                                    )}
                                    {company?.phone && (
                                        <div className="flex items-start">
                                            <Phone className="w-5 h-5 text-brand-gold mr-4 mt-0.5" />
                                            <div>
                                                <div className="font-medium text-brand-navy mb-1">Phone</div>
                                                <div className="text-brand-muted">{company.phone}</div>
                                            </div>
                                        </div>
                                    )}
                                    {company?.email && (
                                        <div className="flex items-start">
                                            <Mail className="w-5 h-5 text-brand-gold mr-4 mt-0.5" />
                                            <div>
                                                <div className="font-medium text-brand-navy mb-1">Email</div>
                                                <div className="text-brand-muted">{company.email}</div>
                                            </div>
                                        </div>
                                    )}
                                    {company?.hours && (
                                        <div className="flex items-start">
                                            <Clock className="w-5 h-5 text-brand-gold mr-4 mt-0.5" />
                                            <div>
                                                <div className="font-medium text-brand-navy mb-1">Hours</div>
                                                <div className="text-brand-muted">{company.hours}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {company?.contactMapImageUrl ? (
                                <div className="w-full h-[300px] rounded-3xl shadow-inner relative overflow-hidden">
                                    <img
                                        src={company.contactMapImageUrl}
                                        alt={company.contactMapImageAlt || 'Office location'}
                                        className="w-full h-full object-cover"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                            ) : (
                                <div className="bg-[#E5E3DF] w-full h-[300px] rounded-3xl flex items-center justify-center text-brand-muted shadow-inner relative overflow-hidden">
                                    <span className="relative z-10">[Add contact map or office image in Sanity]</span>
                                </div>
                            )}
                        </div>
                    </AnimatedSection>

                    <AnimatedSection staggerIdx={4}>
                        <ContactForm />
                    </AnimatedSection>

                </div>

                {featuredAgents.length > 0 && (
                    <AnimatedSection staggerIdx={5}>
                        <div className="text-center mb-8">
                            <h3 className="font-serif text-2xl text-brand-navy">Speak to an Agent Directly</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            {featuredAgents.map(agent => (
                                <div key={agent._id} className="bg-white p-6 rounded-3xl shadow-sm border border-brand-muted/10 text-center flex flex-col items-center">
                                    {agent.photoUrl ? (
                                        <div className="w-16 h-16 rounded-full overflow-hidden mb-4">
                                            <img src={agent.photoUrl} alt={agent.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-full bg-brand-surface text-brand-navy flex items-center justify-center font-serif text-xl font-bold mb-4">
                                            {agent.initials || agent.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                    )}
                                    <h4 className="font-medium text-brand-navy">{agent.name}</h4>
                                    {agent.specialization && <p className="text-xs text-brand-muted mb-4">{agent.specialization}</p>}
                                    {agent.phone && (
                                        <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="text-sm font-semibold text-brand-gold hover:text-brand-navy transition-colors flex items-center mt-auto">
                                            Call Now <ArrowRight className="w-3 h-3 ml-1" />
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                )}

            </div>
        </div>
    );
}
