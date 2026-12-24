interface DietaryMarkProps {
  isVeg: boolean;
  showLabel?: boolean;
}

export function DietaryMark({ isVeg, showLabel = false }: DietaryMarkProps) {
  const colorClass = isVeg ? 'border-[#6EBE7E] text-[#6EBE7E]' : 'border-[#E87A5D] text-[#E87A5D]';
  const dotClass = isVeg ? 'bg-[#6EBE7E]' : 'bg-[#E87A5D]';
  const label = isVeg ? 'Vegetarian' : 'Non-Veg';

  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border ${colorClass}`}
        aria-label={label}
        title={label}
      >
        <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      </span>
      {showLabel ? (
        <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${colorClass}`}>
          {label}
        </span>
      ) : null}
    </span>
  );
}
