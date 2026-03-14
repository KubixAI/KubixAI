import { motion } from 'framer-motion';
import { Download, Cpu, Zap, Shield } from 'lucide-react';
import { WireframeMesh } from './WireframeMesh';
import { KubixTerminal } from './KubixTerminal';

export const HeroSection = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-10"
    >
      {/* Wireframe Mesh Background */}
      <div className="absolute inset-0 z-0">
        <WireframeMesh />
      </div>

      {/* Subtle gradient overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[hsl(222,47%,5%,0.3)] via-transparent to-[hsl(222,47%,5%,0.7)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-[var(--container)] py-[var(--section-py)]">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: Text content */}
          <div className="flex flex-col items-start">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(163,230,53,0.3)] bg-[hsl(var(--bg-elev-1),0.8)] mb-8">
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse" />
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[hsl(var(--primary))]">
                  Kubix.ai v1.0 is live
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-[-0.03em] leading-[1.05] mb-6"
            >
              Make every model{' '}
              <br className="hidden sm:block" />
              <span className="gradient-text">run 2-10x faster.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-body text-base sm:text-lg text-[hsl(var(--fg-muted))] max-w-lg mb-8 leading-relaxed"
            >
              An AI-powered GPU kernel optimization platform that profiles,
              diagnoses, patches, and verifies workloads &mdash; without needing
              $2M/year CUDA engineers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="#installation"
                data-testid="hero-download-button"
                className="inline-flex items-center gap-2.5 font-mono text-sm font-medium tracking-wide uppercase px-7 py-3.5 rounded-xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] btn-glow"
              >
                <Download size={16} />
                Download
              </a>
              <a
                href="#waitlist"
                data-testid="hero-book-demo-button"
                className="inline-flex items-center gap-2.5 font-mono text-sm font-medium tracking-wide uppercase px-7 py-3.5 rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[rgba(163,230,53,0.4)] hover:text-[hsl(var(--fg))] transition-colors duration-200 bg-[hsl(var(--bg),0.5)] nav-blur"
              >
                Book a Demo
              </a>
            </motion.div>

            {/* Micro-metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-3"
            >
              {[
                { icon: Cpu, text: 'B200 + MI300X' },
                { icon: Zap, text: 'NSight Compute' },
                { icon: Shield, text: 'Bitwise Verified' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[hsl(var(--bg-elev-1),0.6)] border border-[hsl(var(--border),0.5)]"
                >
                  <item.icon size={13} className="text-[hsl(var(--primary))]" />
                  <span className="font-mono text-[10px] tracking-wide text-[hsl(var(--fg-muted))]">
                    {item.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <KubixTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
