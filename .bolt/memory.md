# Project memory

## Product intent & audience

- Personal portfolio site for an IT student showcasing hands-on private projects (web apps, Telegram bots, LLM API integrations).
- Two pages: main landing (Hero, About, Projects, Contacts, Footer) and a project details page ("Подробнее").
- Audience: recruiters/peers; content is in Russian (Cyrillic headings).

## Brand personality & voice

- Developer-centric, minimal, technically credible; positions the author as a student with real practical experience.
- Voice is concise and confident; UI copy remains in Russian.

## Visual design & UX direction

- Dark theme inspired by Vercel/Linear: near-black `#09090B` background, dark card surfaces, thin light borders, white-on-dark text. Original light theme fully removed.
- Typography: Manrope with tight tracking for headings; `font-mono` (uppercase, tracking-widest) for hero/eyebrow text in the canvas component.
- Hero background: animated isometric hexagonal-pillar canvas (PillarGrid, 2D canvas + rAF, DPR-aware, mouse-proximity elevation), recolored monochrome dark with a left-side gradient overlay for text readability. Animation pauses when scrolled out of view or tab hidden.
- Hero is left-aligned, no circular avatar; headline uses `mix-blend-difference` white text.
- About: bio left, three skill groups as dark bento cards with subtle hover on skill pills.
- Projects: cards with distinct icons, category badges (bot / dashboard / web), hover lift, equal height, "Подробнее" pinned to bottom.
- Contacts: heading plus a 4-column grid of interactive dark contact cards (platform icons, arrow slide-out on hover).
- Navbar: sticky frosted-glass bar with white "Подробнее" pill button.
- Content preserved verbatim: links to Telegram, GitHub, YouTube, Email.
- Canvas hero text overlay uses `pointer-events-none`; page container is `h-screen overflow-hidden select-none`.

## Decisions, constraints & rationale

- Framework: Vite + React (not Next); Tailwind utility classes used throughout.
- PillarGrid ships as a reusable component (`@/components/ui/pillar-grid`) with `title`, `subtitle`, `description`, `className` props and sensible defaults; demos live in `demo.tsx` (only default export rendered).
- Dark mode follows `prefers-color-scheme` via matchMedia; canvas re-renders on theme change.
- Lucide icons used for SVGs/logos; performance-conscious canvas (DPR capped at 2, cleanup on unmount).

## Open questions & assumptions

- Live visual rendering unverified (no browser in-session); hero pillar animation contrast and readability flagged for user check.
- Exact contact platform set beyond the four known links assumed unchanged.
- Whether the project details page should also get the pillar-canvas treatment is unresolved.