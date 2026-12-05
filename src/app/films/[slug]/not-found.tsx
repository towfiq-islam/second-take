import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Masthead } from "@/components/layout/Masthead";
import { getSiteSettings } from "@/lib/sanity/fetchers";

export default async function MovieNotFound() {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ed]">
      <Masthead settings={settings} />
      <main className="flex-1">
        <Container className="flex flex-col items-start gap-6 py-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.65px] text-[#a33c32]">
            404 · Film Not Found
          </p>
          <h1 className="font-serif text-[36px] leading-[42px] text-[#24211f] md:text-[52px] md:leading-[56px]">
            This screening could not be found
          </h1>
          <p className="max-w-[48ch] text-[16px] leading-[26px] text-[#554d46]">
            The film you requested may have been removed or unpublished in
            Sanity Studio.
          </p>
          <Link
            href="/films"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] px-4 py-3 text-[14px] font-medium leading-[20px] text-[#24211f] transition-colors hover:border-[#24211f]"
          >
            <ArrowLeft className="size-[15px]" aria-hidden="true" />
            <span>Back to films</span>
          </Link>
        </Container>
      </main>
    </div>
  );
}
