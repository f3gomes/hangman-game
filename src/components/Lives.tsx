import cn from "../functions/cn";
import { MAX_MISSES } from "../functions/word";

export default function Lives({ misses }: { misses: number }) {
  const left = MAX_MISSES - misses;

  return (
    <div className="flex items-center gap-3 text-sm text-mist">
      <div className="flex gap-1.5" aria-hidden>
        {Array.from({ length: MAX_MISSES }, (_, i) => (
          <span
            key={i}
            className={cn(
              "size-2.5 rotate-45 rounded-[2px] transition-all duration-300",
              i < left ? "bg-gold" : "scale-75 bg-line"
            )}
          />
        ))}
      </div>
      <span aria-live="polite">
        {left === 1 ? "1 tentativa restante" : `${left} tentativas restantes`}
      </span>
    </div>
  );
}
