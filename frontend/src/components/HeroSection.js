import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Zap, Shield } from 'lucide-react';

const LOGO_URL = 'https://customer-assets.emergentagent.com/job_5ba1b6b4-30f0-4512-a624-96c969a370d5/artifacts/tbrvzfe4_image.png';

export const HeroSection = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="hero-glow glow-pulse" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto w-[var(--container)] py-[var(--section-py)]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1))] mb-6">
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse" />
                <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[hsl(var(--fg-muted))]">
                  Now in Beta
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-[-0.03em] leading-[1.1] mb-6">
                The AI{' '}
                <span className="gradient-text">GPU Performance</span>{' '}
                Engineer
              </h1>

              {/* Subtitle */}
              <p className="font-body text-base sm:text-lg text-[hsl(var(--fg-muted))] max-w-lg mb-8 leading-relaxed">
                Profiles, diagnoses, patches, and verifies your GPU workloads.
                Make every team's models run{' '}
                <span className="text-[hsl(var(--fg))] font-medium">2-10x faster</span>{' '}
                without $2M/year CUDA engineers.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-10">
                <a
                  href="#waitlist"
                  data-testid="hero-request-demo-button"
                  className="inline-flex items-center gap-2 font-display text-sm font-medium px-6 py-3 rounded-xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] btn-glow"
                >
                  Book a Demo
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#pipeline"
                  data-testid="hero-view-pipeline-button"
                  className="inline-flex items-center gap-2 font-display text-sm font-medium px-6 py-3 rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[rgba(163,230,53,0.4)] hover:text-[hsl(var(--fg))] transition-colors duration-200"
                >
                  See How It Works
                </a>
              </div>

              {/* Micro-metrics */}
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Cpu, text: 'B200 + MI300X' },
                  { icon: Zap, text: 'NSight Compute' },
                  { icon: Shield, text: 'Bitwise Verified' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))]"
                  >
                    <item.icon size={14} className="text-[hsl(var(--primary))]" />
                    <span className="font-mono text-[11px] tracking-wide text-[hsl(var(--fg-muted))]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative">
              {/* Glow behind terminal */}
              <div className="absolute -inset-4 rounded-2xl bg-[radial-gradient(circle,rgba(163,230,53,0.08)_0%,transparent_70%)] pointer-events-none" />
              
              {/* Terminal */}
              <div className="code-block terminal-scanline relative">
                <div className="code-block-header">
                  <div className="code-dot bg-[#ff5f57]" />
                  <div className="code-dot bg-[#febc2e]" />
                  <div className="code-dot bg-[#28c840]" />
                  <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
                    kubix -- terminal
                  </span>
                </div>
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed space-y-3">
                  <div>
                    <span className="text-[hsl(var(--primary))]">$</span>
                    <span className="text-[hsl(var(--code-fg))]"> kubix agent --template attention_optimization</span>
                  </div>
                  <div className="text-[hsl(var(--code-dim))]">
                    <span className="text-yellow-400">●</span> Profiling kernel on B200...
                  </div>
                  <div className="text-[hsl(var(--code-dim))]">
                    <span className="text-[hsl(var(--primary))]">✓</span> Collected 14 hardware metrics
                    <span className="text-[hsl(var(--code-dim))] ml-2">2.1s</span>
                  </div>
                  <div className="text-[hsl(var(--code-dim))]">
                    <span className="text-[hsl(var(--primary))]">✓</span> Diagnosed: memory-bound @ 62% BW
                  </div>
                  <div className="text-[hsl(var(--code-dim))]">
                    <span className="text-[hsl(var(--primary))]">✓</span> Generated optimized kernel
                    <span className="text-[hsl(var(--code-dim))] ml-2">36% fewer PTX instructions</span>
                  </div>
                  <div className="text-[hsl(var(--code-dim))]">
                    <span className="text-[hsl(var(--primary))]">✓</span> Verified correctness: bitwise-exact
                  </div>
                  <div className="mt-2 pt-2 border-t border-[hsl(var(--code-border))]">
                    <span className="text-[hsl(var(--primary))]">✓</span>
                    <span className="text-[hsl(var(--fg))] font-medium"> Result: 11.65x faster</span>
                    <span className="text-[hsl(var(--code-dim))] ml-2">than baseline</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-[hsl(var(--primary))]">$</span>
                    <span className="cursor-blink text-[hsl(var(--primary))] ml-1">_</span>
                  </div>
                </div>
              </div>

              {/* Floating logo accent */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 w-16 h-16 opacity-60"
              >
                <img src={LOGO_URL} alt="" className="w-full h-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
