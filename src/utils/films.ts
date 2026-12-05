import type {
  FilmSortOption,
  MovieSummary,
  ReviewScoreTuple,
} from "@/types/cms";

export function computeReviewAverage(scores: ReviewScoreTuple): number {
  const valid = [
    scores.storyScore,
    scores.performancesScore,
    scores.visualsScore,
  ].filter((n) => typeof n === "number" && Number.isFinite(n));
  if (valid.length === 0) return 0;
  const avg = valid.reduce((sum, n) => sum + n, 0) / valid.length;
  return Math.round(avg * 100) / 100;
}

export function computeMovieAggregateRating(
  reviewScores?: ReviewScoreTuple[]
): { averageRating: number | null; reviewCount: number } {
  if (!reviewScores || reviewScores.length === 0) {
    return { averageRating: null, reviewCount: 0 };
  }
  const totals = reviewScores
    .map(computeReviewAverage)
    .filter((score) => score > 0);
  if (totals.length === 0) {
    return { averageRating: null, reviewCount: 0 };
  }
  const avg = totals.reduce((sum, n) => sum + n, 0) / totals.length;
  return {
    averageRating: Math.round(avg * 100) / 100,
    reviewCount: totals.length,
  };
}

export function formatFilmMetadata(
  movie: Pick<MovieSummary, "releaseYear" | "genres" | "runtime">,
  options?: { includeRuntime?: boolean }
): string {
  const primaryGenre = movie.genres[0]?.name;
  const parts: string[] = [String(movie.releaseYear)];
  if (primaryGenre) {
    parts.push(primaryGenre);
  }
  if (options?.includeRuntime && movie.runtime) {
    parts.push(`${movie.runtime} min`);
  }
  return parts.join(" · ");
}

export function formatRatingAriaLabel(rating: number | null): string {
  if (rating === null) {
    return "Unrated";
  }
  const formatted = Number.isInteger(rating)
    ? String(rating)
    : Number(rating.toFixed(2)).toString();
  return `Rated ${formatted} out of 5 stars`;
}

export function filterAndSortMovies(
  movies: MovieSummary[],
  params: {
    genreSlug: string;
    year: string;
    sort: FilmSortOption;
  }
): MovieSummary[] {
  const filtered = movies.filter((movie) => {
    const matchesGenre =
      !params.genreSlug ||
      params.genreSlug === "all" ||
      movie.genres.some((g) => g.slug === params.genreSlug);

    const matchesYear =
      !params.year ||
      params.year === "all" ||
      String(movie.releaseYear) === params.year;

    return matchesGenre && matchesYear;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (params.sort) {
      case "newest":
        if (b.releaseYear !== a.releaseYear) {
          return b.releaseYear - a.releaseYear;
        }
        return (b.averageRating ?? -1) - (a.averageRating ?? -1);
      case "oldest":
        if (a.releaseYear !== b.releaseYear) {
          return a.releaseYear - b.releaseYear;
        }
        return a.title.localeCompare(b.title);
      case "title_asc":
        return a.title.localeCompare(b.title);
      case "highest_rated":
      default: {
        const ratingA = a.averageRating ?? -1;
        const ratingB = b.averageRating ?? -1;
        if (ratingB !== ratingA) {
          return ratingB - ratingA;
        }
        if (b.releaseYear !== a.releaseYear) {
          return b.releaseYear - a.releaseYear;
        }
        return a.title.localeCompare(b.title);
      }
    }
  });

  return sorted;
}

export function extractUniqueYears(movies: MovieSummary[]): number[] {
  const years = new Set<number>();
  for (const movie of movies) {
    if (movie.releaseYear) {
      years.add(movie.releaseYear);
    }
  }
  return Array.from(years).sort((a, b) => b - a);
}
