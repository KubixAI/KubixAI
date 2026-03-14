const LOGO_URL = 'https://customer-assets.emergentagent.com/job_5ba1b6b4-30f0-4512-a624-96c969a370d5/artifacts/tbrvzfe4_image.png';

const footerLinks = {
  Product: [
    { label: 'VS Code Extension', href: '#' },
    { label: 'CLI', href: '#' },
    { label: 'AI Agent', href: '#' },
    { label: 'GPU Sandboxes', href: '#' },
    { label: 'Pricing', href: '#pricing' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'GPU Curriculum', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#waitlist' },
    { label: 'Privacy', href: '#' },
  ],
  Community: [
    { label: 'GitHub', href: '#' },
    { label: 'Discord', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'GPU Mode', href: '#' },
  ],
};

export const Footer = () => {
  return (
    <footer data-testid="site-footer" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--bg-elev-1),0.3)]">
      <div className="mx-auto w-[var(--container)] py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src={LOGO_URL} alt="Kubix.ai" className="w-8 h-8" />
              <span className="font-display text-lg font-semibold text-[hsl(var(--fg))]">
                Kubix<span className="text-[hsl(var(--primary))]">.ai</span>
              </span>
            </a>
            <p className="font-body text-xs text-[hsl(var(--fg-muted))] leading-relaxed max-w-[200px]">
              AI GPU Performance Engineer. Making every team's models run 2-10x faster.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-xs font-semibold text-[hsl(var(--fg))] mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-xs text-[hsl(var(--fg-muted))] hover:text-[hsl(var(--fg))] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[11px] text-[hsl(var(--fg-muted),0.5)]">
            &copy; {new Date().getFullYear()} Kubix.ai. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-[hsl(var(--fg-muted),0.4)]">
              Making GPUs go brrr since 2025
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
