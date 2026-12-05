"use client";

import { ChevronDown } from "lucide-react";

export interface FilterSelectOption {
  label: string;
  value: string;
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  options: FilterSelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

export function FilterSelect({
  id,
  label,
  value,
  options,
  onChange,
  className = "",
}: FilterSelectProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`.trim()}>
      <label
        htmlFor={id}
        className="text-[13px] font-medium leading-[18px] tracking-[0.1px] text-[#554d46]"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-[44px] w-full cursor-pointer appearance-none rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] py-3 pl-4 pr-10 text-[14px] font-normal leading-[20px] text-[#24211f] transition-colors hover:border-[#554d46]"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-[18px] -translate-y-1/2 text-[#554d46]"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}
