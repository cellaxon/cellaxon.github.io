# CELLAXON Web Design System

## Direction

The company site uses a true-white editorial canvas with the official CELLAXON coral–magenta–violet signature. Product identities stay scoped: Ranvier keeps cyan/orange, while CELLAXON DevPulse, CELLAXON Code Map, and Haven Desktop keep their own dark UI palettes inside their screenshots and icons. Haven Desktop is listed under "Coming soon" until its Microsoft Store listing is live.

## Brand tokens

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `--color-white` | `#FFFFFF` |
| Primary text | `--color-ink` | `#17131D` |
| Secondary text | `--color-muted` | `#625B68` |
| Soft section | `--color-blush` | `#F7EDF4` |
| Coral | `--color-coral` | `#CD4469` |
| Magenta | `--color-magenta` | `#C30076` |
| Violet | `--color-violet` | `#4E1B87` |
| Ranvier cyan | `--color-ranvier-cyan` | `#0088AA` |
| Ranvier orange | `--color-ranvier-orange` | `#FF5B2E` |

The gradient is a signature treatment for primary actions and selected display text. Solid magenta or violet should be used for small text and focus states where gradient contrast is unreliable.

## Typography

- Display: Space Grotesk Variable, with Noto Sans KR Variable as the Korean fallback.
- Body and UI: Noto Sans KR Variable.
- Display headings use compact tracking and restrained weights rather than extra-bold defaults.
- Body copy targets a `1.6–1.7` line height.
- Korean display text uses Noto Sans KR directly with looser tracking and line height than the Latin display system.
- Korean prose uses `word-break: keep-all` so words do not split between syllables on narrow cards and mobile screens.
- English mobile display text uses a dedicated three-line scale so the hero keeps a comparable first-viewport rhythm across languages.

## Layout and spacing

- Desktop content uses a maximum 1440px shell with 48px outer gutters.
- The base spacing unit is 8px.
- Cards use 8–12px radii; large pill-shaped containers are avoided.
- Sections alternate density and media balance instead of repeating one card grid.

## Product hierarchy

Products are grouped by who they are for, in this order:

1. **Tools for VS Code** — CELLAXON DevPulse (local-first Git analytics), Haven for VS Code (WSL containers), and CELLAXON Code Map (Java Spring and Rust axum APIs to SQL). Code Map's status is "Preview", shown once in the status chip. Its screenshots show a fictional sample project, never a customer's code.
2. **A tool for Orca** — seogo (an MCP server for hearing from several AI personas). Its status is "Preview". The conversation beside it is drawn in HTML, is never presented as a screenshot, and keeps its "An illustrated example. Conversations happen in Orca chats connected to seogo." caption.
3. **A library for Rust developers** — Ranvier. Supporting developer tooling is intentionally omitted to keep the portfolio legible.
4. **Coming soon** — Haven Desktop, as a short entry without a large screenshot, download link, or Store badge until its Microsoft Store listing is live. Copy describes only what the app does today (it manages `wslc` containers; it is not a Docker or Podman front end).

Both Haven products carry the "not affiliated with Microsoft" disclaimer.

A "What are you working on?" guide above the groups links each task to its product. Available products are full-width rows that alternate copy and media sides, each with a status, a license, two or three concrete points, and its links. The license tag names the product's license, or says "Free" while its source isn't public (`src/licenses.ts`). DevPulse and both Haven products link to their source repositories.

## Interaction and accessibility

- All core actions have visible text labels and keyboard focus rings.
- Focus rings use opaque brand magenta rather than transparent color so the indicator remains distinct on white surfaces.
- External destinations use an external-link icon and `target="_blank"` with `rel="noreferrer"`.
- Motion is subtle and disabled when `prefers-reduced-motion` is active: the hero copy rises in, signal pulses travel along the hero artwork, sections reveal once on scroll, and tabbed product screens cross-fade (auto-rotation stops as soon as a tab is chosen).
- Pulse positions in the hero are percentages of `neural-signal.png`; update them if the artwork changes.
- Decorative imagery is hidden from assistive technology; meaningful product screenshots have descriptive alternative text.

- Product screenshots are buttons that open an enlarged view (`<dialog>`); outbound links live in the text link beside them. On narrow screens the enlarged view fits the screen height and pans sideways. Large help screenshots come with smaller files (`srcset`) for narrow screens. The enlarge badge sits under the picture, never on it.
- On help pages, sentences and commands to copy sit in the dark code block with a copy button. The button appears only when JavaScript runs.
- Help tables stack each row into a block up to 640px and keep their table roles.
- On narrow screens each product's points are collapsed behind a "show key features" toggle to keep the page short.

## Localization

- Korean copy is rewritten for Korean readers, not translated sentence by sentence from English. Keep the meaning aligned between languages, not the sentence structure.

- English is served at `/`; Korean is served at `/ko/`.
- The build writes each language's home page body into its HTML, so it can be read without JavaScript. Link previews use a 1200×630 PNG per language (`npm run og`).
- Both language routes expose their own title, description, Open Graph metadata, canonical URL, and `hreflang` alternates.
- Runtime language switching keeps the current hash while replacing the route and localized metadata.
- Navigation labels, skip links, and accessible control names are localized alongside visible copy.
