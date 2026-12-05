import { sanityClient } from "@/lib/sanity/client";
import {
  ALL_GENRES_QUERY,
  ALL_MOVIE_SLUGS_QUERY,
  ALL_MOVIES_QUERY,
  MOVIE_BY_SLUG_QUERY,
  PAGE_BY_SLUG_QUERY,
  SITE_SETTINGS_QUERY,
} from "@/lib/sanity/queries";
import type {
  CmsPage,
  FeaturedEditorialBlockData,
  Genre,
  MovieDetail,
  MovieSummary,
  PageSectionBlock,
  Review,
  ReviewScoreTuple,
  SiteSettings,
} from "@/types/cms";
import {
  computeMovieAggregateRating,
  computeReviewAverage,
} from "@/utils/films";

interface RawMovieSummary extends Omit<MovieSummary, "averageRating" | "reviewCount" | "genres"> {
  genres?: Genre[] | null;
  reviewScores?: ReviewScoreTuple[] | null;
}

interface RawReview extends Omit<Review, "overallScore"> {
  storyScore: number;
  performancesScore: number;
  visualsScore: number;
}

interface RawMovieDetail extends RawMovieSummary {
  reviews?: RawReview[] | null;
}

interface RawFeaturedEditorialBlock extends Omit<FeaturedEditorialBlockData, "movie"> {
  movie?: RawMovieSummary | null;
}

type RawPageSection =
  | RawFeaturedEditorialBlock
  | Exclude<PageSectionBlock, FeaturedEditorialBlockData>;

interface RawCmsPage extends Omit<CmsPage, "sections"> {
  sections?: RawPageSection[] | null;
}

function normalizeMovieSummary(raw: RawMovieSummary): MovieSummary {
  const { averageRating, reviewCount } = computeMovieAggregateRating(
    raw.reviewScores ?? undefined
  );
  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    releaseYear: raw.releaseYear,
    runtime: raw.runtime,
    genres: (raw.genres ?? []).filter(Boolean),
    director: raw.director,
    cast: raw.cast,
    synopsis: raw.synopsis,
    stillImage: raw.stillImage,
    stillImageUrl: raw.stillImageUrl,
    stillImageAlt: raw.stillImageAlt || raw.title,
    isEditorsPick: raw.isEditorsPick,
    featuredCard: raw.featuredCard,
    publishedAt: raw.publishedAt,
    averageRating,
    reviewCount,
  };
}

const DEFAULT_REVALIDATE_SECONDS = 60;

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const data = await sanityClient.fetch<Partial<SiteSettings> | null>(
      SITE_SETTINGS_QUERY,
      {},
      {
        next: {
          revalidate: DEFAULT_REVALIDATE_SECONDS,
          tags: ["siteSettings"],
        },
      }
    );
    return {
      siteName: data?.siteName || "Second Take",
      tagline:
        data?.tagline ||
        "Editorial film criticism, considered ratings, and thoughtful second takes on contemporary cinema.",
      navLinks:
        data?.navLinks && data.navLinks.length > 0
          ? data.navLinks
          : [{ label: "Films", href: "/films" }],
    };
  } catch {
    return {
      siteName: "Second Take",
      tagline:
        "Editorial film criticism, considered ratings, and thoughtful second takes on contemporary cinema.",
      navLinks: [{ label: "Films", href: "/films" }],
    };
  }
}

export async function getPageBySlug(slug: string): Promise<CmsPage | null> {
  const raw = await sanityClient.fetch<RawCmsPage | null>(
    PAGE_BY_SLUG_QUERY,
    { slug },
    {
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["page", `page:${slug}`, "movie", "review"],
      },
    }
  );

  if (!raw) return null;

  const sections: PageSectionBlock[] = (raw.sections ?? []).map((section) => {
    if (section._type === "featuredEditorialBlock") {
      return {
        ...section,
        movie: section.movie ? normalizeMovieSummary(section.movie) : null,
      };
    }
    return section;
  });

  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    seo: raw.seo,
    sections,
  };
}

export async function getAllMovies(): Promise<MovieSummary[]> {
  const raw = await sanityClient.fetch<RawMovieSummary[]>(
    ALL_MOVIES_QUERY,
    {},
    {
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["movie", "review", "genre"],
      },
    }
  );
  return (raw ?? []).map(normalizeMovieSummary);
}

export async function getAllGenres(): Promise<Genre[]> {
  const raw = await sanityClient.fetch<Genre[]>(
    ALL_GENRES_QUERY,
    {},
    {
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["genre"],
      },
    }
  );
  return raw ?? [];
}

export async function getAllMovieSlugs(): Promise<string[]> {
  const raw = await sanityClient.fetch<Array<{ slug: string }>>(
    ALL_MOVIE_SLUGS_QUERY
  );
  return (raw ?? []).map((item) => item.slug).filter(Boolean);
}

export async function getMovieBySlug(slug: string): Promise<MovieDetail | null> {
  const raw = await sanityClient.fetch<RawMovieDetail | null>(
    MOVIE_BY_SLUG_QUERY,
    { slug },
    {
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["movie", `movie:${slug}`, "review", "author", "genre"],
      },
    }
  );

  if (!raw) return null;

  const summary = normalizeMovieSummary(raw);
  const reviews: Review[] = (raw.reviews ?? []).map((rev) => ({
    ...rev,
    overallScore: computeReviewAverage({
      storyScore: rev.storyScore,
      performancesScore: rev.performancesScore,
      visualsScore: rev.visualsScore,
    }),
  }));

  return {
    ...summary,
    reviews,
  };
}
