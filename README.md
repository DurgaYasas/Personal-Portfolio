# Durga Yasas — portfolio

An editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, and Lucide. Fonts are bundled locally through Fontsource; no font service is required at runtime.

## Development

Use Node.js 24 and npm 11 (the versions verified in this environment).

```sh
cd /workspace/Personal-Portfolio
npm ci --cache /workspace/.npm-cache
npm run dev
```

The development server listens on port 3000. The explicit cache path keeps npm writes inside the cloud workspace. Locally, `npm ci` can use the default cache.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

No environment variables, API keys, or external services are required. Do not run development and production servers on the same port at the same time.

## Structure

- `app/page.tsx`: homepage section composition and featured work.
- `app/work/[slug]/page.tsx`: statically generated case-study template and metadata.
- `app/globals.css`: responsive visual system and illustrative product surfaces, alongside Tailwind.
- `app/layout.tsx` sets shared Open Graph and X/Twitter preview metadata. It uses the same `dy` design as the browser icon, rendered as `public/social-preview.png` at 1200×630 for broad social platform support. Set `NEXT_PUBLIC_SITE_URL` to the production origin when Vercel's `VERCEL_PROJECT_PRODUCTION_URL` does not match the site's canonical domain; Vercel's deployment host variables and localhost are used as fallbacks.
- `components/`: navigation, scroll reveals, cards, UI illustrations, and footer. Scroll reveals render visible HTML by default and add temporary browser entrance animations only after hydration and intersection; reduced motion skips the effect.
- `components/project-thumbnail.tsx` and its CSS module: responsive image-only homepage thumbnails and hover/focus motion. Each project's `thumbnail` in `data/projects.ts` configures its artwork and presentation variant. The same image is reused in the article title cover.
- `components/hero.tsx` and `components/hero.module.css`: the centered hero based on the supplied reference, using the shared dark theme.
- Hero sizing is scoped to `components/hero.module.css`: the heading scales from `2.25rem` up to `5.5rem` (36–88px at the default root size). The circular portrait is 448px on desktop and 352px on mobile, capped to the available container width. Its responsive image `sizes` matches these dimensions. Actions wrap on narrow screens and metrics keep three equal columns. Edit `.title` to tune the headline size; the mobile override adjusts its spacing and line height.
- `data/profile.ts`: approved hero copy, statistics, portrait, and resume link.
- `data/contact.ts`: owner-supplied email, phone, LinkedIn, Behance, and Dribbble details used in the shared footer contact cards. The footer resume button uses `profile.resumeUrl`, like the hero.
- `data/about.ts`: reference-supplied career entries, achievements, and skill percentages.
- `data/practice.ts`: screenshot-supplied AI spotlight copy, five sprint steps/timings, and eleven tool self-ratings across four groups.
- `components/ai-innovation.tsx`, `toolkit.tsx`, and `practice-sections.module.css`: the two sections after Skills & Expertise, using the shared dark theme and reduced-motion-aware reveal/hover behavior.
- `data/experience.ts`: country locations, confirmed project descriptions, case-study links, and optional original logo paths for the interactive My experience map.
- `components/my-experience.tsx`, `experience-map.tsx`, and `my-experience.module.css`: the world map section immediately after Selected case studies. `experience-world-map.tsx` renders the locally bundled Natural Earth country outlines on the server; see `data/maps/README.md` for provenance.
- `components/career-journey.tsx` and `components/skills-expertise.tsx`: Career Journey & Philosophy immediately follows the hero; Skills & Expertise follows the world map. `profile-motion.tsx` provides the scroll-driven timeline and one-time skill-bar fills. Their styles live in `profile-sections.module.css`.
- `data/projects.ts`: typed project directions. Adding an entry generates another project route and homepage card.
- `data/case-studies/`: structured, source-based articles. `pickme-search-revamp.ts` transcribes the supplied 16-page **Durga Yasas.pdf**.
- `data/case-studies/seamless-payment-experience-at-the-table.ts`: the exact article wording from the supplied Carbonmade HTML export, with source image references for later asset replacement.
- `data/case-studies/revamping-ingenii-fleet-tracker.ts`: the article transcribed from the supplied 29-page **- Durga Yasas.pdf**, with 35 original images stored under `public/images/ingenii-fleet-tracker/`.
- `components/case-study-article.tsx`: article renderer for text, quotations, statistics, solutions, tables, and replaceable image positions.
- `components/case-study-journeys.tsx` and its CSS module: native journey tables, reaction curves, and responsive flow diagrams, configured in `data/case-studies/ingenii-journeys.ts`.
- `components/case-study-panels.tsx` and its CSS module: native competitor cards, persona cards, and design-system foundations. Fleet case-study content for these components lives in `data/case-studies/ingenii-native-sections.ts`.
- `components/upcoming-case-study.tsx`: a coming-soon page for projects whose articles have not been supplied. Their titles, icons, and cover line breaks are configured in `data/projects.ts`.

