import { motion } from "framer-motion";

const BG_IMG =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80";

export function ContactBand() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:scroll-mt-28 sm:py-24"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1412]/95 via-[#355E3B]/88 to-[#0f1412]/95" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(74,144,226,0.35),transparent_45%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-4">
          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Préparez votre prochain lancement data.
          </h3>
          <p className="text-sm leading-relaxed text-white/75 sm:text-base">
            Cette vitrine est purement frontale : imaginez ici votre formulaire,
            votre agenda ou votre chat expert. L&apos;important est l&apos;impact
            visuel immédiat.
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.04, rotate: -0.5 }}
          whileTap={{ scale: 0.98 }}
          className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-2xl shadow-black/40 backdrop-blur-2xl sm:w-auto"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
            Action rapide
          </div>
          <div className="mt-2 text-lg font-semibold">Planifier un atelier design</div>
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl border border-white/15 bg-black/25 px-3 py-2 text-sm text-white/70">
              Nom (démo)
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/25 px-3 py-2 text-sm text-white/70">
              E-mail (démo)
            </div>
            <button
              type="button"
              className="rounded-2xl bg-gradient-to-r from-[#4A90E2] to-[#355E3B] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4A90E2]/30"
            >
              Envoyer (visuel)
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
