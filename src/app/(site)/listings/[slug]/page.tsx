import { notFound } from 'next/navigation';
import { sanityFetch } from '@/sanity/lib/fetch';
import { propertyBySlugQuery, propertySlugsQuery } from '@/sanity/queries';
import { PropertyClient, type PropertyDetail } from './PropertyClient';

export const revalidate = 60;

export async function generateStaticParams() {
    const slugs = await sanityFetch<string[]>(propertySlugsQuery, {}, false);
    return slugs.map((slug) => ({ slug }));
}

export default async function PropertyDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const property = await sanityFetch<PropertyDetail | null>(propertyBySlugQuery, { slug }, 60, ['property']);
    if (!property) notFound();
    return <PropertyClient property={property} />;
}
