import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const companyLogos = [
  'NVIDIA', 'AMD', 'Intel', 'Meta', 'Google', 'OpenAI',
  'Microsoft', 'Apple', 'Tesla', 'Anthropic', 'DeepMind', 'Databricks'
];

const backers = [
  { name: 'Y Combinator', role: 'Accelerator' },
  { name: 'NVIDIA Inception', role: 'GPU Partner' },
  { name: 'GPU Mode', role: '23k+ Engineers' },
];

export const SocialProof = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      data-testid="social-proof-marquee"
      className="py-16 md:py-20 border-y border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1),0.5)]"
    >
      <div className="mx-auto w-[var(--container)]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-center text-[hsl(var(--fg-muted))] mb-8"
        >
          Trusted by GPU engineers at
        </motion.p>
      </div>

      {/* Logo Marquee */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[hsl(222,47%,5%)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[hsl(222,47%,5%)] to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...companyLogos, ...companyLogos].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex-shrink-0 mx-8 md:mx-12 flex items-center"
            >
              <span className="font-display text-base md:text-lg font-medium text-[hsl(var(--fg-muted),0.4)] hover:text-[hsl(var(--fg-muted),0.7)] transition-colors duration-300 whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Backed by */}
      <div className="mx-auto w-[var(--container)] mt-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-[11px] tracking-[0.15em] uppercase text-center text-[hsl(var(--fg-muted))] mb-6"
        >
          Backed by
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {backers.map((backer) => (
            <div
              key={backer.name}
              className="flex flex-col items-center gap-1 px-5 py-3 rounded-xl bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] card-glow"
            >
              <span className="font-display text-sm font-medium text-[hsl(var(--fg))]">
                {backer.name}
              </span>
              <span className="font-mono text-[10px] text-[hsl(var(--fg-muted))]">
                {backer.role}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
