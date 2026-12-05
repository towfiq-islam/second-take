import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ed]">
      <header className="border-b border-[#c9beb0] bg-[#f7f4ed]">
        <Container className="flex h-16 items-center justify-between md:h-[72px]">
          <Link
            href="/"
            className="font-serif text-[26px] leading-[32px] tracking-[-0.65px] text-[#24211f]"
          >
            Second Take
          </Link>
        </Container>
      </header>
      <main className="flex-1">
        <Container className="flex flex-col items-start gap-6 py-16">
          <p className="text-[13px] font-medium uppercase tracking-[0.65px] text-[#a33c32]">
            404 · Page Not Found
          </p>
          <h1 className="font-serif text-[40px] leading-[44px] text-[#24211f]">
            Nothing on this reel
          </h1>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#a33c32] bg-[#a33c32] px-6 py-3 text-[14px] font-medium text-[#fffcf6] transition-colors hover:bg-[#892f26]"
          >
            Return home
          </Link>
        </Container>
      </main>
    </div>
  );
}
