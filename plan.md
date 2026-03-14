# plan.md — Kubix.ai Landing Page + GPU Profiler Integration (Updated)

## Objectives
- Maintain the shipped **Kubix.ai dark-theme landing page** (wafer.ai-inspired) and minimal **waitlist/demo backend**.
- Integrate the open-source **GPU Profiler** (from https://github.com/RightNow-AI/gpu-profiler) into the main Kubix app **as a route** (`/profiler`) while **preserving profiler functionality and feature code**.
- Provide a seamless user experience:
  - Navbar CTA updated to **Profiler** and navigates within the app
  - Profiler appears as a **full-page experience** inside the Kubix app
  - Consistent **Kubix branding** (replace RightNow/RightNow AI references where appropriate)
  - Apply Kubix theme styling without breaking profiler behavior

**Current status:**
- ✅ Landing page + backend: complete, wired, tested (Phase 2 complete).
- ✅ GPU Profiler repo: cloned into `/app/profiler` and confirmed to be a **Next.js 15 + TypeScript** app using App Router (`/app/profiler/app/*`).
- ⏳ Profiler integration into the main React + Vite app: not yet implemented.

---

## Phase 1 — Core Feature POC (Skip)
- Not required previously: landing page + simple form submission is predictable; proceeded directly to V1 build.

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

## Phase 3 — GPU Profiler Integration (Next.js app embedded as Kubix route)

### User Stories (Integration)
1. As a visitor, I can click **Profiler** in the Kubix navbar and navigate to `/profiler` **within the same app**.
2. As a visitor, I can use the GPU Profiler with **all original features intact** (file upload, parsing, D3 visualizations, exports/sharing).
3. As a visitor, I experience the profiler as a **full-page Kubix product surface** (not a pop-up), with consistent branding.
4. As a developer/operator, I can run the landing page + profiler together locally and in deployment without fragile manual steps.

### Implementation Steps

**A. Setup & Service Integration (preserve functionality)**
- ✅ Confirmed profiler is a separate Next.js project in `/app/profiler` using Next 15 + TypeScript.
- ⏳ Run profiler as a separate service on **port 3001**:
  - Add a supervisor/process entry for `npm install` (if needed) and `npm run dev -- -p 3001` (or equivalent Next port config).
  - Ensure environment compatibility (Node 18+).
- ⏳ Add a new route in the main React + Vite app:
  - Install `react-router-dom` if not already present, or use existing routing if present.
  - Create a `/profiler` route that renders a **full-page iframe** pointing to `http://localhost:3001` (dev) / deployed profiler URL (prod).
  - Add loading skeleton + error state if iframe fails.
  - Ensure iframe fills viewport below the Kubix navbar (or optionally hide Kubix navbar on that route).
- ⏳ Update navigation:
  - Replace the Navbar “Book a Demo” CTA with **Profiler** linking to `/profiler`.
  - Keep “Book a Demo” accessible elsewhere (e.g., in hero CTA / footer) to avoid conversion loss.

**B. Theming & Rebranding (without breaking features)**
- ⏳ Apply Kubix theme to the profiler UI primarily by editing profiler styles (preferred over runtime injection):
  - Update `/app/profiler/app/globals.css` tokens to match Kubix palette (matte dark + lime accents) while retaining existing class structure (e.g., `.rn-input`, `.rn-button`, `.rn-chip`).
  - Ensure readability and keep changes CSS-only as much as possible to minimize feature risk.
- ⏳ Rebrand RightNow → Kubix where appropriate:
  - Update profiler metadata/title/description in `/app/profiler/app/layout.tsx`.
  - Update header copy in `/app/profiler/app/components/header.tsx` (“made by RightNow AI” → “by Kubix.ai”; external links updated).
  - Maintain attribution to the open-source repo via a GitHub link, but ensure primary product branding is Kubix.
- ⏳ Align typography:
  - Keep JetBrains Mono for code/metrics.
  - Optionally introduce Space Grotesk for headings in profiler header/hero-like elements if it doesn’t change layout drastically.

**C. Deployment & Routing Hardening**
- ⏳ Ensure production routing works:
  - Decide/provide profiler base URL in production (same domain via reverse proxy or separate subdomain).
  - If reverse proxying, configure `/profiler-app/*` → Next.js service and point iframe accordingly.
  - Validate CSP/X-Frame-Options allow embedding (Next defaults typically allow; confirm no headers prevent iframe usage).

**D. Testing & Polish**
- ⏳ Verify core profiler flows end-to-end inside iframe:
  - Upload supported file types (.nvprof, .nsys-rep, .json) and confirm parsing/visualizations render.
  - Validate exports, share links, and interactions (zoom/hover) behave correctly.
- ⏳ UX polish:
  - Add route-level page title “Kubix GPU Profiler”.
  - Add a lightweight top-of-page toolbar (optional) for “Back to Kubix” or “Request Demo” without disrupting profiler.
- ⏳ Run a final testing agent pass to confirm:
  - Navbar navigation to `/profiler`
  - Profiler iframe loads and is usable
  - No regressions on landing page and lead submission

**Status:** ⏳ Not started (repo present + inspected).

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
  - Consider lazy-loading the profiler iframe route and providing a lightweight loading state.
- Accessibility pass:
  - ARIA, keyboard navigation, focus states, reduced motion.
- Add analytics (Plausible or similar) + CTA event tracking.
- Add stronger anti-spam (Turnstile/reCAPTCHA) if needed.
- Optional: content-driven config (JSON/MD) for easy copy edits.

**Status:** ⏳ Not started.

---

## Next Actions
1. ✅ Completed: Landing page V1 (tokens/fonts/sections), backend leads API, wiring, and E2E tests.
2. ⏳ Start Phase 3A: Add supervisor/service for Next.js profiler on port 3001.
3. ⏳ Add `/profiler` route in React app with full-page iframe + update Navbar CTA to “Profiler”.
4. ⏳ Apply Kubix theme + rebrand text in profiler (CSS + minimal component copy changes).
5. ⏳ Validate functionality + run a final end-to-end test pass.

---

## Success Criteria
- ✅ Landing page matches wafer.ai-style aesthetic: **dark, clean, modern**, with **green neon accents** aligned to the Kubix logo.
- ✅ Smooth animations without layout shift; reduced-motion behavior supported.
- ✅ Fully responsive (mobile → desktop) with readable typography and consistent spacing.
- ✅ Demo/waitlist form reliably stores leads in MongoDB and shows clear success/error states.
- ✅ End-to-end tests: **100% pass** (backend + frontend).
- ⏳ GPU Profiler accessible at `/profiler` as a **separate page route** in the Kubix app.
- ⏳ GPU Profiler features behave identically to the upstream repo (upload, parse, visualizations, export/share).
- ⏳ Profiler UI is rebranded to Kubix.ai and visually consistent with Kubix theme without breaking functionality.
