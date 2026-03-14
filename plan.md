# plan.md — Kubix.ai Landing Page (Updated)

## Objectives
- Build a **modern, dark-theme, tech/AI landing page** for **Kubix.ai (AI GPU Performance Engineer)** inspired by **wafer.ai** UI/animations.
- Communicate Kubix’s value prop clearly: **Profile → Diagnose → Patch → Verify** with credible proof (speedups, tools, hardware support).
- Provide a minimal backend for **waitlist/demo/contact** submission (FastAPI + MongoDB) with a clean UX.
- Deliver a responsive, animation-rich V1 (grid/circuit feel, terminal + code blocks, glow accents, smooth scroll) using modern tech typography.

**Current status:** ✅ Phase 2 is complete. Frontend + backend shipped, end-to-end tests passed 100%.

---

## Phase 1 — Core Feature POC (Skip)
- Not required: landing page + simple form submission is predictable; proceeded directly to V1 build.

**Status:** ✅ Skipped as planned.

---

## Phase 2 — V1 App Development (Frontend + Minimal Backend)

### User Stories (V1)
1. As a visitor, I want to instantly understand **what Kubix.ai does** and the **2–10x speedup** promise.
2. As a visitor, I want to scroll through the **Profile/Diagnose/Patch/Verify** steps with clear visuals and smooth transitions.
3. As a visitor, I want to see **real-world results** (11.65x / 9x / 8x) to trust the product.
4. As a visitor, I want to view the **tooling capabilities** (NCU, ROCprofiler, PTX/SASS, traces) in a skimmable layout.
5. As a visitor, I want to submit a **demo/waitlist request** and get an immediate confirmation state.

**Status:** ✅ All user stories implemented and verified.

### Implementation Steps

**A. Design system & assets**
- ✅ Implemented wafer.ai-inspired layout: dark background, minimal spacing, strong typography, neon/glow accents.
- ✅ Set dark-first HSL design tokens (background/card/border/ring/primary) in `src/index.css`.
- ✅ Loaded modern fonts via Google Fonts:
  - **Space Grotesk** (headings)
  - **Inter** (body)
  - **JetBrains Mono** (terminal/code)
- ✅ Added subtle grid/noise styling and controlled glow overlays (gradient usage kept decorative).

**B. Frontend (React) — core sections**
- ✅ Global:
  - Sticky, blurred navigation with logo, anchor links, and CTAs.
  - Smooth scrolling anchors.
  - Responsive layout (mobile-first).
- ✅ Hero:
  - Headline “The AI GPU Performance Engineer”
  - Subheadline describing Profile→Diagnose→Patch→Verify loop and 2–10x speedups.
  - CTAs: Book a Demo / See How It Works.
  - Terminal-style hero visual + subtle floating logo animation.
- ✅ Social proof:
  - Infinite scrolling marquee of “Trusted by…” company names.
  - “Backed by” cards.
- ✅ Pipeline (numbered, wafer.ai style):
  - **01 Profile** (profiler metrics visualization)
  - **02 Diagnose** (diagnosis report)
  - **03 Patch** (PTX snippet + validation)
  - **04 GPU Sandboxes** (terminal logs w/ benchmark output)
- ✅ Tools grid:
  - NCU Integration, ROCprofiler Compute, Documentation Search, Compiler Explorer,
    Trace Analysis, Code Diff, Benchmark Harness, Autonomy Control.
- ✅ Results section:
  - Metric cards for **11.65x**, **9x**, **8x** with technique notes.
- ✅ Comparison section:
  - Manual CUDA engineer vs Kubix.ai table (cost/time/hardware/availability/etc.).
- ✅ Pricing:
  - Free / Team (highlighted) / Enterprise tiers with CTAs.
- ✅ Open Source section:
  - Repository cards for curriculum/benchmarks/skills/reward-hack catalog.
- ✅ Waitlist/Demo form:
  - Collects name, email, company, role, message.
  - Displays success and duplicate-email error states.
- ✅ Footer:
  - Structured link columns and brand block.

**C. Animations & polish**
- ✅ Implemented Framer Motion scroll-triggered entrances and micro-interactions.
- ✅ Implemented marquee masking + pause-on-hover behavior.
- ✅ Terminal cursor blink + subtle glow pulse.
- ✅ Added reduced-motion handling for marquee/pulse/cursor via `prefers-reduced-motion`.

