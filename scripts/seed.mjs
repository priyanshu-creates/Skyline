import { createClient } from '@sanity/client';

const projectId = 'cy7lttpu';
const dataset = 'production';
const token = process.env.SANITY_WRITE_TOKEN;

if (!token) {
  console.error('Missing SANITY_WRITE_TOKEN');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-10-01',
  token,
  useCdn: false,
});

// ---------- data ----------

const neighbourhoods = [
  { key: 'new-town', name: 'New Town', desc: "Kolkata's planned IT and residential hub", price: '₹60L – ₹2.5Cr', count: 48, img: 'https://images.unsplash.com/photo-1577085732296-6e771c503b41?auto=format&fit=crop&w=800&q=80', featured: true },
  { key: 'salt-lake', name: 'Salt Lake', desc: 'Established residential and commercial zone', price: '₹55L – ₹2Cr', count: 36, img: 'https://images.unsplash.com/photo-1574681605345-5d98fa6a8b7c?auto=format&fit=crop&w=800&q=80', featured: true },
  { key: 'rajarhat', name: 'Rajarhat', desc: 'Emerging township with modern amenities', price: '₹45L – ₹1.8Cr', count: 29, img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80', featured: true },
  { key: 'ballygunge', name: 'Ballygunge', desc: 'Premium south Kolkata address', price: '₹1.2Cr – ₹5Cr', count: 18, img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80', featured: true },
  { key: 'alipore', name: 'Alipore', desc: "Kolkata's most prestigious locality", price: '₹2Cr – ₹10Cr', count: 12, img: 'https://images.unsplash.com/photo-1580041065738-e72023775cdc?auto=format&fit=crop&w=800&q=80', featured: false },
  { key: 'em-bypass', name: 'EM Bypass', desc: 'Affordable housing along the bypass corridor', price: '₹35L – ₹1.2Cr', count: 31, img: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=800&q=80', featured: false },
];

const team = [
  { key: 'rajesh-kumar', name: 'Rajesh Kumar', role: 'Senior Property Advisor', spec: 'Residential', exp: '8 years exp', initials: 'RK', order: 1 },
  { key: 'priyanka-sen', name: 'Priyanka Sen', role: 'Property Consultant', spec: 'Commercial', exp: '5 years exp', initials: 'PS', order: 2 },
  { key: 'arjun-bose', name: 'Arjun Bose', role: 'Sales Manager', spec: 'New Town & Rajarhat', exp: '7 years exp', initials: 'AB', order: 3 },
  { key: 'meenakshi-roy', name: 'Meenakshi Roy', role: 'Senior Consultant', spec: 'South Kolkata', exp: '10 years exp', initials: 'MR', order: 4 },
];

const properties = [
  { slug: 'luxe-3bhk-new-town', title: 'Luxe 3BHK Apartment', location: 'New Town', price: 12000000, priceDisplay: '₹1.2 Cr', specs: '3 BHK · 1450 sqft · 3rd floor', bhk: '3 BHK', sqft: 1450, floor: '3rd', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', nKey: 'new-town', featured: true },
  { slug: 'modern-2bhk-salt-lake', title: 'Modern 2BHK Flat', location: 'Salt Lake Sector V', price: 6800000, priceDisplay: '₹68 Lakhs', specs: '2 BHK · 980 sqft · 5th floor', bhk: '2 BHK', sqft: 980, floor: '5th', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', nKey: 'salt-lake', featured: true },
  { slug: 'spacious-villa-rajarhat', title: 'Spacious Garden Villa', location: 'Rajarhat', price: 28000000, priceDisplay: '₹2.8 Cr', specs: '4 BHK · 3200 sqft · Ground', bhk: '4 BHK', sqft: 3200, floor: 'Ground', status: 'Ready to Move', type: 'Villa', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80', nKey: 'rajarhat', featured: true },
  { slug: 'studio-em-bypass', title: 'Premium Studio Apartment', location: 'EM Bypass', price: 3800000, priceDisplay: '₹38 Lakhs', specs: 'Studio · 480 sqft · 8th floor', bhk: 'Studio', sqft: 480, floor: '8th', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=800&q=80', nKey: 'em-bypass', featured: true },
  { slug: 'commercial-new-town', title: 'Commercial Office Space', location: 'New Town Action Area II', price: 18000000, priceDisplay: '₹1.8 Cr', specs: '— · 2100 sqft · 4th floor', bhk: '—', sqft: 2100, floor: '4th', status: 'Ready to Move', type: 'Commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', nKey: 'new-town', featured: true },
  { slug: '3bhk-ballygunge', title: 'Classic 3BHK Residence', location: 'Ballygunge', price: 19500000, priceDisplay: '₹1.95 Cr', specs: '3 BHK · 1680 sqft · 2nd floor', bhk: '3 BHK', sqft: 1680, floor: '2nd', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1600607688126-7287d1052ddf?auto=format&fit=crop&w=800&q=80', nKey: 'ballygunge', featured: true },
  { slug: '2bhk-alipore', title: 'Heritage 2BHK Apartment', location: 'Alipore', price: 14000000, priceDisplay: '₹1.4 Cr', specs: '2 BHK · 1100 sqft · 1st floor', bhk: '2 BHK', sqft: 1100, floor: '1st', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', nKey: 'alipore', featured: false },
  { slug: 'penthouse-new-town', title: 'Sky Penthouse', location: 'New Town', price: 35000000, priceDisplay: '₹3.5 Cr', specs: '4 BHK · 2800 sqft · 24th floor', bhk: '4 BHK', sqft: 2800, floor: '24th', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80', nKey: 'new-town', featured: false },
  { slug: 'shop-salt-lake', title: 'Retail Shop', location: 'Salt Lake Sector III', price: 4200000, priceDisplay: '₹42 Lakhs', specs: '— · 320 sqft · Ground', bhk: '—', sqft: 320, floor: 'Ground', status: 'Ready to Move', type: 'Commercial', image: 'https://images.unsplash.com/photo-1581404439999-fe69830da0ab?auto=format&fit=crop&w=800&q=80', nKey: 'salt-lake', featured: false },
  { slug: 'plot-rajarhat', title: 'Residential Plot', location: 'Rajarhat', price: 5500000, priceDisplay: '₹55 Lakhs', specs: '— · 2400 sqft · —', bhk: '—', sqft: 2400, floor: '—', status: 'For Sale', type: 'Plot', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', nKey: 'rajarhat', featured: false },
  { slug: '1bhk-em-bypass', title: 'Compact 1BHK', location: 'EM Bypass', price: 2900000, priceDisplay: '₹29 Lakhs', specs: '1 BHK · 540 sqft · 3rd floor', bhk: '1 BHK', sqft: 540, floor: '3rd', status: 'Ready to Move', type: 'Flat', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', nKey: 'em-bypass', featured: false },
  { slug: 'villa-ballygunge', title: 'Colonial Villa', location: 'Ballygunge', price: 65000000, priceDisplay: '₹6.5 Cr', specs: '5 BHK · 4500 sqft · Ground', bhk: '5 BHK', sqft: 4500, floor: 'Ground', status: 'Ready to Move', type: 'Villa', image: 'https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&w=800&q=80', nKey: 'ballygunge', featured: false },
];

const blogPosts = [
  { slug: 'best-areas-invest-kolkata-2025', title: 'Best Areas to Invest in Kolkata in 2025', category: 'Investment', date: 'Jan 15 2025', publishedAt: '2025-01-15', readTime: '6 min read', excerpt: 'Discover the top emerging neighbourhoods in Kolkata that promise the highest ROI for residential and commercial investors.', img: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=800&q=80', featured: true },
  { slug: 'rera-explained-west-bengal', title: 'RERA Explained: What Homebuyers in West Bengal Need to Know', category: 'Legal', date: 'Dec 10 2024', publishedAt: '2024-12-10', readTime: '8 min read', excerpt: 'A comprehensive guide to understanding your rights and protections under RERA when buying property in West Bengal.', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66cb85?auto=format&fit=crop&w=800&q=80', featured: true },
  { slug: 'new-town-vs-rajarhat', title: 'New Town vs Rajarhat: Which Should You Choose?', category: 'Neighbourhood Guide', date: 'Nov 22 2024', publishedAt: '2024-11-22', readTime: '5 min read', excerpt: "Comparing infrastructure, pricing, and lifestyle amenities between Kolkata's two fastest-growing twin townships.", img: 'https://images.unsplash.com/photo-1542361345-89e58247f2d5?auto=format&fit=crop&w=800&q=80', featured: true },
  { slug: 'home-loan-kolkata-guide', title: 'How to Get a Home Loan in Kolkata: Step by Step', category: 'Finance', date: 'Oct 8 2024', publishedAt: '2024-10-08', readTime: '7 min read', excerpt: 'Everything you need to know about securing a home loan in Kolkata, from required documents to getting the best interest rates.', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80', featured: false },
  { slug: 'buying-flat-kolkata-checklist', title: '5 Things to Check Before Buying a Flat in Kolkata', category: 'Buying Guide', date: 'Sep 14 2024', publishedAt: '2024-09-14', readTime: '4 min read', excerpt: 'A quick and essential checklist for first-time homebuyers covering legal, structural, and locational aspects.', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80', featured: false },
  { slug: 'commercial-salt-lake-sector-v', title: 'Commercial Real Estate Opportunities in Salt Lake Sector V', category: 'Commercial', date: 'Aug 30 2024', publishedAt: '2024-08-30', readTime: '6 min read', excerpt: 'Why Sector V remains the top choice for IT firms and startups looking for premium office space.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', featured: false },
];

const testimonials = [
  { quote: 'Skyline helped us find our dream flat in New Town within 3 weeks. The entire process was transparent and completely hassle-free.', author: 'Arnab & Priya Ghosh', detail: 'Bought 3BHK in New Town', type: 'Buy' },
  { quote: 'Professional, honest, and genuinely helpful. They handled everything from site visits to paperwork without us having to chase anyone.', author: 'Suresh Mehta', detail: 'Bought Commercial Office, Salt Lake', type: 'Buy' },
  { quote: "Best real estate experience I've had in Kolkata. Our agent knew every detail about Ballygunge pricing. Highly recommended.", author: 'Tanmoy Das', detail: 'Sold Property in Ballygunge', type: 'Sell' },
  { quote: 'We were relocating from Mumbai and had no idea about the Kolkata market. Skyline made it feel easy.', author: 'Kavita & Rohan Sharma', detail: 'Bought 2BHK in Rajarhat', type: 'Buy' },
  { quote: 'Got a much better price for our flat than we expected. Their valuation was spot on.', author: 'Debjani Mukherjee', detail: 'Sold Property in Salt Lake', type: 'Sell' },
  { quote: 'The team went above and beyond even after the deal closed. That kind of service is rare.', author: 'Pritam Roy', detail: 'Bought Villa in Rajarhat', type: 'Buy' },
];

const services = [
  {
    key: 'buy',
    title: 'Buy a Property',
    iconName: 'Search',
    shortDescription: 'We maintain the largest portfolio of verified premium properties in Kolkata. Our buyer agents exclusively represent your interests.',
    steps: [
      { num: '1', title: 'Define Requirements', desc: 'Detailed consultation to understand your lifestyle and budget.' },
      { num: '2', title: 'Curated Site Visits', desc: 'We only show you properties that genuinely match your criteria.' },
      { num: '3', title: 'Negotiation', desc: 'Our experts negotiate the best possible price on your behalf.' },
      { num: '4', title: 'Registration', desc: 'We handle all legal paperwork and the final registration process.' },
    ],
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    order: 1,
  },
  {
    key: 'sell',
    title: 'Sell Your Property',
    iconName: 'Key',
    shortDescription: 'Get the maximum return on your asset. We use high-end photography, virtual tours, and targeted marketing to reach serious buyers.',
    steps: [],
    img: 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1000&q=80',
    order: 2,
  },
  {
    key: 'rent',
    title: 'Rentals & Management',
    iconName: 'Building2',
    shortDescription: 'We connect responsible tenants with premium properties, and offer comprehensive property management services for NRI and absentee landlords.',
    steps: [
      { num: '1', title: 'Fully vetted inventory', desc: 'Every listing verified.' },
      { num: '2', title: 'Dedicated relationship manager', desc: 'Point of contact for both tenant and landlord.' },
      { num: '3', title: 'Rental agreement drafting', desc: 'Legally sound contracts.' },
    ],
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&w=1000&q=80',
    order: 3,
  },
  {
    key: 'finance',
    title: 'Home Loan Assistance',
    iconName: 'Banknote',
    shortDescription: "We've partnered with India's leading banks to ensure you get the best interest rates and a smooth, hassle-free loan sanction process.",
    steps: [],
    img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80',
    order: 4,
  },
];

const companyInfo = {
  _id: 'companyInfo',
  _type: 'companyInfo',
  legalName: 'Skyline Properties',
  tagline: 'Building Trust in Every Transaction',
  story: 'Founded a decade ago, Skyline Properties began with a simple mission: to bring transparency and professionalism to the Kolkata real estate market.',
  storyQuote: "We don't just sell square footage; we help families find their sanctuary.",
  storyFollowup: "Today, we are proud to be one of the city's most trusted agencies, having helped over 1,200 families find their perfect home. We are fully RERA registered and strictly deal in verified properties.",
  phone: '+91 98300 00000',
  email: 'hello@skylineproperties.in',
  address: '12B Park Street, 3rd Floor\nKolkata, WB 700016',
  hours: 'Mon-Sat, 9AM-7PM',
  stats: [
    { label: 'Families Served', value: '1,200+' },
    { label: 'Years of Trust', value: '10+' },
    { label: 'Verified Listings', value: '500+' },
    { label: 'RERA Registered', value: 'Yes' },
  ],
  values: [
    { icon: 'ShieldCheck', title: 'Transparency', desc: 'No hidden charges, no false promises. We believe in complete honesty at every stage.' },
    { icon: 'Users', title: 'Local Expertise', desc: 'Agents who live and breathe Kolkata real estate. We know the streets, not just the stats.' },
    { icon: 'Handshake', title: 'Long-term Relationship', desc: "We're here after the deal closes. Your trusted property partner for life." },
  ],
  bankPartners: ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
};

// ---------- seed ----------

async function run() {
  const tx = client.transaction();

  // neighbourhoods
  for (const n of neighbourhoods) {
    tx.createOrReplace({
      _id: `neighbourhood-${n.key}`,
      _type: 'neighbourhood',
      name: n.name,
      slug: { _type: 'slug', current: n.key },
      tagline: n.desc,
      description: n.desc,
      priceRange: n.price,
      propertyCount: n.count,
      externalImageUrl: n.img,
      featured: n.featured,
    });
  }

  // team members
  for (const t of team) {
    tx.createOrReplace({
      _id: `team-${t.key}`,
      _type: 'teamMember',
      name: t.name,
      slug: { _type: 'slug', current: t.key },
      role: t.role,
      specialization: t.spec,
      experience: t.exp,
      initials: t.initials,
      order: t.order,
    });
  }

  // properties (reference neighbourhood + agent round-robin)
  properties.forEach((p, i) => {
    const agentKey = team[i % team.length].key;
    tx.createOrReplace({
      _id: `property-${p.slug}`,
      _type: 'property',
      title: p.title,
      slug: { _type: 'slug', current: p.slug },
      location: p.location,
      price: p.price,
      priceDisplay: p.priceDisplay,
      specs: p.specs,
      bhk: p.bhk,
      sqft: p.sqft,
      floor: p.floor,
      status: p.status,
      type: p.type,
      externalImageUrl: p.image,
      featured: p.featured,
      neighbourhood: { _type: 'reference', _ref: `neighbourhood-${p.nKey}` },
      agent: { _type: 'reference', _ref: `team-${agentKey}` },
    });
  });

  // blog posts
  blogPosts.forEach((b, i) => {
    const authorKey = team[i % team.length].key;
    tx.createOrReplace({
      _id: `blog-${b.slug}`,
      _type: 'blogPost',
      title: b.title,
      slug: { _type: 'slug', current: b.slug },
      category: b.category,
      dateDisplay: b.date,
      publishedAt: new Date(b.publishedAt).toISOString(),
      readTime: b.readTime,
      excerpt: b.excerpt,
      externalImageUrl: b.img,
      featured: b.featured,
      author: { _type: 'reference', _ref: `team-${authorKey}` },
    });
  });

  // testimonials
  testimonials.forEach((t, i) => {
    tx.createOrReplace({
      _id: `testimonial-${i + 1}`,
      _type: 'testimonial',
      quote: t.quote,
      author: t.author,
      detail: t.detail,
      type: t.type,
      order: i + 1,
    });
  });

  // services
  for (const s of services) {
    tx.createOrReplace({
      _id: `service-${s.key}`,
      _type: 'service',
      title: s.title,
      slug: { _type: 'slug', current: s.key },
      iconName: s.iconName,
      shortDescription: s.shortDescription,
      steps: s.steps,
      externalImageUrl: s.img,
      order: s.order,
    });
  }

  // company info singleton
  tx.createOrReplace(companyInfo);

  const res = await tx.commit();
  console.log(`Seeded ${res.results.length} documents.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
