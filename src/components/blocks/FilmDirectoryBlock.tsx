import { Suspense } from "react";
import { FilmDirectoryClient } from "@/components/blocks/FilmDirectoryClient";
import type { FilmDirectoryBlockData, Genre, MovieSummary } from "@/types/cms";

interface FilmDirectoryBlockProps {
  block: FilmDirectoryBlockData;
  movies: MovieSummary[];
  genres: Genre[];
}

export function FilmDirectoryBlock({
  block,
  movies,
  genres,
}: FilmDirectoryBlockProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full animate-pulse space-y-6">
          <div className="h-10 w-48 rounded-[4px] bg-[#efeae0]" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-[390px] rounded-[4px] border border-[#c9beb0] bg-[#fffcf6]"
              />
            ))}
          </div>
        </div>
      }
    >
      <FilmDirectoryClient block={block} movies={movies} genres={genres} />
    </Suspense>
  );
}
