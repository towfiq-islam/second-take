import { defineField, defineType } from "sanity";

export const featuredEditorialBlockSchema = defineType({
  name: "featuredEditorialBlock",
  title: "Featured Editorial Split",
  type: "object",
  fields: [
    defineField({
      name: "kicker",
      title: "Kicker Label",
      type: "string",
      initialValue: "EDITOR’S PICK",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "movie",
      title: "Featured Film",
      type: "reference",
      to: [{ type: "movie" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "Button Label",
      type: "string",
      initialValue: "Read reviews",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "showRating",
      title: "Show Star Rating",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      kicker: "kicker",
      movieTitle: "movie.title",
      media: "movie.stillImage",
    },
    prepare({ kicker, movieTitle, media }) {
      return {
        title: `Featured Split: ${movieTitle || "No film selected"}`,
        subtitle: kicker || "EDITOR’S PICK",
        media,
      };
    },
  },
});
