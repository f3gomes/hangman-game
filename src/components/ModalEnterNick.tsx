import { FormEvent, useState } from "react";

import Modal from "./Modal";

interface ModalNickProps {
  open: boolean;
  currentNick: string;
  onSave: (nick: string) => void;
  /** Absent on the first visit: a nick is required to play. */
  onClose?: () => void;
}

export default function ModalEnterNick({
  open,
  currentNick,
  onSave,
  onClose,
}: ModalNickProps) {
  const [value, setValue] = useState(currentNick);
  const nick = value.trim();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (nick) onSave(nick);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={currentNick ? "Trocar nick" : "Bem-vindo, invocador"}
    >
      <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
        <p className="text-mist">
          Seu nick aparece no ranking junto com os pontos de cada partida.
        </p>

        <label className="block space-y-2">
          <span className="text-sm font-semibold">Nick</span>
          <input
            data-autofocus
            required
            maxLength={16}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ex.: Faker"
            className="block w-full rounded-lg border border-line bg-night-2 px-4 py-3 text-lg text-ivory placeholder:text-mist/60 focus:border-gold focus:outline-none"
          />
        </label>

        <button
          type="submit"
          disabled={!nick}
          className="w-full rounded-lg bg-gold px-4 py-3 font-bold text-night transition hover:bg-gold-soft disabled:opacity-40"
        >
          {currentNick ? "Salvar nick" : "Começar a jogar"}
        </button>
      </form>
    </Modal>
  );
}
