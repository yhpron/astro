# Astro Website Project

A reusable starting point for building design-driven websites with Astro, VS Code and AI coding assistants such as Codex and Claude Code.

## Project overview

| Item | Details |
| --- | --- |
| Project name | TBD |
| Client / brand | TBD |
| Industry | TBD |
| Target audience | TBD |
| Primary goal | TBD |
| Design reference | Add approved mock-up to reference/ |
| Deployment | TBD |
| Status | Starter / discovery |

Replace these placeholders during discovery. No project-specific palette, typography or design has been approved by this template.

## Getting started

Prerequisites: Node.js compatible with the installed Astro version, npm, Git and VS Code.

If starting a completely new project, run from the parent projects directory:

```powershell
npm create astro@latest new-website -- --template minimal
cd new-website
code .
```

Replace `new-website` with your project name. Copy this README.md and AGENTS.md into the project root after scaffolding. For an existing Astro project, skip scaffolding.

Install dependencies and start development from the project root:

```bash
npm install
npm run dev
```

Open http://localhost:4321 (or the URL printed by Astro).

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm ci` | Reproduce dependencies from an existing lockfile |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |

Commands assume standard Astro package scripts. Additional lint, type-check and test commands depend on the installed configuration.

## Recommended project structure

```text
project/
├── AGENTS.md
├── README.md
├── CLAUDE.md                 # Optional Claude Code instructions
├── reference/                # Approved design sources and screenshots
├── docs/
│   ├── PROJECT.md
│   ├── DESIGN.md
│   ├── PROGRESS.md
│   ├── TASKS.md
│   └── DECISIONS.md
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

This is a recommended structure, not a claim that every directory already exists. Create directories as needed. Keep node_modules/, dist/, .astro/ and secrets out of version control; commit the package lockfile. Do not commit private reference assets.

## Design reference and system

Place authorized mock-up source code, desktop/mobile screenshots, brand guidelines and assets in reference/. Keep private assets local or in approved storage. Document their location without exposing sensitive information.

Use docs/DESIGN.md to record the approved palette (HEX values and semantic roles), typography, spacing, layout, component states, responsive rules and animation guidelines. Implement reusable tokens in global CSS or the Tailwind theme if installed. Do not assume a default brand palette or add frameworks without justification.

## AI-assisted development

AGENTS.md is the shared development and design instruction file. Codex should read it before working. For Claude Code, optionally create CLAUDE.md containing:

```markdown
# Claude Code Project Instructions

@AGENTS.md

Read relevant project documentation before editing and keep it synchronized with implementation.
```

Use only relevant installed skills; availability must be verified. Keep project context in docs/ so agents can resume work without the original chat history.

### Initial discovery prompt

> Read AGENTS.md and inspect the project and reference/ directory. Use relevant installed design skills. Analyze the mock-up, identify the audience and objectives, and propose the color palette, typography, spacing, page structure, components, responsive behavior, interactions and required dependencies. Create or update the project documentation in docs/. Present the design system and implementation plan for approval. Do not implement substantial unapproved design decisions. Report inaccessible references and missing requirements.

## Project documentation

| File | Purpose |
| --- | --- |
| docs/PROJECT.md | Requirements, audience, goals and pages |
| docs/DESIGN.md | Approved design system and references |
| docs/PROGRESS.md | Current status, known issues and next action |
| docs/TASKS.md | Task backlog, priorities and blockers |
| docs/DECISIONS.md | Significant decisions and rationale |

## Development workflow

1. Discovery and reference analysis.
2. Design system and implementation plan approval.
3. Global tokens, layouts and reusable components.
4. Page implementation and responsive refinement.
5. Accessibility, SEO, performance and browser review.
6. Production build and documentation update.
7. Deployment to the approved hosting platform.

## Quality checks

Before release, run `npm run build` and any configured checks. Verify responsive layouts, navigation, forms, keyboard access, reduced motion, assets, console errors, design fidelity and metadata. Use Playwright and relevant review skills when available. Record actual test results and outstanding issues in docs/PROGRESS.md.

## Deployment

Hosting and adapter requirements are project-specific. Confirm the target platform and rendering mode before adding adapters or deployment configuration. Keep credentials in environment variables or approved secret storage. Never commit secrets.

## License

TBD — confirm ownership and licensing with the project owner before distributing code or assets.
