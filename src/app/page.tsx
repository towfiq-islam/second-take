import type { Metadata } from "next";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { Container } from "@/components/layout/Container";
import { Masthead } from "@/components/layout/Masthead";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  getAllGenres,
  getAllMovies,
  getPageBySlug,
  getSiteSettings,
} from "@/lib/sanity/fetchers";
import { getOptimizedSanityImageUrl } from "@/lib/sanity/image";
import type { PageSectionBlock } from "@/types/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    getPageBySlug("home"),
    getSiteSettings(),
  ]);

  const title =
    page?.seo?.metaTitle || `${settings.siteName} — Editorial Film Reviews`;
  const description =
    page?.seo?.metaDescription ||
    settings.tagline ||
    "Considered film criticism, criterion ratings, and curated cinema notes.";
  const ogImageUrl = getOptimizedSanityImageUrl(page?.seo?.ogImage, {
    width: 1200,
    height: 630,
  });

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
    },
  };
}

export default async function HomePage() {
  const [settings, page, movies, genres] = await Promise.all([
    getSiteSettings(),
    getPageBySlug("home"),
    getAllMovies(),
    getAllGenres(),
  ]);

  // If Sanity `home` page exists, render its CMS-defined sections directly.
  // If movies exist before a `home` page is created, compose default blocks from live CMS movies.
  const sections: PageSectionBlock[] =
    page && page.sections.length > 0
      ? page.sections
      : movies.length > 0
        ? [
            {
              _key: "fallback-featured",
              _type: "featuredEditorialBlock",
              kicker: "EDITOR’S PICK",
              ctaLabel: "Read reviews",
              showRating: true,
              movie:
                movies.find((m) => m.isEditorsPick) ?? movies[0] ?? null,
            },
            {
              _key: "fallback-directory",
              _type: "filmDirectoryBlock",
              heading: "Discover films",
              displayMode: "grid",
              itemsPerPage: 6,
              defaultSort: "highest_rated",
              showFilters: true,
              highlightFeaturedCard: true,
              syncWithUrl: true,
            },
          ]
        : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ed]">
      <Masthead settings={settings} />

      <main className="flex-1">
        <Container className="flex flex-col gap-12 py-8 md:gap-16 md:py-12">
          {sections.length > 0 ? (
            <BlockRenderer
              sections={sections}
              movies={movies}
              genres={genres}
            />
          ) : (
            <EmptyState
              title="No published films yet"
              description="Connect your Sanity dataset and publish films or run the seed script to populate Second Take."
            />
          )}
        </Container>
      </main>
    </div>
  );
}
