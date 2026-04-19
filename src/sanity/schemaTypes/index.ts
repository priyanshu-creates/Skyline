import type { SchemaTypeDefinition } from 'sanity';
import { property } from './property';
import { blogPost } from './blogPost';
import { neighbourhood } from './neighbourhood';
import { teamMember } from './teamMember';
import { testimonial } from './testimonial';
import { service } from './service';
import { companyInfo } from './companyInfo';
import { linkItem } from './objects/linkItem';
import { sectionIntro } from './objects/sectionIntro';
import { statItem } from './objects/statItem';
import { labelValueItem } from './objects/labelValueItem';
import { featureCard } from './objects/featureCard';
import { socialLink } from './objects/socialLink';
import { linkGroup } from './objects/linkGroup';
import { siteSettings } from './siteSettings';
import { homePage } from './homePage';

export const schemaTypes: SchemaTypeDefinition[] = [
  linkItem,
  sectionIntro,
  statItem,
  labelValueItem,
  featureCard,
  socialLink,
  linkGroup,
  property,
  blogPost,
  neighbourhood,
  teamMember,
  testimonial,
  service,
  companyInfo,
  siteSettings,
  homePage,
];
