import { motion } from "motion/react";

// Drawn in a 200×240 box; each miss adds the next part.
type Part =
  | { kind: "circle"; cx: number; cy: number; r: number }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number };

const PARTS: Part[] = [
  { kind: "circle", cx: 140, cy: 68, r: 18 },
  { kind: "line", x1: 140, y1: 86, x2: 140, y2: 146 },
  { kind: "line", x1: 140, y1: 100, x2: 116, y2: 124 },
  { kind: "line", x1: 140, y1: 100, x2: 164, y2: 124 },
  { kind: "line", x1: 140, y1: 146, x2: 120, y2: 182 },
  { kind: "line", x1: 140, y1: 146, x2: 160, y2: 182 },
];

interface HangmanDrawProps {
  misses: number;
  className?: string;
}

export default function HangmanDraw({ misses, className }: HangmanDrawProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label={`Forca: ${misses} de ${PARTS.length} erros`}
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Gallows */}
      <g className="stroke-line" strokeWidth="6">
        <line x1="20" y1="226" x2="110" y2="226" />
        <line x1="56" y1="226" x2="56" y2="18" />
        <line x1="56" y1="18" x2="140" y2="18" />
        <line x1="56" y1="52" x2="90" y2="18" />
      </g>
      <line
        x1="140"
        y1="18"
        x2="140"
        y2="50"
        className="stroke-gold"
        strokeWidth="3"
      />

      {/* Body parts */}
      <g strokeWidth="6">
        {PARTS.slice(0, misses).map(({ kind, ...attrs }, i) => {
          const props = {
            initial: { pathLength: 0, opacity: 0 },
            animate: { pathLength: 1, opacity: 1 },
            transition: { duration: 0.35, ease: "easeOut" as const },
            className: i === misses - 1 ? "stroke-miss" : "stroke-ivory",
            style: { transition: "stroke 400ms" },
          };
          return kind === "circle" ? (
            <motion.circle key={i} {...props} {...attrs} />
          ) : (
            <motion.line key={i} {...props} {...attrs} />
          );
        })}
      </g>
    </svg>
  );
}
