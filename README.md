<p align="center">
  <img src="assets/haxskill-logo.png" alt="Haxskill mascot: a purple-haired developer with headphones and a laptop" width="190">
</p>

<h1 align="center">Haxskill</h1>

<p align="center">Less hackathon admin. Better ideas. More time to build.</p>

<p align="center"><strong>A reusable skill for planning, ideating, and preparing online hackathon submissions.</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="Apache 2.0 license" src="https://img.shields.io/badge/license-Apache--2.0-8054C7"></a>
  <img alt="Version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-8054C7">
</p>

---

Haxskill is a **coding-agent skill**: a set of reusable instructions that an AI coding agent can load when a hackathon-related request comes up. It helps turn an event page into a clear plan, supports evidence-grounded idea generation, then stays quiet while the team builds.

## What Haxskill helps with

- Collect event rules from a hackathon URL into `hackathon.json`.
- Prepare `HACKATHON_PLAN.md` with round deadlines, realistic buffers, sponsor requirements, and submission work.
- Make team decisions visible early: roles, availability, demo machine and recorder, and voiceover.
- Research current needs and develop sponsor-aware ideas that fit the judging rubric.
- Prepare a README, demo script, social drafts, form answers, and final checklist when the team asks.

The flow is suggestive and skippable. Haxskill does not assign people, interrupt active coding with repeated reminders, or submit or publish anything for the team.

## Try it from this repository

You can try the installer before publishing the npm package. From the repository folder, preview a project-level Codex installation in a separate sandbox directory:

```sh
node cli/index.js install --agent codex --project --dir ./haxskill-sandbox --dry-run
```

The preview lists the files and destination without writing anything. If the paths look right, run it again without `--dry-run`:

```sh
node cli/index.js install --agent codex --project --dir ./haxskill-sandbox
```

It creates `haxskill-sandbox/.agents/skills/haxskill/` with the skill and its reference files. Open that folder in your coding agent (or point Codex at the sandbox), then ask something like: "I'm joining this hackathon; here is the event URL: [paste URL]." The skill does its work only after a relevant request; installation does not start a hackathon workflow.

When you finish trying it, you can remove the `haxskill-sandbox` directory.

## Install after npm publishing

Once Haxskill is published to npm, run this from the project where you want the skill:

```sh
npx haxskill install
```

The installer asks which agent and scope to use. It needs Node.js 18 or newer and npm. These commands skip the prompts:

```sh
# Project-level install for Codex
npx haxskill install --agent codex --project

# Personal install for Claude Code and Cursor
npx haxskill install --agent claude-code,cursor --global

# Install for every supported agent; shared locations are written only once
npx haxskill install --agent all --project

# Preview only
npx haxskill install --agent codex --project --dry-run
```

If an existing Haxskill file has different contents, the installer stops and shows the conflict. Inspect it first; add `--force` only if you want Haxskill's own file replaced. Other files in that skill folder are left alone. `--dir <path>` chooses a project root other than the current folder. See `node cli/index.js --help` or `npx haxskill install --help` for the full list.

## Install from GitHub with `skills`

There is a second install route that does not use the npm package. After the repository changes have been pushed to GitHub, use the community Agent Skills CLI:

```sh
npx skills add Namz10/Haxskill
```

That CLI downloads the skill from the GitHub repository and prompts for supported agent and install scope. To choose them directly, for example:

```sh
npx skills add Namz10/Haxskill --agent codex --global
```

`npx haxskill install` is Haxskill's own installer. `npx skills add` is another tool that knows how to fetch skills from GitHub and install them into supported agents. Neither command runs the skill's hackathon workflow.

## How it works in a coding agent

1. **Install:** the CLI copies `SKILL.md`, `references/`, and `examples/` into the selected agent's skill folder.
2. **Discover:** the coding agent sees the skill's name and description. When a request matches, the agent loads the instructions in `SKILL.md`.
3. **Use on request:** Haxskill asks for the event URL if needed, researches event details with the agent's available web tools, and creates or updates the event files in the project.
4. **Continue by phase:** after the team approves the plan, it offers ideation or a skip to building. During active coding it stays quiet. When asked, it prepares submission materials.

