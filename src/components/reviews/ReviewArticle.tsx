import { PortableText } from "@portabletext/react";
import { SpoilerToggle } from "@/components/reviews/SpoilerToggle";
import { StarRating } from "@/components/shared/StarRating";
import type { Review } from "@/types/cms";

interface ReviewArticleProps {
  review: Review;
}

export function ReviewArticle({ review }: ReviewArticleProps) {
  const criteria = [
    { label: "Story", score: review.storyScore },
    { label: "Performances", score: review.performancesScore },
    { label: "Visuals", score: review.visualsScore },
  ];

  return (
    <article className="flex w-full flex-col gap-4 border-t border-[#c9beb0] pt-8 first:border-t-0 first:pt-0 md:gap-6">
      <header className="flex flex-col gap-1">
        <p className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#a33c32]">
          {review.author?.name || "Second Take Critic"}
        </p>
        <h3 className="font-serif text-[26px] leading-[32px] text-[#24211f]">
          {review.headline}
        </h3>
      </header>

      <dl
        aria-label="Criterion scores"
        className="flex w-full flex-col gap-2 border-y border-[#c9beb0] py-4 md:flex-row md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3"
      >
        {criteria.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <dt className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]">
              {item.label}
            </dt>
            <dd className="flex items-center">
              <StarRating rating={item.score} size={14} gap={4} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="max-w-[66ch] space-y-4 text-[15px] font-normal leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
        <PortableText value={review.body} />
      </div>

      {review.spoilers && review.spoilers.length > 0 && (
        <SpoilerToggle spoilers={review.spoilers} />
      )}
    </article>
  );
}