## Color palette

The site follows the latest dark reference: Midnight `#090B13` with a subtle Navy `#0C1222` opening background, Blue `#0066FF` primary actions, Cyan `#00C8EE` text accents, and cool dark card surfaces. The hero highlight blends blue into cyan; the availability dot remains green. Shared semantic tokens in `app/globals.css` theme the homepage, map, toolkit, and every case-study page. The favicon uses navy, light initials, and a cyan dot. Original project images and illustrative artwork retain their source colors; legacy warm primitive variables are isolated from website branding.

Typography uses dedicated `--text-*` tokens. Contrast against the Midnight base is:

| Token | Color | Contrast on Midnight |
| --- | --- | --- |
| `--text-primary` | `#F0F1F6` | 17.42:1 |
| `--text-body` | `#C4C8D6` | 11.77:1 |
| `--text-secondary` | `#A4ABBE` | 8.56:1 |
| `--text-accent` | `#00C8EE` | 9.82:1 |
| `--text-secondary-accent` | `#7DBBFF` | 9.75:1 |
| `--text-inactive` | `#9299AD` | 6.91:1 |

Normal text tokens are checked against the base, opening navy, card, raised-card, and accent-tinted surfaces. Filled blue buttons use separate pure-white action labels (4.83:1 normally; 5.99:1 on hover). Inverse labels use Midnight on the bright cyan/light-blue surfaces. The hero gradient is limited to the large bold heading and checked against the large-text threshold. Inactive map wordmarks remain opaque grey, so their lettering stays readable. Source image contents are outside these HTML/CSS typography measurements. The compatibility alias `--text-bronze` now resolves to the secondary blue accent.

## My experience map

The map fills the explorer without a country-chip toolbar or side panel. It starts with no country selected. Each confirmed project's brand badge sits beside its hotspot with a greyed-out, perspective-tilted appearance. Clicking a hotspot or available country outline activates that country's badges and opens an overlaid project description box. Native hotspot buttons support keyboard focus, Enter/Space, and touch. Hover and focus highlight hotspots without opening details. Escape or the close button dismisses the box and returns focus to its hotspot; clicking the selected hotspot also closes it. Small screens can pan the map, and selection brings the chosen marker into view without scrolling the page. Opening details focuses its country heading for screen readers. Reduced-motion mode disables transitions and popup entrance animation while retaining the static 3D badge treatment.

| Data property                            | Default / values                            | Purpose                                                     |
| ---------------------------------------- | ------------------------------------------- | ----------------------------------------------------------- |
| Country `id`, `name`, `shortName`, `iso` | Four configured countries                   | Identity, visible labels, and country-outline matching      |
| `longitude`, `latitude`                  | Geographic coordinates                      | Marker position in the map's equirectangular projection     |
| `labelPosition`                          | `north`, `southWest`, `southEast`           | Keeps neighboring map labels apart                          |
| `hidden`                                 | Optional; defaults to `false`                | Excludes a country from hotspot rendering and interaction   |
| `projects`                               | An array; empty shows a coming-soon message | Project cards for the selected country                      |
| Project `brand`, `name`, `description`   | Supplied project content                    | Short wordmark fallback, title, and summary                 |
| Project `href`                           | Optional                                    | Enables a case-study link only where one exists             |
| Project `logo`                           | Optional `{ src, alt, width?, height? }`    | Displays original artwork; wide source dimensions select a wider wordmark badge |

