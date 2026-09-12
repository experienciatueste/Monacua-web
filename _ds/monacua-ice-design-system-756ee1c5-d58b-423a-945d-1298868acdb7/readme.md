# Monacua Ice — Design System

Design system for **monacua.info**, the brand-and-product site for **Hielos Claritas, una marca de Monacua**: ice sold to households, events, shops and businesses in Colombia. The site's job is narrow and commercial — show the available ice formats, let a visitor estimate how many kilos they need, and hand that configuration to WhatsApp for a quote.

## Sources this system was built from

| Source | What was taken from it |
| --- | --- |
| Attached codebase `monacua.info/` | `index.html`, `g3-prototipo.css` (the full token set and every component style), `g3-prototipo.js` (the calculator formula and the WhatsApp message builder), `img/` (packshots, hero plate, reference photos) |
| GitHub: https://github.com/monacua-web/Monacua.info (branch `main`) | Same tree, read for confirmation. Explore it for anything this system abbreviates — the production CSS has the complete responsive story. |
| `G1-SISTEMA-VISUAL-BORRADOR.md` (in that repo) | The approved visual direction: brand rules, token status, motion and imagery policy |
| `G2-CALCULADORA-BORRADOR.md`, `PLAN-REDISENO-MONACUA-INFO.md`, `observaciones.md` | Product intent and calculator scope |
| `uploads/monacua-wordmark.png` | The Monacua wordmark (same file as `img/monacua-wordmark.png`) |

Related repos visible on the same connection (not used here): `monacua-web/Monacua-web`, `experienciatueste/Monacua-web`.

## Products / surfaces

One public surface today: the **monacua.info landing page** — sticky header, layered hero, proof band, presentaciones lineup, reference catalogue, ice calculator, para-empresas block, operation grid, FAQ accordion, final CTA, footer. No app, no docs site, no dashboard. There is no slide template in the sources, so this system ships none.

---

## CONTENT FUNDAMENTALS

**Language.** Colombian Spanish only. No English strings anywhere in the UI, including labels ("Presentaciones", "Calcula tu pedido", "Para empresas").

**Person.** Second person singular **tú** to the visitor ("Dinos cuántas personas", "Calcula tu pedido", "Confirma disponibilidad"), first person plural **nosotros** for the company ("Nosotros ponemos el hielo", "Atendemos negocios que…", "Coordinamos la entrega"). Never "yo", never usted.

**Sentence shape.** Short declaratives that end in a period — including headings. "Una presentación para cada necesidad." "Más hielo para compartir." "Lo esencial antes de pedir." A heading without its full stop looks wrong in this brand.

**Casing.** Sentence case everywhere. ALL-CAPS only in micro labels (eyebrows, table headers, product labels, the `HIELO` mark on the result card) — never in headings, buttons or body copy.

**Punctuation.** No exclamation marks. No em-dash drama. Question marks appear only in the calculator's questions ("¿Cuántas personas?") and FAQ.

**Emoji.** None. Ever. The only non-alphabetic glyphs in the interface are the ↗ on text links, the + / − on the stepper and accordion, and the · separator in "Hielos Claritas · Una marca de Monacua".

**Honesty rules (non-negotiable, from G1).** Every price is a *"Precio de referencia"* or *"Valor de referencia"*. The calculator result is *"una referencia inicial"* / *"una cantidad aproximada"*. Coverage, delivery times, transport cost and availability are always "se confirman" — never stated as fact. Never claim certifications, capacity or official photography that has not been approved.

**One label per intention.** The quote action is "Cotizar por WhatsApp" in the header, "Solicitar cotización por WhatsApp" on the package card, "Hablar por WhatsApp" in the closing CTA — one action per context, never two competing labels in the same view.

**Vibe.** Clean, geometric, commercial. Helpful rather than salesy; specific rather than aspirational. The hero line is the tonal north star: *"Dinos cuántas personas. Nosotros ponemos el hielo."*

---

