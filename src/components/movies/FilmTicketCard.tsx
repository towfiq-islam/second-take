import Link from "next/link";
import { FramedImage } from "@/components/shared/FramedImage";
import { StarRating } from "@/components/shared/StarRating";
import type { MovieSummary } from "@/types/cms";
import { formatFilmMetadata } from "@/utils/films";

interface FilmTicketCardProps {
  movie: MovieSummary;
  featured?: boolean;
  compact?: boolean;
}

export function FilmTicketCard({
  movie,
  featured = false,
  compact = false,
}: FilmTicketCardProps) {
  const metadata = formatFilmMetadata(movie, {
    includeRuntime: featured && !compact,
  });

  if (featured) {
    return (
      <article className="w-full">
        <Link
          href={`/films/${movie.slug}`}
          className="group flex w-full flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5"
        >
          {/* Top ticket body (Crimson featured style) */}
          <div
            className={`ticket-top-clip flex w-full flex-col bg-[#a33c32] p-4 ${
              compact ? "gap-2 md:gap-4" : "gap-4"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 font-serif text-[26px] leading-[32px] text-[#fffcf6] transition-opacity group-hover:opacity-90">
                {movie.title}
              </h3>
              <div className="mt-2 shrink-0">
                {movie.averageRating !== null ? (
                  <StarRating
                    rating={movie.averageRating}
                    size={14}
                    gap={2}
                    tone="inverted"
                  />
                ) : (
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#fffcf6]/85">
                    Unrated
                  </span>
                )}
              </div>
            </div>

            <div className="w-full border border-[#fffcf6]/30 bg-[#640d0a]/20 p-[9px]">
              <FramedImage
                image={movie.stillImage}
                fallbackUrl={movie.stillImageUrl}
                alt={movie.stillImageAlt}
                width={720}
                height={540}
                sizes={
                  compact
                    ? "(max-width: 768px) 260px, 340px"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Bottom ticket stub (Crimson featured style) */}
          <div className="ticket-stub-clip flex w-full items-center justify-between bg-[#a33c32] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-[14px] font-normal leading-[20px] text-[#fffcf6]">
                {metadata}
              </span>
              <span className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#fffcf6] underline decoration-[#fffcf6] decoration-1 underline-offset-2">
                Read review
              </span>
            </div>

            <div
              className="flex flex-col gap-1 pr-1"
              aria-hidden="true"
            >
              <span className="size-1 rounded-full bg-[#fffcf6]/70" />
              <span className="size-1 rounded-full bg-[#fffcf6]/70" />
              <span className="size-1 rounded-full bg-[#fffcf6]/70" />
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="w-full">
      <Link
        href={`/films/${movie.slug}`}
        className="group flex w-full flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5"
      >
        {/* Top ticket body (Cream paper bordered style with crisp chamfer border) */}
        <div className="ticket-top-clip w-full bg-[#c9beb0] p-px transition-colors duration-200 group-hover:bg-[#a33c32]">
          <div
            className={`ticket-top-inner-clip flex w-full flex-col bg-[#fffcf6] p-4 ${
              compact ? "gap-2 md:gap-4" : "gap-4"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 font-serif text-[26px] leading-[32px] text-[#24211f] transition-colors group-hover:text-[#a33c32]">
                {movie.title}
              </h3>
              <div className="mt-2 shrink-0">
                {movie.averageRating !== null ? (
                  <StarRating
                    rating={movie.averageRating}
                    size={14}
                    gap={2}
                    tone="default"
                  />
                ) : (
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
                    Unrated
                  </span>
                )}
              </div>
            </div>

            <div className="w-full border border-[#c9beb0] bg-[#efeae0] p-[9px]">
              <FramedImage
                image={movie.stillImage}
                fallbackUrl={movie.stillImageUrl}
                alt={movie.stillImageAlt}
                width={720}
                height={540}
                sizes={
                  compact
                    ? "(max-width: 768px) 260px, 340px"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Bottom ticket stub (Cream paper bordered style) */}
        <div className="ticket-stub-clip w-full bg-[#c9beb0] p-px transition-colors duration-200 group-hover:bg-[#a33c32]">
          <div className="ticket-stub-inner-clip flex w-full items-center justify-between bg-[#fffcf6] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-[14px] font-normal leading-[20px] text-[#554d46]">
                {metadata}
              </span>
              <span className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#24211f] transition-colors group-hover:text-[#a33c32] group-hover:underline">
                View note
              </span>
            </div>

            <div
              className="flex flex-col gap-1 pr-1"
              aria-hidden="true"
            >
              <span className="size-1 rounded-full bg-[#c9beb0] transition-colors group-hover:bg-[#a33c32]/60" />
              <span className="size-1 rounded-full bg-[#c9beb0] transition-colors group-hover:bg-[#a33c32]/60" />
              <span className="size-1 rounded-full bg-[#c9beb0] transition-colors group-hover:bg-[#a33c32]/60" />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
