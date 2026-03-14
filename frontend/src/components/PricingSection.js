import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, ArrowRight } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    description: 'For individual developers exploring GPU optimization.',
    price: '$0',
    period: 'forever',
    features: [
      'VS Code / Cursor extension',
      'Limited GPU Workspace credits',
      'Community support',
      '1 user',
      'Cloud CUDA compiler',
    ],
    cta: 'Get Started',
    ctaStyle: 'border',
    highlight: false,
  },
  {
    name: 'Team',
    description: 'For ML teams ready to optimize production workloads.',
    price: 'Custom',
    period: 'per month',
    features: [
      'Everything in Free',
      'Full GPU Workspace credits',
      'AI Agent pipeline (full loop)',
      'Direct support channel',
      'Up to 10 users',
      'Team dashboard',
      'Priority profiling jobs',
    ],
    cta: 'Book a Demo',
    ctaStyle: 'primary',
    highlight: true,
  },
  {
    name: 'Enterprise',
    description: 'For organizations with significant GPU infrastructure.',
    price: 'Custom',
    period: 'annual',
    features: [
      'Everything in Team',
      'Unlimited users',
      'Dedicated infrastructure',
      'Custom SLAs',
      'On-premise deployment',
      'Forward-deployed engineers',
      'Volume compute pricing',
      'Production monitoring',
    ],
    cta: 'Talk to Us',
    ctaStyle: 'border',
    highlight: false,
  },
];

export const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="pricing" ref={ref} data-testid="pricing-section" className="py-[var(--section-py)]">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Simple, transparent pricing
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Pricing is scoped to your workloads, infrastructure, and support requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className={`relative p-6 md:p-7 rounded-[var(--radius-lg)] border ${
                tier.highlight
                  ? 'pricing-highlight border-[rgba(163,230,53,0.3)] bg-[hsl(var(--bg-elev-1))]'
                  : 'border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1))]'
              } card-glow flex flex-col`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase px-3 py-1 rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold text-[hsl(var(--fg))] mb-2">
                  {tier.name}
                </h3>
                <p className="font-body text-sm text-[hsl(var(--fg-muted))] mb-4">
                  {tier.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-[hsl(var(--fg))]">
                    {tier.price}
                  </span>
                  <span className="font-mono text-xs text-[hsl(var(--fg-muted))]">
                    /{tier.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check size={14} className="text-[hsl(var(--primary))] mt-0.5 flex-shrink-0" />
                    <span className="font-body text-sm text-[hsl(var(--fg-muted))]">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                data-testid={`pricing-${tier.name.toLowerCase()}-select-button`}
                className={`flex items-center justify-center gap-2 font-display text-sm font-medium px-5 py-3 rounded-xl transition-all duration-200 ${
                  tier.ctaStyle === 'primary'
                    ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] btn-glow'
                    : 'border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[rgba(163,230,53,0.4)] hover:text-[hsl(var(--fg))]'
                }`}
              >
                {tier.cta}
                <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
