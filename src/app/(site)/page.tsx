import { Hero } from '@/components/skyline/Hero';
import { FeaturedProperties, type FeaturedProperty } from '@/components/skyline/FeaturedProperties';
import { NeighbourhoodsBento, type BentoArea } from '@/components/skyline/NeighbourhoodsBento';
import { WhySkyline } from '@/components/skyline/WhySkyline';
import { Testimonials, type Testimonial } from '@/components/skyline/Testimonials';
import { CTABanner } from '@/components/skyline/CTABanner';
import { BlogPreview, type BlogPreviewPost } from '@/components/skyline/BlogPreview';
import { sanityFetch } from '@/sanity/lib/fetch';
import {
    featuredPropertiesQuery,
    featuredBlogPostsQuery,
    allTestimonialsQuery,
    allNeighbourhoodsQuery,
    homePageQuery,
} from '@/sanity/queries';

export const revalidate = 60;

type HomePageContent = {
    heroTitleLine1?: string;
    heroTitleLine2?: string;
    heroDescription?: string;
    heroBackgroundImageUrl?: string;
    heroBackgroundImageAlt?: string;
    heroSearchItems?: { label: string; value: string }[];
    heroSearchCta?: { label: string; href: string; openInNewTab?: boolean };
    heroStats?: { value: string; label: string }[];
    featuredPropertiesIntro?: { eyebrow?: string; title?: string; description?: string; cta?: { label: string; href: string; openInNewTab?: boolean } };
    neighbourhoodsIntro?: { eyebrow?: string; title?: string };
    whyChooseUsIntro?: { eyebrow?: string; title?: string };
    whyChooseUsImageUrl?: string;
    whyChooseUsImageAlt?: string;
    whyChooseUsFeatures?: { iconName?: string; title: string; description: string }[];
    testimonialsIntro?: { eyebrow?: string; title?: string };
    ctaBannerTitle?: string;
    ctaBannerDescription?: string;
    ctaBannerBackgroundImageUrl?: string;
    ctaBannerBackgroundImageAlt?: string;
    ctaBannerHighlights?: string[];
    ctaBannerLink?: { label: string; href: string; openInNewTab?: boolean };
    blogIntro?: { eyebrow?: string; title?: string; cta?: { label: string; href: string; openInNewTab?: boolean } };
};

export default async function HomePage() {
    const [pageContent, properties, posts, testimonials, areas] = await Promise.all([
        sanityFetch<HomePageContent | null>(homePageQuery, {}, 60, ['homePage']),
        sanityFetch<FeaturedProperty[]>(featuredPropertiesQuery, {}, 60, ['property']),
        sanityFetch<BlogPreviewPost[]>(featuredBlogPostsQuery, {}, 60, ['blogPost']),
        sanityFetch<Testimonial[]>(allTestimonialsQuery, {}, 60, ['testimonial']),
        sanityFetch<BentoArea[]>(allNeighbourhoodsQuery, {}, 60, ['neighbourhood']),
    ]);

    return (
        <>
            <Hero
                content={{
                    titleLine1: pageContent?.heroTitleLine1,
                    titleLine2: pageContent?.heroTitleLine2,
                    description: pageContent?.heroDescription,
                    backgroundImageUrl: pageContent?.heroBackgroundImageUrl,
                    backgroundImageAlt: pageContent?.heroBackgroundImageAlt,
                    searchItems: pageContent?.heroSearchItems,
                    cta: pageContent?.heroSearchCta,
                    stats: pageContent?.heroStats,
                }}
            />
            <FeaturedProperties properties={properties} intro={pageContent?.featuredPropertiesIntro} />
            <NeighbourhoodsBento areas={areas} intro={pageContent?.neighbourhoodsIntro} />
            <WhySkyline
                intro={pageContent?.whyChooseUsIntro}
                imageUrl={pageContent?.whyChooseUsImageUrl}
                imageAlt={pageContent?.whyChooseUsImageAlt}
                features={pageContent?.whyChooseUsFeatures}
            />
            <Testimonials testimonials={testimonials} intro={pageContent?.testimonialsIntro} />
            <CTABanner
                content={{
                    title: pageContent?.ctaBannerTitle,
                    description: pageContent?.ctaBannerDescription,
                    backgroundImageUrl: pageContent?.ctaBannerBackgroundImageUrl,
                    backgroundImageAlt: pageContent?.ctaBannerBackgroundImageAlt,
                    highlights: pageContent?.ctaBannerHighlights,
                    cta: pageContent?.ctaBannerLink,
                }}
            />
            <BlogPreview posts={posts} intro={pageContent?.blogIntro} />
        </>
    );
}
