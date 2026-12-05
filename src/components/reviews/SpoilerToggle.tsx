"use client";

import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { useId, useState } from "react";

interface SpoilerToggleProps {
  spoilers: PortableTextBlock[];
}

export function SpoilerToggle({ spoilers }: SpoilerToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  if (!spoilers || spoilers.length === 0) {
    return null;
  }

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] px-4 py-3 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:border-[#24211f] hover:bg-[#f7f4ed] md:w-auto"
      >
        {isOpen ? "Hide spoilers" : "Show spoilers"}
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="w-full space-y-3 rounded-[4px] border border-[#c9beb0] border-l-2 border-l-[#a33c32] bg-[#f7f4ed] p-4 text-[15px] leading-[24px] text-[#24211f] md:p-5 md:text-[16px] md:leading-[26px]"
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.65px] text-[#a33c32]">
            Spoiler Notes
          </p>
          <div className="space-y-3">
            <PortableText value={spoilers} />
          </div>
        </div>
      )}
    </div>
  );
}
