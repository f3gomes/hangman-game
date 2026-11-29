import Modal from "./Modal";
import { MAX_MISSES } from "../functions/word";

interface ModalHelpProps {
  open: boolean;
  onClose: () => void;
}

const Tile = ({ letter, miss }: { letter?: string; miss?: boolean }) => (
  <span
    className={`font-display flex h-9 w-7 items-end justify-center border-b-[3px] pb-0.5 text-2xl uppercase ${
      letter ? "border-gold" : "border-line"
    } ${miss ? "text-miss" : ""}`}
  >
    {letter}
  </span>
);

export default function ModalHelp({ open, onClose }: ModalHelpProps) {
  return (
    <Modal open={open} onClose={onClose} title="Como jogar">
      <div className="space-y-6 leading-relaxed">
        <p>
          Descubra o campeão de League of Legends letra por letra. A arte dele
          fica mais nítida a cada acerto.
        </p>

        <div className="flex justify-center gap-1.5 rounded-xl bg-night-2 py-4">
          <Tile letter="a" />
          <Tile />
          <Tile letter="a" />
          <Tile />
          <Tile />
        </div>

        <ul className="space-y-3 text-mist">
          <li>
            <strong className="text-ivory">Clique numa tecla</strong> ou use o
            teclado do computador. Espaços e sinais como ' e . já vêm revelados.
          </li>
          <li>
            <strong className="text-ivory">Cada erro desenha uma parte</strong>{" "}
            do boneco. Com {MAX_MISSES} erros, a partida acaba.
          </li>
          <li>
            <strong className="text-hit">Acertou?</strong> Você ganha pontos
            pelas letras do nome, e cada erro tira 10.
          </li>
          <li>
            <strong className="text-miss">Errou?</strong> Você perde 100 pontos.
          </li>
          <li>
            Ao fim da partida, aperte <kbd className="rounded border border-line bg-night-2 px-1.5 py-0.5 text-xs text-ivory">Enter</kbd> para jogar de novo.
          </li>
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-lg bg-gold px-4 py-3 font-bold text-night transition hover:bg-gold-soft"
        >
          Entendi
        </button>
      </div>
    </Modal>
  );
}
