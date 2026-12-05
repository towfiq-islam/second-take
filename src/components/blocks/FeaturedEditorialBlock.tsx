import Link from "next/link";
import { FramedImage } from "@/components/shared/FramedImage";
import { StarRating } from "@/components/shared/StarRating";
import type { FeaturedEditorialBlockData } from "@/types/cms";
import { formatFilmMetadata } from "@/utils/films";

interface FeaturedEditorialBlockProps {
  block: FeaturedEditorialBlockData;
}

export function FeaturedEditorialBlock({ block }: FeaturedEditorialBlockProps) {
  const movie = block.movie;
  if (!movie) return null;

  const kicker = block.kicker || "EDITOR’S PICK";
  const ctaLabel = block.ctaLabel || "Read reviews";
  const showRating = block.showRating !== false;
  const metadata = formatFilmMetadata(movie, { includeRuntime: true });

  return (
    <section
      aria-labelledby={`featured-${block._key}`}
      className="grid w-full grid-cols-1 gap-y-6 border-b border-[#c9beb0] pb-8 md:grid-cols-12 md:gap-x-12 md:gap-y-4 md:pb-12"
    >
      {/* Top-left group: Kicker + Title + Metadata/Stars */}
      <div className="flex flex-col items-start gap-2 md:col-span-5 md:col-start-1 md:row-start-1 md:gap-4 md:self-end">
        <p className="text-[13px] font-medium uppercase leading-[18px] tracking-[0.65px] text-[#a33c32]">
          {kicker}
        </p>

        <h1
          id={`featured-${block._key}`}
          className="font-serif text-[32px] leading-[36px] tracking-[-0.25px] text-[#24211f] md:text-[64px] md:leading-[68px] md:tracking-[-0.5px]"
        >
          {movie.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 md:gap-4">
          <p className="text-[14px] font-normal leading-[20px] text-[#554d46]">
            {metadata}
          </p>

          {showRating && (
            <>
              <span
                aria-hidden="true"
                className="text-[16px] leading-[24px] text-[#c9beb0]"
              >
                |
              </span>
              {movie.averageRating !== null ? (
                <StarRating rating={movie.averageRating} size={16} gap={4} />
              ) : (
                <span className="text-[14px] font-normal leading-[20px] text-[#554d46]">
                  Unrated
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right column (middle on mobile): 16:10 framed film still */}
      <figure className="w-full border border-[#c9beb0] bg-[#efeae0] p-px md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 md:self-center">
        <FramedImage
          image={movie.stillImage}
          fallbackUrl={movie.stillImageUrl}
          alt={movie.stillImageAlt}
          width={1248}
          height={780}
          sizes="(max-width: 768px) 100vw, 624px"
          priority
          className="aspect-[16/10] w-full"
        />
      </figure>

      {/* Bottom-left group: Synopsis + Primary CTA */}
      <div className="flex flex-col items-start gap-6 md:col-span-5 md:col-start-1 md:row-start-2 md:gap-6 md:self-start">
        <p className="max-w-[44ch] text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
          {movie.synopsis}
        </p>

        <Link
          href={`/films/${movie.slug}`}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-[#a33c32] bg-[#a33c32] px-6 py-3 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#fffcf6] transition-colors hover:border-[#892f26] hover:bg-[#892f26] md:w-auto"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
