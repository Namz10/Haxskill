# Haxskill — Product Specification

> **Vision**: A suggestive, zero-friction coding-agent skill that handles the non-coding overhead of online hackathons and helps developers brainstorm non-obvious solutions within sponsor product constraints—so teams can focus entirely on building.

---

## 1. Core Philosophy & UX Principles

1. **Suggestive, Never Authoritative**: Haxskill is a helpful co-pilot, not a manager with a stick. Every prompt, step, and template is **skippable**.
2. **Zero Nagging**: Never repeatedly nudge or interrupt the developer (especially during critical late-stage coding). Surface a deadline reminder **at most once** when approaching a round's cutoff, then stay out of the way until asked.
3. **One-Time Human-in-the-Loop (HITL) Approval**: The developer/team lead invests mindshare **once** up front to verify the scraped hackathon details and buffered milestone plan. Once approved, everything downstream runs smoothly.
4. **No Unnecessary Promotion or Drama**: Never promote third-party tools (e.g., specific screen recorders) or ask awkward questions (e.g., self-rating expertise as beginner/expert). Stick strictly to what helps the build and submission.
5. **Surface Every Thoughtful Detail (Make the Care Visible)**: Every detail Haxskill handles—per-round deadlines, friction buffers, demo-machine ownership, voiceover planning, cliché-filtering, and multi-layer submission artifacts—must be **visibly hinted at or surfaced** in the agent's prompts and summaries so the team knows it is taken care of and discusses it early (e.g., explicitly prompting the team to decide whose machine will run & record the demo and who handles voiceover).
6. **Cross-Agent & Cross-OS**: Built on the standard `SKILL.md` (AAIF / `agentskills.io`) specification, installable via CLI across Linux, macOS, and Windows for Claude Code, Codex, Cursor, Antigravity, T3 Code, OpenCode, Zed, Windsurf, Cline, and Copilot.

---

## 2. Problem Statement

Modern online/agentic AI hackathons have evolved beyond "build and submit":
- **Multi-layered submissions**: Teams must deliver a GitHub repo, a demo video (with strict duration and topic requirements), LinkedIn/X posts tagging specific sponsors/handles, and detailed submission form responses.
- **Multi-round timelines**: Hackathons often have Round 1 build submissions, screening rounds, and finals—each with its own deadline and deliverables.
- **Creative stagnation**: While problem statements are open-ended, the compulsory use of a static sponsor product funnels everyone toward the same obvious solution.

Haxskill eliminates auxiliary cognitive load and helps teams break through the "obvious solution" wall.

---

## 3. End-to-End Developer Flow

### Phase 1: Setup, Verification & Creative Ideation (Start of Hackathon)

**Step 0 — Flow Orientation (3-Line Roadmap on First Trigger)**
- The very first time Haxskill is triggered in a session, the agent gives a crisp 3-line overview so the developer always knows the full journey and that everything is skippable:
  1. **Setup & One-Time Approval**: Share the hackathon URL (+ optional team/schedule fill-in) → verify `hackathon.json` & `HACKATHON_PLAN.md` once.
  2. **Creative Ideation (Optional)**: Research current industry trends + brainstorm 3–5 non-obvious, rubric-aligned angles (or skip with your own idea).
  3. **Build & Submit**: Stay silent while you code, then help generate README, demo script, social posts, and form answers when you're ready.

**Step 1 — Zero-Typing URL Ingestion (`hackathon.json`)**
- Agent asks for the hackathon URL (Devpost, DoraHacks, Lablab.ai, Luma, Notion, or custom page).
- Agent scrapes the page and writes `hackathon.json` (single source of truth) in the project root, capturing:
  - Hackathon name & URL
  - **Per-round breakdown**: Each round's name, deadline, and specific deliverables (Round 1 is tracked as the immediate target, not the finale)
  - Compulsory sponsor products & integration requirements
  - Evaluation / judging criteria
  - Submission layers: GitHub repo rules, demo video (max duration, compulsory topics), social media handles/tags (LinkedIn, X), and submission form questions
- Schema is defined in `references/schema.md` (loaded only when parsing/validating to keep `SKILL.md` lean).

**Step 2 — Team, Availability & Demo Ownership Intake (Single Fill-In, Skippable)**
- Agent presents **one** concise fill-in template in chat (never asking one-by-one interactively) and explicitly notes it can be skipped, while briefly hinting at *why* each item matters so the team discusses it early:
  - Team members & roles (e.g., `Rahul - frontend | Kabir - database | Aryan - backend | Aditya - tester`) — no expertise ratings
  - Availability (hours/day or weekly schedule) — used to build realistic, buffered milestones
  - **Demo machine & voiceover**: Whose computer the project will always run on (so that person owns recording the demo video) and how voiceover will be handled (single narrator vs. split demo) — surfaced clearly so the team aligns on this before crunch time

