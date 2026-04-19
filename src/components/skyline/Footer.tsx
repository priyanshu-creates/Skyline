import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { sanitizeLinkGroups, sanitizeLinks, sanitizeSocialLinks } from '@/lib/content';

type LinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type LinkGroup = {
  title: string;
  links?: LinkItem[];
};

type SocialLinkItem = {
  platform: string;
  url: string;
};

type SiteSettings = {
  brandName?: string;
  siteTitle?: string;
  footerTagline?: string;
  footerWatermark?: string;
  footerLinkGroups?: LinkGroup[];
  footerBottomLinks?: LinkItem[];
  footerLegalText?: string;
  reraText?: string;
  socialLinks?: SocialLinkItem[];
};

type CompanyInfo = {
  address?: string;
  phone?: string;
  email?: string;
};

const socialIconMap = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  twitter: Twitter,
} as const;

const defaultFooterGroups: LinkGroup[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Listings', href: '/listings' },
      { label: 'Neighbourhoods', href: '/neighbourhoods' },
      { label: 'Services', href: '/services' },
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Property Types',
    links: [
      { label: 'Residential', href: '/listings' },
      { label: 'Commercial', href: '/listings' },
      { label: 'Villas', href: '/listings' },
      { label: 'Plots', href: '/listings' },
      { label: 'Rentals', href: '/listings' },
    ],
  },
];

const defaultBottomLinks: LinkItem[] = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
];

const defaultSocials: SocialLinkItem[] = [
  { platform: 'instagram', url: '#' },
  { platform: 'facebook', url: '#' },
  { platform: 'linkedin', url: '#' },
  { platform: 'twitter', url: '#' },
];

function FooterLink({ link, className = '' }: { link: LinkItem; className?: string }) {
  if (link.href.startsWith('/')) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      target={link.openInNewTab ? '_blank' : undefined}
      rel={link.openInNewTab ? 'noreferrer' : undefined}
      className={className}
    >
      {link.label}
    </a>
  );
}

export function Footer({
  settings,
  company,
}: {
  settings?: SiteSettings | null;
  company?: CompanyInfo | null;
}) {
  const brandName = settings?.brandName || 'Skyline';
  const siteTitle = settings?.siteTitle || 'Skyline Properties';
  const footerTagline =
    settings?.footerTagline ||
    "Find Your Place in Kolkata. Luxury residential and commercial real estate across the city's finest neighbourhoods.";
  const watermark = settings?.footerWatermark || brandName.toUpperCase();
  const configuredFooterGroups = sanitizeLinkGroups(settings?.footerLinkGroups);
  const footerGroups = configuredFooterGroups.length ? configuredFooterGroups : defaultFooterGroups;
  const configuredBottomLinks = sanitizeLinks(settings?.footerBottomLinks);
  const footerBottomLinks = configuredBottomLinks.length ? configuredBottomLinks : defaultBottomLinks;
  const footerLegalText =
    settings?.footerLegalText || `© ${new Date().getFullYear()} ${siteTitle}. All rights reserved.`;
  const reraText = settings?.reraText || 'RERA Registration: WBRERA/A/KOL/2024/00001';
  const configuredSocialLinks = sanitizeSocialLinks(settings?.socialLinks);
  const socialLinks = configuredSocialLinks.length ? configuredSocialLinks : defaultSocials;

  return (
    <footer className="relative bg-brand-surface pt-24 pb-8 overflow-hidden rounded-t-[40px] mt-24">
      {/* Giant Watermark */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none flex justify-center overflow-hidden z-0">
        <span className="font-serif font-black text-[200px] md:text-[400px] leading-none text-brand-navy opacity-[0.04] tracking-[-0.05em] select-none translate-y-1/4">
          {watermark}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-brand-navy leading-none">{brandName}</span>
                <span className="font-sans text-xs uppercase tracking-widest text-brand-muted mt-1">Properties</span>
              </div>
            </Link>
            <p className="text-brand-muted max-w-xs">
              {footerTagline}
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, i) => {
                const Icon = socialIconMap[social.platform as keyof typeof socialIconMap];
                if (!Icon) return null;

                return (
                  <a
                    key={`${social.platform}-${i}`}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-brand-navy/5 flex items-center justify-center text-brand-navy hover:bg-brand-navy hover:text-brand-gold transition-colors duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4 className="font-sans font-medium text-brand-navy mb-6 text-sm tracking-[0.2em] uppercase">{group.title}</h4>
              <ul className="space-y-4">
                {(group.links || []).map((link) => (
                  <li key={`${group.title}-${link.label}-${link.href}`}>
                    <FooterLink
                      link={link}
                      className="text-brand-muted hover:text-brand-navy transition-colors"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-sans font-medium text-brand-navy mb-6 text-sm tracking-[0.2em] uppercase">Contact Us</h4>
            <ul className="space-y-4 text-brand-muted">
              {company?.address && <li className="whitespace-pre-line">{company.address}</li>}
              {company?.phone && (
                <li className="pt-2">
                  <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="text-brand-navy font-medium hover:text-brand-gold transition-colors">
                    {company.phone}
                  </a>
                </li>
              )}
              {company?.email && (
                <li>
                  <a href={`mailto:${company.email}`} className="hover:text-brand-navy transition-colors">
                    {company.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        <div className="border-t border-brand-navy/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-muted">
          <p>{footerLegalText}</p>
          <p className="font-medium text-brand-navy my-4 md:my-0">{reraText}</p>
          <div className="space-x-6">
            {footerBottomLinks.map((link) => (
              <FooterLink key={`${link.label}-${link.href}`} link={link} className="hover:text-brand-navy" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
