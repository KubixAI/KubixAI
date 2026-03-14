import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Activity, Search, Code, Server } from 'lucide-react';

/* ─────────────────────────────────────────────
   01 / PROFILE — Animated SM Utilization Heatmap
   ───────────────────────────────────────────── */
const heatmapData = [
  { label: 'Compute Throughput', value: 42, suffix: '%' },
  { label: 'Memory Bandwidth', value: 62, suffix: '%' },
  { label: 'Occupancy', value: 84, suffix: '%' },
  { label: 'Warp Efficiency', value: 98, suffix: '%' },
];

// Generate 8x8 heatmap grid cells with random intensity
const generateHeatmapGrid = () => {
  const cells = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 10; c++) {
      cells.push(Math.random());
    }
  }
  return cells;
};

const ProfileVisual = ({ isInView }) => {
  const [grid, setGrid] = useState(() => generateHeatmapGrid());
  const [counters, setCounters] = useState(heatmapData.map(() => 0));

  // Animate heatmap cells periodically
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setGrid(generateHeatmapGrid());
    }, 2500);
    return () => clearInterval(interval);
  }, [isInView]);

  // Animate counters on view
  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCounters(heatmapData.map(d => Math.round(d.value * eased)));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
          SM Utilization &mdash; NVIDIA B200
        </span>
      </div>
      <div className="p-5 space-y-5">
        {/* Heatmap Grid */}
        <div>
          <p className="font-mono text-[10px] text-[hsl(var(--code-dim))] mb-2 uppercase tracking-wider">SM Activity Map</p>
          <div className="grid grid-cols-10 gap-1">
            {grid.map((intensity, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-sm"
                animate={{
                  backgroundColor: intensity > 0.7
                    ? `rgba(163, 230, 53, ${0.3 + intensity * 0.5})`
                    : intensity > 0.4
                    ? `rgba(163, 230, 53, ${0.1 + intensity * 0.25})`
                    : `rgba(163, 230, 53, ${intensity * 0.12})`,
                }}
                transition={{ duration: 0.8, delay: i * 0.015, ease: 'easeInOut' }}
              />
            ))}
          </div>
        </div>

        {/* Animated Bars */}
        <div className="space-y-3">
          {heatmapData.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
            >
              <div className="flex justify-between mb-1">
                <span className="font-mono text-[11px] text-[hsl(var(--code-dim))]">{item.label}</span>
                <span className="font-mono text-[11px] text-[hsl(var(--fg))] tabular-nums">{counters[i]}{item.suffix}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[hsl(var(--bg))] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${item.value}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${
                    item.value > 80
                      ? 'bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(142,72%,45%)]'
                      : item.value > 50
                      ? 'bg-gradient-to-r from-yellow-500 to-[hsl(var(--primary))]'
                      : 'bg-gradient-to-r from-red-400 to-yellow-500'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="flex items-center gap-2 pt-3 border-t border-[hsl(var(--code-border))]"
        >
          <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
          <span className="font-mono text-xs text-[hsl(var(--primary))]">
            Memory bound &middot; 62% BW utilization
          </span>
        </motion.div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   02 / DIAGNOSE — Typing diagnosis with live reveal
   ───────────────────────────────────────────── */
const diagnosisLines = [
  { text: '> Analyzing kernel: matmul_f32_4096x4096', color: 'cmd', wait: 0 },
  { text: '', color: 'dim', wait: 400 },
  { text: '  Bottleneck: MEMORY BOUND', color: 'highlight', wait: 600 },
  { text: '  - L2 cache hit rate: 34% (expected >60%)', color: 'dim', wait: 350 },
  { text: '  - HBM bandwidth: 1.2 TB/s of 3.35 TB/s', color: 'dim', wait: 350 },
  { text: '  - Register pressure: 128 regs/thread', color: 'dim', wait: 350 },
  { text: '    limiting occupancy to 6 blocks/SM', color: 'dimmer', wait: 300 },
  { text: '', color: 'dim', wait: 200 },
  { text: '  Root cause: Uncoalesced memory access', color: 'green', wait: 500 },
  { text: '  pattern in inner loop (stride = 4096)', color: 'green', wait: 300 },
  { text: '', color: 'dim', wait: 200 },
  { text: '  Recommendation: Tile to shared memory', color: 'highlight', wait: 500 },
  { text: '  with 32x32 blocks, use float4 loads', color: 'highlight', wait: 0 },
];

const diagColorMap = {
  cmd: 'text-[hsl(210,40%,92%)]',
  dim: 'text-[hsl(215,20%,60%)]',
  dimmer: 'text-[hsl(215,20%,50%)]',
  green: 'text-[hsl(84,84%,55%)]',
  highlight: 'text-white font-medium',
};

const DiagnoseVisual = ({ isInView }) => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [scanProgress, setScanProgress] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isInView || startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;

    const run = async () => {
      // Scanning animation first
      for (let i = 0; i <= 100; i += 3) {
        if (cancelled) return;
        setScanProgress(i);
        await new Promise(r => setTimeout(r, 25));
      }
      setScanProgress(100);
      await new Promise(r => setTimeout(r, 400));

      // Reveal lines sequentially
      for (let i = 0; i < diagnosisLines.length; i++) {
        if (cancelled) return;
        await new Promise(r => setTimeout(r, diagnosisLines[i].wait));
        setVisibleLines(prev => [...prev, diagnosisLines[i]]);
      }
    };

    run();
    return () => { cancelled = true; };
  }, [isInView]);

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
          Diagnosis Report
        </span>
      </div>
      <div className="p-5 space-y-4">
        {/* Scanning progress bar */}
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-[10px] text-[hsl(var(--code-dim))] uppercase tracking-wider">
              {scanProgress < 100 ? 'Scanning kernel...' : 'Analysis complete'}
            </span>
            <span className="font-mono text-[10px] text-[hsl(var(--primary))] tabular-nums">{Math.min(scanProgress, 100)}%</span>
          </div>
          <div className="h-1 rounded-full bg-[hsl(var(--bg))] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[hsl(var(--primary))]"
              animate={{ width: `${scanProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Diagnosis lines */}
        <div className="font-mono text-xs sm:text-sm leading-relaxed min-h-[180px]">
          {visibleLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={diagColorMap[line.color] || 'text-[hsl(210,40%,92%)]'}
            >
              {line.text || '\u00A0'}
            </motion.div>
          ))}
          {visibleLines.length < diagnosisLines.length && scanProgress >= 100 && (
            <span className="inline-block w-2 h-4 bg-[hsl(var(--primary))] animate-pulse ml-1" />
          )}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   03 / PATCH — PTX output with animated lines + horizontal bars
   ───────────────────────────────────────────── */
const ptxInstructions = [
  { num: 1,  instr: 'ld.param.u64', args: '%rd1, [param_0]', cycles: 18 },
  { num: 2,  instr: 'ld.param.u64', args: '%rd2, [param_1]', cycles: 18 },
  { num: 3,  instr: 'cvta.to.global.u64', args: '%rd4, %rd2', cycles: 22 },
  { num: 4,  instr: 'mul.wide.s32', args: '%rd7, %r1, 4', cycles: 15 },
  { num: 5,  instr: 'add.s64', args: '%rd8, %rd4, %rd7', cycles: 8 },
  { num: 6,  instr: 'ld.global.f32', args: '%f1, [%rd8]', cycles: 95 },
  { num: 7,  instr: 'cvta.to.global.u64', args: '%rd5, %rd3', cycles: 22 },
  { num: 8,  instr: 'add.s64', args: '%rd9, %rd5, %rd7', cycles: 8 },
  { num: 9,  instr: 'ld.global.f32', args: '%f2, [%rd9]', cycles: 95 },
  { num: 10, instr: 'add.f32', args: '%f3, %f1, %f2', cycles: 5 },
  { num: 11, instr: 'cvta.to.global.u64', args: '%rd6, %rd1', cycles: 22 },
  { num: 12, instr: 'add.s64', args: '%rd10, %rd6, %rd7', cycles: 8 },
  { num: 13, instr: 'st.global.f32', args: '[%rd10], %f3', cycles: 85 },
  { num: 14, instr: 'ret', args: '', cycles: 4 },
];

const PatchVisual = ({ isInView }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showFooter, setShowFooter] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isInView || startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;
    const run = async () => {
      for (let i = 1; i <= ptxInstructions.length; i++) {
        if (cancelled) return;
        await new Promise(r => setTimeout(r, 120));
        setVisibleCount(i);
      }
      await new Promise(r => setTimeout(r, 500));
      if (!cancelled) setShowFooter(true);
    };
    run();
    return () => { cancelled = true; };
  }, [isInView]);

  const maxCycles = 95;

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
          PTX Output &mdash; {visibleCount} / 14 instructions
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="space-y-0.5 font-mono text-[11px] sm:text-xs min-h-[260px]">
          {ptxInstructions.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={line.num}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex items-center gap-2 group"
            >
              <span className="w-5 text-right text-[hsl(var(--code-dim),0.4)] tabular-nums flex-shrink-0">
                {line.num}
              </span>
              <span className="text-[hsl(84,84%,55%)]">{line.instr}</span>
              <span className="text-[hsl(var(--code-fg))]">{line.args}</span>
              <span className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                <motion.div
                  className="h-1 rounded-full bg-gradient-to-r from-[hsl(var(--primary),0.6)] to-[hsl(var(--primary))]"
                  initial={{ width: 0 }}
                  animate={{ width: `${(line.cycles / maxCycles) * 50}px` }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <span className="text-[hsl(var(--code-dim),0.4)] tabular-nums text-[9px] w-6 text-right">
                  {line.cycles}
                </span>
              </span>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <AnimatePresence>
          {showFooter && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 pt-3 mt-2 border-t border-[hsl(var(--code-border))]"
            >
              <span className="text-[hsl(84,84%,55%)] text-sm">{'\u2713'}</span>
              <span className="font-mono text-xs text-[hsl(var(--primary))]">
                Verified at PTX level &middot; 36% fewer instructions
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   04 / GPU SANDBOXES — Sequential command execution
   ───────────────────────────────────────────── */
const sandboxCmds = [
  {
    cmd: '$ kubix tool ncu run --target cloud-b200',
    steps: [
      { text: '\u25cf Provisioning B200...', color: 'dim', wait: 600 },
      { text: '\u2713 Target ready', color: 'green', time: '0.8s', wait: 400 },
    ],
  },
  {
    cmd: '$ kubix tool ncu analyze profile.ncu-rep',
    steps: [
      { text: '\u25cf Analyzing profile...', color: 'dim', wait: 700 },
      { text: '\u2713 14 metrics collected', color: 'green', time: '2.1s', wait: 400 },
    ],
  },
  {
    cmd: '$ kubix tool eval --target cloud-mi300x',
    steps: [
      { text: '\u25cf Provisioning MI300X...', color: 'dim', wait: 500 },
      { text: '\u2713 Target ready', color: 'green', time: '0.4s', wait: 400 },
    ],
  },
  {
    cmd: '$ kubix tool eval --benchmark',
    steps: [
      { text: '\u25cf Running benchmark...', color: 'dim', wait: 800 },
      { text: '\u2713 3.2x faster than baseline', color: 'highlight', time: '1.8s', wait: 0 },
    ],
  },
];

const sandboxColorMap = {
  dim: 'text-[hsl(215,20%,60%)]',
  green: 'text-[hsl(84,84%,55%)]',
  highlight: 'text-white font-bold',
};

const SandboxVisual = ({ isInView }) => {
  const [lines, setLines] = useState([]);
  const [typingText, setTypingText] = useState('');
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isInView || startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;

    const typeCmd = async (text) => {
      for (let i = 0; i <= text.length; i++) {
        if (cancelled) return;
        setTypingText(text.slice(0, i));
        await new Promise(r => setTimeout(r, 18 + Math.random() * 12));
      }
    };

    const run = async () => {
      await new Promise(r => setTimeout(r, 300));

      for (const block of sandboxCmds) {
        if (cancelled) return;

        // Type command
        await typeCmd(block.cmd);
        if (cancelled) return;
        await new Promise(r => setTimeout(r, 300));

        // Move to lines
        setLines(prev => [...prev, { text: block.cmd, type: 'cmd' }]);
        setTypingText('');

        // Show step responses
        for (const step of block.steps) {
          if (cancelled) return;
          await new Promise(r => setTimeout(r, step.wait));
          setLines(prev => [...prev, { text: step.text, type: step.color, time: step.time }]);
        }

        if (cancelled) return;
        await new Promise(r => setTimeout(r, 500));
      }
    };

    run();
    return () => { cancelled = true; };
  }, [isInView]);

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
          kubix &mdash; gpu sandbox
        </span>
      </div>
      <div className="p-5">
        <div className="font-mono text-xs sm:text-sm leading-relaxed space-y-0.5 min-h-[220px]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`flex items-center ${
                line.type === 'cmd'
                  ? 'text-[hsl(210,40%,92%)] mt-2 first:mt-0'
                  : sandboxColorMap[line.type] || 'text-[hsl(215,20%,60%)]'
              }`}
            >
              <span>{line.text}</span>
              {line.time && (
                <span className="ml-auto text-[hsl(var(--code-dim),0.4)] tabular-nums text-[11px]">
                  {line.time}
                </span>
              )}
            </motion.div>
          ))}

          {/* Typing cursor */}
          {typingText ? (
            <div className="text-[hsl(210,40%,92%)]">
              {typingText}
              <span className="animate-pulse">{'\u2588'}</span>
            </div>
          ) : lines.length > 0 && lines.length < 12 ? (
            <div className="text-[hsl(84,84%,55%)] mt-2">
              <span className="mr-1">{'\u25B6'}</span>
              <span className="animate-pulse">{'\u2588'}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Pipeline Step Wrapper
   ───────────────────────────────────────────── */
const visuals = [ProfileVisual, DiagnoseVisual, PatchVisual, SandboxVisual];

const steps = [
  {
    number: '01', label: 'Profile',
    title: 'Runs real profilers on your code.',
    subtitle: 'NSight Compute, ROCProfiler, PyTorch Profiler, and more.',
    icon: Activity,
  },
  {
    number: '02', label: 'Diagnose',
    title: 'Reads traces and finds the bottleneck.',
    subtitle: "Cross-references profile, docs, and code to explain what's slow and why.",
    icon: Search,
  },
  {
    number: '03', label: 'Patch',
    title: 'Writes and validates the fix.',
    subtitle: 'Generates optimized code and checks PTX, SASS, and IR to verify the change at the compiler level.',
    icon: Code,
  },
  {
    number: '04', label: 'GPU Sandboxes',
    title: 'Runs on real GPUs.',
    subtitle: 'On-demand environments for profiling, benchmarking, and testing on actual hardware.',
    icon: Server,
  },
];

const StepSection = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isEven = index % 2 === 0;
  const Visual = visuals[index];

  return (
    <div ref={ref} data-testid="pipeline-step-section" className="relative">
      <div
        className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
          !isEven ? '' : ''
        }`}
      >
        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={!isEven ? 'lg:order-2' : ''}
        >
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="font-mono text-4xl md:text-5xl font-bold text-[hsl(var(--primary),0.15)] tracking-tight leading-none">
              {step.number}
            </span>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[hsl(var(--primary))]">
              / {step.label}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.02em] leading-tight mb-4 text-[hsl(var(--fg))]"
          >
            {step.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-body text-base text-[hsl(var(--fg-muted))] max-w-md leading-relaxed"
          >
            {step.subtitle}
          </motion.p>
        </motion.div>

        {/* Visual side */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className={!isEven ? 'lg:order-1' : ''}
        >
          <Visual isInView={isInView} />
        </motion.div>
      </div>
    </div>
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
