import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const SIDE_IMG =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80";

export function ImmersionSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-1.2, 1.2]);
  const smoothY = useSpring(y, { stiffness: 70, damping: 24 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0c100e] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(74,144,226,0.18),transparent_45%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.65 }}
          className="space-y-5"
        >
          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Immersion terrain, lecture macro.
          </h3>
          <p className="text-sm leading-relaxed text-white/65 sm:text-base">
            Les équipes commerciales et analystes partagent un même langage :
            cartes vivantes, signaux d&apos;alerte et narratifs automatiques qui
            rendent lisible la complexité des marchés résidentiels et tertiaires.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { k: "Cartes adaptatives", v: "Zoom quartier & IRIS" },
              { k: "Veille concurrentielle", v: "Flux presse & permis" },
              { k: "Scoring multi-critères", v: "Lisibilité instantanée" },
              { k: "Exports premium", v: "PDF & packs data" },
            ].map((row) => (
              <motion.div
                key={row.k}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-xs font-semibold uppercase tracking-wide text-[#D2B48C]">
                  {row.k}
                </div>
                <div className="mt-1 text-sm text-white/80">{row.v}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y: smoothY, rotate }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-tr from-[#4A90E2]/40 via-transparent to-[#D2B48C]/35 opacity-70 blur-3xl" />
          <div className="relative overflow-hidden rounded-[28px] border border-white/15 shadow-2xl shadow-black/50">
            <div
              className="aspect-[4/5] bg-cover bg-center sm:aspect-[16/11]"
              style={{ backgroundImage: `url(${SIDE_IMG})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c100e] via-[#0c100e]/35 to-transparent" />
            <motion.div
              className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-xs text-white/55">Lecture assistée</div>
              <div className="text-sm font-semibold text-white">
                Détection d&apos;une zone sous-tension locative (mock)
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#4A90E2] to-[#D2B48C]"
                  initial={{ width: "12%" }}
                  whileInView={{ width: "86%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
