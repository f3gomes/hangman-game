import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { handleGetSplash } from "../services/getSplash";
import { Champion, handleGetChampionsList } from "../services/getChampions";

export interface CurrentChampionProps extends Partial<Champion> {
  splash?: string;
}

interface ContextType {
  fetchList: () => Promise<void>;
  isLoading: boolean;
  loadError: boolean;
  currentChampion: CurrentChampionProps;
}

export const GlobalContext = createContext<ContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [currentChampion, setCurrentChampion] = useState<CurrentChampionProps>(
    {}
  );

  // The champion list never changes during a session: fetch it once.
  const listRef = useRef<Champion[]>([]);
  const lastIdRef = useRef<string | undefined>(undefined);

  const fetchList = useCallback(async () => {
    setIsLoading(true);
    setLoadError(false);

    try {
      if (listRef.current.length === 0) {
        listRef.current = await handleGetChampionsList();
      }

      const list = listRef.current;
      let pick = list[Math.floor(Math.random() * list.length)];
      // Avoid repeating the previous champion back to back.
      if (list.length > 1 && pick.id === lastIdRef.current) {
        pick = list[(list.indexOf(pick) + 1) % list.length];
      }
      lastIdRef.current = pick.id;

      const splash = await handleGetSplash(pick.id);
      setCurrentChampion({ ...pick, splash });
    } catch (error) {
      console.error(error);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  return (
    <GlobalContext.Provider
      value={{ fetchList, isLoading, loadError, currentChampion }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);

  if (!context) {
    throw new Error("useGlobalContext must be used inside the GlobalProvider");
  }

  return context;
};
