import { ReviewArticle } from "@/components/reviews/ReviewArticle";
import { StarRating } from "@/components/shared/StarRating";
import type { Review } from "@/types/cms";

interface ReviewsPanelProps {
  averageRating: number | null;
  reviewCount: number;
  reviews: Review[];
}

export function ReviewsPanel({
  averageRating,
  reviewCount,
  reviews,
}: ReviewsPanelProps) {
  const countLabel =
    reviewCount === 0
      ? "No scored reviews yet"
      : `Based on ${reviewCount} scored ${reviewCount === 1 ? "review" : "reviews"}`;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="w-full rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-6 md:p-12"
    >
      <div className="border-b border-[#c9beb0] pb-4 md:pb-6">
        <h2
          id="reviews-heading"
          className="font-serif text-[28px] leading-[34px] text-[#24211f] md:text-[36px] md:leading-[42px]"
        >
          Reviews
        </h2>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-12 md:gap-12 md:pt-8">
        {/* Aggregate Rating Column */}
        <div className="flex flex-col gap-2 border-b border-[#c9beb0] py-6 md:col-span-4 md:self-start md:border-b-0 md:border-r md:py-0 md:pr-6">
          {averageRating !== null ? (
            <StarRating rating={averageRating} size={24} gap={4} />
          ) : (
            <p className="font-serif text-[26px] leading-[32px] text-[#554d46]">
              Unrated
            </p>
          )}
          <p className="text-[14px] font-normal leading-[20px] text-[#554d46]">
            {countLabel}
          </p>
        </div>

        {/* Published Reviews Column */}
        <div className="flex flex-col gap-8 pt-6 md:col-span-8 md:pt-0">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <ReviewArticle key={review._id} review={review} />
            ))
          ) : (
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-[26px] leading-[32px] text-[#24211f]">
                Awaiting first take
              </h3>
              <p className="max-w-[54ch] text-[15px] leading-[24px] text-[#554d46] md:text-[17px] md:leading-[27px]">
                Our critics have not yet published a scored review for this
                film. Check back soon or publish a review in Sanity Studio to
                see it appear here immediately.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
