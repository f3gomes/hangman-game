import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";

import Footer from "./components/Footer";
import Header from "./components/Header";
import Lives from "./components/Lives";
import Keyboard from "./components/Keyboard";
import Ranking from "./components/Ranking";
import ModalHelp from "./components/ModalHelp";
import ModalResult from "./components/ModalResult";
import HangmanName from "./components/HangmanName";
import HangmanDraw from "./components/HangmanDraw";
import ModalCredits from "./components/ModalCredits";
import ModalEnterNick from "./components/ModalEnterNick";
import ChampionPortrait from "./components/ChampionPortrait";

import { useSound } from "./hooks/useSound";
import { postScore } from "./services/getRanking";
import { useGlobalContext } from "./context/global";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { calculatePoints } from "./functions/calculatePoints";
import { lettersToGuess, MAX_MISSES } from "./functions/word";

type Panel = "help" | "ranking" | "credits" | "nick" | null;

const RESULT_DELAY_MS = 1100;

function App() {
  const { currentChampion, isLoading, loadError, fetchList } =
    useGlobalContext();

  const [nick, setNick] = useLocalStorage("nick", "");
  const [muted, setMuted] = useLocalStorage("muted", "false");
  const isMuted = muted === "true";
  const playSound = useSound(isMuted);

  const [panel, setPanel] = useState<Panel>(null);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [points, setPoints] = useState(0);
  const finishedRef = useRef(false);

  const name = isLoading ? "" : (currentChampion.name ?? "");
  const targets = useMemo(() => lettersToGuess(name), [name]);
  const hits = guessed.filter((l) => targets.includes(l));
  const misses = guessed.filter((l) => !targets.includes(l));

  const isWinner = targets.length > 0 && targets.every((l) => guessed.includes(l));
  const isLoser = misses.length >= MAX_MISSES;
  const isOver = isWinner || isLoser;
  const needsNick = !nick;
  const blocked = needsNick || panel !== null || showResult;

  const guess = useCallback(
    (letter: string) => {
      if (isOver || isLoading || !name) return;
      setGuessed((current) =>
        current.includes(letter) ? current : [...current, letter]
      );
    },
    [isOver, isLoading, name]
  );

  const newGame = useCallback(() => {
    setShowResult(false);
    setGuessed([]);
    setPoints(0);
    finishedRef.current = false;
    fetchList();
  }, [fetchList]);

  // End of round: score once, play feedback, then show the result.
  useEffect(() => {
    if (!isOver || finishedRef.current) return;
    finishedRef.current = true;

    const total = calculatePoints(isWinner, name, misses.length);
    setPoints(total);
    postScore(nick, total);
    playSound(isWinner ? "victory" : "defeat");

    if (isWinner && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#c9a35b", "#e2c88f", "#3bb8a8", "#ede6d3"],
      });
    }

    const timer = setTimeout(() => setShowResult(true), RESULT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isOver]);

  // Physical keyboard: letters guess, Enter starts the next round.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.target instanceof HTMLInputElement) return;

      if (e.key === "Enter" && isOver && !needsNick && panel === null) {
        e.preventDefault();
        newGame();
        return;
      }

      if (blocked) return;
      const key = e.key.toLowerCase();
      if (/^[a-z]$/.test(key)) guess(key);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [blocked, guess, isOver, needsNick, newGame, panel]);

  const saveNick = (value: string) => {
    const firstVisit = !nick;
    setNick(value);
    if (firstVisit) postScore(value, 0);
    setPanel(firstVisit ? "help" : null);
  };

  const closePanel = useCallback(() => setPanel(null), []);
  const progress = targets.length ? hits.length / targets.length : 0;

  return (
    <div className="flex min-h-svh flex-col">
      <Header
        muted={isMuted}
        onToggleSound={() => setMuted(isMuted ? "false" : "true")}
        onOpenHelp={() => setPanel("help")}
        onOpenRanking={() => setPanel("ranking")}
        onOpenCredits={() => setPanel("credits")}
      />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-between gap-6 px-3 py-4 sm:justify-center sm:gap-10 sm:px-6">
        {loadError ? (
          <div className="my-auto max-w-sm space-y-4 text-center">
            <p className="font-display text-2xl text-gold-soft">
              Os campeões não carregaram
            </p>
            <p className="text-mist">
              Verifique sua conexão com a internet e tente de novo.
            </p>
            <button
              type="button"
              onClick={newGame}
              className="rounded-lg bg-gold px-5 py-3 font-bold text-night transition hover:bg-gold-soft"
            >
              Tentar de novo
            </button>
          </div>
        ) : (
          <>
            <section
              aria-label="Tabuleiro"
              className="flex items-center justify-center gap-4 sm:gap-10"
            >
              <HangmanDraw
                misses={misses.length}
                className="h-40 w-auto xs:h-48 tall:h-60 sm:h-64"
              />
              <ChampionPortrait
                src={isLoading ? undefined : currentChampion.splash}
                progress={progress}
                revealed={isOver}
                className="h-40 xs:h-48 tall:h-60 sm:h-64"
              />
            </section>

            <section className="flex w-full flex-col items-center gap-5">
              {isLoading || !name ? (
                <div className="flex gap-2" aria-label="Carregando campeão">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className="h-12 w-8 animate-pulse rounded-md bg-steel sm:w-11" />
                  ))}
                </div>
              ) : (
                <HangmanName name={name} guessedLetters={guessed} reveal={isLoser} />
              )}
              <Lives misses={misses.length} />
            </section>

            <Keyboard
              hits={hits}
              misses={misses}
              disabled={isOver || isLoading}
              onGuess={guess}
            />

            {isOver && !showResult && (
              <p className="sr-only" role="status">
                {isWinner ? "Você acertou!" : `Era ${name}.`}
              </p>
            )}
          </>
        )}
      </main>

      <Footer />

      <ModalEnterNick
        open={needsNick || panel === "nick"}
        currentNick={nick}
        onSave={saveNick}
        onClose={needsNick ? undefined : closePanel}
      />
      <ModalHelp open={panel === "help"} onClose={closePanel} />
      <ModalCredits open={panel === "credits"} onClose={closePanel} />
      <Ranking
        open={panel === "ranking" && !needsNick}
        playerName={nick}
        onClose={closePanel}
        onChangeNick={() => setPanel("nick")}
      />
      <ModalResult
        open={showResult && panel === null}
        isWinner={isWinner}
        points={points}
        misses={misses.length}
        champion={currentChampion}
        onPlayAgain={newGame}
        onOpenRanking={() => setPanel("ranking")}
      />
    </div>
  );
}

export default App;
