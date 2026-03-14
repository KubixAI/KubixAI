import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, BookOpen, Trophy, FileCode } from 'lucide-react';

const repos = [
  {
    icon: BookOpen,
    name: 'gpu-perf-resources',
    description: 'Comprehensive curriculum: architecture, matmul, FlashAttention, profiling, AMD/ROCm.',
  },
  {
    icon: Trophy,
    name: 'kernel-arena',
    description: 'Open benchmark results and leaderboard for AI-generated GPU kernels.',
  },
  {
    icon: FileCode,
    name: 'skills',
    description: 'Skill definition files that teach coding agents GPU performance engineering.',
  },
  {
    icon: Github,
    name: 'reward-hack-catalog',
    description: 'Formal catalog of 10 reward hacking patterns in GPU kernel benchmarks.',
  },
];

export const OpenSourceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-[var(--section-py)] bg-[hsl(var(--bg-elev-1),0.3)] border-t border-[hsl(var(--border))]">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1))] mb-6">
            <Github size={14} className="text-[hsl(var(--primary))]" />
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[hsl(var(--fg-muted))]">
              Open Source
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Built in the open
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-xl mx-auto">
            Core tools, curriculum, and benchmarks are open source. Join the community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {repos.map((repo, i) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="p-5 rounded-[var(--radius)] bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] card-glow group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-3">
                <repo.icon size={16} className="text-[hsl(var(--primary))]" />
                <span className="font-mono text-xs text-[hsl(var(--fg-muted))]">
                  kubix-ai/
                </span>
              </div>
              <h3 className="font-display text-sm font-medium text-[hsl(var(--fg))] mb-2 group-hover:text-[hsl(var(--primary))] transition-colors duration-200">
                {repo.name}
              </h3>
              <p className="font-body text-xs text-[hsl(var(--fg-muted))] leading-relaxed">
                {repo.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
