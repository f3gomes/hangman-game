import { motion } from "motion/react";

import cn from "../functions/cn";

interface ChampionPortraitProps {
  src?: string;
  /** 0 → fully hidden, 1 → fully revealed. */
  progress: number;
  revealed: boolean;
  className?: string;
}

/** The champion's art sharpens and regains colour as the name is uncovered. */
export default function ChampionPortrait({
  src,
  progress,
  revealed,
  className,
}: ChampionPortraitProps) {
  const p = revealed ? 1 : progress * 0.8;
  const blur = (1 - p) * 22;
  const filter = `blur(${blur}px) grayscale(${1 - p}) brightness(${0.55 + p * 0.45})`;

  return (
    <div
      className={cn(
        "relative aspect-308/560 overflow-hidden rounded-xl border border-gold/40 bg-steel shadow-xl shadow-black/40",
        className
      )}
    >
      {src ? (
        <motion.img
          // New champion → new element, so it never inherits the previous
          // round's revealed (unblurred) state.
          key={src}
          src={src}
          // Start already at the target filter: animating in from "no filter"
          // would flash the sharp art and give the answer away.
          initial={false}
          alt={revealed ? "Arte do campeão" : "Arte do campeão, ainda desfocada"}
          draggable={false}
          className="size-full scale-110 object-cover select-none"
          animate={{ filter }}
          transition={{ duration: revealed ? 1.2 : 0.6, ease: "easeOut" }}
        />
      ) : (
        <div className="size-full animate-pulse bg-steel-2" />
      )}
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
    </div>
  );
}