## VISUAL FOUNDATIONS

**Color.** One confirmed corporate value: `#6868AC` (`--brand-primary`). Everything else is an approved interface derivative — `--brand-deep #302E5D` for headings and dark buttons, `--brand-ink #24243B` for body, `--brand-soft #EFEFFB` for tinted panels, `--ice #F2F4FB` for the calculator band. **One dominant accent per view**: the calculator's result card is the single field of solid brand colour on the page. `#187548` is reserved exclusively for WhatsApp and is never used as a brand accent. No generic purple gradients. No pure black or pure white as a base — the page sits on `#FBFBFD`, cards on `#FFFFFF`.

**Type.** One typographic language: a geometric sans, no serif, ever. The corporate face is **not licensed yet**, so the provisional stack is `"Avenir Next", Avenir, "Segoe UI", system-ui, -apple-system, sans-serif` — a system stack, **no webfont is loaded** (see Caveats). A monospace (`ui-monospace, SFMono-Regular, Menlo…`) is used strictly for figures: kilograms, prices, counters, technical labels — never as decoration. Display type is heavy (800) and very tightly tracked (−0.065 to −0.07em) with sub-1.0 leading; body is 14–16px at 1.55–1.6.

**Spacing & layout.** `width: min(1200px, 100% − 48px)` centred — 48px total gutter, 32px under 640px. Sections breathe at 112px vertical (78px on mobile). The sticky header is fixed at 76px (66px mobile) with `scroll-padding-top: 88px`. Touch targets never below 44px; buttons 52px.

**Backgrounds.** No patterns, no textures, no illustration. Two background devices only: (1) tinted flat fills (`--ice`, `--brand-soft`) for section bands and panels; (2) a **shared dark photographic plate** (`hero-monacua-fondo-v2.png`) with a double linear-gradient scrim, used full-bleed behind the hero and as a single band behind the whole product lineup — the packshots stand on it like a shelf. Product cutouts are transparent PNGs with a tinted `drop-shadow`.

**Cards.** Three kinds, and they are deliberately different: *panel* — white, 1px `--border`, 24px radius, `--shadow-soft`; *accent* — solid `--brand-primary`, no border, 24px radius, `--shadow`; *bordered* — white with a **2px `--brand-primary` border** and an overlapping ribbon pill (the package card). Product "cards" have no box at all: they are image-over-copy columns separated by a 1px brand rule. Never a rounded card with a coloured left border.

**Borders.** Hairlines do most of the structural work — `--border #DEDFEB` for divisions and tables, `--border-strong #C8CBE0` for control outlines. Lists and grids are separated by rules, not boxes.

**Radii.** 24px on panels and cards (20px below 640px), 12px on inputs and selects, **999px pills** on every button and chip, 50% on stepper buttons.

**Shadows.** Always tinted with the deep brand ink or the accent, never pure black: `0 24px 60px rgba(48,46,93,.14)`, soft `0 12px 32px rgba(48,46,93,.08)`, accent `0 12px 24px rgba(104,104,172,.22)`, WhatsApp `0 12px 24px rgba(24,117,72,.2)`. No inner shadows anywhere.

**Transparency & blur.** Used in exactly two places: the sticky header (`rgba(251,251,253,.94)` + `blur(18px)`) and the hero's floating reference button (`rgba(4,19,38,.76)` + `blur(10px)`). Over photography, legibility comes from **gradient scrims**, not from capsules.

**Animation.** `transform` and `opacity` only, 0.18s ease for interaction, 0.62s ease for scroll reveals (opacity 0→1 with a 14px rise, 0.1s stagger). No parallax, no marquee, no scroll hijacking, no infinite loops. `prefers-reduced-motion` returns everything to a static state.

**Hover / press.** Hover *lifts*: `translateY(-2px)` plus the tinted shadow on buttons, `-1px` on chips and round controls, with the border switching to `--brand-primary` and the fill to `--brand-soft` on quiet controls. Nav links gain a `--brand-soft` pill. Press is `scale(0.98)`. Never opacity fades for hover. Focus is a 3px `--focus` outline at 4px offset — visible, never removed.

