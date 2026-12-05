import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string } | string;
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const headerSecret =
    request.headers.get("x-sanity-webhook-secret") ||
    request.nextUrl.searchParams.get("secret");

  if (secret && headerSecret !== secret) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid webhook secret" },
      { status: 401 }
    );
  }

  let body: SanityWebhookPayload = {};
  try {
    body = (await request.json()) as SanityWebhookPayload;
  } catch {
    // Allow empty POST body to revalidate all content tags
  }

  const docType = body._type;
  const slugValue =
    typeof body.slug === "string" ? body.slug : body.slug?.current;

  const tagsToRevalidate = new Set<string>([
    "page",
    "movie",
    "review",
    "genre",
    "author",
    "siteSettings",
  ]);

  if (docType === "page" && slugValue) {
    tagsToRevalidate.add(`page:${slugValue}`);
  }
  if (docType === "movie" && slugValue) {
    tagsToRevalidate.add(`movie:${slugValue}`);
  }

  for (const tag of tagsToRevalidate) {
    revalidateTag(tag, "max");
  }

  revalidatePath("/");
  revalidatePath("/films");
  if (docType === "movie" && slugValue) {
    revalidatePath(`/films/${slugValue}`);
  }

  return NextResponse.json({
    revalidated: true,
    type: docType ?? "all",
    slug: slugValue ?? null,
    timestamp: new Date().toISOString(),
  });
}
