function countDuplicateChar(text: string) {
  const counts: Record<string, number> = {};

  for (const char of text.toLowerCase()) {
    counts[char] = (counts[char] ?? 0) + 1;
  }

  return Object.values(counts).filter((count) => count > 1).length;
}

/** Same formula the ranking has always used, so old and new scores compare. */
export const calculatePoints = (
  win: boolean,
  championName: string,
  missCount: number
) => {
  if (!win) return -100;

  return (
    (championName.length - countDuplicateChar(championName) - missCount + 6) *
    10
  );
};
