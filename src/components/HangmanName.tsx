import { AnimatePresence, motion } from "motion/react";

import cn from "../functions/cn";
import { isGuessable, normalizeChar } from "../functions/word";

interface HangmanNameProps {
  name: string;
  guessedLetters: string[];
  reveal: boolean;
}

export default function HangmanName({
  name,
  guessedLetters,
  reveal,
}: HangmanNameProps) {
  const words = name.split(" ");
  const letterCount = name.replace(/[^a-z]/gi, "").length;
  // Long names get smaller tiles so they fit on one or two lines.
  const size =
    letterCount > 10
      ? "w-6 text-2xl sm:w-9 sm:text-4xl"
      : "w-8 text-3xl sm:w-11 sm:text-5xl";

  return (
    <div
      className="flex flex-wrap justify-center gap-x-6 gap-y-3"
      aria-label="Nome do campeão"
    >
      {words.map((word, w) => (
        <div key={w} className="flex gap-1.5 sm:gap-2">
          {word.split("").map((char, i) => {
            if (!isGuessable(char)) {
              return (
                <span
                  key={i}
                  className={cn("font-display self-end pb-2 text-mist", size, "w-auto")}
                >
                  {char}
                </span>
              );
            }

            const found = guessedLetters.includes(normalizeChar(char));
            const shown = found || reveal;

            return (
              <span
                key={i}
                className={cn(
                  "font-display relative flex h-[1.5em] items-end justify-center border-b-[3px] pb-1 uppercase transition-colors",
                  size,
                  found ? "border-gold" : "border-line"
                )}
              >
                <AnimatePresence>
                  {shown && (
                    <motion.span
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className={found ? "text-ivory" : "text-miss"}
                    >
                      {char}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!shown && <span className="sr-only">letra oculta</span>}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
