import Link from "next/link";
import { FramedImage } from "@/components/shared/FramedImage";
import { StarRating } from "@/components/shared/StarRating";
import type { MovieSummary } from "@/types/cms";
import { formatFilmMetadata } from "@/utils/films";

interface FilmListRowProps {
  movie: MovieSummary;
}

export function FilmListRow({ movie }: FilmListRowProps) {
  const metadata = formatFilmMetadata(movie, { includeRuntime: false });

  return (
    <li className="border-t border-[#c9beb0] first:border-t-0">
      <Link
        href={`/films/${movie.slug}`}
        className="group flex min-h-[44px] items-center justify-between gap-4 rounded-[4px] py-4 transition-colors hover:bg-[#efeae0]/70 md:-mx-2 md:px-2"
      >
        <div className="flex min-w-0 items-center gap-4 md:gap-6">
          <div className="h-[44px] w-[64px] shrink-0 border border-[#c9beb0] md:h-[56px] md:w-[88px]">
            <FramedImage
              image={movie.stillImage}
              fallbackUrl={movie.stillImageUrl}
              alt={movie.stillImageAlt}
              width={176}
              height={112}
              sizes="88px"
              className="size-full"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="font-sans text-[18px] font-medium leading-[26px] text-[#24211f] transition-colors group-hover:text-[#a33c32] md:font-serif md:text-[26px] md:font-normal md:leading-[32px]">
              {movie.title}
            </h3>
            <p className="text-[14px] font-normal leading-[20px] text-[#554d46]">
              {metadata}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {movie.averageRating !== null ? (
            <>
              <StarRating
                rating={movie.averageRating}
                size={14}
                gap={4}
                className="md:hidden"
              />
              <StarRating
                rating={movie.averageRating}
                size={16}
                gap={4}
                className="hidden md:inline-flex"
              />
            </>
          ) : (
            <span className="text-[14px] font-normal leading-[20px] text-[#554d46]">
              Unrated
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}
