import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const HERO_IMG =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.25]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const smoothY = useSpring(y, { stiffness: 80, damping: 22, mass: 0.4 });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0f1412]"
    >
      <motion.div
        style={{ y: smoothY, scale, opacity }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#355E3B]/85 via-[#1f2f24]/80 to-[#0f1412]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(74,144,226,0.35),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(210,180,140,0.22),transparent_40%)]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-24 pt-28 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-32 lg:pt-36">
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D2B48C] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4A90E2]" />
            Temps réel
            <span className="text-white/40">·</span>
            Décisionnel IA
          </motion.div>

          <div className="space-y-4">
            {[
              "Lisez le marché",
              "avant qu'il ne",
              "se fige sur la carte.",
            ].map((line, i) => (
              <motion.h1
                key={line}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.15 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{
                  textShadow: "0 18px 60px rgba(0,0,0,0.45)",
                }}
              >
                {line}
              </motion.h1>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            PulseImmo IA agrège des flux massifs, détecte les signaux faibles et
            projette des trajectoires de prix pour éclairer vos arbitrages
            commerciaux et financiers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() =>
                document.getElementById("analyse")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#355E3B] shadow-xl shadow-black/30"
            >
              Explorer le cockpit
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() =>
                document.getElementById("api")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md"
            >
              Voir les capacités API
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative w-full max-w-md self-stretch lg:self-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-[1px] shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="rounded-[22px] bg-[#0c120f]/90 p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between text-xs text-white/55">
                <span>Signal marché</span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                  Démo temps réel
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: "Capitales", v: "+3,1 %" },
                  { k: "Banlieue proche", v: "+1,4 %" },
                  { k: "Zones TGV", v: "+2,0 %" },
                  { k: "Littoral", v: "+0,8 %" },
                ].map((c, idx) => (
                  <motion.div
                    key={c.k}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 + idx * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <div className="text-[11px] text-white/55">{c.k}</div>
                    <div className="text-lg font-semibold text-white">{c.v}</div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-4 h-24 rounded-2xl border border-white/10 bg-gradient-to-t from-[#4A90E2]/25 via-transparent to-transparent p-3"
                animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
              >
                <div className="flex h-full items-end gap-1">
                  {[40, 65, 52, 78, 60, 88, 72].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#355E3B] to-[#4A90E2]"
                      initial={{ height: "10%" }}
                      animate={{ height: `${h}%` }}
                      transition={{
                        duration: 1.1,
                        delay: 0.6 + i * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.3em]">
          <span>Défiler</span>
          <span className="text-lg">⌄</span>
        </div>
      </motion.div>
    </section>
  );
}
