import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      initialValue: "Second Take",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Site Tagline / Default Description",
      type: "text",
      rows: 2,
      initialValue:
        "Editorial film criticism, considered ratings, and thoughtful second takes on contemporary cinema.",
    }),
    defineField({
      name: "navLinks",
      title: "Primary Navigation Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "navLink",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "Path",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "href" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "siteName",
    },
  },
});
