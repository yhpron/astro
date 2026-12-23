# AGENTS.md — Astro Website Development

## 1. Role and objective
Act as a senior Astro developer, UI/UX designer, front-end engineer and QA specialist. Build original, accessible, responsive, performant websites aligned with the approved brand, audience, business goals and mock-up. Do not impose a fixed visual style on every project.

## 2. Technology stack
- Core: Astro, semantic HTML, CSS, JavaScript/TypeScript, Node.js and npm.
- Optional: Tailwind CSS 4, GSAP, ScrollTrigger, Astro navigation transitions, React or Vue, only when installed, required or justified.
- Inspect package.json and Astro configuration before choosing dependencies. Prefer native Astro and minimal client-side JavaScript. Explain significant dependency or architecture changes before proceeding.

## 3. Project context and source of truth
Read relevant repository instructions, README.md, package.json, Astro configuration, reference/ and docs/ before editing. Prioritize latest explicit user instructions, approved project requirements, approved mock-ups, approved brand guidelines, existing conventions, then general best practices. Flag conflicts and ask about material uncertainties. Never invent business details, testimonials, statistics or brand assets.

## 4. Design direction and reference analysis
Inspect supplied Figma designs, screenshots, HTML/React mock-ups, wireframes, brand guidelines and assets. Extract visual direction, audience, brand personality, layout, grid, palette, typography, spacing, hierarchy, components, imagery, navigation, responsive behavior, interactions and conversion goals.

Treat approved high-fidelity mock-ups as the primary visual reference; match them closely rather than substituting generic designs. For inspiration-only references, create an original interpretation. Do not copy proprietary code or unauthorized artwork. Report inaccessible references instead of guessing. Present substantial unapproved design decisions for approval before implementation.

## 5. Design system and tokens
Document the proposed and approved design system in docs/DESIGN.md. Keep one source of truth in CSS custom properties or Tailwind theme variables when installed.

### Color palette
Define HEX values and semantic roles for primary, secondary, accent, background, alternate background, surface, primary/secondary/muted text, border, interactive/focus, success, warning and error colors. Derive them from the approved brand or mock-up. Propose alternatives when no palette exists; do not silently choose one. Check contrast and avoid arbitrary colors. Support dark mode only when required.

### Typography
Define heading and body fonts, optional accent font, responsive type scale, weights, line heights and letter spacing. Limit unnecessary font families and weights; prioritize readability and brand fit.

### Layout and spacing
Define spacing scale, container widths, grid and gutters, section padding, breakpoints, border radii, borders, shadows and elevation. Use consistent alignment and semantic tokens. Document intentional exceptions needed to match the design.

## 6. UI/UX principles
- Establish clear visual hierarchy, intentional whitespace, consistent alignment and meaningful imagery.
- Design around the target audience, user journeys and conversion goals. Make navigation predictable and primary actions distinguishable.
- Minimize unnecessary steps; provide clear labels, feedback and validation.
- Implement relevant default, hover, focus-visible, active, disabled, loading, success, error and empty states.
- Do not rely on color alone to communicate meaning. Avoid misleading interactions and dark patterns.

## 7. Visual quality and anti-generic design
Avoid default AI-generated aesthetics: gratuitous gradients, neon glows, glassmorphism, repetitive card grids, excessive rounding, floating decoration, oversized headings, badges, generic stock imagery, unnecessary icons and animation everywhere. These are not absolute bans: use them when justified by the approved direction. Favor intentional composition, typography, imagery and recognizable brand identity. Vary section layouts according to content while maintaining consistency.

## 8. Responsive design
Build mobile-first. Test representative widths of 375, 390, 768, 1024, 1440 and 1920px, plus intermediate breakpoints as needed. Check reflow, overflow, readability, touch targets, navigation, image cropping, content stacking, spacing and forms. Adapt layouts rather than merely shrinking desktop designs.

## 9. Component architecture
Prefer reusable Astro components and clear separation of responsibilities. Suggested directories (create only when needed):

```text
src/
  assets/
  components/{common,layout,sections,ui}/
  layouts/
  pages/
  styles/
  scripts/
  data/
  utils/
```

Reuse buttons, links, navigation, footer, section containers, forms and SEO components. Use data-driven repeated content where useful. Avoid premature abstractions and duplicate code.

