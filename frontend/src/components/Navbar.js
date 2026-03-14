import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const LOGO_URL = 'https://customer-assets.emergentagent.com/job_5ba1b6b4-30f0-4512-a624-96c969a370d5/artifacts/tbrvzfe4_image.png';

const navLinks = [
  { label: 'Features', href: '#pipeline' },
  { label: 'Tools', href: '#tools' },
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 nav-blur border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-[hsl(222,47%,5%,0.85)] border-[hsl(220,20%,16%)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="mx-auto w-[var(--container)] flex items-center justify-between h-16 md:h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img src={LOGO_URL} alt="Kubix.ai" className="w-8 h-8 md:w-9 md:h-9" />
          <span className="font-display text-lg md:text-xl font-semibold tracking-tight text-[hsl(var(--fg))]">
            Kubix<span className="text-[hsl(var(--primary))]">.ai</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-display text-sm text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/profiler"
            data-testid="nav-profiler-button"
            className="font-display text-sm px-4 py-2 rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))] hover:border-[rgba(163,230,53,0.4)] hover:text-[hsl(var(--fg))] transition-colors duration-200"
          >
            Profiler
          </Link>
          <a
            href="#"
            data-testid="nav-download-button"
            className="inline-flex items-center gap-2 font-display text-sm px-4 py-2 rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-medium btn-glow"
          >
            <Download size={14} />
            Download
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[hsl(var(--fg-muted))]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[hsl(222,47%,5%,0.95)] nav-blur border-t border-[hsl(var(--border))] px-6 py-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-display text-sm text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))]"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[hsl(var(--border))]">
            <Link
              to="/profiler"
              onClick={() => setMobileOpen(false)}
              className="font-display text-sm text-center px-4 py-2.5 rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--fg-muted))]"
            >
              Profiler
            </Link>
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 font-display text-sm text-center px-4 py-2.5 rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-medium"
            >
              <Download size={14} />
              Download
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};
