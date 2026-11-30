<p align="center">
  <img src="https://raw.githubusercontent.com/Namz10/Haxskill/main/assets/haxskill-logo.png" alt="Haxskill mascot: a purple-haired developer with headphones and a laptop" width="190">
</p>

<h1 align="center">Haxskill</h1>

<p align="center">Less hackathon admin. Better ideas. More time to build.</p>

<p align="center"><strong>A cross-agent skill that helps hackathon teams plan, ideate, and prepare submissions.</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="Apache 2.0 license" src="https://img.shields.io/badge/license-Apache--2.0-8054C7"></a>
  <img alt="Version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-8054C7">
</p>

---

## What is Haxskill?

Haxskill is a reusable set of instructions for AI coding agents. Give it a hackathon page and it helps organize the event details, team plan, idea exploration, and submission work so the team can focus on building.

It is a co-pilot, not a project manager. The team can skip optional steps, chooses its own idea and owners, and gets no repeated reminders while actively building.

## What it helps with

- Collect event rules, sponsor requirements, judging criteria, round deadlines, and submission requirements from the event page.
- Save the structured details in `hackathon.json` and prepare a readable `HACKATHON_PLAN.md` for the team to review.
- Make team coordination visible early, including roles, availability, demo machine and recorder, voiceover, and time buffers.
- Research current real-world needs and suggest sponsor-aware ideas that fit the judging rubric.
- When asked, prepare the README, demo script, social drafts, form answers, and a final submission checklist.

## Install

You need Node.js 18 or newer and npm. From your project folder, run:

```sh
npx haxskill install
```

The installer asks which coding agent to use and whether to install for the current project or your user account.

You can also choose directly:

```sh
# Install for Codex in this project
npx haxskill install --agent codex --project

# Install for Claude Code and Cursor across your projects
npx haxskill install --agent claude-code,cursor --global

# Preview the install paths without writing files
npx haxskill install --agent codex --project --dry-run
```

If a Haxskill file already exists with different contents, the installer shows the conflict and stops. Review the file before using `--force` to replace Haxskill's files. Other files in the skill folder are left alone.

## Use Haxskill

After installing, ask your coding agent for help with a hackathon and share its URL. For example:

> I'm joining this hackathon. Here is the event page: [paste the URL]

Haxskill explains the workflow, gathers event details, and prepares the plan for team review. After the team approves the event details and schedule, it offers optional idea generation or a skip to building.

When the team is ready to submit, ask for submission preparation. The skill uses the active round's requirements to make a checklist and draft the materials the team needs.

The install command only puts the skill files in place; it does not start the workflow. The coding agent needs web access to research event details and permission to write files in the project. If web search is unavailable, Haxskill says so before presenting ideas that have not been checked against current information.

## How the workflow works

1. **Set up and review:** extract the event rules and prepare a deadline-oriented plan with realistic buffers. The team reviews the facts and schedule once.
2. **Ideate (optional):** research current needs, filter obvious approaches, and suggest rubric-aligned ideas grounded in sponsor requirements.
3. **Build:** stay quiet while the team codes; refer to event details when asked.
4. **Prepare submission:** help with the active round's README, demo, social posts, form answers, and final checklist when asked.

Haxskill does not assign team members, publish posts, submit forms, contact organizers, or run in the background.

## Supported coding agents

| Agent | Installer ID |
| --- | --- |
| Claude Code | `claude-code` |
| Codex | `codex` |
| Cursor | `cursor` |
| Antigravity | `antigravity` |
| T3 Code | `t3-code` |
| OpenCode | `opencode` |
| Zed | `zed` |
| Windsurf | `windsurf` |
| Cline | `cline` |
| GitHub Copilot | `github-copilot` |

Use `--agent all` to install for all supported agents. The CLI uses each agent's skill directory; some agents share the standard `.agents/skills` directory.

## Installer options

| Option | What it does |
| --- | --- |
| `--agent <id[,id...]>` | Choose one or more agents. Use `all` for every supported agent. |
| `--project` | Install in the current project. This is the default. |
| `--global` | Install in your user account for use across projects. |
| `--dir <path>` | Choose a different project folder; use with `--project`. |
| `--dry-run` | Show what would be installed without writing files. |
| `--force` | Replace conflicting Haxskill files after you review them. |
| `agents` | List the supported agent IDs and install locations. |

## During install and use

The installer places Haxskill's instructions, schema, and example in the selected agent's skill folder. It does not start a background service or begin a hackathon workflow. When you ask for help, your coding agent loads the skill instructions and uses its available web and project-file tools to do the requested work.

Haxskill does not monitor deadlines in the background, publish posts, submit forms, or contact organizers.

## License

Haxskill is licensed under Apache-2.0. See [LICENSE](LICENSE).
