import { useCallback, useState } from "react";

export function useLocalStorage(key: string, initial: string) {
  const [value, setValue] = useState(
    () => localStorage.getItem(key) ?? initial
  );

  const update = useCallback(
    (next: string) => {
      setValue(next);
      localStorage.setItem(key, next);
    },
    [key]
  );

  return [value, update] as const;
}
