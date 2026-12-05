"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { FilmListRow } from "@/components/movies/FilmListRow";
import { FilmPagination } from "@/components/movies/FilmPagination";
import { FilmSliderReel } from "@/components/movies/FilmSliderReel";
import { FilmTicketCard } from "@/components/movies/FilmTicketCard";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  FilterSelect,
  type FilterSelectOption,
} from "@/components/shared/FilterSelect";
import type {
  FilmDirectoryBlockData,
  FilmDisplayMode,
  FilmSortOption,
  Genre,
  MovieSummary,
} from "@/types/cms";
import { extractUniqueYears, filterAndSortMovies } from "@/utils/films";

interface FilmDirectoryClientProps {
  block: FilmDirectoryBlockData;
  movies: MovieSummary[];
  genres: Genre[];
}

const SORT_OPTIONS: FilterSelectOption[] = [
  { label: "Highest rated", value: "highest_rated" },
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Title (A–Z)", value: "title_asc" },
];

function parseSortOption(
  value: string | null,
  fallback: FilmSortOption
): FilmSortOption {
  if (
    value === "highest_rated" ||
    value === "newest" ||
    value === "oldest" ||
    value === "title_asc"
  ) {
    return value;
  }
  return fallback;
}

function parseDisplayMode(
  value: string | null,
  fallback: FilmDisplayMode
): FilmDisplayMode {
  if (value === "grid" || value === "slider" || value === "list") {
    return value;
  }
  return fallback;
}