**Step 3 — Deadline-Oriented Buffered Plan + HITL Approval**
- Agent generates a readable Markdown summary (`HACKATHON_PLAN.md`) combining:
  - A clean, human-readable view of `hackathon.json` (scraped rules, rounds, sponsor constraints, submission requirements)
  - A **deadline-oriented milestone plan** (NOT hour-by-hour) anchored to the active round's deadline, with explicit buffers for real-world friction (internet cuts, tool lag, hardware hiccups, integration bugs)
  - Designated demo recorder & voiceover plan
- **One-Time Approval & Clear "What's Next" Handoff**: The team lead / developer reviews and approves the scraped info and schedule once so all downstream guidance is reliable. Immediately upon approval, the agent states what happens next in 2–3 precise lines—offering to launch the **Creative Ideation Engine** or skip straight to coding if the team already has an idea.

**Step 4 — Creative Ideation Engine (Skippable)**
- Reads compulsory sponsor products, judging criteria, and round constraints from `hackathon.json`.
- Combines **real-world market/industry grounding** with **structured divergent reasoning**:
  1. **Web Search & Trend Grounding (with explicit fallback notice)**:
     - **If web search is available**: Search for current industry pain points, real-world workflows, recent trends in the sponsor product's domain, and existing tools/winners so the team solves a timely, real-world problem rather than cloning an existing app.
     - **If web search is NOT available**: Explicitly inform the developer up front that web search is unavailable and that the generated ideas rely purely on the model's static knowledge without live market/industry trend verification.
  2. **Constraint Mapping**: Hard constraints (must-use sponsor products, judging rubric weights, active round deadline, team roles).
  3. **Obvious Solution Identification**: Explicitly name the 2–3 cliché ideas most teams will build and rule them out.
  4. **Constraint Inversion & Domain Transfer**: Use the product for the opposite of its standard use case, or transplant it into underserved real-world industries surfaced during trend grounding.
  5. **Combination Matrix & Rubric Fit**: Combine multiple sponsor products (if applicable) and filter against the actual judging criteria in `hackathon.json`.
  6. **Contrarian Filter & Output**: Present 3–5 non-obvious, real-world angles—each with: *Real-World Pain*, *Why It Beats the Cliché*, *Sponsor Product Role*, *Round 1 MVP Scope*, and *Brief Architecture Sketch*.
- Developer picks, mixes, or skips with their own idea.

---

### Phase 2: Active Building (Dormant)

- During active coding, the skill stays **silent and out of the way**.
- `hackathon.json` and `HACKATHON_PLAN.md` remain passive references if the developer asks to check a constraint, rubric item, or deadline.
- **Gentle, Non-Intrusive Awareness**: Auto-detection (via milestone completion or approaching round deadline) may surface **a single** quiet heads-up—never repeated reminders across turns.

---

### Phase 3: Submission & Artifacts (End of Round / Before Deadline)

Triggered when the developer asks (e.g., *"prep submission"*) or confirms after a gentle heads-up:
1. **Submission Checklist**: Compares current repo state against `hackathon.json` requirements for the active round.
2. **README Polish**: Ensures sponsor product usage is clear, setup instructions work, and presentation is clean.
3. **Demo Video Script**: Tailored to exact duration limits and compulsory topics from `hackathon.json`, written for the designated recorder and voiceover plan (content & flow only—no tool promotions).
4. **Social Media Drafts**: Ready-to-post LinkedIn and X/Twitter drafts with exact sponsor handles, tags, and hashtags.
5. **Submission Form Prep**: Pre-drafted answers for every scraped form question.
6. **Final Check**: One-pass verification against the active round's checklist.

---

## 4. Lean v0.1 Repository Structure

Keeping v0.1 minimal and focused (no `benchmarks/`, `evals/`, or heavy scaffolding yet):

```text
Haxskill/
├── SKILL.md                        # Canonical skill instructions (AAIF / agentskills.io spec)
├── references/
│   └── schema.md                   # hackathon.json spec (rounds, criteria, tags, team, plan)
├── examples/
│   └── example-hackathon.json      # Concrete filled example
├── cli/                            # Cross-OS, cross-agent CLI installer (npx haxskill install)
├── package.json                    # npm / npx packaging
├── README.md                       # Project overview & install instructions
├── LICENSE                         # License
└── Haxskill-spec.md                # This specification
```

---

## 5. Distribution & Monetization Roadmap

- **v0.1 (Now)**:
  - Canonical `SKILL.md` + `references/schema.md` + `examples/example-hackathon.json`
  - Cross-OS CLI installer (`npx haxskill install` / `npx skills add`) targeting major coding agents
- **Next**:
  - Paid tier / Pro listing on **Agensi.io** (with `SKILL.md` packaging & security/anti-piracy compliance)
  - Later: GitHub App / Action wrapper for GitHub Marketplace, plus optional deterministic checklist/benchmark tooling
