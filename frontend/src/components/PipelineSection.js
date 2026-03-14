import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Activity, Search, Code, Server } from 'lucide-react';

const steps = [
  {
    number: '01',
    label: 'Profile',
    title: 'Runs real profilers on your code.',
    subtitle: 'NSight Compute, ROCProfiler, PyTorch Profiler, and more.',
    icon: Activity,
    terminal: {
      title: 'SM Utilization — NVIDIA B200',
      content: [
        { label: 'Compute Throughput', value: '42%', bar: 42 },
        { label: 'Memory Bandwidth', value: '62%', bar: 62 },
        { label: 'Occupancy', value: '84%', bar: 84 },
        { label: 'Warp Efficiency', value: '98%', bar: 98 },
      ],
      footer: 'Memory bound · 62% BW utilization'
    }
  },
  {
    number: '02',
    label: 'Diagnose',
    title: 'Reads traces and finds the bottleneck.',
    subtitle: 'Cross-references profile, docs, and code to explain what\'s slow and why.',
    icon: Search,
    terminal: {
      title: 'Diagnosis Report',
      code: `> Analyzing kernel: matmul_f32_4096x4096\n\n  Bottleneck: MEMORY BOUND\n  - L2 cache hit rate: 34% (expected >60%)\n  - HBM bandwidth: 1.2 TB/s of 3.35 TB/s\n  - Register pressure: 128 regs/thread\n    limiting occupancy to 6 blocks/SM\n\n  Root cause: Uncoalesced memory access\n  pattern in inner loop (stride = 4096)\n\n  Recommendation: Tile to shared memory\n  with 32x32 blocks, use float4 loads`
    }
  },
  {
    number: '03',
    label: 'Patch',
    title: 'Writes and validates the fix.',
    subtitle: 'Generates optimized code and checks PTX, SASS, and IR to verify the change at the compiler level.',
    icon: Code,
    terminal: {
      title: 'PTX Output — 14 instructions',
      code: `1  ld.param.u64  %rd1, [param_0]\n2  ld.param.u64  %rd2, [param_1]\n3  cvta.to.global.u64  %rd4, %rd2\n4  mul.wide.s32  %rd7, %r1, 4\n5  add.s64  %rd8, %rd4, %rd7\n6  ld.global.f32  %f1, [%rd8]\n7  cvta.to.global.u64  %rd5, %rd3\n8  add.s64  %rd9, %rd5, %rd7\n9  ld.global.f32  %f2, [%rd9]\n10 add.f32  %f3, %f1, %f2\n11 cvta.to.global.u64  %rd6, %rd1\n12 add.s64  %rd10, %rd6, %rd7\n13 st.global.f32  [%rd10], %f3\n14 ret`,
      footer: 'Verified at PTX level · 36% fewer instructions'
    }
  },
  {
    number: '04',
    label: 'GPU Sandboxes',
    title: 'Runs on real GPUs.',
    subtitle: 'On-demand environments for profiling, benchmarking, and testing on actual hardware.',
    icon: Server,
    terminal: {
      title: 'kubix — terminal',
      lines: [
        { cmd: '$ kubix tool ncu run --target cloud-b200', status: 'done', result: 'Target ready', time: '0.8s' },
        { cmd: '$ kubix tool ncu analyze profile.ncu-rep', status: 'done', result: '14 metrics collected', time: '2.1s' },
        { cmd: '$ kubix tool eval --target cloud-mi300x', status: 'done', result: 'Target ready', time: '0.4s' },
        { cmd: '$ kubix tool eval --benchmark', status: 'done', result: '3.2x faster than baseline', time: '1.8s' },
      ]
    }
  },
];

const StepSection = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      data-testid="pipeline-step-section"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        !isEven ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Text side */}
      <div className={!isEven ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-3xl md:text-4xl font-bold text-[hsl(var(--primary),0.2)] tracking-tight">
            {step.number}
          </span>
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[hsl(var(--primary))]">
            / {step.label}
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.02em] leading-tight mb-4 text-[hsl(var(--fg))]">
          {step.title}
        </h2>
        <p className="font-body text-base text-[hsl(var(--fg-muted))] max-w-md leading-relaxed">
          {step.subtitle}
        </p>
      </div>

      {/* Terminal side */}
      <div className={!isEven ? 'lg:order-1' : ''}>
        <div className="code-block">
          <div className="code-block-header">
            <div className="code-dot bg-[#ff5f57]" />
            <div className="code-dot bg-[#febc2e]" />
            <div className="code-dot bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
              {step.terminal.title}
            </span>
          </div>
          <div className="p-5">
            {/* Bar chart type */}
            {step.terminal.content && (
              <div className="space-y-4">
                {step.terminal.content.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-mono text-xs text-[hsl(var(--code-dim))]">{item.label}</span>
                      <span className="font-mono text-xs text-[hsl(var(--fg))] tabular-nums">{item.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[hsl(var(--bg))] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${item.bar}%` } : {}}
                        transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(142,72%,45%)]"
                      />
                    </div>
                  </div>
                ))}
                {step.terminal.footer && (
                  <p className="font-mono text-xs text-[hsl(var(--primary))] mt-3 pt-3 border-t border-[hsl(var(--code-border))]">
                    {step.terminal.footer}
                  </p>
                )}
              </div>
            )}

            {/* Code type */}
            {step.terminal.code && (
              <div>
                <pre className="font-mono text-xs sm:text-sm text-[hsl(var(--code-fg))] leading-relaxed whitespace-pre-wrap overflow-x-auto">
                  {step.terminal.code}
                </pre>
                {step.terminal.footer && (
                  <p className="font-mono text-xs text-[hsl(var(--primary))] mt-3 pt-3 border-t border-[hsl(var(--code-border))]">
                    {step.terminal.footer}
                  </p>
                )}
              </div>
            )}

            {/* Terminal lines type */}
            {step.terminal.lines && (
              <div className="space-y-3 font-mono text-xs sm:text-sm">
                {step.terminal.lines.map((line, i) => (
                  <div key={i}>
                    <div className="text-[hsl(var(--code-fg))]">{line.cmd}</div>
                    <div className="text-[hsl(var(--code-dim))] mt-0.5 flex items-center gap-2">
                      <span className="text-[hsl(var(--primary))]">✓</span>
                      <span>{line.result}</span>
                      <span className="text-[hsl(var(--code-dim),0.5)] ml-auto">{line.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const PipelineSection = () => {
  return (
    <section id="pipeline" className="py-[var(--section-py)]">
      <div className="mx-auto w-[var(--container)] space-y-24 md:space-y-32">
        {steps.map((step, index) => (
          <StepSection key={step.number} step={step} index={index} />
        ))}
      </div>
    </section>
  );
};