export function FilmDirectoryClient({
  block,
  movies,
  genres,
}: FilmDirectoryClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const syncWithUrl = block.syncWithUrl !== false;
  const defaultSort: FilmSortOption = block.defaultSort || "highest_rated";
  const pageSize = block.itemsPerPage && block.itemsPerPage > 0 ? block.itemsPerPage : 6;

  // Local state fallback when syncWithUrl is false (e.g. secondary block on a page)
  const [localGenre, setLocalGenre] = useState("all");
  const [localYear, setLocalYear] = useState("all");
  const [localSort, setLocalSort] = useState<FilmSortOption>(defaultSort);
  const [localPage, setLocalPage] = useState(1);

  const selectedGenre = syncWithUrl
    ? searchParams.get("genre") || "all"
    : localGenre;
  const selectedYear = syncWithUrl
    ? searchParams.get("year") || "all"
    : localYear;
  const selectedSort = syncWithUrl
    ? parseSortOption(searchParams.get("sort"), defaultSort)
    : localSort;
  const requestedPage = syncWithUrl
    ? Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1)
    : localPage;

  // Optional URL view preview override when syncWithUrl is enabled; otherwise strictly CMS displayMode
  const displayMode: FilmDisplayMode = syncWithUrl
    ? parseDisplayMode(searchParams.get("view"), block.displayMode || "grid")
    : block.displayMode || "grid";

  const updateUrlParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (!val || val === "all" || (key === "page" && val === "1")) {
          next.delete(key);
        } else {
          next.set(key, val);
        }
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const handleGenreChange = (value: string) => {
    if (syncWithUrl) {
      updateUrlParams({ genre: value, page: "1" });
    } else {
      setLocalGenre(value);
      setLocalPage(1);
    }
  };

  const handleYearChange = (value: string) => {
    if (syncWithUrl) {
      updateUrlParams({ year: value, page: "1" });
    } else {
      setLocalYear(value);
      setLocalPage(1);
    }
  };

  const handleSortChange = (value: string) => {
    const nextSort = parseSortOption(value, defaultSort);
    if (syncWithUrl) {
      updateUrlParams({
        sort: nextSort === defaultSort ? null : nextSort,
        page: "1",
      });
    } else {
      setLocalSort(nextSort);
      setLocalPage(1);
    }
  };

  const handlePageChange = (page: number) => {
    if (syncWithUrl) {
      updateUrlParams({ page: String(page) });
    } else {
      setLocalPage(page);
    }
  };

  const handleResetFilters = () => {
    if (syncWithUrl) {
      updateUrlParams({ genre: null, year: null, sort: null, page: null });
    } else {
      setLocalGenre("all");
      setLocalYear("all");
      setLocalSort(defaultSort);
      setLocalPage(1);
    }
  };

  const genreOptions = useMemo<FilterSelectOption[]>(
    () => [
      { label: "All genres", value: "all" },
      ...genres.map((genre) => ({ label: genre.name, value: genre.slug })),
    ],
    [genres]
  );

  const yearOptions = useMemo<FilterSelectOption[]>(
    () => [
      { label: "All years", value: "all" },
      ...extractUniqueYears(movies).map((year) => ({
        label: String(year),
        value: String(year),
      })),
    ],
    [movies]
  );

  const filteredMovies = useMemo(
    () =>
      filterAndSortMovies(movies, {
        genreSlug: selectedGenre,
        year: selectedYear,
        sort: selectedSort,
      }),
    [movies, selectedGenre, selectedYear, selectedSort]
  );

  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / pageSize));
  const currentPage = Math.min(requestedPage, totalPages);

  const paginatedMovies = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMovies.slice(start, start + pageSize);
  }, [filteredMovies, currentPage, pageSize]);

  const heading = block.heading || "Discover films";
  const showFilters = block.showFilters !== false;
  const highlightFeatured = block.highlightFeaturedCard !== false;
  const hasActiveFilters =
    selectedGenre !== "all" || selectedYear !== "all" || selectedSort !== defaultSort;

  return (
    <section
      id={`directory-${block._key}`}
      aria-labelledby={`directory-heading-${block._key}`}
      className="flex w-full flex-col gap-6"
    >
      {/* Header + Filter Bar */}
      <div className="flex w-full flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <h2
            id={`directory-heading-${block._key}`}
            className="font-serif text-[28px] leading-[34px] text-[#24211f] md:text-[36px] md:leading-[42px]"
          >
            {heading}
          </h2>

          {displayMode === "slider" && (
            <>
              <p className="hidden text-[12px] font-medium leading-[16px] tracking-[0.2px] text-[#554d46] md:block">
                {block.sliderSubtitleDesktop ||
                  "Auto-looping reel · Hover to pause"}
              </p>
              <p className="text-[12px] font-medium leading-[16px] tracking-[0.2px] text-[#554d46] md:hidden">
                {block.sliderSubtitleMobile ||
                  "Auto-looping reel · Use arrows to step"}
              </p>
            </>
          )}
        </div>

        {showFilters && (
          <div className="grid w-full grid-cols-2 gap-2 md:flex md:w-auto md:items-end md:gap-4">
            <FilterSelect
              id={`genre-${block._key}`}
              label="Genre"
              value={selectedGenre}
              options={genreOptions}
              onChange={handleGenreChange}
              className="md:min-w-[160px]"
            />
            <FilterSelect
              id={`year-${block._key}`}
              label="Release year"
              value={selectedYear}
              options={yearOptions}
              onChange={handleYearChange}
              className="md:min-w-[160px]"
            />
            <FilterSelect
              id={`sort-${block._key}`}
              label="Sort"
              value={selectedSort}
              options={SORT_OPTIONS}
              onChange={handleSortChange}
              className="col-span-2 md:col-span-1 md:min-w-[160px]"
            />
          </div>
        )}
      </div>

      {/* Directory Content */}
      {filteredMovies.length === 0 ? (
        <EmptyState
          title="No matching films"
          description="No films match the selected genre and release year filters. Reset your filters to browse the full catalogue."
          actionLabel={hasActiveFilters ? "Reset filters" : undefined}
          onAction={hasActiveFilters ? handleResetFilters : undefined}
        />
      ) : displayMode === "grid" ? (
        <>
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedMovies.map((movie, index) => {
              const isHighlighted =
                highlightFeatured &&
                (movie.featuredCard ||
                  (currentPage === 1 &&
                    index === 0 &&
                    !paginatedMovies.some((m) => m.featuredCard)));
              return (
                <FilmTicketCard
                  key={movie._id}
                  movie={movie}
                  featured={isHighlighted}
                />
              );
            })}
          </div>

          <FilmPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredMovies.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
        </>
      ) : displayMode === "slider" ? (
        <FilmSliderReel
          key={`${selectedGenre}-${selectedYear}-${selectedSort}`}
          movies={filteredMovies}
          highlightFeaturedCard={highlightFeatured}
          enableAutoplay={block.enableAutoplay !== false}
          autoplayIntervalMs={block.autoplayIntervalMs || 4500}
        />
      ) : (
        <ul className="w-full border-y border-[#c9beb0]">
          {filteredMovies.map((movie) => (
            <FilmListRow key={movie._id} movie={movie} />
          ))}
        </ul>
      )}
    </section>
  );
}
