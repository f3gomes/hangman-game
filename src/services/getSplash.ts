const splashUrl = (championId: string) =>
  `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${championId}_0.jpg`;

/**
 * Preloads the champion's loading art and returns its URL (undefined on failure).
 *
 * The plain URL is used (not a blob: object URL) so every <img> that shows it —
 * the board and the result modal — can load it from the HTTP cache at any time.
 * A revoked blob URL would leave later <img> elements blank in some browsers.
 */
export const handleGetSplash = async (championId: string) => {
  const url = splashUrl(championId);

  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return url;
  } catch (err) {
    console.error(err);
    return undefined;
  }
};
