import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, X } from 'lucide-react';

const rows = [
  {
    feature: 'Cost',
    manual: '$300k-$2M+/year',
    kubix: 'Pay-per-use credits',
    manualBad: true,
    kubixGood: true,
  },
  {
    feature: 'Time to first speedup',
    manual: 'Weeks to months',
    kubix: 'Hours',
    manualBad: true,
    kubixGood: true,
  },
  {
    feature: 'Hardware coverage',
    manual: 'Usually 1 vendor',
    kubix: 'NVIDIA + AMD',
    manualBad: true,
    kubixGood: true,
  },
  {
    feature: 'Availability',
    manual: 'Business hours',
    kubix: '24/7',
    manualBad: true,
    kubixGood: true,
  },
  {
    feature: 'Reproducibility',
    manual: 'Varies',
    kubix: 'Verified, benchmarked',
    manualBad: true,
    kubixGood: true,
  },
  {
    feature: 'Scalability',
    manual: '1 engineer = 1 team',
    kubix: 'Unlimited parallel runs',
    manualBad: true,
    kubixGood: true,
  },
];

export const ComparisonTable = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} data-testid="comparison-table" className="py-[var(--section-py)] bg-[hsl(var(--bg-elev-1),0.3)]">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            100x cheaper. 100x faster.
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Replace months of manual CUDA engineering with hours of AI-powered optimization.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-[hsl(var(--border))]">
                <th className="text-left py-4 px-4 font-display text-sm font-medium text-[hsl(var(--fg-muted))]">Feature</th>
                <th className="text-left py-4 px-4 font-display text-sm font-medium text-[hsl(var(--fg-muted))]">
                  <div className="flex items-center gap-2">
                    <X size={14} className="text-red-400" />
                    Manual CUDA Engineer
                  </div>
                </th>
                <th className="text-left py-4 px-4 font-display text-sm font-medium text-[hsl(var(--primary))]">
                  <div className="flex items-center gap-2">
                    <Check size={14} />
                    Kubix.ai
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className="border-b border-[hsl(var(--border),0.5)] hover:bg-[hsl(var(--bg-elev-2),0.5)] transition-colors duration-200"
                >
                  <td className="py-4 px-4 font-display text-sm text-[hsl(var(--fg))]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 font-mono text-sm text-[hsl(var(--fg-muted))]">
                    {row.manual}
                  </td>
                  <td className="py-4 px-4 font-mono text-sm text-[hsl(var(--primary))] font-medium">
                    {row.kubix}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};
