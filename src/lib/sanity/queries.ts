import { defineQuery } from "next-sanity";

const movieSummaryFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  releaseYear,
  runtime,
  "genres": genres[]->{
    _id,
    name,
    "slug": slug.current,
    description
  },
  director,
  cast,
  synopsis,
  stillImage,
  "stillImageUrl": stillImage.asset->url,
  "stillImageAlt": coalesce(stillImage.alt, title),
  isEditorsPick,
  featuredCard,
  publishedAt,
  "reviewScores": *[_type == "review" && references(^._id)]{
    storyScore,
    performancesScore,
    visualsScore
  }
`;

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings"][0]{
    siteName,
    tagline,
    navLinks[]{
      label,
      href
    }
  }
`);

export const PAGE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    seo{
      metaTitle,
      metaDescription,
      ogImage
    },
    sections[]{
      _key,
      _type,
      _type == "featuredEditorialBlock" => {
        kicker,
        ctaLabel,
        showRating,
        "movie": movie->{
          ${movieSummaryFields}
        }
      },
      _type == "filmDirectoryBlock" => {
        heading,
        displayMode,
        sliderSubtitleDesktop,
        sliderSubtitleMobile,
        itemsPerPage,
        defaultSort,
        showFilters,
        highlightFeaturedCard,
        enableAutoplay,
        autoplayIntervalMs,
        syncWithUrl
      }
    }
  }
`);

export const ALL_MOVIES_QUERY = defineQuery(/* groq */ `
  *[_type == "movie" && defined(slug.current)] | order(releaseYear desc, title asc) {
    ${movieSummaryFields}
  }
`);

export const ALL_GENRES_QUERY = defineQuery(/* groq */ `
  *[_type == "genre" && defined(slug.current)] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description
  }
`);

export const ALL_MOVIE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "movie" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const MOVIE_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "movie" && slug.current == $slug][0]{
    ${movieSummaryFields},
    "reviews": *[_type == "review" && references(^._id)] | order(publishedAt desc) {
      _id,
      headline,
      "slug": slug.current,
      "author": author->{
        _id,
        name,
        "slug": slug.current,
        role,
        bio,
        avatar
      },
      storyScore,
      performancesScore,
      visualsScore,
      body,
      spoilers,
      publishedAt
    }
  }
`);
