import { useState, useEffect, useRef, useCallback } from 'react';

const KUBIX_ASCII = `
 \u2588\u2588\u2557  \u2588\u2588\u2557\u2588\u2588\u2557   \u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2557\u2588\u2588\u2557  \u2588\u2588\u2557
 \u2588\u2588\u2551 \u2588\u2588\u2554\u255d\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2551\u255a\u2588\u2588\u2557\u2588\u2588\u2554\u255d
 \u2588\u2588\u2588\u2588\u2588\u2554\u255d \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255d\u2588\u2588\u2551 \u255a\u2588\u2588\u2588\u2554\u255d
 \u2588\u2588\u2554\u2550\u2588\u2588\u2557 \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2551 \u2588\u2588\u2554\u2588\u2588\u2557
 \u2588\u2588\u2551  \u2588\u2588\u2557\u255a\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255d\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255d\u2588\u2588\u2551\u2588\u2588\u2554\u255d \u2588\u2588\u2557
 \u255a\u2550\u255d  \u255a\u2550\u255d \u255a\u2550\u2550\u2550\u2550\u2550\u255d \u255a\u2550\u2550\u2550\u2550\u2550\u255d \u255a\u2550\u255d\u255a\u2550\u255d  \u255a\u2550\u255d`.trim();

const sequences = [
  {
    cmd: '$ kubix agent --template attention_optimization --arch blackwell',
    responses: [
      { text: '\u25cf Provisioning B200 workspace...', color: 'dim', wait: 600 },
      { text: '\u2713 Target ready                           0.8s', color: 'green', wait: 400 },
      { text: '\u25cf Profiling kernel with NCU...', color: 'dim', wait: 800 },
      { text: '\u2713 Collected 14 hardware metrics           2.1s', color: 'green', wait: 400 },
      { text: '\u25cf Diagnosing bottleneck...', color: 'dim', wait: 600 },
      { text: '  Memory bound @ 62% BW utilization', color: 'dimmer', wait: 300 },
      { text: '  Register pressure: 128 regs/thread', color: 'dimmer', wait: 300 },
      { text: '\u2713 Root cause: uncoalesced memory access', color: 'green', wait: 500 },
      { text: '\u25cf Generating optimized kernel...', color: 'dim', wait: 700 },
      { text: '\u2713 PTX verified: 36% fewer instructions    1.4s', color: 'green', wait: 400 },
      { text: '\u25cf Running benchmark...', color: 'dim', wait: 800 },
      { text: '\u2713 Correctness: bitwise-exact', color: 'green', wait: 400 },
      { text: '', color: 'dim', wait: 200 },
      { text: '  Result: 11.65x faster than baseline', color: 'highlight', wait: 0 },
    ],
  },
  {
    cmd: '$ kubix tool eval --target cloud-mi300x --benchmark',
    responses: [
      { text: '\u25cf Provisioning MI300X target...', color: 'dim', wait: 500 },
      { text: '\u2713 Target ready                           0.4s', color: 'green', wait: 400 },
      { text: '\u25cf Running AMD kernel optimization...', color: 'dim', wait: 900 },
      { text: '  DPP instructions + ISA-level row_bcast', color: 'dimmer', wait: 300 },
      { text: '  Eliminated shared memory shuffles', color: 'dimmer', wait: 300 },
      { text: '\u2713 Kernel compiled for gfx942              0.9s', color: 'green', wait: 400 },
      { text: '\u25cf Benchmarking...', color: 'dim', wait: 700 },
      { text: '\u2713 Correctness: verified', color: 'green', wait: 400 },
      { text: '', color: 'dim', wait: 200 },
      { text: '  Result: 9x faster than baseline', color: 'highlight', wait: 0 },
    ],
  },
];

const colorMap = {
  green: 'text-[hsl(84,84%,55%)]',
  dim: 'text-[hsl(215,20%,60%)]',
  dimmer: 'text-[hsl(215,20%,50%)]',
  highlight: 'text-white font-bold',
  cmd: 'text-[hsl(210,40%,92%)]',
};

