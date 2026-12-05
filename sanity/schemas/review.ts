import { defineArrayMember, defineField, defineType } from "sanity";

export const reviewSchema = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "headline",
      title: "Review Headline",
      type: "string",
      description: 'Editorial headline shown above criterion scores (e.g. "Where the tide keeps secrets").',
      validation: (rule) => rule.required().min(3).max(160),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "headline",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "movie",
      title: "Film",
      type: "reference",
      to: [{ type: "movie" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Critic / Author",
      type: "reference",
      to: [{ type: "author" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "storyScore",
      title: "Story Score (0.5 – 5)",
      type: "number",
      validation: (rule) => rule.required().min(0.5).max(5),
    }),
    defineField({
      name: "performancesScore",
      title: "Performances Score (0.5 – 5)",
      type: "number",
      validation: (rule) => rule.required().min(0.5).max(5),
    }),
    defineField({
      name: "visualsScore",
      title: "Visuals Score (0.5 – 5)",
      type: "number",
      validation: (rule) => rule.required().min(0.5).max(5),
    }),
    defineField({
      name: "body",
      title: "Review Body (Spoiler-Free)",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "spoilers",
      title: "Spoiler Notes (Hidden Behind 'Show spoilers' Button)",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [],
        }),
      ],
      description:
        "Optional deeper plot analysis revealed only when the reader clicks 'Show spoilers'.",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      headline: "headline",
      movieTitle: "movie.title",
      authorName: "author.name",
      story: "storyScore",
      performances: "performancesScore",
      visuals: "visualsScore",
      media: "movie.stillImage",
    },
    prepare({ headline, movieTitle, authorName, story, performances, visuals, media }) {
      const scores = [story, performances, visuals].filter(
        (n): n is number => typeof n === "number"
      );
      const avg =
        scores.length > 0
          ? (scores.reduce((sum, n) => sum + n, 0) / scores.length).toFixed(2)
          : "Unrated";
      return {
        title: headline || "Untitled Review",
        subtitle: [movieTitle, authorName, `${avg}★`].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
