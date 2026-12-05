interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-start gap-3 rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-6 md:p-8">
      <h3 className="font-serif text-[26px] leading-[32px] text-[#24211f]">
        {title}
      </h3>
      <p className="max-w-[54ch] text-[15px] leading-[24px] text-[#554d46]">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#f7f4ed] px-4 py-2.5 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:border-[#24211f]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
