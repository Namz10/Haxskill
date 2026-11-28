# Hackathon Autopilot — Complete Idea Document

> **Author's Vision**: A skill/product that automates all non-coding aspects of hackathon participation so developers can focus entirely on building creative, robust solutions.

---

## Table of Contents

1. [Every Point You Made — Exhaustive Bullet List](#1-every-point-you-made--exhaustive-bullet-list)
2. [Problem Statement](#2-problem-statement)
3. [Proposed Solution](#3-proposed-solution)
4. [Open Questions You Raised](#4-open-questions-you-raised)
5. [Analysis & Answers](#5-analysis--answers)

---

## 1. Every Point You Made — Exhaustive Bullet List

### The Modern Hackathon Landscape

- The format of hackathons has changed significantly in recent years.
- Hackathons are now predominantly **online** (not in-person).
- They are mostly **conducted by startups** (not large corporations or universities in the traditional sense).
- You are specifically talking about **agentic AI hackathons**, though the problem applies broadly.
- Developers/teams are given the **liberty to build anything they want** — open-ended problem statements.
- The **only constraint** is that the solution **must use the product built by the startup** or the **sponsor's product**.
- The solutioning must be built **using** that specific product — it's not optional, it's compulsory.

### The Multi-Layered Submission Process

- Building the solution is now **just one part** of participating in a hackathon.
- Successful submission requires completing **multiple layers** beyond just coding:
  - **GitHub repository** submission is required.
  - A **demo video** must be recorded and submitted.
  - Participants must **post about their build on LinkedIn and X (Twitter)**.
  - In those social media posts, they must **tag the sponsors and the startup company**.
  - A **submission form** must be filled out, which includes:
    - Additional information about the team/individual.
    - What the team/individual does professionally.
    - Whether the team is **open to calls or feedback** from the company or sponsor.
- Participating and **successfully submitting** a solution now comprises all these layers, **plus** building the solution itself **beautifully and intelligently**.

### Why Automation Is Needed (Two Core Reasons)

1. **Focus preservation**: Teams should be able to focus on building, without constantly keeping submission requirements in mind — no mental overhead for tagging, submission checklists, or requirement tracking.
2. **Elimination of auxiliary cognitive load**: Teams should not worry about trivial, non-creative tasks. All developer mindshare should go into building a robust solution.

### Specific Things That Should Not Consume Developer Mindshare

- **Submission deadlines** — when to submit.
- **Social media tagging** — whom to tag in posts.
- **Demo video duration** — what the required length is.
- **Demo video content requirements** — what must be compulsorily covered in the video.
- All of the above should happen **automatically**, derived from the solution the developer has built.

### The Creative Thinking Problem

- Even though hackathons give liberty to build anything, the constraint of using the sponsor's product **causes solution saturation** — everyone ends up thinking in the same direction.
- The sponsor's product is **static** (doesn't change), so it **walls the developer's thought process** toward an obvious solution.
- Developers end up making **almost the same solution** for any problem they choose.
- The tool should **aid creative thinking** — help developers think from **different angles** even when constrained by the mandatory product usage.
- The tool should help **break through the "obvious solution" wall** that the sponsor's product creates.

### Chosen Format: A Skill for Coding Agents

- You want to build this as a **skill** (specifically a `SKILL.md` for coding agents).
- Developers would **download the skill**, give it to their coding agent, and have a smooth, enjoyable hackathon experience.
- The skill format was the **most intuitive choice** because developers currently "always vibe code" with coding agents.

### Distribution & Compatibility Requirements

- The solution must be **easily downloadable**.
- It must be **easily pluggable** into any coding agent, including:
  - OpenCode
  - T3 Code
  - Claude Code
  - Codex
  - Antigravity
  - Cursor
  - Zed
- It must work across **all operating systems**:
  - Linux
  - macOS
  - Windows

### Product Packaging Concerns

- A `SKILL.md` alone is **not sufficient** for shipping as a product.
- If shipping on GitHub, **additional files are required** (README, etc.).
- You want to study **existing shipped skills** as references:
  - **Ponytail** (a skill product)
  - **Caveman** (a skill product)
  - **Impeccable** (a skill product)
- The product could potentially be **listed on GitHub Marketplace** with **pricing** so you can earn money.

### Benchmarking Challenge

- You don't know **how to benchmark a skill** accurately.
- Performance will obviously **vary by model** (GPT-4, Claude, Gemini, etc.).
- Performance will vary by **harness/coding agent** (Cursor vs. Claude Code vs. Codex, etc.).
- You need a **benchmarking methodology** for skills.

### Immediate Requests

1. **List every unique point** stated — as bullet points (this document).
2. **Create a document** (Word doc equivalent) capturing everything said.
3. **Answer questions** and start discussing the product.
4. **Miss no points, make no mistakes, think critically** — everything should be the best.

---

## 2. Problem Statement

```
Modern hackathon participation has evolved from "build a project and submit it" into a 
multi-layered process involving code, documentation, video production, social media 
marketing, and form-filling — all while being constrained to use specific sponsor products.

This creates two problems:
1. COGNITIVE OVERLOAD: Developers waste mindshare on auxiliary tasks instead of building.
2. CREATIVE STAGNATION: Product constraints funnel everyone toward the same obvious solution.

No tool currently automates the full hackathon lifecycle or helps developers think 
creatively within product constraints.
```

---

## 3. Proposed Solution

### Core Product: "Hackathon Autopilot" Skill

A downloadable skill for coding agents that provides:

| Capability | Description |
|:-----------|:------------|
| **Hackathon Context Ingestion** | Parse hackathon rules, deadlines, sponsor products, submission requirements from a URL or document |
| **Requirement Tracking** | Maintain a living checklist of all submission layers (repo, video, social posts, form) |
| **Deadline Awareness** | Track and surface submission deadlines proactively |
| **Sponsor Product Integration Guidance** | Understand the sponsor's product and ensure it's properly integrated into the solution |
| **Social Media Post Drafting** | Auto-draft LinkedIn and X posts with correct tags, handles, and hashtags |
| **Demo Video Script/Outline** | Generate video script covering all compulsory requirements, within duration limits |
| **Submission Form Prep** | Pre-fill or draft responses for the submission form |
| **Creative Ideation Engine** | Given the sponsor's product constraints, generate non-obvious, creative solution angles |
| **GitHub Repo Setup** | Ensure the repo has proper README, setup instructions, and presentation quality |

---

## 4. Open Questions You Raised

| # | Question | Category |
|:--|:---------|:---------|
| Q1 | Beyond `SKILL.md`, what other distribution formats should I consider? | Distribution |
| Q2 | How do I make it pluggable across all coding agents (OpenCode, T3 Code, Claude Code, Codex, Antigravity, Cursor, Zed)? | Compatibility |
| Q3 | How do I make it cross-platform (Linux, macOS, Windows)? | Compatibility |
| Q4 | What additional files are needed to ship a skill as a GitHub product? | Packaging |
| Q5 | What do existing skill products (Ponytail, Caveman, Impeccable) look like and how are they structured? | Reference |
| Q6 | Can I list this on GitHub Marketplace and monetize it? | Monetization |
| Q7 | How do I benchmark a skill when performance varies by model, harness, and agent? | Evaluation |

---

## 5. Analysis & Answers

### Q1: Beyond `SKILL.md`, what other distribution formats should I consider?

A `SKILL.md` is a great canonical format, but it only natively works with Antigravity/T3 Code. To reach all agents, you need a **multi-format strategy**:

| Format | Target Agent(s) | Config Location |
|:-------|:----------------|:----------------|
| `SKILL.md` (in `.agents/skills/<name>/`) | Antigravity, T3 Code, Gemini CLI | Project root or global config |
| `.cursorrules` (or `.cursor/rules/*.md`) | Cursor | Project root |
| `CLAUDE.md` | Claude Code | Project root or `~/.claude/` |
| `AGENTS.md` / `codex.md` | Codex, OpenAI agents | Project root |
| `.github/copilot-instructions.md` | GitHub Copilot | `.github/` dir |
| `.windsurfrules` or `.windsurf/rules/` | Windsurf | Project root |
| `.clinerules` | Cline | Project root |
| Zed settings snippet | Zed | Via custom instructions in settings |
| aider conventions | Aider | `.aider.conf.yml` |

**Recommended approach**: Write one **canonical source** (the full `SKILL.md`) and generate the other formats from it, either manually or via a build script. This avoids content drift.

Additionally, ship as an **npm package** with an interactive installer CLI (following Impeccable's proven pattern):
```bash
# Interactive setup (detects which agents you use)
npx hackathon-autopilot install

# Or target a specific agent
npx hackathon-autopilot install --agent=cursor
npx hackathon-autopilot install --agent=claude-code
npx hackathon-autopilot install --agent=all

# Global install via skills CLI (like Caveman)
npx skills add YourGitHub/hackathon-autopilot -g
```

You can also support **plugin marketplace** install (like Ponytail):
```bash
# Claude Code / Copilot CLI plugin marketplace
/plugin marketplace add YourGitHub/hackathon-autopilot
/plugin install hackathon-autopilot

# Gemini CLI
gemini extensions install https://github.com/YourGitHub/hackathon-autopilot
```

---

### Q2 & Q3: Cross-Agent and Cross-OS Compatibility

**Cross-Agent**: Since every major coding agent reads markdown-based instructions from the project root (just with different filenames), the core content is **inherently portable**. The only difference is:
- File naming convention (`.cursorrules` vs `CLAUDE.md` vs `AGENTS.md`)
- Minor formatting preferences (some agents prefer specific heading structures)

**Cross-OS**: Skills are markdown files — they work on every OS. For any helper scripts:
- Use **Node.js** or **Python** for scripts (available on all platforms)
- If shipping shell scripts, provide both `.sh` and `.ps1` variants
- Use `npx` or `pip` for the installer/CLI (cross-platform by design)

> [!TIP]
> The `npx` distribution model is probably your best bet. It's the most frictionless: one command, works everywhere, can detect which agent(s) the user has and install accordingly.

---

### Q4 & Q5: What Should the Product Package Look Like?

#### What the Reference Products Actually Look Like

| | **Ponytail** | **Caveman** | **Impeccable** |
|:--|:------------|:-----------|:--------------|
| **Repo** | `DietrichGebert/ponytail` | `JuliusBrussee/caveman` | `pbakaus/impeccable` |
| **Domain** | Anti-over-engineering (YAGNI "decision ladder") | Token/prose compression ("why use many token when few token do trick") | Design quality / anti-AI-slop for frontend UIs |
| **Core Files** | `SKILL.md` + `AGENTS.md` + sub-skills (`ponytail-review`, `ponytail-help`) | `SKILL.md` + `.caveman.json` config | `SKILL.md` + generates `PRODUCT.md` + `DESIGN.md` |
| **Install** | Plugin marketplace CLI, Gemini extensions, manual copy | `npx skills add JuliusBrussee/caveman -g` | `npx impeccable install` (interactive) |
| **CLI Tool** | No | No | Yes — `npx impeccable detect` (deterministic slop detector, no LLM needed) |
| **Pricing** | Free / OSS | Free / OSS | Free / OSS |
| **Agent Support** | Claude Code, Copilot CLI, Gemini CLI, Cursor, Windsurf, Cline, Aider | Claude Code, Cursor, Windsurf | Claude Code, Cursor, Copilot, Codex, Gemini CLI, Grok Build, Devin, Replit — **widest support** |
| **Built into platform** | No | No | Yes — GitHub Copilot (experimental) |
| **Benchmark** | Claims ~54% less code output | Token count examples (63 → 20 tokens) | Deterministic slop detector as quasi-benchmark |

> [!IMPORTANT]
> **Key takeaway**: Impeccable is the gold standard to emulate. It has the widest agent support, a CLI tool (`npx impeccable install`), generates project-specific config files, and has a deterministic evaluation tool. Ponytail shows how to use the plugin marketplace. Caveman shows how to use `npx skills add`.

#### The Agent Skills Standard (SKILL.md)

The SKILL.md format is now governed by the **Linux Foundation's Agentic AI Foundation (AAIF)**. Standard frontmatter fields:

| Field | Required | Description |
|:------|:---------|:------------|
| `name` | Yes | Max 64 chars, lowercase alphanumeric + hyphens |
| `description` | Yes | Max 1024 chars, describes when agent should trigger |
| `license` | No | e.g., MIT, Apache-2.0 |
| `compatibility` | No | Max 500 chars, environment requirements |
| `metadata` | No | Arbitrary key-value (author, version) |
| `allowed-tools` | No (experimental) | Pre-approved tool names |

#### Recommended Repo Structure

Based on these real-world examples, here's the **recommended repo structure**:

```
hackathon-autopilot/
├── README.md                        # Hero, badges, install, screenshots, pricing
├── LICENSE                          # License (MIT for free, or custom for paid tiers)
├── CHANGELOG.md                     # Version history
├── CONTRIBUTING.md                  # Contribution guidelines
│
├── .github/
│   ├── FUNDING.yml                  # GitHub Sponsors, Buy Me a Coffee links
│   └── workflows/
│       └── lint-and-test.yml        # CI: validate skill files, run benchmarks
│
├── skill/                           # 📦 The canonical skill
│   ├── SKILL.md                     # Main instruction file (source of truth)
│   ├── scripts/
│   │   ├── ingest-hackathon.py      # Parse hackathon page/rules into config
│   │   ├── draft-social-post.py     # Generate LinkedIn/X post drafts
│   │   └── prep-submission.py       # Pre-fill submission form data
│   ├── examples/
│   │   ├── lablab-ai-hackathon.yml  # Example hackathon config
│   │   └── devpost-hackathon.yml    # Another example
│   ├── resources/
│   │   ├── social-post-template.md  # LinkedIn/X post template
│   │   ├── demo-video-outline.md    # Video script template
│   │   └── readme-template.md       # Hackathon project README template
│   └── references/
│       ├── creative-ideation.md     # Guide for creative thinking within constraints
│       └── submission-checklist.md  # Universal hackathon submission checklist
│
├── agents/                          # 🔌 Agent-specific versions (generated or adapted)
│   ├── .cursorrules
│   ├── CLAUDE.md
│   ├── AGENTS.md
│   ├── copilot-instructions.md
│   └── .windsurfrules
│
├── cli/                             # 🛠️ Installer CLI
│   ├── index.js                     # npx entry point
│   └── utils.js
│
├── benchmarks/                      # 📊 Evaluation suite
│   ├── tasks/                       # Benchmark tasks
│   ├── results/                     # Published results
│   └── run-benchmark.js             # Benchmark runner
│
├── package.json                     # npm package config
└── docs/
    ├── how-it-works.md
    ├── customization-guide.md
    └── benchmarks.md
```

**What existing skill products (Ponytail, etc.) look like**: Most are simple — a README, a rules file, and a license. They're free, distributed via GitHub, and lack formal packaging. **This is your opportunity**: by offering a properly packaged, multi-agent, installable product, you'd be significantly ahead of the market.

---

### Q6: Can I List on GitHub Marketplace and Monetize?

**GitHub Marketplace** supports AI-powered apps/extensions with up to 10 pricing plans (Free, Flat Rate, Per-Unit), but it's designed for full apps/extensions — **not standalone SKILL.md files**. You'd need to wrap your skill as a GitHub App or Action to list there.

**However, dedicated agent skill marketplaces now exist:**

| Platform | Model | Your Cut | Notes |
|:---------|:------|:---------|:------|
| **Agensi (`agensi.io`)** | Paid SKILL.md marketplace | ~70% (Stripe Connect) | Leading marketplace for paid skills. Anti-piracy via buyer fingerprinting. Automated security scans. **This is your primary target.** |
| **KissMySkills (`kissmyskills.com`)** | Subscription | Varies | $10–15/month subscription bundles |
| **Awesome Skills directories** | Free/curated | N/A | Good for discoverability, not revenue |
| **MCP Market (`mcpmarket.com`)** | Free/OSS | N/A | For MCP servers, not skills directly |
| **Gumroad / Lemon Squeezy** | Direct sales | ~90–95% | Sell comprehensive "AI Coding Toolkits" directly |
| **GitHub Sponsors** | Donations | 100% | Zero friction, builds community |

**Pricing norms in the market:**
- Standalone skills: **$5–$50** one-time purchase
- Subscription bundles: **$10–$15/month**
- Most individual skills remain free/OSS on GitHub
- **High-value niches that command payment**: compliance/security, cloud cost optimization, proprietary framework migrations, niche enterprise integrations — and **workflow automation** (which is you)

> [!IMPORTANT]
> **Recommended strategy**: Free core skill on GitHub (adoption + stars) → Paid tier on **Agensi.io** with the creative ideation engine, advanced submission automation templates, and benchmark results. Cross-promote via Gumroad for the full "Hackathon Autopilot Pro" bundle.

---

### Q7: How to Benchmark a Skill

There **are** emerging tools for this, though it's still early:

- **SkillsBench (`skillsbench.ai`)**: A dedicated framework that measures how effectively models utilize agent skills across domains. Evaluates skill+harness+model interaction using resolution rates and wall-clock execution times. **This is the closest thing to a standard.**
- **SWE-bench / Terminal-Bench**: Standardized environments for agents, but test agent capability in general, not skills specifically.
- **Deterministic detectors** (like Impeccable's `npx impeccable detect`): Run automated rules against outputs without needing an LLM. The cheapest and most reproducible approach.

#### Your Benchmarking Strategy (Two-Pronged)

**Prong 1: Deterministic Checklist Scoring (like Impeccable's approach)**

Build a tool (e.g., `npx hackathon-autopilot check`) that deterministically verifies:

| Check | Pass Criteria |
|:------|:-------------|
| Repo has README with sponsor mentions | ✓/✗ |
| Social post draft exists with correct handles tagged | ✓/✗ |
| Demo video script covers all required topics | ✓/✗ |
| Submission form responses are pre-drafted | ✓/✗ |
| Solution uses sponsor's product (import/dependency check) | ✓/✗ |
| At least 3 non-obvious solution angles were generated | ✓/✗ |
| Deadline tracking is configured | ✓/✗ |

**Score = checks passed / total checks.** No LLM needed. Fully reproducible.

**Prong 2: LLM-as-Judge Creative Evaluation (for the ideation engine)**

| Task | Description | Sponsor Product |
|:-----|:-----------|:----------------|
| Task A | Build a customer support chatbot | LLM API (e.g., Groq, Together AI) |
| Task B | Build a data pipeline with observability | Vector DB (e.g., Qdrant, Pinecone) |
| Task C | Build a multi-agent research tool | Agent framework (e.g., CrewAI, LangGraph) |

**2. Metrics to Measure**

| Metric | How to Measure | What It Tells You |
|:-------|:---------------|:------------------|
| **Submission Completeness** | Checklist score (repo ✓, video script ✓, social post ✓, form ✓) | Does the skill ensure nothing is missed? |
| **Creative Divergence** | Run 10 times with the same constraints, count unique solution approaches | Does the ideation engine produce diverse ideas? |
| **Developer Time Saved** | Time to complete submission tasks with vs. without skill | Quantifiable ROI for developers |
| **Solution Quality** | LLM-as-judge rating of the generated code/architecture | Does the skill help or hurt code quality? |
| **Cross-Agent Consistency** | Same task across 4+ agents, compare output quality | Is performance portable? |

**3. Publish Results Transparently**

```markdown
## Benchmark Results (v1.0)

| Agent | Model | Submission Score | Creative Ideas | Time Saved |
|:------|:------|:-----------------|:---------------|:-----------|
| Claude Code | Sonnet 4 | 9/10 | 7 unique | ~45 min |
| Cursor | GPT-4o | 8/10 | 5 unique | ~40 min |
| T3 Code | Opus 4 | 9/10 | 8 unique | ~50 min |
| Codex | o3 | 7/10 | 4 unique | ~35 min |
```

> [!TIP]
> **Pioneering a benchmarking methodology for skills could itself become a differentiator.** If you're the first to publish transparent, reproducible benchmarks for a skill product, it builds massive credibility.

---

### Additional Strategic Insights

#### The Creative Ideation Engine — Your Killer Feature

Most "rules" and "skills" in the market are about **code quality** (naming conventions, testing, etc.). Nobody is building a skill that **helps developers think creatively within constraints**. This is your unique differentiator.

Here's how it could work in the skill:

```markdown
## Creative Ideation Protocol

When the developer describes their hackathon constraints, follow this process:

1. **Constraint Mapping**: List every hard constraint (must-use products, deadlines, team size)
2. **Obvious Solution Identification**: Explicitly name the "obvious" solution everyone will build
3. **Constraint Inversion**: For each constraint, ask "What if we used this product for the 
   OPPOSITE of what it's designed for?"
4. **Domain Transfer**: Take the sponsor's product and apply it to 5 unrelated domains 
   (healthcare, gaming, education, art, logistics)
5. **Combination Matrix**: If multiple sponsor products exist, generate a matrix of 
   non-obvious combinations
6. **Contrarian Filter**: For each generated idea, ask "Would most hackathon teams think of 
   this?" — discard if yes
7. **Present 3-5 non-obvious angles** with brief architecture sketches for each
```

This kind of structured creative reasoning is exactly what LLMs are good at, and it's exactly what developers need but don't think to ask for.

#### Naming Suggestion

"Hackathon Autopilot" is descriptive but might be too generic. Consider names that are more memorable:
- **HackPilot** — short, memorable, action-oriented
- **ShipHack** — emphasizes the shipping/submission angle
- **HackFlow** — smooth flow through the hackathon process
- **BuildFirst** — captures the philosophy (build first, everything else is automated)
- **HackStack** — the full stack of hackathon needs

---

*Document generated on 2026-11-27. This is a living document that will be updated as the product takes shape.*
