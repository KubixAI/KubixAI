import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import { toast } from 'sonner';

const commands = [
  {
    id: 'clone',
    label: 'Clone Repository',
    command: 'git clone https://github.com/Kubix-AI/kubix.git',
  },
  {
    id: 'navigate',
    label: 'Navigate to Directory',
    command: 'cd kubix',
  },
  {
    id: 'setup',
    label: 'Run Setup',
    command: 'bash setup.sh',
  },
];

const CommandBlock = ({ label, command, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      toast.success('Command copied to clipboard!', {
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy command');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group"
    >
      {/* Step number */}
      <div className="absolute -left-3 -top-3 sm:-left-4 sm:-top-4 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[hsl(var(--bg-elev-2))] border border-[hsl(var(--border))] flex items-center justify-center font-mono text-xs sm:text-sm font-semibold text-[hsl(var(--primary))] z-10">
        {index + 1}
      </div>

      {/* Command card */}
      <div
        data-testid={`install-command-${index + 1}`}
        className="relative bg-[hsl(var(--code-bg))] border border-[hsl(var(--code-border))] rounded-[var(--radius-lg)] p-5 sm:p-6 hover:border-[rgba(163,230,53,0.35)] hover:shadow-[var(--shadow-glow)] transition-all duration-300"
      >
        {/* Label */}
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[hsl(var(--fg-muted))]">
            {label}
          </span>
          <button
            onClick={handleCopy}
            data-testid={`copy-command-${index + 1}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--bg-elev-2))] text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--primary))] transition-colors duration-200 font-mono text-xs"
            aria-label={`Copy ${label}`}
          >
            {copied ? (
              <>
                <Check size={14} />
                <span className="hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Command */}
        <div className="font-mono text-sm sm:text-base text-[hsl(var(--code-fg))] leading-relaxed overflow-x-auto whitespace-nowrap scrollbar-thin">
          <code>{command}</code>
        </div>

        {/* Scanline effect (subtle) */}
        <div className="absolute inset-0 pointer-events-none rounded-[var(--radius-lg)] opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(163,230,53,0.8)_2px,rgba(163,230,53,0.8)_3px)]" />
      </div>
    </motion.div>
  );
};

export const InstallationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="installation"
      ref={ref}
      data-testid="installation-section"
      className="py-[var(--section-py)] bg-[hsl(var(--bg))]"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Terminal size={20} className="text-[hsl(var(--primary))]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[hsl(var(--primary))]">
              Quick Start
            </span>
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[hsl(var(--fg))] mb-4">
            Get Started in Minutes
          </h2>
          
          <p className="font-body text-base sm:text-lg text-[hsl(var(--fg-muted))] max-w-2xl mx-auto leading-relaxed">
            Install Kubix.ai locally and start optimizing your GPU workloads. Works on Linux and macOS.
          </p>
        </motion.div>

        {/* Command blocks */}
        <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6">
          {commands.map((cmd, index) => (
            <CommandBlock
              key={cmd.id}
              label={cmd.label}
              command={cmd.command}
              index={index}
            />
          ))}
        </div>

        {/* Requirements note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="font-mono text-xs sm:text-sm text-[hsl(var(--fg-muted))] opacity-70">
            Requires: Git, Bash · Supported: Linux, macOS
          </p>
        </motion.div>
      </div>
    </section>
  );
};
