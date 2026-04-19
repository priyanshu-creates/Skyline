import { revalidatePath, revalidateTag } from 'next/cache';
import { parseBody } from 'next-sanity/webhook';
import { NextResponse, type NextRequest } from 'next/server';

type WebhookPayload = {
  _type?: string;
  slug?: { current?: string } | string;
};

const slugRouteByType: Record<string, string> = {
  property: '/listings',
  blogPost: '/blog',
  neighbourhood: '/neighbourhoods',
};

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: 'SANITY_REVALIDATE_SECRET not configured' },
      { status: 500 }
    );
  }

  const { body, isValidSignature } = await parseBody<WebhookPayload>(req, secret);

  if (!isValidSignature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const type = body?._type;
  if (!type) {
    return NextResponse.json({ error: 'Missing _type in payload' }, { status: 400 });
  }

  revalidateTag(type);

  const indexRoute = slugRouteByType[type];
  if (indexRoute) {
    revalidatePath(indexRoute);
    const slug =
      typeof body?.slug === 'string' ? body.slug : body?.slug?.current;
    if (slug) {
      revalidatePath(`${indexRoute}/${slug}`);
    }
  }

  return NextResponse.json({ revalidated: true, type });
}
