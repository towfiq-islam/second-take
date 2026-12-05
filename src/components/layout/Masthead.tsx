"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
import type { SiteSettings } from "@/types/cms";

interface MastheadProps {
  settings: SiteSettings;
}

export function Masthead({ settings }: MastheadProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 w-full border-b border-[#c9beb0] bg-[#f7f4ed]">
      <Container className="flex h-16 items-center justify-between md:h-[72px]">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center py-1.5 font-serif text-[26px] leading-[32px] tracking-[-0.65px] text-[#24211f] transition-colors hover:text-[#a33c32]"
        >
          {settings.siteName || "Second Take"}
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-2">
            {settings.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center px-2 py-3 text-[14px] font-medium leading-[20px] tracking-[0.1px] transition-colors hover:text-[#a33c32] ${
                      isActive
                        ? "text-[#a33c32] underline decoration-[#a33c32] decoration-1 underline-offset-4"
                        : "text-[#24211f]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
