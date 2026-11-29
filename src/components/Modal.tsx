import { PropsWithChildren, ReactNode, useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IoClose } from "react-icons/io5";

import cn from "../functions/cn";

interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose?: () => void;
  /** "center" for dialogs, "side" for the drawer that slides from the right. */
  variant?: "center" | "side";
  className?: string;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({
  open,
  title,
  onClose,
  variant = "center",
  className,
  children,
}: PropsWithChildren<ModalProps>) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    // Focus the first field/button inside, falling back to the panel itself.
    requestAnimationFrame(() => {
      const target =
        panel?.querySelector<HTMLElement>("[data-autofocus]") ??
        panel?.querySelector<HTMLElement>(FOCUSABLE);
      (target ?? panel)?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) {
        e.stopPropagation();
        onClose();
      }

      // Keep Tab inside the dialog.
      if (e.key === "Tab" && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  const side = variant === "side";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={cn(
            "fixed inset-0 z-40 flex",
            side ? "justify-end" : "items-end justify-center p-0 sm:items-center sm:p-6"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-night/75 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={side ? { x: "100%" } : { y: 40, opacity: 0 }}
            animate={side ? { x: 0 } : { y: 0, opacity: 1 }}
            exit={side ? { x: "100%" } : { y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className={cn(
              "relative flex max-h-full flex-col overflow-hidden border-line bg-steel shadow-2xl shadow-black/50 outline-none",
              side
                ? "h-full w-full max-w-sm border-l"
                : "max-h-[92svh] w-full rounded-t-2xl border-t sm:max-w-md sm:rounded-2xl sm:border",
              className
            )}
          >
            <header className="flex items-center justify-between gap-4 border-b border-line/70 px-5 py-4">
              <h2 id={titleId} className="font-display text-xl text-gold-soft">
                {title}
              </h2>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar"
                  className="-mr-2 grid size-9 place-items-center rounded-full text-mist transition hover:bg-steel-2 hover:text-ivory"
                >
                  <IoClose size={22} />
                </button>
              )}
            </header>

            <div className="overflow-y-auto px-5 py-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
