import axios from "axios";

const previousUrls: string[] = [];

/** Fetches the champion's loading art as an object URL (undefined on failure). */
export const handleGetSplash = async (championId: string) => {
  try {
    const resp = await axios.get<Blob>(
      `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${championId}_0.jpg`,
      { responseType: "blob" }
    );

    // Free the previous round's image.
    while (previousUrls.length) URL.revokeObjectURL(previousUrls.pop()!);

    const url = URL.createObjectURL(resp.data);
    previousUrls.push(url);
    return url;
  } catch (err) {
    console.error(err);
    return undefined;
  }
};
