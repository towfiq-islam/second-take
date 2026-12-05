import { formatRatingAriaLabel } from "@/utils/films";

interface StarRatingProps {
  rating: number;
  size?: 14 | 16 | 24;
  gap?: 2 | 4;
  tone?: "default" | "inverted";
  className?: string;
}

const STAR_PATH =
  "M8 1.5L9.94667 5.44667L14.3 6.08L11.1533 9.14667L11.8933 13.48L8 11.4333L4.10667 13.48L4.84667 9.14667L1.7 6.08L6.05333 5.44667L8 1.5Z";

export function StarRating({
  rating,
  size = 16,
  gap = 4,
  tone = "default",
  className = "",
}: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, rating));
  const emptyFill = tone === "inverted" ? "rgba(255, 252, 246, 0.22)" : "#E2DACD";
  const emptyStroke = tone === "inverted" ? "rgba(255, 252, 246, 0.45)" : "#C9BEB0";
  const activeFill = tone === "inverted" ? "#FFFCF6" : "#A33C32";
  const activeStroke = tone === "inverted" ? "#FFFCF6" : "#A33C32";

  return (
    <div
      role="img"
      aria-label={formatRatingAriaLabel(clamped)}
      className={`inline-flex shrink-0 items-center ${gap === 2 ? "gap-[2px]" : "gap-1"} ${className}`.trim()}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillFraction = Math.max(0, Math.min(1, clamped - index));
        const fillPercent = Math.round(fillFraction * 100);

        return (
          <span
            key={index}
            className="relative inline-block shrink-0"
            style={{ width: size, height: size }}
            aria-hidden="true"
          >
            {/* Empty star base */}
            <svg
              width={size}
              height={size}
              viewBox="0 0 16 16"
              fill="none"
              className="block size-full"
            >
              <path
                d={STAR_PATH}
                fill={emptyFill}
                stroke={emptyStroke}
                strokeWidth="0.833333"
                strokeLinejoin="round"
              />
            </svg>

            {/* Clipped filled star overlay supporting exact fractional scores */}
            {fillPercent > 0 && (
              <span
                className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <svg
                  width={size}
                  height={size}
                  viewBox="0 0 16 16"
                  fill="none"
                  className="block max-w-none"
                  style={{ width: size, height: size }}
                >
                  <path
                    d={STAR_PATH}
                    fill={activeFill}
                    stroke={activeStroke}
                    strokeWidth="0.833333"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