The skill itself is a guided prompt, not an autonomous application. For event research, the chosen coding agent needs web access; for `hackathon.json` and `HACKATHON_PLAN.md`, it needs permission to write in the project. If it has no web search, Haxskill must tell the developer before offering ideas that haven't been live-verified.

## Installer options

| Option | Plain-language meaning |
| --- | --- |
| `--agent codex` | Choose which coding agent should receive Haxskill. Use `--agent all` for every supported agent. |
| `--project` | Install in this project so the skill can travel with the repo. This is the default. |
| `--global` | Install in your user account so it is available across projects. |
| `--dir <path>` | Install at a different project folder. Use with `--project`. |
| `--dry-run` | Show what would happen without writing files. |
| `--force` | Replace conflicting Haxskill files after you review them. |
| `agents` | Print supported agent IDs and their skill locations. |

### Supported agents

| Agent ID | Project folder | User folder |
| --- | --- | --- |
| `claude-code` | `.claude/skills/haxskill` | `~/.claude/skills/haxskill` |
| `codex` | `.agents/skills/haxskill` | `~/.agents/skills/haxskill` |
| `cursor` | `.agents/skills/haxskill` | `~/.cursor/skills/haxskill` |
| `antigravity` | `.agents/skills/haxskill` | `~/.gemini/config/skills/haxskill` |
| `t3-code` | `.agents/skills/haxskill` | `~/.agents/skills/haxskill` |
| `opencode` | `.opencode/skills/haxskill` | `~/.config/opencode/skills/haxskill` |
| `zed` | `.agents/skills/haxskill` | `~/.agents/skills/haxskill` |
| `windsurf` | `.windsurf/skills/haxskill` | `~/.codeium/windsurf/skills/haxskill` |
| `cline` | `.agents/skills/haxskill` | `~/.agents/skills/haxskill` |
| `github-copilot` | `.github/skills/haxskill` | `~/.copilot/skills/haxskill` |

Agent skill folders can change over time. If an agent does not find Haxskill, check that agent's current skill-location documentation.

## Repository map

```text
Haxskill/
|-- SKILL.md                         # Instructions loaded by the coding agent
|-- references/schema.md             # Shape and rules for hackathon.json
|-- examples/example-hackathon.json  # Fictional format example
|-- assets/haxskill-logo.png         # README mascot logo
|-- cli/index.js                     # Cross-platform installer
|-- package.json                     # npm name, version, and command mapping
|-- README.md                        # Human guide
|-- LICENSE
`-- Haxskill-spec.md                 # Product requirements
```

## Publishing to npm

The npm package is prepared in `package.json`, but is not published yet. I checked the public npm registry on 2026-11-30; `haxskill` returned “not found” then, so it appeared available at that time. Check again before publishing because another person could claim it.

1. Push the project to GitHub. That makes the `npx skills add Namz10/Haxskill` route use the latest committed files.
2. Create or sign in to your npm account and verify the account email. The package name is unscoped and public.
3. From the repository root, inspect the exact package contents with `npm pack --dry-run`.
4. Sign in in the terminal with `npm login`.
5. Publish the current version with `npm publish`.
6. On another machine, run `npx haxskill install --agent codex --project`.

The `bin` entry in `package.json` tells npm to expose `cli/index.js` as the `haxskill` command. `npx` downloads the package from npm when it is not already available locally, then runs that command. Use lowercase `haxskill`; the package name must match exactly. Each future release needs a new version in `package.json` before you publish it again. See npm's [unscoped package publishing guide](https://docs.npmjs.com/creating-and-publishing-unscoped-public-packages/).

## License

Apache-2.0. See [LICENSE](LICENSE).
