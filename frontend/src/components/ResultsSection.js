import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp } from 'lucide-react';

const results = [
  {
    speedup: '11.65x',
    kernel: 'Kimi Delta Attention',
    hardware: 'NVIDIA sm_90',
    technique: 'Register vectorization (128 floats to 32 float4s) + loop unrolling',
    color: 'from-[hsl(var(--primary))] to-[hsl(142,72%,45%)]',
  },
  {
    speedup: '9x',
    kernel: 'AMD topk_sigmoid (MoE routing)',
    hardware: 'AMD MI300X',
    technique: 'DPP instructions + ISA-level row_bcast, eliminated shared memory shuffles',
    color: 'from-[hsl(200,80%,55%)] to-[hsl(var(--primary))]',
  },
  {
    speedup: '8x',
    kernel: 'Nordlys Labs routing kernel',
    hardware: 'NVIDIA',
    technique: 'float4 loads + kernel fusion + shared memory padding (bank conflict elimination)',
    color: 'from-[hsl(45,93%,52%)] to-[hsl(var(--primary))]',
  },
];

export const ResultsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="results" ref={ref} data-testid="results-metrics" className="py-[var(--section-py)]">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1))] mb-6">
            <TrendingUp size={14} className="text-[hsl(var(--primary))]" />
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[hsl(var(--fg-muted))]">
              Real-world results
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Proven speedups on production kernels
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-2xl mx-auto">
            Real optimizations verified on actual hardware with bitwise-exact correctness checking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {results.map((result, i) => (
            <motion.div
              key={result.kernel}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="metric-card p-6 rounded-[var(--radius)] bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] card-glow"
            >
              <div className={`text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r ${result.color} bg-clip-text text-transparent tabular-nums`}>
                {result.speedup}
              </div>
              <h3 className="font-display text-sm font-medium text-[hsl(var(--fg))] mb-1">
                {result.kernel}
              </h3>
              <p className="font-mono text-[10px] tracking-wide uppercase text-[hsl(var(--fg-muted))] mb-3">
                {result.hardware}
              </p>
              <p className="font-body text-xs text-[hsl(var(--fg-muted))] leading-relaxed">
                {result.technique}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
