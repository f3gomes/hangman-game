import { apiChampions } from "./api";

export interface Champion {
  id: string;
  name: string;
  title: string;
}

export const handleGetChampionsList = async (): Promise<Champion[]> => {
  const resp = await apiChampions.get("");

  return Object.values(
    resp.data.data as Record<string, Champion>
  ).map(({ id, name, title }) => ({ id, name, title }));
};