export const KubixTerminal = () => {
  const [lines, setLines] = useState([]);
  const [typingText, setTypingText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const scrollRef = useRef(null);

  // Cursor blink
  useEffect(() => {
    const id = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(id);
  }, []);

  // Main animation loop using a cancellable approach
  useEffect(() => {
    let cancelled = false;

    const wait = (ms) =>
      new Promise((resolve) => {
        const id = setTimeout(() => resolve(), ms);
        // Store timeout id so we can conceptually cancel
        if (cancelled) clearTimeout(id);
      });

    const typeCmd = async (text) => {
      for (let i = 0; i <= text.length; i++) {
        if (cancelled) return;
        setTypingText(text.slice(0, i));
        await new Promise((r) => setTimeout(r, 22 + Math.random() * 18));
      }
    };

    const run = async () => {
      // Small initial delay to let component mount
      await wait(500);

      while (!cancelled) {
        setLines([]);
        setTypingText('');

        for (const seq of sequences) {
          if (cancelled) return;

          // Type the command character by character
          await typeCmd(seq.cmd);
          if (cancelled) return;
          await wait(400);

          // Move typed command into lines
          setLines((prev) => [...prev, { text: seq.cmd, color: 'cmd' }]);
          setTypingText('');

          // Show responses one by one
          for (const resp of seq.responses) {
            if (cancelled) return;
            await wait(resp.wait);
            if (cancelled) return;
            setLines((prev) => [...prev, { text: resp.text, color: resp.color }]);
          }

          // Pause between commands
          if (cancelled) return;
          await wait(3000);
        }

        // Pause before full restart
        if (cancelled) return;
        await wait(2000);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, typingText]);

  return (
    <div className="code-block w-full" data-testid="kubix-terminal">
      <div className="code-block-header">
        <div className="code-dot bg-[#ff5f57]" />
        <div className="code-dot bg-[#febc2e]" />
        <div className="code-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-[hsl(var(--code-dim))]">
          kubix &mdash; terminal
        </span>
      </div>
      <div className="p-4 md:p-5 text-left">
        {/* ASCII Art */}
        <pre className="font-mono text-[7px] sm:text-[9px] md:text-[10px] leading-tight text-[hsl(84,84%,55%)] mb-2 select-none whitespace-pre overflow-hidden">
          {KUBIX_ASCII}
        </pre>
        <div className="font-mono text-[10px] sm:text-xs text-[hsl(84,84%,55%)] mb-1">
          AI GPU Performance Engineer &bull; Profile &rarr; Diagnose &rarr; Patch &rarr; Verify
        </div>
        <div className="font-mono text-[10px] sm:text-xs text-[hsl(215,20%,60%)] mb-3">
          NVIDIA & AMD GPU Kernel Optimization
        </div>
        <div className="h-px bg-[rgba(163,230,53,0.3)] mb-3" />

        {/* Output area */}
        <div
          ref={scrollRef}
          className="font-mono text-xs sm:text-sm leading-relaxed max-h-[200px] sm:max-h-[260px] overflow-y-auto terminal-scrollbar space-y-0.5"
        >
          {lines.map((line, i) => (
            <div key={i} className={colorMap[line.color] || 'text-[hsl(210,40%,92%)]'}>
              {line.text || '\u00A0'}
            </div>
          ))}

          {/* Currently typing */}
          {typingText ? (
            <div className="text-[hsl(210,40%,92%)]">
              {typingText}
              <span className={cursorVisible ? 'opacity-100' : 'opacity-0'}>{'\u2588'}</span>
            </div>
          ) : (
            <div className="text-[hsl(84,84%,55%)] mt-1">
              <span className="mr-1">{'\u25B6'}</span>
              <span className={cursorVisible ? 'opacity-100' : 'opacity-0'}>{'\u2588'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
