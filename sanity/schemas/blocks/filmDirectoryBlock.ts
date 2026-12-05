import { defineField, defineType } from "sanity";

export const filmDirectoryBlockSchema = defineType({
  name: "filmDirectoryBlock",
  title: "Discover Films Directory",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Section Heading",
      type: "string",
      initialValue: "Discover films",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "displayMode",
      title: "Display Layout",
      type: "string",
      options: {
        list: [
          { title: "Grid Cards (Paginated Ticket Stubs)", value: "grid" },
          { title: "Auto-Looping Slider Cards", value: "slider" },
          { title: "Editorial List Directory", value: "list" },
        ],
        layout: "radio",
      },
      initialValue: "grid",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sliderSubtitleDesktop",
      title: "Slider Subtitle (Desktop)",
      type: "string",
      initialValue: "Auto-looping reel · Hover to pause",
      hidden: ({ parent }) => parent?.displayMode !== "slider",
    }),
    defineField({
      name: "sliderSubtitleMobile",
      title: "Slider Subtitle (Mobile)",
      type: "string",
      initialValue: "Auto-looping reel · Use arrows to step",
      hidden: ({ parent }) => parent?.displayMode !== "slider",
    }),
    defineField({
      name: "itemsPerPage",
      title: "Films Per Page (Grid Mode)",
      type: "number",
      initialValue: 6,
      validation: (rule) => rule.integer().min(3).max(24),
      hidden: ({ parent }) => parent?.displayMode !== "grid",
    }),
    defineField({
      name: "defaultSort",
      title: "Default Sort Order",
      type: "string",
      options: {
        list: [
          { title: "Highest rated", value: "highest_rated" },
          { title: "Newest first", value: "newest" },
          { title: "Oldest first", value: "oldest" },
          { title: "Title (A–Z)", value: "title_asc" },
        ],
      },
      initialValue: "highest_rated",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "showFilters",
      title: "Show Genre, Release Year & Sort Controls",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "highlightFeaturedCard",
      title: "Use Crimson Highlight on Featured Card",
      type: "boolean",
      initialValue: true,
      hidden: ({ parent }) => parent?.displayMode === "list",
    }),
    defineField({
      name: "enableAutoplay",
      title: "Enable Auto-Looping Reel",
      type: "boolean",
      initialValue: true,
      hidden: ({ parent }) => parent?.displayMode !== "slider",
    }),
    defineField({
      name: "autoplayIntervalMs",
      title: "Autoplay Interval (ms)",
      type: "number",
      initialValue: 4500,
      validation: (rule) => rule.integer().min(1500).max(15000),
      hidden: ({ parent }) => parent?.displayMode !== "slider",
    }),
    defineField({
      name: "syncWithUrl",
      title: "Sync Filters & Pagination With URL",
      type: "boolean",
      initialValue: true,
      description:
        "Keeps selected genre, year, sort, and page number in the browser URL for shareable links.",
    }),
  ],
  preview: {
    select: {
      heading: "heading",
      displayMode: "displayMode",
    },
    prepare({ heading, displayMode }) {
      const modeLabels: Record<string, string> = {
        grid: "Grid Cards (Paginated)",
        slider: "Auto-Looping Slider Cards",
        list: "Editorial List",
      };
      return {
        title: heading || "Discover films",
        subtitle: `Directory · ${modeLabels[displayMode || "grid"] || displayMode}`,
      };
    },
  },
});
