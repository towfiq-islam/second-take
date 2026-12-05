import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { sanityDataset, sanityProjectId } from "@sanity-config/env";

const builder = createImageUrlBuilder({
  projectId: sanityProjectId,
  dataset: sanityDataset,
});

export function urlForImage(source: SanityImageSource) {
  return builder.image(source).auto("format").fit("crop");
}

export function getOptimizedSanityImageUrl(
  source: SanityImageSource | undefined,
  options: { width: number; height?: number; quality?: number }
): string | null {
  if (!source) return null;
  let chain = builder
    .image(source)
    .width(options.width)
    .auto("format")
    .quality(options.quality ?? 85);
  if (options.height) {
    chain = chain.height(options.height).fit("crop");
  }
  return chain.url();
}
