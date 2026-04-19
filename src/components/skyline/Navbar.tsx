'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sanitizeLinks, sanitizeSocialLinks } from '@/lib/content';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type NavLinkItem = {
  label: string;
  href: string;
  openInNewTab?: boolean;
};

type SocialLinkItem = {
  platform: string;
  url: string;
};

type SiteSettings = {
  brandInitial?: string;
  brandName?: string;
  primaryNavigation?: NavLinkItem[];
  socialLinks?: SocialLinkItem[];
};

const defaultLinks: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Listings', href: '/listings' },
  { label: 'Neighbourhoods', href: '/neighbourhoods' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const socialIconMap = {
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
} as const;

const defaultSocials: SocialLinkItem[] = [
  { platform: 'facebook', url: '#' },
  { platform: 'twitter', url: '#' },
  { platform: 'linkedin', url: '#' },
  { platform: 'instagram', url: '#' },
];

function NavLink({
  link,
  className,
}: {
  link: NavLinkItem;
  className: string;
}) {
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

export function Navbar({ settings }: { settings?: SiteSettings | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Pages that don't have a full-screen dark hero section at the top
  const isPlainPage = pathname !== '/';

  useGSAP(() => {
    if (!navRef.current) return;

    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out", delay: 0.1 }
    );

    gsap.fromTo('.nav-link-anim',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power2.out", delay: 0.3 }
    );
  }, { scope: navRef });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const configuredLinks = sanitizeLinks(settings?.primaryNavigation);
  const configuredSocials = sanitizeSocialLinks(settings?.socialLinks);
  const links = configuredLinks.length ? configuredLinks : defaultLinks;
  const socials = configuredSocials.length ? configuredSocials : defaultSocials;
  const brandInitial = settings?.brandInitial || 'S';
  const brandName = settings?.brandName || 'Skyline';

  // Logic for the background and text color
  // On plain pages, it's ALWAYS in the "scrolled" state style for visibility
  const showBackground = scrolled || isPlainPage;

  // Cinematic rules: 
  // Initial: Transparent + white text
  // Scrolled: bg-[background]/60 backdrop-blur-xl + primary-colored text (brand-navy)

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        showBackground
          ? "bg-brand-bg/80 backdrop-blur-xl border-b border-brand-navy/5 py-4 shadow-sm"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">

        {/* Logo (Left) */}
        <Link href="/" className="nav-link-anim flex items-center space-x-2 group">
          <div className={cn(
            "w-8 h-8 rounded flex items-center justify-center font-bold font-sans text-xl transition-colors duration-500",
            showBackground ? "bg-brand-navy text-white" : "bg-white text-brand-navy"
          )}>
            {brandInitial}
          </div>
          <span className={cn(
            "font-sans text-xl font-bold tracking-tight transition-colors duration-500",
            showBackground ? "text-brand-navy" : "text-white"
          )}>
            {brandName}
          </span>
        </Link>

        {/* Desktop Links (Center) */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <div key={link.href} className="nav-link-anim">
                <NavLink
                  link={link}
                  className={cn(
                    "font-sans text-sm tracking-wide transition-all duration-300",
                    showBackground
                      ? (isActive ? "text-brand-navy font-bold" : "text-brand-navy/70 hover:text-brand-navy")
                      : (isActive ? "text-white font-bold" : "text-white/80 hover:text-white")
                  )}
                />
              </div>
            );
          })}
        </div>

        {/* Social Icons (Right) */}
        <div className="hidden md:flex items-center space-x-3 nav-link-anim">
          {socials.map((social, idx) => {
            const Icon = socialIconMap[social.platform as keyof typeof socialIconMap];
            if (!Icon) return null;

            return (
              <a
                key={`${social.platform}-${idx}`}
                href={social.url}
                target="_blank"
                rel="noreferrer"
              className={cn(
                "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110",
                showBackground
                  ? "border-brand-navy/20 text-brand-navy/60 hover:text-brand-navy hover:border-brand-navy"
                  : "border-white/30 text-white/80 hover:text-white hover:border-white"
              )}
            >
                <Icon size={14} />
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 -mr-2 nav-link-anim transition-colors duration-500",
            showBackground ? "text-brand-navy" : "text-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer */}
      <div className={cn(
        "md:hidden overflow-hidden transition-all duration-300 ease-in-out absolute top-[100%] left-0 right-0 border-b",
        showBackground ? "bg-brand-bg/95 backdrop-blur-xl border-brand-navy/10" : "bg-brand-navy/95 backdrop-blur-xl border-white/10",
        isOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="flex flex-col py-6 px-8 space-y-4">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <NavLink
                key={link.href}
                link={link}
                className={cn(
                  "font-sans text-lg tracking-wide transition-colors duration-300",
                  showBackground
                    ? (isActive ? "text-brand-navy font-bold" : "text-brand-navy/70")
                    : (isActive ? "text-white font-bold" : "text-white/80")
                )}
              />
            );
          })}
          <div className={cn(
            "pt-6 pb-2 flex items-center space-x-4 border-t",
            showBackground ? "border-brand-navy/10" : "border-white/10"
          )}>
            {socials.map((social, idx) => {
              const Icon = socialIconMap[social.platform as keyof typeof socialIconMap];
              if (!Icon) return null;

              return (
                <a
                  key={`${social.platform}-${idx}`}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                className={cn(
                  "w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-300",
                  showBackground
                    ? "border-brand-navy/20 text-brand-navy/60"
                    : "border-white/30 text-white/80"
                )}
              >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
