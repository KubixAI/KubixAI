{
  "brand": {
    "name": "Kubix.ai",
    "tagline": "AI GPU Performance Engineer",
    "attributes": [
      "technical", 
      "trustworthy", 
      "high-precision", 
      "operator-grade", 
      "calm-but-electric (neon accents on matte dark)",
      "performance-obsessed"
    ],
    "positioning_notes": "Target audience is ML infra engineers + execs with high GPU burn. UI must feel like a premium developer tool (terminal clarity) fused with wafer.ai-style dark minimalism, with lime glow accents and numbered sections." 
  },

  "inspiration_refs": {
    "reference_site": {
      "url": "https://wafer.ai/",
      "what_to_copy": [
        "dark, low-noise background with subtle glow",
        "numbered feature sections with strong hierarchy",
        "terminal/code panels used as proof",
        "logo marquee motion",
        "tight spacing rhythm with generous section padding",
        "hover glows + scroll-triggered entrances"
      ]
    },
    "search_notes": {
      "sources": [
        "https://www.jetbrains.com/lp/mono/",
        "https://fonts.google.com/specimen/Space+Grotesk"
      ],
      "takeaways": [
        "Use Space Grotesk for headings for modern AI/infra tone; JetBrains Mono for terminal blocks and metrics.",
        "Motion should be purposeful: CTAs + section reveals, not body copy.",
        "Circuit/particle background should be subtle and performance-friendly (lazy load + reduced motion)."
      ]
    }
  },

  "image_urls": {
    "logo": [
      {
        "category": "brand",
        "description": "Primary logo provided by user (green 3D geometric cubes with circuit patterns). Use in navbar + footer + favicon.",
        "url": "https://customer-assets.emergentagent.com/job_5ba1b6b4-30f0-4512-a624-96c969a370d5/artifacts/tbrvzfe4_image.png"
      }
    ],
    "background_textures": [
      {
        "category": "decorative-background",
        "description": "Use as a very low-opacity (5–10%) hero overlay texture behind particles; blur + mask so it never competes with text.",
        "url": "https://images.unsplash.com/photo-1586072762246-4cd06eaaeeff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwyfHxkYXJrJTIwYWJzdHJhY3QlMjBjaXJjdWl0JTIwYm9hcmQlMjBuZW9uJTIwZ3JlZW4lMjBnbG93JTIwYmFja2dyb3VuZHxlbnwwfHx8Z3JlZW58MTc3MzQ3NTU1NHww&ixlib=rb-4.1.0&q=85"
      },
      {
        "category": "decorative-background",
        "description": "Secondary geometric/cube-ish texture for section separators or open-source section banner; keep opacity extremely low.",
        "url": "https://images.unsplash.com/photo-1662201966782-395ada85ec09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMDNkJTIwY3ViZXMlMjBnZW9tZXRyaWMlMjBkYXJrJTIwZ3JlZW4lMjBsaWdodHxlbnwwfHx8Z3JlZW58MTc3MzQ3NTU1Nnww&ixlib=rb-4.1.0&q=85"
      }
    ]
  },

  "design_tokens": {
    "notes": "Set tokens in index.css :root and .dark to avoid library defaults. This site is mandatory dark mode; keep a light mode token set anyway for future-proofing.",
    "css_custom_properties": {
      "colors": {
        "--bg": "222 47% 5%",
        "--bg-elev-1": "222 40% 7%",
        "--bg-elev-2": "223 34% 9%",
        "--fg": "210 40% 96%",
        "--fg-muted": "215 20% 70%",

        "--primary": "84 84% 55%",
        "--primary-2": "79 70% 45%",
        "--primary-fg": "222 47% 6%",

        "--border": "220 20% 16%",
        "--input": "220 20% 16%",
        "--ring": "84 84% 55%",

        "--success": "142 72% 45%",
        "--warning": "45 93% 52%",
        "--danger": "0 78% 55%",

        "--code-bg": "222 45% 4%",
        "--code-border": "220 20% 18%",
        "--code-fg": "210 40% 92%",
        "--code-dim": "215 20% 68%"
      },
      "radii": {
        "--radius": "14px",
        "--radius-sm": "10px",
        "--radius-lg": "18px"
      },
      "shadows": {
        "--shadow-elev": "0 12px 40px rgba(0,0,0,0.55)",
        "--shadow-glow": "0 0 0 1px rgba(163,230,53,0.20), 0 0 32px rgba(163,230,53,0.12)"
      },
      "spacing": {
        "--container": "min(1120px, calc(100% - 2rem))",
        "--section-py": "clamp(64px, 8vw, 120px)"
      }
    },

    "allowed_gradients": {
      "rule": "Use gradients only as subtle, large-area decorative overlays (<=20% viewport). No saturated purple/pink gradients.",
      "hero_overlay_examples": [
        "radial-gradient(60% 60% at 50% 0%, rgba(163,230,53,0.14) 0%, rgba(163,230,53,0.00) 60%)",
        "radial-gradient(40% 40% at 80% 20%, rgba(34,197,94,0.10) 0%, rgba(34,197,94,0.00) 62%)"
      ]
    }
  },

  "typography": {
    "font_pairing": {
      "headings": {
        "family": "Space Grotesk",
        "fallback": "ui-sans-serif, system-ui",
        "usage": "All headings + nav + CTA labels. Weight 500–700. Slight negative tracking on large headings for a compact tech feel.",
        "tailwind": "font-[var(--font-display)] tracking-[-0.02em]"
      },
      "body": {
        "family": "Inter",
        "fallback": "ui-sans-serif, system-ui",
        "usage": "Body copy, paragraphs, helper text. Keep it neutral to let the terminal/mono accents pop.",
        "tailwind": "font-[var(--font-body)]"
      },
      "mono": {
        "family": "JetBrains Mono",
        "fallback": "ui-monospace, SFMono-Regular",
        "usage": "Terminal blocks, API endpoints, metric labels, comparison table values.",
        "tailwind": "font-[var(--font-mono)]"
      }
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl",
      "h2": "text-base md:text-lg",
      "body": "text-sm sm:text-base",
      "small": "text-xs sm:text-sm",
      "code": "text-xs sm:text-sm leading-relaxed"
    },
    "type_rules": [
      "Keep line-length for paragraphs ~60–75 chars on desktop (use max-w-prose).",
      "Use uppercase mono micro-labels for section metadata (e.g., 'GPU SANDBOXES').",
      "Use tabular-nums for metrics (Tailwind: tabular-nums)."
    ]
  },

  "layout": {
    "grid": {
      "container_class": "mx-auto w-[var(--container)]",
      "section_padding": "py-[var(--section-py)]",
      "desktop_system": "12-col grid for complex areas; 2-col split in hero (text + visual).",
      "mobile_first": "Everything is single-column by default; progressively enhance to 2/3/4 columns."
    },
    "section_order": [
      "Nav",
      "Hero",
      "Social proof (logo marquee + backed by)",
      "Pipeline (01-04)",
      "Tools grid",
      "Results/speedups",
      "Comparison table",
      "Pricing",
      "Open source",
      "Waitlist/demo form",
      "Footer"
    ],
    "section_signatures": {
      "pipeline": "Wafer.ai-like numbered steps: left column = number + title, right column = terminal/code + bullets. Alternate alignment every step on desktop.",
      "results": "Bento row of metric cards with neon edge glow on hover.",
      "pricing": "3 tier cards; 'Team' is highlighted with subtle glow ring; enterprise has 'Talk to us' CTA."
    }
  },

  "components": {
    "component_path": {
      "navigation": "./components/ui/navigation-menu",
      "buttons": "./components/ui/button",
      "badges": "./components/ui/badge",
      "cards": "./components/ui/card",
      "carousel": "./components/ui/carousel",
      "tabs": "./components/ui/tabs",
      "table": "./components/ui/table",
      "forms": "./components/ui/form",
      "inputs": "./components/ui/input",
      "textarea": "./components/ui/textarea",
      "tooltip": "./components/ui/tooltip",
      "accordion": "./components/ui/accordion",
      "separator": "./components/ui/separator",
      "sonner_toasts": "./components/ui/sonner"
    },
    "custom_components_to_build": [
      {
        "name": "TerminalPanel",
        "purpose": "Reusable terminal/code card with header dots, copy button, and syntax-like highlighting.",
        "implementation_notes": [
          "Compose with Card + custom header.",
          "Use JetBrains Mono; add subtle scanline overlay via CSS background.",
          "Copy button uses shadcn Button variant='ghost' + tooltip.",
          "Add data-testid: terminal-panel, terminal-copy-button"
        ]
      },
      {
        "name": "LogoMarquee",
        "purpose": "Infinite scrolling marquee for 'Used by engineers at' + 'Backed by'.",
        "implementation_notes": [
          "Prefer CSS keyframes translateX; duplicate list for seamless loop.",
          "Pause on hover for accessibility.",
          "Mask edges with linear-gradient fade.",
          "data-testid: social-proof-marquee"
        ]
      },
      {
        "name": "StepSection",
        "purpose": "Numbered pipeline sections 01–04 with alternating layout and scroll-triggered reveal.",
        "implementation_notes": [
          "Use Framer Motion viewport once, with prefers-reduced-motion support.",
          "Number rendered in mono with low opacity; add lime border accent on active hover.",
          "data-testid: pipeline-step-section"
        ]
      },
      {
        "name": "ComparisonTable",
        "purpose": "Manual CUDA Engineer vs Kubix.ai; rows highlight on hover.",
        "implementation_notes": [
          "Use shadcn Table.",
          "Add sticky first column on desktop (optional).",
          "Use icons from lucide-react.",
          "data-testid: comparison-table"
        ]
      }
    ]
  },

  "ui_patterns": {
    "nav": {
      "style": "Sticky with backdrop blur and hairline border; becomes more opaque on scroll.",
      "tailwind": "sticky top-0 z-50 bg-[hsl(var(--bg)/0.65)] backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--bg)/0.55)] border-b border-[hsl(var(--border))]",
      "ctas": [
        "Primary: Request demo",
        "Secondary: Join waitlist"
      ],
      "testids": {
        "nav": "site-nav",
        "demo": "nav-request-demo-button",
        "waitlist": "nav-join-waitlist-button"
      }
    },
    "hero": {
      "structure": "Left: headline + 2 CTAs + micro-metrics; Right: animated terminal + cube glow visual.",
      "headline_treatment": "Use subtle gradient stroke ONLY as text-shadow/glow, not gradient fill across whole text.",
      "bg": "Matte dark with a single radial lime glow near top center + particle/circuit canvas behind.",
      "cta_buttons": {
        "primary": "Lime solid with dark text; glow on hover.",
        "secondary": "Ghost button with border; on hover border becomes lime + subtle glow."
      },
      "micro_metrics": "Three compact stat chips (e.g., 'Works with B200/MI300X', 'NSight Compute', 'SOC2-ready') using Badge + mono text.",
      "testids": {
        "hero": "hero-section",
        "primary": "hero-request-demo-button",
        "secondary": "hero-view-pipeline-button"
      }
    },
    "cards": {
      "base": "Dark cards slightly elevated from bg with 1px border and inner highlight; hover adds lime edge glow.",
      "tailwind": "bg-[hsl(var(--bg-elev-1))] border border-[hsl(var(--border))] shadow-[var(--shadow-elev)] rounded-[var(--radius)]",
      "hover": "hover:shadow-[var(--shadow-elev),var(--shadow-glow)] hover:border-[rgba(163,230,53,0.35)]"
    },
    "badges": {
      "style": "Mono, uppercase, subtle border. Use for tool tags + 'NEW' + 'BETA'.",
      "tailwind": "font-[var(--font-mono)] uppercase tracking-[0.12em] text-[10px]"
    },
    "forms": {
      "waitlist_form": "Carded form with 2 columns on desktop (email + role/company) and a textarea for context; includes privacy note.",
      "input_style": "Dark input with visible focus ring (lime).",
      "testids": {
        "form": "waitlist-form",
        "email": "waitlist-email-input",
        "company": "waitlist-company-input",
        "submit": "waitlist-submit-button",
        "success": "waitlist-success-message",
        "error": "waitlist-error-message"
      }
    }
  },

  "motion": {
    "library": "framer-motion",
    "principles": [
      "Use motion to explain sequence (pipeline) and to suggest depth (hero).",
      "No constant motion in reading areas; keep loops subtle and small (particles in background).",
      "Respect prefers-reduced-motion: disable parallax, reduce glow pulses." 
    ],
    "durations": {
      "fast": 0.16,
      "base": 0.28,
      "slow": 0.45
    },
    "easings": {
      "standard": "[0.22, 1, 0.36, 1]",
      "entrance": "[0.16, 1, 0.3, 1]"
    },
    "patterns": {
      "scroll_reveal": "Initial: {opacity:0,y:16,filter:'blur(6px)'} -> InView: {opacity:1,y:0,filter:'blur(0px)'}",
      "hover_glow": "On card hover: animate boxShadow intensity (do NOT use transition: all).",
      "marquee": "CSS keyframes; pause on hover; reduce speed on mobile."
    }
  },

  "background_fx": {
    "requirements": [
      "Circuit-board vibe with particles and faint grid.",
      "Must be subtle; keep contrast low behind text.",
      "Performance-conscious and reduced-motion compliant."
    ],
    "recommended_libs": [
      {
        "name": "tsparticles",
        "why": "Lightweight particle system with React wrapper; easy reduced-motion handling.",
        "install": "npm i tsparticles react-tsparticles",
        "usage_notes": [
          "Mount only in hero and maybe in one mid-page divider.",
          "Use 15–30 particles max; disable retina; fpsLimit 60; interactivity minimal.",
          "data-testid: hero-particles"
        ]
      }
    ],
    "css_noise": {
      "pattern": "Add a fixed pseudo-element with noise PNG or pure CSS noise gradient at 0.05–0.08 opacity.",
      "tailwind_example": "before:content-[''] before:fixed before:inset-0 before:pointer-events-none before:opacity-[0.06] before:bg-[url('/noise.png')]"
    }
  },

  "content_guidance": {
    "copy_tone": [
      "Short, technical, confident.",
      "Prefer specifics (tools, GPUs, speedups) over marketing fluff.",
      "Use verbs engineers respect: Profile, Diagnose, Patch, Verify."
    ],
    "proof_elements": [
      "Show named profilers (NSight Compute, ROCprofiler).",
      "Show a tiny PTX snippet and a diff snippet.",
      "Show benchmark harness output as terminal log."
    ]
  },

  "accessibility": {
    "requirements": [
      "WCAG AA contrast: ensure lime is used as accent, not for long text.",
      "Keyboard focus visible: ring-2 ring-[hsl(var(--ring))] ring-offset-2 ring-offset-[hsl(var(--bg))].",
      "Reduced motion support via prefers-reduced-motion.",
      "Marquee must pause on hover/focus; provide alternative static list on reduced motion."
    ]
  },

  "testing": {
    "data_testid_rules": [
      "All CTAs, nav links, form inputs, pricing buttons, and any metric card must include data-testid.",
      "Use kebab-case describing role, not appearance (e.g., pricing-team-select-button)."
    ],
    "critical_testids": [
      "site-nav",
      "hero-section",
      "social-proof-marquee",
      "pipeline-step-section",
      "tools-grid",
      "results-metrics",
      "comparison-table",
      "pricing-section",
      "waitlist-form",
      "site-footer"
    ]
  },

  "instructions_to_main_agent": [
    "Update /app/frontend/src/index.css tokens: convert to a dark-first palette using HSL vars listed above; keep shadcn mapping consistent (background/foreground/card/border/ring).",
    "Remove any centering defaults from App.css; do not use .App { text-align:center }. The current App.css includes demo header styles—replace with minimal app container styles.",
    "Load fonts via Google Fonts in public/index.html (Space Grotesk + JetBrains Mono + Inter). Then set CSS variables: --font-display, --font-body, --font-mono.",
    "Use shadcn Button/Card/Table/Input/Badge/Tabs + custom TerminalPanel and StepSection components in .js (not .tsx).",
    "Implement marquee as CSS animation; avoid heavy JS loops.",
    "Use Framer Motion for section reveals and subtle hover glows; gate with prefers-reduced-motion.",
    "Add tsparticles only in Hero (and optional mid divider). Keep particles low-density and low opacity.",
    "Keep gradients within the restriction rules: only mild radial glows, never saturated, never >20% viewport, never on text-heavy areas."
  ]
}

---

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