Confirmed entries link PickMe Search Revamp to Sri Lanka, du Mobile via Arimac to the UAE, and the owner-confirmed KAST Finance project to Singapore. The PickMe and du PNG logos are stored unchanged under `public/images/logos/`. The Kast mark is a web-prepared rendition of the supplied inline logo at `public/images/logos/kast.png`; the previous Nex Scheduler logo remains as an unused asset. All badges start in grayscale at reduced opacity; only the selected country's badges restore their full appearance. Kast uses the standard dark badge rather than the former wide wordmark treatment. Its owner-supplied freelance product design description is configured in the `kast` entry in `data/experience.ts`. The map renders no empty description paragraph. The USA project list still awaits confirmation; its hotspot and label are temporarily hidden with `hidden: true`. The geographic outline remains visible without hover or selection behavior. No projects or outcomes have been inferred for it. The map requires no API key, map SDK, geolocation permission, or external runtime requests.

## Content status

The confirmed biographical facts come from the supplied brief and hero reference: Durga Yasas is a Senior Product Designer. The reference supplies the availability status, specialization copy, and statistics (7+ years, 5M+ users impacted, and 3 design systems contributed). These are user-supplied profile statistics, not outcomes attributed to the illustrative projects.

The hero uses the owner-supplied portrait at `public/images/durga-yasas.png`, configured through `profile.portrait` in `data/profile.ts`. The 1024×1024 PNG was copied unchanged from the supplied ZIP. Next.js serves responsive optimized copies; the circular crop is applied through CSS. To replace it, update the local image and its profile entry, then rebuild. Set `profile.resumeUrl` to a real local PDF path or approved URL to enable the resume download; the hero and footer download links remain hidden until then.

**PickMe Search Revamp** uses the exact article wording from the supplied case-study PDF, including the role and period, interview quotations, research and testing percentages, solution descriptions, KPI definitions and before/after values, and reflections. Browser print dates, repeated page headers, URLs, and page counters are excluded. Line wrapping and page breaks are reflowed for the web; compound-word hyphens are preserved. The PDF is a case study, not a resume, and is not connected to the resume download button.

The PickMe homepage thumbnail uses an illustrative phone collage based on the supplied case-study screens, identified as illustrative in its accessible project link name. The article now uses all sixteen unique original WebP boards supplied in `Search.zip`, stored unchanged under `public/images/pickme-search-revamp/`. All eleven original figure positions are populated with their original captions. Two additional component-exploration boards appear in **Outlet-Centric Results**, and four refinement/result/flow boards appear in **Adjustments After User Testing**, with descriptive captions. The earlier results image is reused in Overview and the outlet-results Before position. The duplicate `gUaqPwCTZwIc0CDxLm8jxR (1).webp` export is stored once. The live Carbonmade page returned HTTP 403 from this environment, so placement follows the existing PDF-based article and the supplied boards' visible content. The reference URL is retained in the article's `source.url`.

Every board has descriptive alternative text, its supplied dimensions, a white display background for legible annotations over transparency, and a **View full-size image** link to the original file. Source filenames are recorded beside the image entries. To replace a board, update the corresponding figure's `image` field:

```ts
image: {
  src: "/images/pickme-search-revamp/grouped-suggestions-before.webp",
  alt: "Description of the supplied design",
  width: 1530,
  height: 1530,
  background: "white",
}
```

Use the actual image dimensions and a meaningful description; set the figure's `showFullSizeLink: true` to retain access to the original. All seventeen PickMe figure placements are populated. The original article text, research figures, quotations, and KPI table are unchanged. No replacement project UI has been synthesized.

PickMe figures now use the native `ScreenShowcase` presentation in `components/screen-showcase.tsx`, configured in `data/case-studies/pickme-screen-showcases.ts`. Complete mobile screens sit in consistent device frames; standalone component studies use white presentation cards. Source-coordinate crops display the original pixels without baking another set of images. Captions and annotation cards are selectable HTML, and connectors use SVG/CSS. Detail connectors follow their screen and note positions on resize; the final flow branches from suggestions into cuisine, dish, and outlet results. On narrow screens, comparisons stack and each branch is explicitly labelled as coming from suggestions. No motion is added.

