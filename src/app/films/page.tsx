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
import type { PageSectionBlock } from "@/types/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    getPageBySlug("films"),
    getSiteSettings(),
  ]);

  return {
    title: page?.seo?.metaTitle || `Films — ${settings.siteName}`,
    description:
      page?.seo?.metaDescription ||
      "Browse every reviewed film on Second Take by genre, release year, and critic score.",
  };
}

export default async function FilmsPage() {
  const [settings, page, movies, genres] = await Promise.all([
    getSiteSettings(),
    getPageBySlug("films"),
    getAllMovies(),
    getAllGenres(),
  ]);

  const sections: PageSectionBlock[] =
    page && page.sections.length > 0
      ? page.sections
      : movies.length > 0
        ? [
            {
              _key: "films-slider",
              _type: "filmDirectoryBlock",
              heading: "Featured reel",
              displayMode: "slider",
              sliderSubtitleDesktop: "Auto-looping reel · Hover to pause",
              sliderSubtitleMobile: "Auto-looping reel · Use arrows to step",
              defaultSort: "highest_rated",
              showFilters: false,
              highlightFeaturedCard: true,
              enableAutoplay: true,
              autoplayIntervalMs: 4500,
              syncWithUrl: false,
            },
            {
              _key: "films-list",
              _type: "filmDirectoryBlock",
              heading: "Discover films",
              displayMode: "list",
              defaultSort: "highest_rated",
              showFilters: true,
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
              title="Film directory is empty"
              description="Publish films in Sanity Studio to populate the Second Take directory."
            />
          )}
        </Container>
      </main>
    </div>
  );
}
