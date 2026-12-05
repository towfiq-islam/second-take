import Image from "next/image";
import { getOptimizedSanityImageUrl } from "@/lib/sanity/image";
import type { SanityImageAssetRef } from "@/types/cms";

interface FramedImageProps {
  image?: SanityImageAssetRef;
  fallbackUrl?: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function FramedImage({
  image,
  fallbackUrl,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
}: FramedImageProps) {
  const src =
    getOptimizedSanityImageUrl(image, { width, height }) || fallbackUrl || null;

  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#efeae0] text-[13px] text-[#554d46] ${className}`.trim()}
      >
        Still unavailable
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#efeae0] ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`.trim()}
      />
    </div>
  );
}
