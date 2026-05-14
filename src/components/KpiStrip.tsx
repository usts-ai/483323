import { motion } from "framer-motion";
import { kpiMock } from "../data/mockDashboard";

export function KpiStrip() {
  return (
    <section className="relative border-y border-white/10 bg-[#121816] py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4A90E2]/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {kpiMock.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-5 shadow-lg shadow-black/30"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#4A90E2]/25 blur-2xl" />
            </div>
            <div className="relative text-xs font-medium uppercase tracking-[0.18em] text-[#D2B48C]">
              {k.label}
            </div>
            <div className="relative mt-2 flex items-end justify-between gap-3">
              <div className="text-3xl font-semibold text-white">{k.value}</div>
              <div className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300">
                {k.delta}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
