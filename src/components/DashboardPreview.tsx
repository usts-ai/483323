import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  apiEndpointsMock,
  barSeries,
  forecastPoints,
} from "../data/mockDashboard";

const tabs = [
  { id: "marche", label: "Marché temps réel" },
  { id: "previsions", label: "Prévisions IA" },
  { id: "api", label: "Surface API" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function DashboardPreview() {
  const [tab, setTab] = useState<TabId>("marche");

  const chartGeom = useMemo(() => {
    const w = 320;
    const h = 120;
    const pad = 16;
    const ysRaw = forecastPoints.map((p) => p.y);
    const max = Math.max(...ysRaw);
    const min = Math.min(...ysRaw);
    const denom = max - min || 1;
    const xs = forecastPoints.map((_, i) => {
      const t = forecastPoints.length - 1 || 1;
      return pad + (i / t) * (w - pad * 2);
    });
    const ys = forecastPoints.map((p) => {
      const n = (p.y - min) / denom;
      return h - pad - n * (h - pad * 2);
    });
    const linePath = forecastPoints
      .map((_, i) => `${i === 0 ? "M" : "L"} ${xs[i].toFixed(1)} ${ys[i].toFixed(1)}`)
      .join(" ");
    return { linePath, xs, ys };
  }, []);

  return (
    <section
      id="analyse"
      className="relative scroll-mt-24 bg-gradient-to-b from-[#0f1412] via-[#101814] to-[#0c100e] py-20 sm:scroll-mt-28 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B48C]"
            >
              Cockpit décisionnel
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Une vue unique sur la liquidité, la tension locative et les
              arbitrages prix.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm leading-relaxed text-white/65 sm:text-base"
            >
              Les panneaux se réorganisent pour suivre votre intention : zoom
              marché, projection multi-scénarios ou supervision des intégrations
              API.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="relative rounded-xl px-3 py-2 text-xs font-semibold sm:text-sm"
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="dash-tab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#355E3B] shadow-lg shadow-[#4A90E2]/25"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    tab === t.id ? "text-white" : "text-white/55"
                  }`}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            layout
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#141c18]/90 p-5 shadow-2xl shadow-black/40 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                    Panneau principal
                  </div>
                  <div className="text-lg font-semibold text-white">
                    {tab === "marche" && "Tension et prix médians"}
                    {tab === "previsions" && "Trajectoire probabiliste"}
                    {tab === "api" && "Charge et latence simulées"}
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                  Flux synchronisé (mock)
                </div>
              </div>

              <AnimatePresence mode="wait">
                {tab === "marche" && (
                  <motion.div
                    key="marche"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-5">
                      {barSeries.map((b, idx) => (
                        <div
                          key={b.city}
                          className="flex flex-col items-center gap-2"
                        >
                          <div className="flex h-40 w-full items-end justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-2">
                            <motion.div
                              className="w-full max-w-[52px] rounded-t-xl bg-gradient-to-t from-[#355E3B] to-[#4A90E2]"
                              initial={{ height: 0 }}
                              animate={{ height: `${b.v}%` }}
                              transition={{
                                delay: idx * 0.06,
                                duration: 0.7,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                          <div className="text-center text-[11px] font-medium text-white/55">
                            {b.city}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-white/45">
                      Indice relatif de dynamisme (données de démonstration).
                    </p>
                  </motion.div>
                )}

                {tab === "previsions" && (
                  <motion.div
                    key="previsions"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.35 }}
                  >
                    <svg
                      viewBox="0 0 320 140"
                      className="h-44 w-full sm:h-52"
                      role="img"
                      aria-label="Graphique de prévision"
                    >
                      <defs>
                        <linearGradient
                          id="g1"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#4A90E2" stopOpacity="0.55" />
                          <stop offset="100%" stopColor="#355E3B" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d={`${chartGeom.linePath} L 304 124 L 16 124 Z`}
                        fill="url(#g1)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <motion.path
                        d={chartGeom.linePath}
                        fill="none"
                        stroke="#D2B48C"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1, ease: "easeInOut" }}
                      />
                      {forecastPoints.map((p, i) => (
                        <motion.circle
                          key={p.m}
                          r="4"
                          fill="#ffffff"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 + i * 0.05 }}
                          cx={chartGeom.xs[i]}
                          cy={chartGeom.ys[i]}
                        />
                      ))}
                    </svg>
                    <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-white/55">
                      {forecastPoints.map((p) => (
                        <span
                          key={p.m}
                          className="rounded-full border border-white/10 bg-white/5 px-2 py-1"
                        >
                          {p.m}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {tab === "api" && (
                  <motion.div
                    key="api"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-3"
                  >
                    {apiEndpointsMock.map((row, idx) => (
                      <motion.div
                        key={row.path}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.07 }}
                        className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="font-mono text-xs text-[#D2B48C]">
                          {row.path}
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-white/65">
                          <span className="rounded-full bg-white/5 px-2 py-1">
                            RPS {row.rps}
                          </span>
                          <span className="rounded-full bg-white/5 px-2 py-1">
                            p95 {row.lat}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <div
            id="decision"
            className="scroll-mt-24 space-y-4 lg:col-span-5 sm:scroll-mt-28"
          >
            {[
              {
                t: "Recommandations contextuelles",
                d: "Score quartier, sensibilité taux et profils d'acquéreurs simulés.",
                tone: "from-[#4A90E2]/40 to-transparent",
              },
              {
                t: "Scénarios multi-hypothèses",
                d: "Pivotez entre politique monétaire, offre neuve et choc démographique.",
                tone: "from-[#D2B48C]/35 to-transparent",
              },
              {
                t: "Gouvernance des modèles",
                d: "Jalons MLOps fictifs pour rassurer audit et conformité.",
                tone: "from-[#355E3B]/50 to-transparent",
              },
            ].map((card, i) => (
              <motion.div
                key={card.t}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121816] p-5 shadow-xl shadow-black/35"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.tone}`}
                />
                <div className="relative text-sm font-semibold text-white">
                  {card.t}
                </div>
                <div className="relative mt-2 text-sm leading-relaxed text-white/65">
                  {card.d}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
