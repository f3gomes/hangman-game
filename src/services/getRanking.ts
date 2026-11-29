import { apiRank } from "./api";

export interface RankingItem {
  nick: string;
  points: number;
}

export const getRanking = async (): Promise<RankingItem[]> => {
  const { data } = await apiRank.get<RankingItem[]>("/ranking");
  return [...data].sort((a, b) => b.points - a.points);
};

export const postScore = (nick: string, points: number) =>
  apiRank.post("/ranking/new", { nick, points }).catch((error) => {
    console.error("Erro ao salvar pontuação:", error);
  });