Billing wireframes use the same presentation component, configured in `data/case-studies/payment-screen-showcases.ts`. Eleven boards become 53 individual panels (52 phone screens and the table QR), arranged horizontally with numbered HTML captions below each device. Each row scrolls horizontally on desktop and mobile, supports keyboard focus, and keeps the screens at a readable size. Overflowing rows show previous/next buttons, an explicit swipe/scroll hint, and a visible position bar that updates as the user scrolls; the controls disappear when every screen fits. Walkthroughs use labeled right-pointing SVG arrows in reading order; failure and tipping examples use an unconnected gallery so independent states do not appear to be a payment sequence. Long payment screens scroll vertically inside a keyboard-accessible phone viewport, with a visible scroll hint. Small CSS overlays cover the original flattened callout marks. Large source boards are served at their original resolution so individual screens remain sharp; the unchanged full-size PNG links remain available. The two User Flows overview diagrams use the native presentation described below.

The billing User Flows are rendered by `components/flow-diagram.tsx` with data in `data/case-studies/payment-flow-diagrams.ts`. The conductor flow preserves 30 source nodes and 37 connections; the participant flow preserves 15 nodes and 19 connections, including all Yes/No branches and the return to Payment Page. Stages organize the original logic into readable groups without introducing new payment steps. HTML cards distinguish actions, decisions, and terminals; rounded SVG routes and labeled branches replace the flattened boards. Each complete diagram scales proportionally to the available page width using an SVG viewBox, with no horizontal diagram scrolling. The HTML labels and SVG connectors scale together. The expandable “Read flow as steps” view exposes every connection as an anchor link to its destination. Both original PNG links, figure IDs, captions, and article text remain available. The renderer works without client JavaScript.

The billing article also includes a **Live Prototypes** section after both Wireframes sections. `components/payment-prototype.tsx` and its CSS module recreate the wireframes as reusable, interactive white/purple phone components: bill rows, split options, item selectors, contact fields, payment methods, tipping controls, confirmations, and merchant status. Thirteen selectable scenarios cover QR entry, full-bill payment, three conductor splits, three shared-link splits, tipping/localization, declined-payment recovery, expired links, an organizing state, and merchant closure/override. The flow diagrams and original wireframe presentations are retained. `data/case-studies/payment-prototype.ts` defines scenarios and integer-cent calculations; the consistent demo bill is three USD 100 items. Allocations must sum to the bill, equal shares preserve cents, and tips apply to the payer’s share. Contacts and cards are supplied demo choices. Conductor confirmations can open the assigned participant’s live preview. All state stays in memory and resets when the flow changes or is restarted; no payment, email, contact-access, persistence, or external-service calls are made. “Prepare demo receipt” only previews a confirmation. Scene changes focus the phone heading without moving the page on initial load.

| Presentation property | Values / purpose |
| --- | --- |
| `layout` | `comparison` (default), `detail` (notes beside a visual), `sequence` (one action between screens), `branch` (first panel leads to the other three) |
| `panels` | Each panel has a unique `id`, editable `title`, a `phone` or `component` frame, and an original-image `crop` rectangle |
| `notes` | Editable titles/text; optional `anchor` is a vertical fraction of the visual for a detail connector |
| `annotationMasks` | Small presentation overlays cover only old flattened arrow marks over blank UI backgrounds; original files are unchanged |
| `connectorLabel` | Describes the action or branch choice; direction is also communicated through screen titles and reading order |

Keep crops and annotation overlays within the source dimensions, and review the rendered screen before changing coordinates. Full-size links still open the original complete boards. Payment and fleet figures keep their existing presentation.

The two previous illustrative concept cards have been replaced with **Seamless Payment Experience at the Table** and **Revamping Ingenii Fleet Tracker**. All three homepage cards use coordinated image-led covers and appear in a single column. Each links to its supplied case study. The `upcoming` project type remains available for future titles whose articles have not yet been supplied.

Homepage thumbnails `pickme-search-collage.png`, `table-payments-collage.png`, and `ingenii-fleet-collage.png` are generated device-collage illustrations based on the owner-supplied case-study boards, stored under `public/images/thumbnails/`. They follow the supplied staggered-device reference: black mockups and partial screens extending beyond the frame, with golden-yellow, violet, or teal backgrounds. The 1672×941 artworks use centered desktop and mobile crops. Search uses the grouped-suggestions and final-results boards; payments uses the full-bill payment and QR-scan/split-choice boards; Ingenii uses its original cover and vehicle-panel boards in tablet/desktop mockups suited to its interface. All three remain identified as illustrative in their accessible project link names. Their original article assets are unchanged. Earlier thumbnails are retained as unused assets. Homepage thumbnails have no added text overlays, and project titles, descriptions, and tags remain below them.