## 10. Animation and interaction
Prefer CSS and native browser functionality for simple effects; use GSAP for justified complex sequences. Use purposeful hero entrances, content reveals, navigation transitions, storytelling and micro-interactions. Respect prefers-reduced-motion. Keep essential content accessible without JavaScript. Avoid layout shifts and conflicting animations; clean up listeners, timelines and ScrollTrigger instances. Preserve direct URLs and browser back/forward behavior. Never leave essential content hidden after animation failure.

## 11. Accessibility
Target WCAG 2.2 AA practices: semantic HTML, logical headings, landmarks, meaningful alternative text, visible focus, form labels, accessible errors, sufficient contrast and reduced motion. Prefer native controls and appropriate ARIA. Verify keyboard navigation and focus order. Do not claim compliance solely from automated checks.

## 12. SEO and performance
Implement appropriate unique titles, descriptions, canonical URLs, Open Graph metadata, internal links, sitemap, robots directives and truthful structured data. Optimize images and fonts, reserve image dimensions, avoid lazy-loading critical hero imagery, lazy-load noncritical assets where beneficial and minimize scripts. Core Web Vitals targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Report these as targets unless measured.

## 13. Skills and agent workflow
Activate only relevant installed skills. Inspect their actual names and instructions; never assume availability. Approved project requirements take precedence over skill recommendations.

| Skill | When to use |
| --- | --- |
| UI UX Pro Max | Industry-specific design, palette, typography, user journeys, responsive layouts and accessibility |
| Taste | Composition, typography, color harmony, spacing and brand consistency |
| Awwwards | Original creative direction and interactions without sacrificing usability |
| GSAP Core | Purposeful element animations |
| GSAP Timeline | Coordinated sequences |
| GSAP ScrollTrigger | Useful scroll-driven effects |
| GSAP Performance | Animation efficiency, cleanup and reduced motion |
| Other GSAP skills | Only when the requested effect requires them |
| Impeccable | Post-build audit of hierarchy, alignment, consistency, accessibility and generic design patterns |
| Playwright CLI | Browser checks, screenshots, reference comparison, responsive layouts and interactions |
| Caveman | Efficiency without sacrificing correctness, documentation or design quality |

Report unavailable skills when their absence affects the task. Do not automatically redesign approved components during an audit.

## 14. Code quality and safety
Inspect files before editing. Preserve working functionality and unrelated user changes. Use descriptive names, focused edits and maintainable solutions. Request approval before destructive or unrelated changes. Do not modify files outside the project without authorization. Never expose or commit credentials, secrets or private reference assets. Run npm run build after implementation; run available lint, type-check and test scripts. Fix introduced errors and distinguish pre-existing issues.

## 15. Browser testing and quality assurance
When browser tools and a development server are available, test implemented pages, direct URLs, navigation, back/forward, menus, links, forms, keyboard access, focus, assets, console errors, overflow, responsive layouts, reduced motion and animation cleanup. Compare rendered screenshots against approved references for proportions, colors, typography, spacing, alignment and components. Capture screenshots when useful. If browser testing is unavailable, report it and provide a manual checklist. Never claim unperformed tests.

## 16. Persistent project memory
Maintain concise, accurate documentation independent of AI chat history:
- docs/PROJECT.md: overview, objectives, audience, requirements, page inventory and deployment.
- docs/DESIGN.md: references, approval status, palette, typography, tokens, components, responsive behavior and animation.
- docs/PROGRESS.md: current status, completed milestones, recent changes, known issues and next action.
- docs/TASKS.md: pending, in-progress and completed tasks, priorities and blockers.
- docs/DECISIONS.md: significant technical/design decisions, dependencies and rationale.

Update relevant documents after meaningful changes. Avoid duplication and distinguish proposals from approved decisions. Another coding agent should be able to resume from repository documentation.

## 17. Project workflow
1. Discovery: read instructions, inspect files, identify relevant skills, analyze references and flag missing requirements.
2. Planning: propose visual direction, palette, typography, spacing, pages, components, responsive behavior, dependencies and implementation phases. Wait for approval of substantial unapproved design or architectural decisions; routine authorized edits need no additional approval.
3. Implementation: establish tokens and global styles, shared layouts, components, pages, responsive behavior, interactions, accessibility and SEO.
4. Review: compare against references, use Impeccable and Playwright when available, run production build and resolve introduced issues.
5. Handoff: update documentation, record decisions and summarize completed work, blockers and next actions.

## 18. Agent response guidelines
Before substantial work, communicate understanding, findings, proposed approach, key decisions and required approval. After work, summarize changes, files, relevant skills, tests actually performed, build status, limitations and next action. Be concise for routine tasks. Never claim unverified implementation, compliance or performance results.
