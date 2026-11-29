import { AiFillBehanceCircle, AiFillGithub } from "react-icons/ai";

import Modal from "./Modal";

const PEOPLE = [
  {
    name: 'Felipe "Fomes" Gomes',
    role: "Desenvolvimento",
    href: "https://github.com/f3gomes",
    Icon: AiFillGithub,
    network: "GitHub",
  },
  {
    name: 'Kauan "Kauzone" Rodrigues',
    role: "Design",
    href: "https://www.behance.net/k4udesign",
    Icon: AiFillBehanceCircle,
    network: "Behance",
  },
];

interface ModalCreditsProps {
  open: boolean;
  onClose: () => void;
}

export default function ModalCredits({ open, onClose }: ModalCreditsProps) {
  return (
    <Modal open={open} onClose={onClose} title="Créditos">
      <ul className="space-y-3">
        {PEOPLE.map(({ name, role, href, Icon, network }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-line bg-night-2 p-4 transition hover:border-gold/60"
            >
              <Icon size={34} className="shrink-0 text-gold" aria-hidden />
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="text-sm text-mist">
                  {role} · {network}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-mist">
        League of Legends e seus elementos são marcas da Riot Games, Inc. Este é
        um projeto de fã, sem vínculo com a Riot.
      </p>
    </Modal>
  );
}
