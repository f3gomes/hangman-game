import { useCallback, useEffect, useRef } from "react";

const SOUNDS = { victory: "/victory.mp3", defeat: "/defeat.mp3" } as const;
export type SoundName = keyof typeof SOUNDS;

/** Preloads the result sounds once and plays them unless muted. */
export function useSound(muted: boolean) {
  const audios = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  useEffect(() => {
    for (const [name, src] of Object.entries(SOUNDS)) {
      const audio = new Audio(src);
      audio.preload = "auto";
      audio.volume = 0.3;
      audios.current[name as SoundName] = audio;
    }
  }, []);

  return useCallback(
    (name: SoundName) => {
      if (muted) return;
      const audio = audios.current[name];
      if (!audio) return;
      audio.currentTime = 0;
      audio.play().catch(() => {
        /* autoplay blocked: ignore */
      });
    },
    [muted]
  );
}
