export const MAX_MISSES = 6;

/** Lowercase and strip accents so "É" matches the "e" key. */
export const normalizeChar = (char: string) =>
  char.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Only a–z must be guessed; spaces, apostrophes, dots and "&" are revealed. */
export const isGuessable = (char: string) => /^[a-z]$/.test(normalizeChar(char));

export const lettersToGuess = (name: string) =>
  Array.from(new Set(name.split("").filter(isGuessable).map(normalizeChar)));
