import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schemaTypes } from './src/sanity/schemaTypes';

export default defineConfig({
  name: 'skyline-studio',
  title: 'Skyline Properties',
  basePath: '/studio',
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website Content')
          .items([
            S.listItem()
              .title('Home Page')
              .child(
                S.document()
                  .schemaType('homePage')
                  .documentId('homePage')
              ),
            S.listItem()
              .title('Listings Page')
              .child(
                S.documentTypeList('property').title('All Listings')
              ),
            S.listItem()
              .title('Blog Page')
              .child(
                S.documentTypeList('blogPost').title('All Blog Posts')
              ),
            S.listItem()
              .title('Neighbourhoods Page')
              .child(
                S.documentTypeList('neighbourhood').title('All Neighbourhoods')
              ),
            S.listItem()
              .title('About Page')
              .child(
                S.list()
                  .title('About Page')
                  .items([
                    S.listItem()
                      .title('Company Info')
                      .child(
                        S.document()
                          .schemaType('companyInfo')
                          .documentId('companyInfo')
                      ),
                    S.listItem()
                      .title('Team Members')
                      .child(
                        S.documentTypeList('teamMember').title('All Team Members')
                      ),
                  ])
              ),
            S.listItem()
              .title('Services Page')
              .child(
                S.documentTypeList('service').title('All Services')
              ),
            S.divider(),
            S.listItem()
              .title('Testimonials')
              .child(
                S.documentTypeList('testimonial').title('All Testimonials')
              ),
            S.listItem()
              .title('Site Settings (Header & Footer)')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
