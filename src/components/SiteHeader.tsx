import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { id: "hero", label: "Accueil" },
  { id: "analyse", label: "Analyse" },
  { id: "decision", label: "Décision" },
  { id: "api", label: "API" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#355E3B]/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="group flex items-center gap-2 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B] text-sm font-bold text-white shadow-lg shadow-[#4A90E2]/30 ring-1 ring-white/20 transition-transform group-hover:scale-105">
            PI
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold tracking-tight text-white">
              PulseImmo IA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D2B48C]">
              Intelligence immobilière
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollTo(l.id)}
              className="relative rounded-full px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </button>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-white/80 transition hover:text-white"
            >
              Solutions
              <motion.span
                animate={{ rotate: mega ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="text-xs"
              >
                ▾
              </motion.span>
            </button>
            <AnimatePresence>
              {mega && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#1a2f22]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl"
                >
                  {[
                    {
                      t: "Studio analytique",
                      d: "Cartes thermiques, signaux et veille marché.",
                    },
                    {
                      t: "Moteur de décision",
                      d: "Scénarios, arbitrages et alertes intelligentes.",
                    },
                    {
                      t: "Connecteurs cloud",
                      d: "AWS, Azure et pipelines temps réel.",
                    },
                  ].map((item) => (
                    <button
                      key={item.t}
                      type="button"
                      onClick={() => scrollTo("analyse")}
                      className="block w-full rounded-xl px-3 py-2.5 text-left transition hover:bg-white/5"
                    >
                      <div className="text-sm font-semibold text-white">
                        {item.t}
                      </div>
                      <div className="text-xs text-white/55">{item.d}</div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => scrollTo("contact")}
            className="hidden rounded-full bg-gradient-to-r from-[#4A90E2] to-[#355E3B] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#4A90E2]/25 sm:inline-flex"
          >
            Demander une démo
          </motion.button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/10 bg-[#243d2d]/95 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="rounded-xl px-3 py-3 text-left text-sm font-medium text-white/90 hover:bg-white/5"
                >
                  {l.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="mt-2 rounded-full bg-[#4A90E2] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Demander une démo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
