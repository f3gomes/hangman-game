import { useCallback, useEffect, useState } from "react";
import { FiEdit2 } from "react-icons/fi";

import Modal from "./Modal";
import cn from "../functions/cn";
import bronze from "../assets/bronze.png";
import diamond from "../assets/diamond.png";
import challenger from "../assets/challenger.png";
import { getRanking, RankingItem } from "../services/getRanking";

interface RankingProps {
  open: boolean;
  playerName: string;
  onClose: () => void;
  onChangeNick: () => void;
}

const emblem = (index: number) =>
  index === 0 ? challenger : index === 1 ? diamond : bronze;

export default function Ranking({
  open,
  playerName,
  onClose,
  onChangeNick,
}: RankingProps) {
  const [rows, setRows] = useState<RankingItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      setRows(await getRanking());
      setStatus("ready");
    } catch (error) {
      console.error("Erro ao carregar ranking:", error);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  const position = rows.findIndex((row) => row.nick === playerName);
  const me = position >= 0 ? rows[position] : undefined;

  return (
    <Modal open={open} onClose={onClose} title="Ranking" variant="side">
      <div className="mb-6 flex items-center gap-4 rounded-xl border border-gold/30 bg-night-2 p-4">
        <div className="font-display grid size-12 shrink-0 place-items-center rounded-full bg-gold text-2xl text-night">
          {playerName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{playerName}</p>
          <p className="text-sm text-mist">
            {status !== "ready"
              ? "—"
              : me
                ? `${me.points} pontos · ${position + 1}º lugar`
                : "Ainda sem pontos"}
          </p>
        </div>
        <button
          type="button"
          onClick={onChangeNick}
          aria-label="Trocar nick"
          className="grid size-9 place-items-center rounded-full text-mist transition hover:bg-steel-2 hover:text-ivory"
        >
          <FiEdit2 />
        </button>
      </div>

      {status === "loading" && (
        <ul className="space-y-2" aria-label="Carregando ranking">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="h-12 animate-pulse rounded-lg bg-steel-2/60" />
          ))}
        </ul>
      )}

      {status === "error" && (
        <div className="space-y-4 rounded-xl border border-miss/40 p-4 text-center">
          <p>Não foi possível carregar o ranking. Verifique a conexão e tente de novo.</p>
          <button
            type="button"
            onClick={load}
            className="rounded-lg border border-line px-4 py-2 font-semibold transition hover:border-gold/60"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {status === "ready" && rows.length === 0 && (
        <p className="text-center text-mist">
          Ninguém pontuou ainda. Ganhe uma partida para abrir o ranking.
        </p>
      )}

      {status === "ready" && rows.length > 0 && (
        <ol className="space-y-1">
          {rows.slice(0, 10).map((row, index) => (
            <li
              key={`${row.nick}-${index}`}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2",
                row.nick === playerName ? "bg-gold/10 ring-1 ring-gold/40" : "odd:bg-night-2/60"
              )}
            >
              <span className="w-5 text-right text-sm text-mist tabular-nums">
                {index + 1}
              </span>
              <img src={emblem(index)} alt="" className="size-8 object-contain" />
              <span className="min-w-0 flex-1 truncate font-semibold">{row.nick}</span>
              <span className="font-display text-lg text-gold-soft tabular-nums">
                {row.points}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Modal>
  );
}
