# Niki Taradash — Portfolio (nikitaradash.com)

This repo is being rebuilt to match the Figma file below. Use the Figma MCP server to read each frame before building it. Treat Figma output as a reference to adapt to this codebase, not code to paste.

Figma file: https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure (page "Ver 3.")

## Frames (source of truth)

| What | Link |
|---|---|
| Color system | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=524-1089 |
| Components (nav, footer, project card, tag, section header, cursor, favicon) | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=504-149 |
| Landing / Work | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=516-798 |
| About | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=519-1201 |
| Resume | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=521-1349 |
| Case study template | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=530-297 |
| Case study — Homeward | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=612-10279 |
| Play | https://www.figma.com/design/Kp7yJk9pWuxFO4rCq7W9aH/Portfolio-Structure?node-id=531-375 |

## Design rules (always follow)

- White page (#FFFFFF), near-black text (#141414). Secondary text #5C5C5C only on plain white.
- Accent color is used sparingly, as small marks only: the active-page dot in the nav, one colored dot per intro fact, blue arrows (#2E5BFF) on project cards. No colored backgrounds, no pastel fills.
- Confetti colors (dots only): tomato #FF5B3A, cobalt #2E5BFF, green #21A35A, pink #FF7AB6, yellow #FFC531, lilac #8B7BFF, sky #4CC3FF.
- Tissue-paper colors are for the footer only (multiply blend, 70–90% opacity).
- Any text sitting on the footer film or tissue is always #141414 (never grey).
- Confetti never sits behind body text or case study content.
- Cursor: the yellow star (#ECD666) from the favicon files, no trail. Fall back to the normal cursor on touch devices.
- Image placeholders use #F2F2F0 until real images are added.

## Type

- Instrument Sans for everything; Geist Mono for small labels (section labels in caps, project names on cards, tags).
- Use the Figma text styles ("Desktop/…" and "Mobile/…") as the type scale. Main sizes (desktop / mobile): Display 56/40, H1 44/32, H2 34/26, H3 24/20, Body Large 24/20, Body 20/17, Body Small 16/15, UI 18/16, Label Mono 13/12 uppercase +4% tracking.
- Load both fonts from Google Fonts.

## Layout

- Desktop frames are 1728px wide with 120px side margins; build fluid with a max-width container, 32px gutter.
- Landing: project grid is 2 per row on desktop, 1 per row on mobile.
- Case studies: sticky contents list on the left + one readable column (~900px); stack on mobile.
- Play: 3-column masonry on desktop, 2 on tablet, 1 on mobile.

## Assets (in /assets)

- niki-script-white.gif: rhinestone "Niki" for the About hero (animates).
- say-hi-transparent.gif: rhinestone "Say hi!" for the footer (animates).
- Favicon set (favicon.ico, favicon.svg, apple-touch-icon.png, etc.) goes in the site root.
- Footer interaction: confetti-footer.js (tissue paper under a frosted film; reacts to cursor, touch and phone tilt; click/tap = confetti burst). Respect prefers-reduced-motion.

## Working style

- Build one frame at a time. After each page, compare against the Figma frame (get_screenshot) and fix differences before moving on.
- Reuse shared components (Nav, Footer, ProjectCard, Tag, SectionHeader) instead of duplicating markup.
- Nav has four states: Work, Play, About (dot under the current page) and Resume (Resume button filled black).
- Keep it accessible: real links and buttons, alt text on images, 4.5:1 text contrast, visible focus states.
