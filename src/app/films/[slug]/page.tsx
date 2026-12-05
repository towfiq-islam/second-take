import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Masthead } from "@/components/layout/Masthead";
import { ReviewsPanel } from "@/components/reviews/ReviewsPanel";
import { FramedImage } from "@/components/shared/FramedImage";
import {
  getAllMovieSlugs,
  getMovieBySlug,
  getSiteSettings,
} from "@/lib/sanity/fetchers";
import { getOptimizedSanityImageUrl } from "@/lib/sanity/image";
import { formatFilmMetadata } from "@/utils/films";

interface MovieDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllMovieSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: MovieDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const movie = await getMovieBySlug(slug);

  if (!movie) {
    return {
      title: "Film Not Found",
    };
  }

  const metadataLine = formatFilmMetadata(movie, { includeRuntime: true });
  const ogImageUrl = getOptimizedSanityImageUrl(movie.stillImage, {
    width: 1200,
    height: 750,
  });

  return {
    title: movie.title,
    description: `${metadataLine} — ${movie.synopsis}`,
    openGraph: {
      title: `${movie.title} | Second Take`,
      description: movie.synopsis,
      ...(ogImageUrl
        ? { images: [{ url: ogImageUrl, alt: movie.stillImageAlt }] }
        : {}),
    },
  };
}

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { slug } = await params;
  const [settings, movie] = await Promise.all([
    getSiteSettings(),
    getMovieBySlug(slug),
  ]);

  if (!movie) {
    notFound();
  }

  const metadataLine = formatFilmMetadata(movie, { includeRuntime: true });

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ed]">
      <Masthead settings={settings} />

      <main className="flex-1">
        <Container className="flex flex-col gap-8 py-8 md:gap-12 md:py-12">
          {/* Back link */}
          <div>
            <Link
              href="/films"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] px-4 py-3 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:border-[#24211f]"
            >
              <ArrowLeft className="size-[15px]" aria-hidden="true" />
              <span>Back to films</span>
            </Link>
          </div>

          {/* Movie Header & Still (Exact desktop 5/7 split + mobile stacked order) */}
          <section
            aria-labelledby="movie-title"
            className="grid w-full grid-cols-1 gap-y-4 md:grid-cols-12 md:gap-x-12 md:gap-y-4"
          >
            <div className="flex flex-col gap-4 md:col-span-5 md:col-start-1 md:row-start-1 md:self-start">
              <h1
                id="movie-title"
                className="font-serif text-[32px] leading-[36px] tracking-[-0.25px] text-[#24211f] md:text-[64px] md:leading-[68px] md:tracking-[-0.5px]"
              >
                {movie.title}
              </h1>
              <p className="text-[14px] font-normal leading-[20px] text-[#554d46]">
                {metadataLine}
              </p>
            </div>

            <figure className="w-full border border-[#c9beb0] bg-[#efeae0] p-px md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1 md:self-start">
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

            <div className="md:col-span-5 md:col-start-1 md:row-start-2 md:self-start">
              <p className="max-w-[44ch] text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
                {movie.synopsis}
              </p>
            </div>
          </section>

          {/* Reviews Panel */}
          <ReviewsPanel
            averageRating={movie.averageRating}
            reviewCount={movie.reviewCount}
            reviews={movie.reviews}
          />
        </Container>
      </main>
    </div>
  );
}