The article `CaseStudyCover` accepts an optional `artwork: CaseStudyImage` and receives each project's configured thumbnail. All three case-study headers now show their matching collage across the full cover, without added titles, wordmarks, category labels, tags, arrows, or a separate text panel. The article heading and metadata remain above the cover. Centered artwork fills the responsive cover on desktop and mobile; text within the source UI screens is part of the artwork. The thumbnail is decorative within this cover, which is already hidden from assistive technology because the article heading and metadata precede it. Covers without artwork retain the original icon treatment. `heroImage` remains a fallback for articles without a configured thumbnail; the original Ingenii cover file is retained.

**Seamless Payment Experience at the Table** transcribes the supplied **Seamless Payment Experience at the Table - Durga Yasas.html** export from the user's Carbonmade portfolio. The supplied article wording is retained in source order across its 15 original sections, except for the generic merchant-image placeholder sentence removed during QA. The Live Prototypes section brings the rendered total to 16 sections. Original spelling, the repeated Wireframes heading, both value-impact sections, the research sample-size caveat, and the hypothetical test/KPI wording are preserved. Source line wrapping is reflowed for the web; navigation, site branding, and the copyright footer are excluded. No role or period is shown because neither is stated in the article.

The competitor benchmarking position uses a native table transcribed from the separately supplied image, retaining all eight columns and five services. It shares the site's dark palette, supports horizontal keyboard scrolling, keeps service names visible while scrolling, and labels the support symbols for screen readers. The User Research position also uses a native two-column Theme/Finding table transcribed from the supplied image, retaining all seven findings and the six-participant counts. It wraps within the article width on mobile.

Eleven original PNG boards from the supplied `Archive.zip` now fill their matching figure positions: QR scanning, full-bill payment, item/equal/custom splitting, all three shared-link participant flows, localized tipping, failure states, and merchant table status. Files under `public/images/seamless-payment-experience-at-the-table/` preserve the supplied bytes, dimensions, and white backgrounds. Each board has descriptive alternative text and a **View full-size image** link to its original PNG; `showFullSizeLink` enables this optional figure control. Existing captions and source wording remain intact, and `sourceImage` retains the original Carbonmade URL and dimensions. The square `Custom Split shared link-1.png` export contains the tipping/localization board and is saved as `adding-tips.png`. The archive's alternate `Scan qr code 1.png` and `Item Split1.png` exports repeat the full-bill and item-split flows with different sample values/copy; one board is displayed per original position. The two overview diagrams in **User Flows** are supplied by `Archive 2.zip`: `Group 5.png` fills the Conductor-Led Payment Flow position, and `Group 6.png` fills the Sharable Payment Link Flow position. Both original PNGs retain their alpha channels and render on white for legible labels, with full-size links. `Section 2.png` is an alternate conductor-flow export; the matching standalone group is displayed once. All thirteen figure positions now contain supplied images; no payment article image placeholders remain. The remote image host was inaccessible from this environment. No replacement project UI has been synthesized.

**Revamping Ingenii Fleet Tracker** uses the supplied PDF as the base article across 13 sections. Competitor Analysis, User Personas, and Design System now use the owner's newer screenshot content, selected explicitly over the original PDF content. The remaining content, including interview questions/answers, usability-testing feedback, captions, and original spelling, follows the PDF. User Journey and User Flow are now native reconstructions of their original diagrams, preserving their text and connections. Browser print headers, page counters, site navigation, and the copyright footer are excluded. The article does not state a role or project period, so neither is added.

The original Ingenii cover and UI gallery assets were extracted directly from the PDF at native resolution. All 35 original extracted assets remain available, including the superseded persona and design-kit boards. Images repeated by print pagination are stored once as complete assets; PDF transparency masks are retained. The optional `heroImage` field retains the original cover as a fallback; the configured collage is now shared by its homepage thumbnail and article title cover. All 12 wireframe images render with transparent backgrounds, exposing their original alpha edges against the page. The other source images retain `background: "white"` to match the PDF's paper and keep their artwork legible. The PDF provides static frames rather than playable animations, so no animation or video has been recreated.

The native fleet sections are edited in `data/case-studies/ingenii-native-sections.ts`:

