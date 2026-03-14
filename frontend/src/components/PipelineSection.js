import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Activity, Search, Code, Server } from 'lucide-react';

/* ═══════════════════════════════════════════════
   01 / PROFILE — Animated SM Utilization Heatmap
   ═══════════════════════════════════════════════ */
const heatmapData = [
  { label: 'Compute Throughput', value: 42, suffix: '%' },
  { label: 'Memory Bandwidth', value: 62, suffix: '%' },
  { label: 'Occupancy', value: 84, suffix: '%' },
  { label: 'Warp Efficiency', value: 98, suffix: '%' },
];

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

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => setGrid(generateHeatmapGrid()), 2500);
    return () => clearInterval(interval);
  }, [isInView]);

  useEffect(() => {
    if (!isInView) return;
    const dur = 1500, steps = 40, iv = dur / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = Math.min(step / steps, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCounters(heatmapData.map(d => Math.round(d.value * e)));
      if (step >= steps) clearInterval(timer);
    }, iv);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">SM Utilization &mdash; NVIDIA B200</span>
      </div>
      <div className="p-5 space-y-5">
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
        <div className="space-y-3">
          {heatmapData.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}>
              <div className="flex justify-between mb-1">
                <span className="font-mono text-[11px] text-[hsl(var(--code-dim))]">{item.label}</span>
                <span className="font-mono text-[11px] text-[hsl(var(--fg))] tabular-nums">{counters[i]}{item.suffix}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[hsl(var(--bg))] overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${item.value}%` } : {}} transition={{ duration: 1.2, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${item.value > 80 ? 'bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(142,72%,45%)]' : item.value > 50 ? 'bg-gradient-to-r from-yellow-500 to-[hsl(var(--primary))]' : 'bg-gradient-to-r from-red-400 to-yellow-500'}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.5, delay: 1.4 }} className="flex items-center gap-2 pt-3 border-t border-[hsl(var(--code-border))]">
          <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
          <span className="font-mono text-xs text-[hsl(var(--primary))]">Memory bound &middot; 62% BW utilization</span>
        </motion.div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   02 / DIAGNOSE — Code diff + explanation + typing
   ═══════════════════════════════════════════════ */
const beforeCode = [
  { text: '  output[i] = input[i] * scale;', color: 'dim' },
  { text: '}', color: 'dim' },
];

const afterCode = [
  { text: '// After: use shared memory tiling', color: 'comment' },
  { text: '__shared__ float tile[TILE_SIZE];', color: 'keyword' },
  { text: 'for (int t = 0; t < N; t += TILE_SIZE) {', color: 'keyword' },
  { text: '  tile[threadIdx.x] = input[t + threadIdx.x];', color: 'normal' },
  { text: '  __syncthreads();', color: 'keyword' },
  { text: '  // Process tile...', color: 'comment' },
  { text: '}', color: 'normal' },
];

const explanationLines = [
  'This tiling approach should improve L2 cache locality and reduce global memory bandwidth pressure.',
  'Based on similar kernels, you can expect a 1.5-2x speedup.',
  '',
  'You can verify by re-profiling and checking if L2 hit rate improves.',
];

const codeColorMap = {
  dim: 'text-[hsl(215,20%,45%)]',
  comment: 'text-[hsl(84,84%,55%)] italic',
  keyword: 'text-[hsl(200,80%,65%)]',
  normal: 'text-[hsl(210,40%,88%)]',
};

const DiagnoseVisual = ({ isInView }) => {
  const [beforeVisible, setBeforeVisible] = useState(0);
  const [afterVisible, setAfterVisible] = useState(0);
  const [explanationVisible, setExplanationVisible] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    if (!isInView) return;
    let cancelled = false;

    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    const run = async () => {
      await wait(300);
      // Show before code
      for (let i = 1; i <= beforeCode.length; i++) {
        if (cancelled) return;
        setBeforeVisible(i);
        await wait(200);
      }
      await wait(500);
      // Show after code line by line
      for (let i = 1; i <= afterCode.length; i++) {
        if (cancelled) return;
        setAfterVisible(i);
        await wait(180);
      }
      await wait(600);
      // Show explanation
      for (let i = 1; i <= explanationLines.length; i++) {
        if (cancelled) return;
        setExplanationVisible(i);
        await wait(350);
      }
      await wait(400);
      if (cancelled) return;
      setShowInput(true);
      // Type placeholder text
      await wait(300);
      const placeholder = 'Ask anything about GPU optimization...';
      for (let i = 0; i <= placeholder.length; i++) {
        if (cancelled) return;
        setInputText(placeholder.slice(0, i));
        await wait(30);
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
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">Diagnosis Report</span>
      </div>
      <div className="p-5 space-y-4">
        {/* Code block area */}
        <div className="rounded-lg bg-[hsl(222,47%,4%)] border border-[hsl(220,20%,14%)] p-4">
          {/* Before code (dimmed) */}
          <div className="font-mono text-xs sm:text-sm leading-relaxed">
            {beforeCode.slice(0, beforeVisible).map((line, i) => (
              <motion.div
                key={`before-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={codeColorMap[line.color]}
              >
                {line.text}
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          {beforeVisible >= beforeCode.length && afterVisible > 0 && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4 }}
              className="my-3 h-px bg-gradient-to-r from-transparent via-[hsl(84,84%,55%,0.4)] to-transparent origin-left"
            />
          )}

          {/* After code (highlighted) */}
          <div className="font-mono text-xs sm:text-sm leading-relaxed">
            {afterCode.slice(0, afterVisible).map((line, i) => (
              <motion.div
                key={`after-${i}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={codeColorMap[line.color]}
              >
                {line.text}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Explanation text */}
        <div className="space-y-2">
          {explanationLines.slice(0, explanationVisible).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="font-body text-xs sm:text-sm text-[hsl(var(--fg-muted))] leading-relaxed"
            >
              {line || '\u00A0'}
            </motion.p>
          ))}
        </div>

        {/* Input field */}
        <AnimatePresence>
          {showInput && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div className="w-full px-4 py-2.5 rounded-lg bg-[hsl(222,47%,4%)] border border-[hsl(220,20%,18%)] font-mono text-xs sm:text-sm text-[hsl(var(--fg-muted),0.5)]">
                {inputText}
                <span className="animate-pulse text-[hsl(var(--primary))]">{'\u2588'}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   03 / PATCH — PTX instruction list with bars
   ═══════════════════════════════════════════════ */
const ptxInstructions = [
  { num: 1,  instr: 'ld.param.u64 %rd1, [param_0]', cycles: 18 },
  { num: 2,  instr: 'ld.param.u64 %rd2, [param_1]', cycles: 18 },
  { num: 3,  instr: 'cvta.to.global.u64 %rd4, %rd2', cycles: 22 },
  { num: 4,  instr: 'mul.wide.s32 %rd7, %r1, 4', cycles: 15 },
  { num: 5,  instr: 'add.s64 %rd8, %rd4, %rd7', cycles: 8 },
  { num: 6,  instr: 'ld.global.f32 %f1, [%rd8]', cycles: 95 },
  { num: 7,  instr: 'cvta.to.global.u64 %rd5, %rd3', cycles: 22 },
  { num: 8,  instr: 'add.s64 %rd9, %rd5, %rd7', cycles: 8 },
  { num: 9,  instr: 'ld.global.f32 %f2, [%rd9]', cycles: 95 },
  { num: 10, instr: 'add.f32 %f3, %f1, %f2', cycles: 5 },
  { num: 11, instr: 'cvta.to.global.u64 %rd6, %rd1', cycles: 22 },
  { num: 12, instr: 'add.s64 %rd10, %rd6, %rd7', cycles: 8 },
  { num: 13, instr: 'st.global.f32 [%rd10], %f3', cycles: 85 },
  { num: 14, instr: 'ret', cycles: 4 },
];

const PatchVisual = ({ isInView }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    let cancelled = false;

    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    const run = async () => {
      await wait(400);
      for (let i = 1; i <= ptxInstructions.length; i++) {
        if (cancelled) return;
        setVisibleCount(i);
        await wait(140);
      }
      await wait(500);
      if (!cancelled) setShowFooter(true);
    };

    run();
    return () => { cancelled = true; };
  }, [isInView]);

  const maxCycles = 95;

  return (
    <div className="space-y-0">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 rounded-t-[var(--radius)] bg-[hsl(var(--bg-elev-2))] border border-[hsl(var(--border))] border-b-0">
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[hsl(var(--fg-muted))]">PTX Output</span>
        <span className="font-mono text-[10px] text-[hsl(var(--fg-muted))] tabular-nums">{visibleCount} Instructions</span>
      </div>

      {/* Instructions list */}
      <div className="rounded-b-[var(--radius)] bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] border-t-0 divide-y divide-[hsl(var(--border),0.4)] overflow-hidden">
        {ptxInstructions.slice(0, visibleCount).map((line) => (
          <motion.div
            key={line.num}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex items-center px-4 py-2 gap-3 group hover:bg-[hsl(var(--bg-elev-2),0.5)] transition-colors"
          >
            {/* Line number */}
            <span className="font-mono text-[11px] text-[hsl(var(--fg-muted),0.35)] tabular-nums w-5 text-right flex-shrink-0">
              {line.num}
            </span>

            {/* Instruction text */}
            <span className="font-mono text-xs sm:text-sm text-[hsl(var(--code-fg))] flex-grow min-w-0 truncate">
              {line.instr}
            </span>

            {/* Cycle bar */}
            <div className="flex items-center gap-2 flex-shrink-0 w-[80px]">
              <div className="flex-grow h-1 rounded-full bg-[hsl(var(--bg))] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(line.cycles / maxCycles) * 100}%` }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${
                    line.cycles > 80 ? 'bg-red-400' : line.cycles > 20 ? 'bg-yellow-400' : 'bg-[hsl(var(--primary))]'
                  }`}
                />
              </div>
            </div>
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
            className="flex items-center gap-2 mt-3 px-1"
          >
            <span className="text-[hsl(84,84%,55%)] text-sm">{'\u2713'}</span>
            <span className="font-mono text-xs text-[hsl(var(--primary))]">
              Verified at PTX level &middot; 36% fewer instructions
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   04 / GPU SANDBOXES — Terminal with typed commands + badges
   ═══════════════════════════════════════════════ */
const sandboxSequence = [
  { type: 'cmd', parts: [
    { text: '$ kubix tool ncu run --target ', color: 'normal' },
    { text: 'cloud-b200', color: 'badge-green' },
  ]},
  { type: 'response', text: '\u2713 Target ready', color: 'green', time: '0.8s', wait: 600 },
  { type: 'blank', wait: 300 },
  { type: 'cmd', parts: [
    { text: '$ kubix tool ncu analyze profile.ncu-rep', color: 'normal' },
  ]},
  { type: 'response', text: '\u2713 14 metrics collected', color: 'green', time: '2.1s', wait: 700 },
  { type: 'blank', wait: 300 },
  { type: 'cmd', parts: [
    { text: '$ kubix tool eval --target ', color: 'normal' },
    { text: 'cloud-mi300x', color: 'badge-red' },
  ]},
  { type: 'response', text: '\u2713 Target ready', color: 'green', time: '0.4s', wait: 500 },
  { type: 'blank', wait: 300 },
  { type: 'cmd', parts: [
    { text: '$ kubix tool eval --benchmark', color: 'normal' },
  ]},
  { type: 'response', text: '\u25cf Running benchmark...', color: 'dim', wait: 900 },
  { type: 'response', text: '\u2713 3.2x faster than baseline', color: 'highlight', time: '1.8s', wait: 600 },
];

const SandboxVisual = ({ isInView }) => {
  const [lines, setLines] = useState([]);
  const [typingParts, setTypingParts] = useState(null);
  const [typingIndex, setTypingIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isInView) return;
    let cancelled = false;
    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    const typeCommand = async (parts) => {
      // Build the full text first, then type character by character
      const fullText = parts.map(p => p.text).join('');
      for (let i = 0; i <= fullText.length; i++) {
        if (cancelled) return;
        setTypingParts(parts);
        setTypingIndex(i);
        await wait(18 + Math.random() * 14);
      }
    };

    const run = async () => {
      await wait(400);

      for (const item of sandboxSequence) {
        if (cancelled) return;

        if (item.type === 'cmd') {
          // Type the command
          await typeCommand(item.parts);
          if (cancelled) return;
          await wait(300);
          // Move to rendered lines
          setLines(prev => [...prev, { type: 'cmd', parts: item.parts }]);
          setTypingParts(null);
          setTypingIndex(0);
        }

        if (item.type === 'response') {
          await wait(item.wait);
          if (cancelled) return;
          setLines(prev => [...prev, { type: 'response', text: item.text, color: item.color, time: item.time }]);
        }

        if (item.type === 'blank') {
          await wait(item.wait);
        }
      }
    };

    run();
    return () => { cancelled = true; };
  }, [isInView]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines, typingIndex]);

  const renderCmdParts = (parts) => (
    <span>
      {parts.map((part, i) => {
        if (part.color === 'badge-green') {
          return <span key={i} className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[hsl(84,84%,55%,0.2)] text-[hsl(84,84%,55%)] border border-[hsl(84,84%,55%,0.3)]">{part.text}</span>;
        }
        if (part.color === 'badge-red') {
          return <span key={i} className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[rgba(239,68,68,0.2)] text-[rgb(248,113,113)] border border-[rgba(239,68,68,0.3)]">{part.text}</span>;
        }
        return <span key={i} className="text-[hsl(210,40%,92%)]">{part.text}</span>;
      })}
    </span>
  );

  // Build the currently typing text (character by character across parts)
  const renderTyping = () => {
    if (!typingParts) return null;
    const fullText = typingParts.map(p => p.text).join('');
    const visibleText = fullText.slice(0, typingIndex);

    let charCount = 0;
    return (
      <span>
        {typingParts.map((part, pi) => {
          const start = charCount;
          charCount += part.text.length;
          const partVisible = visibleText.slice(start, start + part.text.length);

          if (partVisible.length === 0) return null;

          if (part.color === 'badge-green' && partVisible === part.text) {
            return <span key={pi} className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[hsl(84,84%,55%,0.2)] text-[hsl(84,84%,55%)] border border-[hsl(84,84%,55%,0.3)]">{partVisible}</span>;
          }
          if (part.color === 'badge-red' && partVisible === part.text) {
            return <span key={pi} className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[rgba(239,68,68,0.2)] text-[rgb(248,113,113)] border border-[rgba(239,68,68,0.3)]">{partVisible}</span>;
          }
          return <span key={pi} className="text-[hsl(210,40%,92%)]">{partVisible}</span>;
        })}
        <span className="animate-pulse text-[hsl(var(--primary))]">{'\u2588'}</span>
      </span>
    );
  };

  const responseColorMap = {
    green: 'text-[hsl(84,84%,55%)]',
    dim: 'text-[hsl(215,20%,60%)]',
    highlight: 'text-white font-bold',
  };

  return (
    <div className="space-y-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 rounded-t-[var(--radius)] bg-[hsl(var(--bg-elev-2))] border border-[hsl(var(--border))] border-b-0">
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[hsl(var(--fg-muted))]">GPU Sandbox</span>
        <span className="font-mono text-[10px] text-[hsl(var(--primary))]">on-demand</span>
      </div>

      {/* Terminal window */}
      <div className="rounded-b-[var(--radius)] bg-[hsl(222,45%,4%)] border border-[hsl(var(--border))] border-t-0 overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2 border-b border-[hsl(220,20%,14%)] bg-[hsl(222,40%,6%)]">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[10px] text-[hsl(var(--code-dim))]">kubix &mdash; terminal</span>
        </div>

        <div ref={scrollRef} className="p-4 font-mono text-xs sm:text-sm leading-relaxed space-y-1 min-h-[240px] max-h-[300px] overflow-y-auto terminal-scrollbar">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={line.type === 'cmd' ? 'mt-2 first:mt-0' : ''}
            >
              {line.type === 'cmd' && renderCmdParts(line.parts)}
              {line.type === 'response' && (
                <div className={`flex items-center ${responseColorMap[line.color] || 'text-[hsl(215,20%,60%)]'}`}>
                  <span className="pl-2">{line.text}</span>
                  {line.time && (
                    <span className="ml-auto text-[hsl(var(--fg-muted),0.4)] tabular-nums text-[11px]">{line.time}</span>
                  )}
                </div>
              )}
            </motion.div>
          ))}

          {/* Currently typing */}
          {typingParts && (
            <div className="mt-2">{renderTyping()}</div>
          )}

          {/* Idle cursor */}
          {!typingParts && lines.length > 0 && lines.length < sandboxSequence.filter(s => s.type !== 'blank').length && (
            <div className="text-[hsl(84,84%,55%)] mt-2">
              <span className="mr-1">{'\u25B6'}</span>
              <span className="animate-pulse">{'\u2588'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Pipeline Section Wrapper
   ═══════════════════════════════════════════════ */
const visuals = [ProfileVisual, DiagnoseVisual, PatchVisual, SandboxVisual];

const steps = [
  { number: '01', label: 'Profile', title: 'Runs real profilers on your code.', subtitle: 'NSight Compute, ROCProfiler, PyTorch Profiler, and more.', icon: Activity },
  { number: '02', label: 'Diagnose', title: 'Reads traces and finds the bottleneck.', subtitle: "Cross-references profile, docs, and code to explain what's slow and why.", icon: Search },
  { number: '03', label: 'Patch', title: 'Writes and validates the fix.', subtitle: 'Generates optimized code and checks PTX, SASS, and IR to verify the change at the compiler level.', icon: Code },
  { number: '04', label: 'GPU Sandboxes', title: 'Runs on real GPUs.', subtitle: 'On-demand environments for profiling, benchmarking, and testing on actual hardware.', icon: Server },
];

const StepSection = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isEven = index % 2 === 0;
  const Visual = visuals[index];

  return (
    <div ref={ref} data-testid="pipeline-step-section" className="relative">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={!isEven ? 'lg:order-2' : ''}
        >
          <motion.div initial={{ opacity: 0, x: -10 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 }} className="flex items-center gap-3 mb-4">
            <span className="font-mono text-4xl md:text-5xl font-bold text-[hsl(var(--primary),0.15)] tracking-tight leading-none">{step.number}</span>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[hsl(var(--primary))]">/ {step.label}</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}
            className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.02em] leading-tight mb-4 text-[hsl(var(--fg))]">{step.title}</motion.h2>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }}
            className="font-body text-base text-[hsl(var(--fg-muted))] max-w-md leading-relaxed">{step.subtitle}</motion.p>
        </motion.div>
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
