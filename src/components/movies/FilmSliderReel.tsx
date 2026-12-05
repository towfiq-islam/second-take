"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FilmTicketCard } from "@/components/movies/FilmTicketCard";
import type { MovieSummary } from "@/types/cms";

interface FilmSliderReelProps {
  movies: MovieSummary[];
  highlightFeaturedCard?: boolean;
  enableAutoplay?: boolean;
  autoplayIntervalMs?: number;
}

export function FilmSliderReel({
  movies,
  highlightFeaturedCard = true,
  enableAutoplay = true,
  autoplayIntervalMs = 4500,
}: FilmSliderReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const total = movies.length;

  const safeIndex = total > 0 ? activeIndex % total : 0;

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setActiveIndex(wrapped);

      const container = trackRef.current;
      if (!container) return;
      const cardEl = container.children[wrapped] as HTMLElement | undefined;
      if (cardEl) {
        container.scrollTo({
          left: cardEl.offsetLeft,
          behavior: "smooth",
        });
      }
    },
    [total]
  );

  const handleNext = useCallback(() => {
    scrollToIndex(safeIndex + 1);
  }, [safeIndex, scrollToIndex]);

  const handlePrevious = useCallback(() => {
    scrollToIndex(safeIndex - 1);
  }, [safeIndex, scrollToIndex]);

  useEffect(() => {
    if (!enableAutoplay || isPaused || total <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollToIndex(safeIndex + 1);
    }, autoplayIntervalMs);

    return () => window.clearInterval(timer);
  }, [enableAutoplay, isPaused, total, autoplayIntervalMs, safeIndex, scrollToIndex]);

  const indicatorCount = Math.min(total, 6);
  const activeDot =
    indicatorCount > 0 ? safeIndex % indicatorCount : 0;

  return (
    <div
      className="flex w-full flex-col gap-4 border-y border-[#c9beb0] py-4 md:py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Desktop flanking arrows + horizontal reel */}
      <div className="flex w-full items-center gap-4">
        <button
          type="button"
          onClick={handlePrevious}
          aria-label="Previous film"
          className="hidden size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] text-[#24211f] transition-colors hover:border-[#24211f] md:inline-flex"
        >
          <ChevronLeft className="size-[18px]" aria-hidden="true" />
        </button>

        <div
          ref={trackRef}
          aria-roledescription="carousel"
          aria-label="Discover films reel"
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {movies.map((movie, index) => {
            const isHighlighted =
              highlightFeaturedCard &&
              (movie.featuredCard || (index === 0 && !movies.some((m) => m.featuredCard)));

            return (
              <div
                key={movie._id}
                className="w-[260px] shrink-0 snap-start md:w-[340px]"
              >
                <FilmTicketCard
                  movie={movie}
                  featured={isHighlighted}
                  compact
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next film"
          className="hidden size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] text-[#24211f] transition-colors hover:border-[#24211f] md:inline-flex"
        >
          <ChevronRight className="size-[18px]" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom controls & progress indicators */}
      <div className="flex w-full items-center justify-between md:px-[60px]">
        <div
          role="tablist"
          aria-label="Slide indicators"
          className="flex items-center gap-1"
        >
          {Array.from({ length: indicatorCount }, (_, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className="inline-flex h-6 cursor-pointer items-center px-0.5"
              >
                <span
                  className={`block h-1 rounded-[2px] transition-all duration-200 ${
                    isActive
                      ? "w-6 bg-[#a33c32]"
                      : "w-2 bg-[#c9beb0] hover:bg-[#554d46]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Mobile arrows paired opposite indicators */}
        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous film"
            className="inline-flex size-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] text-[#24211f] transition-colors hover:border-[#24211f]"
          >
            <ChevronLeft className="size-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next film"
            className="inline-flex size-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] text-[#24211f] transition-colors hover:border-[#24211f]"
          >
            <ChevronRight className="size-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
