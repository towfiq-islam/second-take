import { FeaturedEditorialBlock } from "@/components/blocks/FeaturedEditorialBlock";
import { FilmDirectoryBlock } from "@/components/blocks/FilmDirectoryBlock";
import type { Genre, MovieSummary, PageSectionBlock } from "@/types/cms";

interface BlockRendererProps {
  sections: PageSectionBlock[];
  movies: MovieSummary[];
  genres: Genre[];
}

export function BlockRenderer({
  sections,
  movies,
  genres,
}: BlockRendererProps) {
  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "featuredEditorialBlock":
            return (
              <FeaturedEditorialBlock key={section._key} block={section} />
            );
          case "filmDirectoryBlock":
            return (
              <FilmDirectoryBlock
                key={section._key}
                block={section}
                movies={movies}
                genres={genres}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
