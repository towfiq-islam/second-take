"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

interface FilmPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function FilmPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: FilmPaginationProps) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <nav
      aria-label="Film directory pagination"
      className="flex w-full flex-col gap-4 border-t border-[#c9beb0] pt-4 md:flex-row md:items-center md:justify-between md:pt-6"
    >
      <p className="text-[14px] font-normal leading-[20px] text-[#554d46]">
        Showing {startItem}–{endItem} of {totalItems}{" "}
        {totalItems === 1 ? "film" : "films"}
      </p>

      {totalPages > 1 && (
        <div className="flex w-full items-center justify-between gap-1 md:w-auto md:justify-end">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#c9beb0] px-3 text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors md:px-4 ${
              isFirst
                ? "cursor-not-allowed bg-[#efeae0] text-[#554d46]"
                : "cursor-pointer bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]"
            }`}
          >
            <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">Previous</span>
          </button>

          <div className="flex items-center gap-1">
            {pages.map((page) => {
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  aria-label={`Page ${page}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[4px] border px-3 text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors ${
                    isActive
                      ? "border-[#a33c32] bg-[#a33c32] text-[#fffcf6]"
                      : "border-[#c9beb0] bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={isLast}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#c9beb0] px-3 text-[13px] font-medium leading-[18px] tracking-[0.1px] transition-colors md:px-4 ${
              isLast
                ? "cursor-not-allowed bg-[#efeae0] text-[#554d46]"
                : "cursor-pointer bg-[#fffcf6] text-[#24211f] hover:border-[#24211f]"
            }`}
          >
            <span className="hidden md:inline">Next</span>
            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
    </nav>
  );
}
