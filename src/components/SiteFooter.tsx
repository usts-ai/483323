import { motion } from "framer-motion";

const social = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "YouTube", href: "#" },
];

const legal = [
  { label: "Mentions légales", href: "#" },
  { label: "Confidentialité", href: "#" },
  { label: "Cookies", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#1b1f1c] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#4A90E2]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#355E3B]/35 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B] text-sm font-bold shadow-lg">
              PI
            </span>
            <div>
              <div className="text-lg font-semibold">PulseImmo IA</div>
              <div className="text-xs text-white/55">
                Plateforme d&apos;analyse immobilière augmentée
              </div>
            </div>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/65">
            Visualisez le marché, anticipez les mouvements et industrialisez vos
            décisions avec des modèles calibrés sur des données massives.
          </p>
        </div>

        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
            Navigation
          </div>
          <ul className="space-y-2 text-sm text-white/75">
            {["Produit", "Cas clients", "Documentation", "Statut"].map(
              (item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 4 }}
                    className="group inline-flex items-center gap-2"
                  >
                    <span className="h-px w-0 bg-[#4A90E2] transition-all group-hover:w-4" />
                    <span className="transition-colors group-hover:text-white">
                      {item}
                    </span>
                  </motion.a>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
            Réseaux
          </div>
          <div className="flex flex-wrap gap-2">
            {social.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/85 shadow-inner shadow-white/5 transition-colors hover:border-[#4A90E2]/50 hover:bg-[#4A90E2]/15"
              >
                {s.label}
              </motion.a>
            ))}
          </div>
          <p className="mt-4 text-xs text-white/45">
            Démo visuelle sans collecte de données réelles.
          </p>
        </div>

        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
            Légal
          </div>
          <ul className="space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-white/70 underline-offset-4 transition hover:text-white hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <motion.div
            className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10"
            initial={false}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#4A90E2] via-[#D2B48C] to-[#355E3B]"
              animate={{ x: ["-30%", "30%", "-30%"] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ width: "60%" }}
            />
          </motion.div>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-6 text-center text-xs text-white/45">
        © {new Date().getFullYear()} PulseImmo IA — Tous droits réservés.
      </div>
    </footer>
  );
}
