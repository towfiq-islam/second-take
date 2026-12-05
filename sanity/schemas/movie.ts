import { defineArrayMember, defineField, defineType } from "sanity";

export const movieSchema = defineType({
  name: "movie",
  title: "Film",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().min(1).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "releaseYear",
      title: "Release Year",
      type: "number",
      validation: (rule) => rule.required().integer().min(1900).max(2035),
    }),
    defineField({
      name: "runtime",
      title: "Runtime (minutes)",
      type: "number",
      validation: (rule) => rule.required().integer().min(1).max(600),
    }),
    defineField({
      name: "genres",
      title: "Genres",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "genre" }] })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "director",
      title: "Director",
      type: "string",
    }),
    defineField({
      name: "cast",
      title: "Cast",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "synopsis",
      title: "Synopsis",
      type: "text",
      rows: 3,
      description:
        "Concise editorial logline displayed in the Featured Editorial Split and Movie Detail header.",
      validation: (rule) => rule.required().min(10).max(400),
    }),
    defineField({
      name: "stillImage",
      title: "Film Still",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isEditorsPick",
      title: "Editor's Pick",
      type: "boolean",
      initialValue: false,
      description: "Marks this film as an editorial highlight.",
    }),
    defineField({
      name: "featuredCard",
      title: "Highlight Ticket Card (Crimson Style)",
      type: "boolean",
      initialValue: false,
      description:
        "Renders this film with the signature crimson ticket card treatment in grid and slider views.",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  orderings: [
    {
      title: "Release Year, Newest",
      name: "releaseYearDesc",
      by: [{ field: "releaseYear", direction: "desc" }],
    },
    {
      title: "Title, A–Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      releaseYear: "releaseYear",
      runtime: "runtime",
      media: "stillImage",
    },
    prepare({ title, releaseYear, runtime, media }) {
      const parts = [
        releaseYear ? String(releaseYear) : null,
        runtime ? `${runtime} min` : null,
      ].filter(Boolean);
      return {
        title: title || "Untitled Film",
        subtitle: parts.join(" · "),
        media,
      };
    },
  },
});