**Imagery.** Cool, blue-violet, studio-lit; transparent bags with violet print photographed against the ice-plant plate. No warm grading, no grain, no black and white. Every product image in the current tree is a **mockup or render pending approval** — alt text stays factual and no image may be presented as official photography.

---

## ICONOGRAPHY

There is **no icon set in this product**. That is a finding, not an omission: the production CSS and HTML contain zero `<svg>`, no icon font, no sprite, no PNG icons and no emoji. Affordances are drawn with type and CSS:

- **↗** (U+2197) — trailing glyph on text links and the light CTA, nudges `translate(2px,-2px)` on hover.
- **+ / −** — the FAQ accordion marker (the + rotates 45° into an ×) and the stepper buttons, set in the body font.
- **·** — the brand separator in "Hielos Claritas · Una marca de Monacua".
- **Hamburger** — two 17×1.5px `<span>` bars in a 42px circle, pure CSS.
- **Logo** — `assets/monacua-wordmark.png`, the only brand mark. On dark grounds it is inverted with `filter: brightness(0) invert(1)`; it is never recoloured or redrawn. There is no geometric symbol file yet, although G1 reserves one.

If a future screen genuinely needs icons, ask for the corporate set before substituting a CDN library — introducing Lucide/Heroicons here would be inventing brand language that does not exist.

---

## Index

| Path | What it is |
| --- | --- |
| `styles.css` | Entry point — `@import`s every token file. Link this one file. |
| `tokens/colors.css` | Palette + semantic aliases + tinted alphas |
| `tokens/typography.css` | Font stacks, sizes, weights, tracking, leading |
| `tokens/layout.css` | Frame, spacing scale, radii, shadows, control heights |
| `tokens/motion.css` | Durations, easing, lift/press transforms, reduced-motion overrides |
| `guidelines/*.card.html` | 16 specimen cards: Colors, Type, Spacing, Brand |
| `assets/` | Wordmark, hero plate, hero bags, four packshots, two reference photos |
| `components/` | React primitives (below) |
| `ui_kits/monacua-info/` | Full click-through recreation of the landing page — see its README |
| `templates/landing-page/` | **Landing Monacua.info** — the editable starting template: every section of the site as click-editable markup with a live calculator |
| `SKILL.md` | Agent-skill entry point |
| `github.md` | Upstream repo association for sync |

### Components

- `components/core/` — **Button**, **TextLink**, **Eyebrow**, **SectionIntro**
- `components/forms/` — **ChoiceChip**, **ChoiceGroup**, **Stepper**, **RangeField**, **SelectField**
- `components/content/` — **ProductCard**, **CatalogTable**, **FaqItem**, **OperationItem**
- `components/quote/` — **EstimateCard**, **PackageCard**, **WhatsAppQuoteLink** (plus `buildWhatsAppUrl`, `WHATSAPP_PHONE`)

Each has a sibling `.d.ts` (props contract) and `.prompt.md` (usage). The inventory mirrors what the site actually defines — nothing was added speculatively.

**Intentional additions.** `ChoiceGroup` (the fieldset+legend wrapper the site repeats around every chip row) and `WhatsAppQuoteLink` (the `wa.me` URL builder that lives in `g3-prototipo.js`) are wrappers around existing patterns, lifted into components so consumers don't re-derive them.

## Caveats

- **No webfont.** The corporate typeface is unlicensed; the system stack above is the approved stand-in. If you can supply the font files, they belong in `assets/fonts/` with `@font-face` rules imported from `styles.css`. No Google Fonts substitute was chosen — G1 explicitly forbids adopting an external face without licence approval.
- **No symbol mark.** G1 reserves a geometric symbol for favicon/navigation; no file exists yet, so only the wordmark is used.
- **Product imagery is provisional** — renders and mockups pending approval.
