import { IconType } from "react-icons";
import { FiHelpCircle, FiInfo, FiVolume2, FiVolumeX } from "react-icons/fi";
import { TbTrophy } from "react-icons/tb";

import logo from "../assets/logo.png";

interface HeaderProps {
  muted: boolean;
  onToggleSound: () => void;
  onOpenHelp: () => void;
  onOpenRanking: () => void;
  onOpenCredits: () => void;
}

const IconButton = ({
  label,
  Icon,
  onClick,
}: {
  label: string;
  Icon: IconType;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className="grid size-10 place-items-center rounded-full text-mist transition hover:bg-steel hover:text-gold-soft"
  >
    <Icon size={21} />
  </button>
);

export default function Header({
  muted,
  onToggleSound,
  onOpenHelp,
  onOpenRanking,
  onOpenCredits,
}: HeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 pt-4 sm:px-6">
      <img src={logo} alt="Hangman of Legends" className="h-9 w-auto sm:h-12" />

      <nav className="flex items-center gap-0.5">
        <IconButton label="Como jogar" Icon={FiHelpCircle} onClick={onOpenHelp} />
        <IconButton label="Ranking" Icon={TbTrophy} onClick={onOpenRanking} />
        <IconButton
          label={muted ? "Ativar som" : "Desativar som"}
          Icon={muted ? FiVolumeX : FiVolume2}
          onClick={onToggleSound}
        />
        <IconButton label="Créditos" Icon={FiInfo} onClick={onOpenCredits} />
      </nav>
    </header>
  );
}