| Block | Editable properties | Current content / behavior |
| --- | --- | --- |
| `competitor-analysis` | `items`: name, optional logo, strengths, weaknesses | Fleetio, Motive, Verizon Connect; three columns when space allows, one column on narrow content widths |
| `personas` | `items`: name, role, age, summary, optional portrait, goals, pain points | Nihal Perera and Dilini Fernando from the new screenshots; two columns or one column; initials appear when no portrait asset is supplied |
| `design-system` | `colors`: name/value; `typography`: typeface, glyphs, role samples | Eight exact project swatches and five Inter type samples; paired panels stack on narrow content widths |

All findings, persona content, swatch labels/hex values, and typography samples are selectable HTML. Competitor logo headers reuse only the logo portions of the original boards through CSS clipping (`logo.crop: "board-header"`); a standalone logo asset can omit `crop`. Original photos are not reassigned to the new persona identities; add their own `portrait` assets when available. The Inter variable font is bundled through Fontsource and scoped to the type specimens; the portfolio retains Manrope. Project swatches preserve the screenshot's colors, while card surfaces and readable text follow the portfolio's shared theme tokens. The existing `#design-kit` section anchor remains valid, with `#design-system` available as an additional anchor. These are static informational components, with semantic headings and lists, no added focus stops, and no animation.

The User Journey and User Flow components are configured in `data/case-studies/ingenii-journeys.ts`:

| Block | Editable properties | Current content / behavior |
| --- | --- | --- |
| `user-journey` | `id`, `caption`, `phases`: title, activity, thought, reaction, opportunity | Six entity-tracking phases and four event-details phases, transcribed from the original diagrams |
| `user-flow` | `id`, `caption`, `nodes`: title, details, kind, x/y/width; `edges`: from/to and connector points | Eleven nodes and eleven source connections; desktop diagram becomes a linked outline when its content area is narrow |

Journey maps are semantic tables with labeled, keyboard-scrollable regions and sticky row headings. Reaction curves use native SVG lines and fixed-size SVG face markers; the icons do not stretch with the plot. Reaction labels describe the source pictograms (Smiling, Neutral, Frowning, Open mouth), not numeric research scores. Phase, activity, thought, and opportunity wording retains source grammar. The original goals and introductory text remain in the parent article.

Flow nodes are HTML headings and lists, with native SVG connectors rendered from the edge data. Both incoming branches retain their convergence at date selection. On narrow screens, the same nodes reflow into cards with explicit next-step anchor links; desktop screen readers receive the same branch relationships as text. The three original figure IDs remain valid anchors, and the source PNGs are retained for reference. The components render without JavaScript, introduce no new animation or dependencies, and inherit the portfolio's shared text colors.

The complex challenge section includes the owner's supplied contact details as linked cards. Email and phone use `mailto:` and `tel:` links; social profiles open in a new tab. A resume PDF has not been supplied, so the hero and footer resume links remain hidden until `profile.resumeUrl` is configured.

Motion respects the operating system's reduced-motion preference. Navigation supports keyboard focus, a skip link, and an Escape-dismissable mobile menu. Decorative mockups are hidden from assistive technology.

The career timeline, professional background badges, and four skill groups use the supplied career/skills reference. Key Achievements and Learnings has been removed from the homepage; its source entries remain in `data/about.ts` for reference. Percentage values are retained as supplied and exposed through labeled meters. On smaller screens the career timeline and skill cards stack vertically. Reduced-motion mode displays complete bars and a complete timeline without movement. The About navigation target remains the career section.

AI & Innovation Spotlight and My Toolkit follow Works and precede Contact. They replace the former Design Approach section and its closing design-principle note. Their copy, 60% iteration claim, sprint timings, and self-ratings come from the owner's supplied screenshots; no new performance figures or tool ratings are inferred. The five sprint steps are an ordered process, not a time-scaled schedule. Tool ratings are static five-star displays with screen-reader labels (for example, “4 out of 5 stars”), rather than editable rating controls. Filled and outlined star shapes distinguish their values without relying on color alone. The card grids adapt from four to two to one column; the sprint becomes a vertical sequence on small screens. Typography and icon colors use the existing high-contrast theme tokens. Edit the content in `data/practice.ts`.

No deployment has been configured or performed.
