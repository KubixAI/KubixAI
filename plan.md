# plan.md — Kubix.ai Landing Page

## Objectives
- Build a **modern, dark-theme, tech/AI landing page** for **Kubix.ai (AI GPU Performance Engineer)** inspired by **wafer.ai** UI/animations.
- Communicate Kubix’s value prop clearly: **Profile → Diagnose → Patch → Verify** with credible proof (speedups, tools, hardware support).
- Provide a minimal backend for **waitlist/demo/contact** submission (FastAPI + MongoDB) with a clean UX.
- Deliver a responsive, animation-rich V1 (particles/circuit background, terminal + code blocks, glow accents, smooth scroll).

---

## Phase 1 — Core Feature POC (Skip)
- Not required: landing page + simple form submission is predictable; proceed directly to V1 build.

---

## Phase 2 — V1 App Development (Frontend + Minimal Backend)

### User Stories (V1)
1. As a visitor, I want to instantly understand **what Kubix.ai does** and the **2–10x speedup** promise.
2. As a visitor, I want to scroll through the **Profile/Diagnose/Patch/Verify** steps with clear visuals and smooth transitions.
3. As a visitor, I want to see **real-world results** (11.65x / 9x / 8x) to trust the product.
4. As a visitor, I want to view the **tooling capabilities** (NCU, ROCprofiler, PTX/SASS, traces) in a skimmable layout.
5. As a visitor, I want to submit a **demo/waitlist request** and get an immediate confirmation state.

### Implementation Steps
**A. Design system & assets**
- Adopt wafer.ai-inspired layout: dark background, minimal spacing, strong typography, neon/glow accents.
- Color tokens: near-black background + **Kubix green** accent (from logo) + subtle gradients.
- Fonts (Google Fonts): pair **Space Grotesk** (headings) + **JetBrains Mono** (code/terminal).
- Add background effect: lightweight **particle/circuit** canvas (performance-safe, toggled down on mobile).

**B. Frontend (React) — core sections**
- Global: sticky nav (Logo + links + CTA), smooth-scroll anchors, responsive layout.
- Hero: headline “AI GPU Performance Engineer”, one-liner, CTAs (Book demo / Join waitlist), hero visual (animated cube/circuit motif).
- Social proof: “Used by…” **logo marquee** (infinite scroll) + “Backed by” row (YC, NVIDIA Inception).
- Pipeline (numbered):
  - 01 Profile (NSight Compute / ROCprofiler / PyTorch Profiler)
  - 02 Diagnose (cross-reference traces + docs)
  - 03 Patch (generate code, verify PTX/SASS/IR)
  - 04 Verify / GPU Sandboxes (run on B200/MI300X, correctness + speedup)
  - Each step has a matching visual: terminal snippet / code block / metric card.
- Tools grid: NCU Integration, ROCprofiler Compute, Documentation Search, Compiler Explorer, Trace Analysis, Code Diff, Benchmark Harness, Autonomy Control.
- Results section: 3 cards with speedups + short technique notes.
- Comparison: table “Manual CUDA Engineer vs Kubix.ai” (cost/time/hardware/availability).
- Pricing: Free / Team / Enterprise cards (simple, transparent), CTA.
- Open source: short section with links (curriculum, benchmarks, skills).
- Footer: quick links, contact, GitHub placeholder.

**C. Animations & polish**
- Use Framer Motion for scroll-triggered animations: fade/slide, stagger, parallax glow.
- Add microinteractions: CTA hover glow, terminal cursor blink, marquee gradient mask.
- Code blocks: syntax highlighting (shiki/prism) with PTX sample.
- Performance: reduce motion for `prefers-reduced-motion`; throttle canvas on low-power devices.

**D. Backend (FastAPI + MongoDB) — minimal**
- Models: `Lead { name, email, company, message, createdAt, source }`.
- Endpoints:
  - `POST /api/leads` create lead (basic validation, duplicate email handling).
  - `GET /api/health` for monitoring.
- No auth; store submissions in MongoDB.

**E. Frontend ↔ Backend wiring**
- Waitlist/Demo form with states: idle → submitting → success/error.
- Basic spam mitigation: honeypot field + simple rate limiting in API.

**F. V1 testing (end-to-end)**
- Validate: responsive breakpoints, animations smoothness, form submission saves to DB, success state UX.
- Run one full pass: desktop Chrome + mobile viewport.

---

## Phase 3 — Feature Expansion (Post-V1)

### User Stories (Expansion)
1. As a visitor, I want a **live interactive demo** (sample profiler upload view) without needing my own files.
2. As a visitor, I want to compare **NVIDIA vs AMD** support quickly and confidently.
3. As a visitor, I want to see a **workflow diagram** of agent loop (Profile→Diagnose→Patch→Verify) for clarity.
4. As a visitor, I want richer **case studies** with before/after metrics.
5. As an operator, I want leads forwarded to email/Slack so I can respond fast.

### Implementation Steps
- Add “GPU Profiler” interactive mock: upload `.ncu-rep/.nsys/.json` (client-side parse + sample files).
- Add expanded hardware section: B200/H100/A100 + MI300X badges and short copy.
- Add case study pages (static routes) + SEO meta.
- Add email notification integration (optional) or admin-only leads viewer.
- Second end-to-end test pass.

---

## Phase 4+ — Production Hardening (as needed)

### User Stories (Hardening)
1. As a visitor, I want fast loads and no jank even with animations.
2. As a visitor, I want accessible typography and contrast.
3. As an operator, I want analytics to know which sections convert.
4. As an operator, I want bot/spam protection on forms.
5. As a team, we want easy content edits without code changes.

### Implementation Steps
- Lighthouse/perf pass: image optimization, code splitting, animation budget.
- Accessibility pass: ARIA, focus states, reduced motion.
- Add analytics (Plausible or similar) and event tracking on CTAs.
- Stronger anti-spam (Turnstile/reCAPTCHA) if needed.
- Optional: content-driven config (JSON/MD) for easy copy edits.

---

## Next Actions
1. Implement design tokens + fonts + global layout (dark theme + green accents).
2. Build page sections in order: Nav → Hero → Logos → Pipeline → Tools → Results → Comparison → Pricing → Footer.
3. Add Framer Motion scroll animations + terminal/code components.
4. Build FastAPI + MongoDB `POST /api/leads` and connect the form.
5. Run end-to-end test and iterate on visuals/performance.

---

## Success Criteria
- Landing page matches wafer.ai-style aesthetic: **dark, clean, modern**, with **green neon accents** aligned to Kubix logo.
- Smooth animations without layout shift; graceful reduced-motion behavior.
- Fully responsive (mobile → desktop) with readable typography and consistent spacing.
- Demo/waitlist form reliably stores leads in MongoDB and shows clear success/error states.
- Content clearly communicates Kubix’s pipeline, tools, proof points, and pricing in <2 minutes of scrolling.