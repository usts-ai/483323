import { motion } from "framer-motion";

const blocks = [
  {
    title: "RESTful & versionnée",
    body: "Endpoints stables, schémas documentés et environnements bac à sable pour accélérer vos intégrations.",
  },
  {
    title: "Webhooks orchestrés",
    body: "Réagissez aux ruptures de stock d'annonces, aux pics de demande ou aux anomalies de prix.",
  },
  {
    title: "Sécurité by design",
    body: "Jetons rotatifs, scopes fins et journaux d'audit visuels pour rassurer vos équipes IT.",
  },
];

export function ApiShowcase() {
  return (
    <section
      id="api"
      className="relative scroll-mt-24 border-y border-white/10 bg-gradient-to-b from-[#101814] to-[#0f1412] py-20 sm:scroll-mt-28 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
              API & écosystème
            </span>
            <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Branchez vos CRM, data lakes et portails clients en quelques
              heures.
            </h3>
            <p className="text-sm leading-relaxed text-white/65 sm:text-base">
              Interfaces factices pour la démo : aucun appel réseau, uniquement
              une composition visuelle premium pour imaginer vos parcours
              d&apos;intégration.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-[#0c120f] p-5 text-xs text-white/60 shadow-inner shadow-black/40"
          >
            <div className="mb-2 font-mono text-[11px] text-[#4A90E2]">
              POST /v1/insights/stream
            </div>
            <div className="space-y-1 font-mono text-[11px] leading-relaxed text-white/45">
              <div>{`{`}</div>
              <div>{`  "scope": "metro",`}</div>
              <div>{`  "horizon": "90j",`}</div>
              <div>{`  "signals": ["prix","liquidite"]`}</div>
              <div>{`}`}</div>
            </div>
          </motion.div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {blocks.map((b, i) => (
            <motion.article
              key={b.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-6 shadow-xl shadow-black/35"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#4A90E2]/20 blur-3xl" />
              <h4 className="relative text-lg font-semibold text-white">
                {b.title}
              </h4>
              <p className="relative mt-3 text-sm leading-relaxed text-white/65">
                {b.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
