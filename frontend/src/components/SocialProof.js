import { Zap } from 'lucide-react';

const featuresList = [
  "ZERO SHOT OPTIMIZATION",
  "REAL-TIME DIAGNOSTICS",
  "AUTOMATED PTX PATCHING",
  "TENSOR CORE ANALYSIS",
  "10X THROUGHPUT",
  "CUDA KERNEL PROFILING",
];

export const SocialProof = () => {
  return (
    <section
      data-testid="social-proof-marquee"
      className="py-14 md:py-16 border-y border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1),0.5)]"
    >
      <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-center text-[hsl(var(--fg-muted))] mb-8">
        Highlights
      </p>

      {/* Highlights Marquee */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[hsl(222,47%,5%)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[hsl(222,47%,5%)] to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...featuresList, ...featuresList].map((feature, i) => (
            <div
              key={`${feature}-${i}`}
              className="flex-shrink-0 mx-6 md:mx-10 flex items-center gap-3"
            >
              <Zap size={14} className="text-[hsl(var(--primary))] flex-shrink-0" />
              <span className="font-mono text-sm md:text-base font-semibold tracking-[0.08em] text-[hsl(var(--fg-muted),0.6)] hover:text-[hsl(var(--primary))] transition-colors duration-300 whitespace-nowrap">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
