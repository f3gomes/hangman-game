import cn from "../functions/cn";

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

interface KeyboardProps {
  disabled?: boolean;
  hits: string[];
  misses: string[];
  onGuess: (letter: string) => void;
}

export default function Keyboard({
  disabled = false,
  hits,
  misses,
  onGuess,
}: KeyboardProps) {
  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-1.5 sm:gap-2"
      aria-label="Teclado"
    >
      {ROWS.map((row) => (
        <div key={row} className="flex justify-center gap-1 sm:gap-2">
          {row.split("").map((key) => {
            const hit = hits.includes(key);
            const miss = misses.includes(key);

            return (
              <button
                key={key}
                type="button"
                onClick={() => onGuess(key)}
                disabled={disabled || hit || miss}
                aria-label={`Letra ${key.toUpperCase()}${hit ? ", certa" : miss ? ", errada" : ""}`}
                className={cn(
                  "font-display h-12 max-w-14 flex-1 rounded-lg text-xl uppercase transition duration-150 select-none sm:h-14 sm:text-2xl",
                  "border border-b-[3px]",
                  hit && "border-hit/60 bg-hit/20 text-hit",
                  miss && "border-transparent bg-night-2 text-mist/40 line-through",
                  !hit &&
                    !miss &&
                    "border-line bg-steel text-ivory enabled:hover:-translate-y-0.5 enabled:hover:border-gold/70 enabled:hover:bg-steel-2 enabled:active:translate-y-0 enabled:active:border-b",
                  disabled && !hit && !miss && "opacity-50"
                )}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
