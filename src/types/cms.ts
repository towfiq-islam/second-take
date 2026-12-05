import type { PortableTextBlock } from "@portabletext/react";

export interface SanityImageAssetRef {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  alt?: string;
}

export interface Genre {
  _id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Author {
  _id: string;
  name: string;
  slug: string;
  role?: string;
  bio?: string;
  avatar?: SanityImageAssetRef;
}

export interface ReviewScoreTuple {
  storyScore: number;
  performancesScore: number;
  visualsScore: number;
}

export interface Review {
  _id: string;
  headline: string;
  slug: string;
  author: Author;
  storyScore: number;
  performancesScore: number;
  visualsScore: number;
  overallScore: number;
  body: PortableTextBlock[];
  spoilers?: PortableTextBlock[];
  publishedAt: string;
}

export interface MovieSummary {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  runtime: number;
  genres: Genre[];
  director?: string;
  cast?: string[];
  synopsis: string;
  stillImage?: SanityImageAssetRef;
  stillImageUrl?: string;
  stillImageAlt: string;
  isEditorsPick?: boolean;
  featuredCard?: boolean;
  publishedAt?: string;
  averageRating: number | null;
  reviewCount: number;
}

export interface MovieDetail extends MovieSummary {
  reviews: Review[];
}

export type FilmDisplayMode = "grid" | "slider" | "list";
export type FilmSortOption =
  | "highest_rated"
  | "newest"
  | "oldest"
  | "title_asc";

export interface FeaturedEditorialBlockData {
  _key: string;
  _type: "featuredEditorialBlock";
  kicker?: string;
  ctaLabel?: string;
  showRating?: boolean;
  movie: MovieSummary | null;
}

export interface FilmDirectoryBlockData {
  _key: string;
  _type: "filmDirectoryBlock";
  heading?: string;
  displayMode: FilmDisplayMode;
  sliderSubtitleDesktop?: string;
  sliderSubtitleMobile?: string;
  itemsPerPage?: number;
  defaultSort?: FilmSortOption;
  showFilters?: boolean;
  highlightFeaturedCard?: boolean;
  enableAutoplay?: boolean;
  autoplayIntervalMs?: number;
  syncWithUrl?: boolean;
}

export type PageSectionBlock =
  | FeaturedEditorialBlockData
  | FilmDirectoryBlockData;

export interface PageSeo {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageAssetRef;
}

export interface CmsPage {
  _id: string;
  title: string;
  slug: string;
  seo?: PageSeo;
  sections: PageSectionBlock[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SiteSettings {
  siteName: string;
  tagline?: string;
  navLinks: NavLinkItem[];
}
