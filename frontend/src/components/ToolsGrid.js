import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Monitor, Cpu, BookOpen, Code2, LineChart, GitCompare, Timer, Settings2 } from 'lucide-react';

const tools = [
  {
    icon: Monitor,
    name: 'NCU Integration',
    description: 'Runs NVIDIA Compute Utility to collect hardware counters and identify optimization targets.',
  },
  {
    icon: Cpu,
    name: 'ROCprofiler Compute',
    description: 'Full AMD GPU profiling support. One agent across both NVIDIA and AMD hardware.',
  },
  {
    icon: BookOpen,
    name: 'Documentation Search',
    description: 'Collection of GPU guides and optimization best practices to ground its recommendations.',
  },
  {
    icon: Code2,
    name: 'Compiler Explorer',
    description: 'Inspects PTX and SASS output from your CUDA code to verify optimizations at the compiler level.',
  },
  {
    icon: LineChart,
    name: 'Trace Analysis',
    description: 'Interprets profiler output and extracts actionable insights, not just raw numbers.',
  },
  {
    icon: GitCompare,
    name: 'Code Diff',
    description: 'Review the agent\'s proposed changes before applying. Accept, reject, or modify.',
  },
  {
    icon: Timer,
    name: 'Benchmark Harness',
    description: 'Runs reproducible benchmarks before and after every change to verify speedups.',
  },
  {
    icon: Settings2,
    name: 'Autonomy Control',
    description: 'Control how much the agent does on its own. Step-by-step approval or fully autonomous.',
  },
];

export const ToolsGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="tools" ref={ref} data-testid="tools-grid" className="py-[var(--section-py)] bg-[hsl(var(--bg-elev-1),0.3)]">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Agent-native access to all the tools{' '}
            <span className="block text-[hsl(var(--fg-muted))]">for the full performance loop.</span>
          </h2>
          <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-2xl mx-auto">
            The Kubix agent has its own profiler, compiler analyzer, docs and more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="p-5 rounded-[var(--radius)] bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] card-glow group"
            >
              <div className="w-10 h-10 rounded-lg bg-[hsl(var(--bg-elev-2))] border border-[hsl(var(--border))] flex items-center justify-center mb-4 group-hover:border-[rgba(163,230,53,0.3)] transition-colors duration-300">
                <tool.icon size={18} className="text-[hsl(var(--primary))]" />
              </div>
              <h3 className="font-display text-sm font-medium text-[hsl(var(--fg))] mb-2">
                {tool.name}
              </h3>
              <p className="font-body text-xs text-[hsl(var(--fg-muted))] leading-relaxed">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