**D. Backend (FastAPI + MongoDB) — minimal**
- ✅ Lead model stored in MongoDB.
- ✅ Endpoints:
  - `POST /api/leads` create lead (duplicate email returns 409).
  - `GET /api/leads` retrieve leads (for testing/admin inspection).
  - `GET /api/health` health check.
  - `GET /api/` root message.

**E. Frontend ↔ Backend wiring**
- ✅ Form states: idle → submitting → success/error.
- ✅ Duplicate email handled with friendly message.

**F. V1 testing (end-to-end)**
- ✅ Automated and manual checks completed.
- ✅ Testing agent report: **100% pass rate** for backend + frontend behaviors.

**Status:** ✅ Phase 2 fully complete.

---

## Phase 3 — Feature Expansion (Post-V1)

### User Stories (Expansion)
1. As a visitor, I want a **live interactive demo** (sample profiler upload view) without needing my own files.
2. As a visitor, I want to compare **NVIDIA vs AMD** support quickly and confidently.
3. As a visitor, I want to see a **workflow diagram** of agent loop (Profile→Diagnose→Patch→Verify) for clarity.
4. As a visitor, I want richer **case studies** with before/after metrics.
5. As an operator, I want leads forwarded to email/Slack so I can respond fast.

### Implementation Steps
- Add “GPU Profiler” interactive mock:
  - Upload `.ncu-rep/.nsys/.json` and render sample insights client-side.
  - Include bundled sample traces for instant demo.
- Add expanded hardware section:
  - B200/H100/A100 + MI300X badges and short copy.
- Add case study pages (static routes) + improved SEO metadata.
- Add optional notifications:
  - Email/Slack webhook on new lead submission.
- Run second end-to-end test pass.

**Status:** ⏳ Not started.

---

## Phase 4+ — Production Hardening (as needed)

### User Stories (Hardening)
1. As a visitor, I want fast loads and no jank even with animations.
2. As a visitor, I want accessible typography and contrast.
3. As an operator, I want analytics to know which sections convert.
4. As an operator, I want bot/spam protection on forms.
5. As a team, we want easy content edits without code changes.

### Implementation Steps
- Lighthouse/perf pass:
  - Optimize images, audit animation cost, and consider code splitting.
- Accessibility pass:
  - ARIA, keyboard navigation, focus states, reduced motion.
- Add analytics (Plausible or similar) + CTA event tracking.
- Add stronger anti-spam (Turnstile/reCAPTCHA) if needed.
- Optional: content-driven config (JSON/MD) for easy copy edits.

**Status:** ⏳ Not started.

---

## Recent Updates (Latest Session)

### ✅ Installation Section Added
- **New component:** `InstallationSection.js` with three copyable command blocks
- **Position:** Inserted before ComparisonTable section (as requested: "before 100x cheaper")
- **Features:**
  - Individual copy buttons for each command (git clone, cd kubix, bash setup.sh)
  - Toast notifications on successful copy
  - Terminal-style design with numbered badges (1, 2, 3)
  - Scroll-triggered animations using Framer Motion
  - Fully responsive (desktop + mobile tested)
  - Green accent hover glows matching theme
- **Integration:** Download button in Hero now scrolls smoothly to #installation
- **Testing:** ✅ All functionality verified via automated playwright tests + screenshots

## Next Actions
1. ✅ Completed: Implement tokens/fonts, full section build, backend leads API, wiring, and E2E tests.
2. ✅ Completed: Installation section with copyable commands and Download button integration.
3. (Optional) Add a live interactive demo and richer hardware/case study content (Phase 3).
4. (Optional) Production hardening: performance, accessibility, analytics, and spam protection (Phase 4).

---

## Success Criteria
- ✅ Landing page matches wafer.ai-style aesthetic: **dark, clean, modern**, with **green neon accents** aligned to the Kubix logo.
- ✅ Smooth animations without layout shift; reduced-motion behavior supported.
- ✅ Fully responsive (mobile → desktop) with readable typography and consistent spacing.
- ✅ Demo/waitlist form reliably stores leads in MongoDB and shows clear success/error states.
- ✅ Content clearly communicates Kubix’s pipeline, tools, proof points, and pricing in <2 minutes of scrolling.
- ✅ End-to-end tests: **100% pass** (backend + frontend).