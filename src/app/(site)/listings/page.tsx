import { sanityFetch } from '@/sanity/lib/fetch';
import { allPropertiesQuery } from '@/sanity/queries';
import { ListingsClient, type Listing } from './ListingsClient';

export const revalidate = 60;

export default async function ListingsPage() {
    const listings = await sanityFetch<Listing[]>(allPropertiesQuery, {}, 60, ['property']);
    return <ListingsClient listings={listings} />;
}
