import { authorSchema } from "./author";
import { featuredEditorialBlockSchema } from "./blocks/featuredEditorialBlock";
import { filmDirectoryBlockSchema } from "./blocks/filmDirectoryBlock";
import { genreSchema } from "./genre";
import { movieSchema } from "./movie";
import { pageSchema } from "./page";
import { reviewSchema } from "./review";
import { siteSettingsSchema } from "./siteSettings";

export const schemaTypes = [
  // Documents
  pageSchema,
  movieSchema,
  reviewSchema,
  authorSchema,
  genreSchema,
  siteSettingsSchema,
  // Reusable content blocks
  featuredEditorialBlockSchema,
  filmDirectoryBlockSchema,
];
