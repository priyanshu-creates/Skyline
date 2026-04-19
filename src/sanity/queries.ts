import { groq } from 'next-sanity';

const imageFields = `
  "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl),
  "imageUrl": coalesce(image.asset->url, externalImageUrl)
`;

export const allPropertiesQuery = groq`
  *[_type == "property"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    location,
    priceDisplay,
    specs,
    status,
    type,
    featured,
    externalImageUrl,
    "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl),
    "neighbourhood": neighbourhood->{ name, "slug": slug.current }
  }
`;

export const featuredPropertiesQuery = groq`
  *[_type == "property" && featured == true] | order(_createdAt desc)[0...6] {
    _id,
    title,
    "slug": slug.current,
    location,
    priceDisplay,
    specs,
    status,
    type,
    externalImageUrl,
    "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl)
  }
`;

export const propertyBySlugQuery = groq`
  *[_type == "property" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    location,
    priceDisplay,
    price,
    specs,
    status,
    type,
    bhk,
    sqft,
    floor,
    description,
    amenities,
    externalImageUrl,
    "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl),
    "galleryUrls": gallery[].asset->url,
    "locationImageUrl": locationImage.asset->url,
    "locationImageAlt": locationImage.alt,
    "neighbourhood": neighbourhood->{ name, "slug": slug.current },
    "agent": agent->{ name, role, phone, email, initials, "photoUrl": photo.asset->url }
  }
`;

export const propertySlugsQuery = groq`
  *[_type == "property" && defined(slug.current)][].slug.current
`;

export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    dateDisplay,
    readTime,
    excerpt,
    featured,
    externalImageUrl,
    "imageUrl": coalesce(image.asset->url, externalImageUrl)
  }
`;

export const featuredBlogPostsQuery = groq`
  *[_type == "blogPost" && featured == true] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    category,
    dateDisplay,
    readTime,
    excerpt,
    externalImageUrl,
    "imageUrl": coalesce(image.asset->url, externalImageUrl)
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    dateDisplay,
    readTime,
    excerpt,
    body,
    externalImageUrl,
    "imageUrl": coalesce(image.asset->url, externalImageUrl),
    "author": author->{ name, role, initials }
  }
`;

export const blogSlugsQuery = groq`*[_type == "blogPost" && defined(slug.current)][].slug.current`;

export const allNeighbourhoodsQuery = groq`
  *[_type == "neighbourhood"] | order(featured desc, _createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    tagline,
    description,
    priceRange,
    propertyCount,
    externalImageUrl,
    "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl)
  }
`;

export const neighbourhoodBySlugQuery = groq`
  *[_type == "neighbourhood" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    tagline,
    description,
    priceRange,
    propertyCount,
    highlights,
    externalImageUrl,
    "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl),
    "properties": *[_type == "property" && neighbourhood._ref == ^._id] | order(_createdAt desc) {
      _id,
      title,
      "slug": slug.current,
      location,
      priceDisplay,
      specs,
      type,
      externalImageUrl,
      "heroImageUrl": coalesce(heroImage.asset->url, externalImageUrl)
    }
  }
`;

export const neighbourhoodSlugsQuery = groq`*[_type == "neighbourhood" && defined(slug.current)][].slug.current`;

export const allTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(order asc, _createdAt asc) {
    _id,
    quote,
    author,
    detail,
    type
  }
`;

export const allTeamMembersQuery = groq`
  *[_type == "teamMember"] | order(order asc, _createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    specialization,
    experience,
    initials,
    "photoUrl": photo.asset->url,
    phone,
    email
  }
`;

export const allServicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    iconName,
    shortDescription,
    steps,
    externalImageUrl,
    "imageUrl": coalesce(image.asset->url, externalImageUrl)
  }
`;

export const companyInfoQuery = groq`
  *[_type == "companyInfo"][0] {
    legalName,
    tagline,
    story,
    storyQuote,
    storyFollowup,
    "aboutHeroImageUrl": aboutHeroImage.asset->url,
    "aboutHeroImageAlt": aboutHeroImage.alt,
    "aboutStoryImageUrl": aboutStoryImage.asset->url,
    "aboutStoryImageAlt": aboutStoryImage.alt,
    "contactMapImageUrl": contactMapImage.asset->url,
    "contactMapImageAlt": contactMapImage.alt,
    phone,
    email,
    address,
    hours,
    stats,
    values,
    bankPartners
  }
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    brandName,
    brandInitial,
    footerTagline,
    footerWatermark,
    footerLegalText,
    reraText,
    primaryNavigation[]{
      label,
      href,
      openInNewTab
    },
    socialLinks[]{
      platform,
      url
    },
    footerLinkGroups[]{
      title,
      links[]{
        label,
        href,
        openInNewTab
      }
    },
    footerBottomLinks[]{
      label,
      href,
      openInNewTab
    }
  }
`;

export const homePageQuery = groq`
  *[_type == "homePage"][0] {
    heroTitleLine1,
    heroTitleLine2,
    heroDescription,
    "heroBackgroundImageUrl": heroBackgroundImage.asset->url,
    heroBackgroundImageAlt,
    "heroSearchItems": heroHighlightItems[]{
      label,
      value
    },
    heroSearchCta{
      label,
      href,
      openInNewTab
    },
    heroStats[]{
      value,
      label
    },
    featuredPropertiesIntro{
      eyebrow,
      title,
      description,
      cta{
        label,
        href,
        openInNewTab
      }
    },
    neighbourhoodsIntro{
      eyebrow,
      title,
      description,
      cta{
        label,
        href,
        openInNewTab
      }
    },
    whyChooseUsIntro{
      eyebrow,
      title,
      description
    },
    "whyChooseUsImageUrl": whyChooseUsImage.asset->url,
    whyChooseUsImageAlt,
    whyChooseUsFeatures[]{
      iconName,
      title,
      description
    },
    testimonialsIntro{
      eyebrow,
      title,
      description
    },
    ctaBannerTitle,
    ctaBannerDescription,
    "ctaBannerBackgroundImageUrl": ctaBannerBackgroundImage.asset->url,
    ctaBannerBackgroundImageAlt,
    ctaBannerHighlights,
    ctaBannerLink{
      label,
      href,
      openInNewTab
    },
    blogIntro{
      eyebrow,
      title,
      description,
      cta{
        label,
        href,
        openInNewTab
      }
    }
  }
`;
