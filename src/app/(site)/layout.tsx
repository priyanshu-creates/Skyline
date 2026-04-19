import { Navbar } from '@/components/skyline/Navbar';
import { Footer } from '@/components/skyline/Footer';
import { sanityFetch } from '@/sanity/lib/fetch';
import { companyInfoQuery, siteSettingsQuery } from '@/sanity/queries';

type SiteSettings = {
    siteTitle?: string;
    brandName?: string;
    brandInitial?: string;
    footerTagline?: string;
    footerWatermark?: string;
    footerLinkGroups?: { title: string; links?: { label: string; href: string; openInNewTab?: boolean }[] }[];
    footerBottomLinks?: { label: string; href: string; openInNewTab?: boolean }[];
    footerLegalText?: string;
    reraText?: string;
    primaryNavigation?: { label: string; href: string; openInNewTab?: boolean }[];
    socialLinks?: { platform: string; url: string }[];
};

type CompanyInfo = {
    address?: string;
    phone?: string;
    email?: string;
};

export default async function SiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [settings, company] = await Promise.all([
        sanityFetch<SiteSettings | null>(siteSettingsQuery, {}, 60, ['siteSettings']),
        sanityFetch<CompanyInfo | null>(companyInfoQuery, {}, 60, ['companyInfo']),
    ]);

    return (
        <div className="flex flex-col min-h-screen bg-brand-bg text-brand-foreground overflow-x-hidden">
            <Navbar settings={settings} />
            <main className="flex-grow">{children}</main>
            <Footer settings={settings} company={company} />
        </div>
    );
}
