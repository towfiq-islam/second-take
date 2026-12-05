import { defineArrayMember, defineField, defineType } from "sanity";

export const pageSchema = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 64,
      },
      description: 'Use "home" for the homepage (/) and "films" for /films.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO Metadata",
      type: "object",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
        }),
        defineField({
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 2,
        }),
        defineField({
          name: "ogImage",
          title: "Open Graph Image",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: "sections",
      title: "Page Content Blocks",
      type: "array",
      description:
        "Add, edit, or reorder reusable blocks to control what renders on this page.",
      of: [
        defineArrayMember({ type: "featuredEditorialBlock" }),
        defineArrayMember({ type: "filmDirectoryBlock" }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title: title || "Untitled Page",
        subtitle: slug === "home" ? "/" : `/${slug || ""}`,
      };
    },
  },
});
