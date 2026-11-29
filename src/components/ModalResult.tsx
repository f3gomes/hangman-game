import Modal from "./Modal";
import ChampionPortrait from "./ChampionPortrait";
import { CurrentChampionProps } from "../context/global";

interface ModalResultProps {
  open: boolean;
  isWinner: boolean;
  points: number;
  misses: number;
  champion: CurrentChampionProps;
  onPlayAgain: () => void;
  onOpenRanking: () => void;
}

const capitalize = (text = "") => text.charAt(0).toUpperCase() + text.slice(1);

export default function ModalResult({
  open,
  isWinner,
  points,
  misses,
  champion,
  onPlayAgain,
  onOpenRanking,
}: ModalResultProps) {
  return (
    <Modal open={open} title={isWinner ? "Vitória" : "Derrota"}>
      <div className="flex gap-5">
        <ChampionPortrait
          src={champion.splash}
          progress={1}
          revealed
          className="w-28 shrink-0 sm:w-36"
        />

        <div className="flex min-w-0 flex-col justify-center gap-1">
          <p className="font-display text-3xl leading-tight sm:text-4xl">
            {champion.name}
          </p>
          <p className="text-mist">{capitalize(champion.title)}</p>

          <p
            className={`mt-4 font-display text-4xl ${isWinner ? "text-hit" : "text-miss"}`}
          >
            {points > 0 ? `+${points}` : points}
            <span className="ml-2 font-sans text-sm text-mist">pontos</span>
          </p>
          <p className="text-sm text-mist">
            {misses === 0
              ? "Sem nenhum erro."
              : misses === 1
                ? "1 erro na partida."
                : `${misses} erros na partida.`}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
        <button
          type="button"
          data-autofocus
          onClick={onPlayAgain}
          className="flex-1 rounded-lg bg-gold px-4 py-3 font-bold text-night transition hover:bg-gold-soft"
        >
          Jogar de novo
        </button>
        <button
          type="button"
          onClick={onOpenRanking}
          className="flex-1 rounded-lg border border-line px-4 py-3 font-semibold transition hover:border-gold/60 hover:bg-steel-2"
        >
          Ver ranking
        </button>
      </div>
      <p className="mt-3 hidden text-center text-xs text-mist sm:block">
        Ou aperte Enter para a próxima partida.
      </p>
    </Modal>
  );
}
