# Using `mypgs` in an External Project

This guide is for AI/Codex agents working in a project that consumes the `mypgs` NPM package. It explains how to use the library without modifying its source. The sections follow the order of the work: the rule that comes before everything else, the setup, the markup, the project's own styles, the JavaScript, and a checklist to close with.

## 1. What mypgs Gives a Project

`mypgs` is a frontend design system built around three HTML attributes shared by markup, SCSS and JavaScript:

- `pgs`: the components, and their CSS flags quoted inside each component's bracket (`pgs="flex['row' 'gapDetails']"`);
- `pgs-data`: JavaScript configuration, only as `key[payload]` values (`pgs-data="headerCompactFrom[600]"`);
- `pgs-state`: runtime state, written by the library (`open`, `active`, `darkmode`…).

On top of them it ships:

- layouts (section, container, grid, flex, page shell), components, utilities for spacing, size, color, border, typography and visibility;
- CSS custom properties for the whole design (colors, spacing scale, radii, control height, typography) and public SCSS mixins;
- JavaScript behaviors, each registered as `pgs.<module>`: `accordion`, `alert`, `dropdown`, `modal`, `notification`, `toast`, `pageNav`, `header`, `navSmart`, `listbox`, `search`, `selectBox`, `range`, `slides`, `stepTabs`, `summary`, `tabs`, `position`, plus the `darkmode` and `svg` features and form validation (`pgs.helper.formValidate`);
- canonical HTML examples in the package's `reference/` directory, a machine-readable map of every token in `reference/pgs-map.json`, and the compiled CSS and JavaScript in `dist/`.

## 2. The Rule: mypgs First

Use mypgs as the foundation instead of recreating layouts, components, states, spacing and interactions locally. Agents refactoring a site have repeatedly rebuilt what mypgs already had: hand-written `display: grid` grids next to `grid['column-N']`, a card class with its own padding and radius instead of `card`, pill-shaped info labels instead of `badge`, a sticky sidebar with its own `top` instead of `position['posStickyHeader']`. Each one adds code to maintain, drifts from the rest of the site in dark mode and at the breakpoints, and misses the fixes the library gets later.

Follow this order every time, also when the project already contains a custom version of the pattern (extending an existing local pattern is not a reason to keep it):

1. **Name the need in plain words** (a row of cards, a label with an icon, a box with a background, an element that stays visible while scrolling…).
2. **Look it up in mypgs**: the table below, then `reference/pgs-map.json` (every root token with its options and children) and the matching file in `reference/html/` (layout, components, essential, page, base, features, helper).
3. **Write it in the markup** with the token and its options. Adjust it through the component's public custom properties (`--badge-background`, `--card-background`, `--flexChild-basis`, `--position-stickyGap`…) from a project class on the same element.
4. **Project SCSS keeps only what mypgs has no option for**: the project's colors on a component (through its custom properties), a decoration, a specific illustration frame, a third-party integration.
5. **If mypgs almost fits but lacks one behavior**, do not fork it locally: say what is missing and propose adding the option to mypgs. An option in the library is preferred to a local copy.

| Need | mypgs | Do not write |
| --- | --- | --- |
| N equal columns that step down at the breakpoints | `grid['column-3' 'gapElements']`, `gridChild['colSpanM']` for an item spanning more; `flex['column-N']` when the last row must stretch | `display: grid; grid-template-columns: …` and media queries for it |
| A row or a stack | `flex['row' 'gapDetails']`, `flex['column' 'gapParagraphs']`, `flexCenter`, `wrap`/`nowrap`; `flexChild['flex1']`, `flexChild['flexValue']` + `--flexChild-basis` for one item | `display: flex; flex-direction; gap` in a project class |
| A page column, a full-width band, text beside media | `section`, `section['sctMax']`, `section['sctFull']`, `section['sctEdge']`; `main` and `mainChild[...]`; `pageShell` for sidebars | a wrapper with its own `max-width`, `margin: auto` and side padding |
| A surface with background, padding, radius | `box`, `box['boxMini']`/`box['boxLarge']`; a content card: `card` with `card-img` and `card-content` (on an `<a>` for a whole-card link) | a class with its own `padding`, `border-radius`, `background` |
| A small label, tag, info pill, counter | `badge[...]`: `badgeSoft`, `badgePrimary`, `badgeSecondarySoft`, `badgeLarge`, `badgeDot`, `badgeWrap`; colors with `--badge-background` / `--badge-color` | a pill class with `border-radius: 999px` and padding |
| Text that must not overflow a flex item | `minWidth0` on the flex item (and on each flex ancestor that shrinks); `truncate` for one line with ellipsis | `min-width: 0` / `text-overflow` in project CSS |
| Sticky under the header | `position['posStickyHeader']`; `position['posStickyTwoWay']` for an element taller than the screen; `--position-stickyGap` | `position: sticky; top: calc(header + …)` |
| A link or button that looks like a button | `button[...]` (`btnStrong`, `btnSecondary`, `btnMini`, `btnIconOnly`, `btnTransparent`…) | a class restyling an `<a>` as a button |
| An icon | `icon['icon-…']` (§4 for glyphs outside the pack) | inline `<svg>`, a new token |
| Spacing, size, alignment | `gap[...]`, `padding['pd…']`, `margin['mg…']`, `width[...]`, `widthMax[...]`, `heightMin[...]`, `aspect['aspSquare']`, `textAlign['taCenter']`, `borderRadius['rad…']` | fixed `px` margins, paddings and radii |
| Text that looks like a heading or body copy | `h1`…`h6`, `text`, `textBlock` as utilities on any element | a class repeating size, weight and line-height |
| Show or hide at a breakpoint | `hide['hideMediaDownTablet']`, `hide['hideContainerUpLaptop']`… | a media query with `display: none` |
| Colors | `background['bg…']`, `textColor['txt…']`, `borderColor['bd…']`; in SCSS the `--color-*` properties | hex values, or a dark-mode override for a color mypgs already switches |
| Accordion, tabs, modal, dropdown, toast, slides, form validation… | the component and its `pgs.*` API | a local open/close script or state class |

The mistakes this section exists for, side by side:

```html
<!-- Avoid: a local grid, a local card and local pills -->
<ul class="services-grid">
    <li class="services-card">
        <span class="services-pill"><i class="fa-solid fa-clock"></i> Full time</span>
    </li>
</ul>

<!-- Recommended: mypgs layout, card and badge; the classes only carry the project's colors -->
<ul pgs="grid['column-3' 'gapElements']">
    <li class="services-card" pgs="card">
        <div pgs="card-content">
            <ul pgs="flex['row' 'wrap' 'gapDetails']">
                <li class="services-badge" pgs="badge['badgeLarge']"><i class="fa-solid fa-clock"></i> Full time</li>
            </ul>
        </div>
    </li>
</ul>
```

```scss
// the project SCSS that is left: colors through the public custom properties
.services-badge {
    --badge-background: var(--services-soft);
    --badge-color: var(--services-color);
}
```

Before finishing, search the project SCSS you touched for `display: grid`, `grid-template-columns`, `display: flex`, `flex-direction`, `position: sticky`, `border-radius: 999`, fixed `px` paddings and `@media`/`@container` with a number in `px`: each hit must be something mypgs has no token for, or it goes back to the markup.

Never invent `pgs` tokens: the `pgs` namespace means "defined in mypgs". A component that belongs to the project gets ordinary CSS classes, optionally on the same element as a mypgs token.

## 3. Setup

### Imports

JavaScript and compiled CSS:

```js
import "mypgs";
import "mypgs/style.css";
```

Import the helper when direct access is required:

```js
import { pgs } from "mypgs";
```

Load the SCSS source and the public mixins:

```scss
@use "sass:meta";
@use "../../node_modules/mypgs/assets/scss/mixin/mixin.scss" as *;

// set by modules.sass when the project has a mypgs.config.json, empty otherwise
$pgs-exclude: () !default;
@include meta.load-css("../../node_modules/mypgs/assets/scss/index.scss", $with: ("pgs-exclude": $pgs-exclude));
```

Keep the `$with`: `meta.load-css` loads the library as its own module, so without it the `$pgs-exclude` that `modules.sass` prepends to the entry never reaches the library and every component is compiled. When the project does not compile the library stylesheet, import only the mixins (`@use ".../mixin/mixin.scss" as *;`): they also bring the breakpoint variables (§5).

React/TSX with Vite: write `pgsHtml` instead of `pgs` in JSX (the declarations forbid `pgs` there) and add the plugin that converts it, `import pgsVite from "mypgs/vite-plugin-pgs"`, before `react()` in `plugins`. The README has the full config.

### Several bundles on one page

When the project builds more than one bundle that ends up loaded on the same page (a main script plus a separate one for a section, or a child theme on top of a parent theme), only the bundle that genuinely loads first may include mypgs. Every module inside the package runs its own top-level side effects (component init, event listeners) on import, so a second copy fights the first over the same DOM.

- A shared helper file that other bundles also import must not import "mypgs" itself: mypgs sets `globalThis.pgs` once it loads, so it reads the ambient global (`pgs(...)`, `pgs.toast.info(...)`).
- A second bundle can keep writing `import { pgs } from "mypgs"` when its build declares the package as an external, so the import resolves at runtime to the copy the first bundle published (`globalThis.mypgs`, which holds `{ pgs }`). With webpack: `externals: { mypgs: "mypgs" }`. The bundle that includes mypgs must load first (blocking, or earlier in the page), or the external is `undefined`.

### Only the parts a project uses

A project that compiles the sources keeps its bundle to the parts it uses: it sets each one `true` or `false` in `mypgs.config.json`, under `features` (darkmode, svg, iconFont), `page` and `components` (`{ "features": { "darkmode": true, "svg": false }, "page": { "header": true }, "components": { "modal": true } }`, the names of `mypgs/modules.json`), and passes `require("mypgs/build").pgsModules()` to its build: `alias` to the `resolve.alias` of the JavaScript bundle, `sass` to the `additionalData` of `sass-loader` (the SCSS entry passes `$pgs-exclude` on through `$with`, as above), or `vite()` as a Vite plugin. The file is read from the folder the build runs from (`process.cwd()`) unless `pgsModules({ config })` names another one. The README has the full setup.

- Start from `mypgs/mypgs.config.example.json`, which lists every part in the order it was added. A part that is `false` or missing is left out, a new one of the library too, so a file without `features` has no theme switch and no SVG recoloring.
- Build the list from what the project uses: search it (templates, PHP, JS, content) for the tokens and the `pgs.<module>` API. A part that is left out has no CSS and no JavaScript, and `pgs.<module>` is `undefined`.
- When using a new component, set it to `true` first. After updating mypgs, compare the end of each section of the example file with the project's file to see what is new.
- `button` and `icon` are essential: always in, never written in the file.
- When one bundle serves several sites (a parent theme loaded by its child themes), the config belongs to the project that builds the bundle, and it lists what any of those sites uses.
- What a part that is on requires is added anyway, with a message.

## 4. Markup

### The references

The installed package's `reference/html/` files are the single source of truth for markup. Each one starts with a comment block that lists the component's tokens (`@pgs`), its options (`@pgs-options`), its `pgs-data`, its states, the markup it generates, its custom properties, its API and its events. Before creating or changing a component:

1. Open the relevant reference file (or look the token up in `reference/pgs-map.json`).
2. Copy its current root and child tokens.
3. Preserve semantic elements and ARIA attributes.
4. Copy the exact component bracket and `pgs-data` syntax.
5. Do not remove elements queried by the component's JavaScript.

`site/` is only a complete assembly of the modules and is not a canonical reference. Do not infer the root markup from the demo either: the page enables the library through the tokens in `reference/html/base/body.html`:

```html
<html lang="en" pgs="htmlBase">
  <body pgs="body['bodyBase' 'bodyImg' 'bodyText' 'bodyHeading']">
    <main pgs="main"></main>
  </body>
</html>
```

### Conventions

- `pgs` tokens are separated by spaces, for example `pgs="button modal-button"`.
- Compound tokens use camelCase (`menuHorizontal`, `btnStrong`, `gapElements`); a component's child tokens use its prefix (`accordion-button`, `modal-dialog-content`).
- CSS flags and JavaScript-only boolean flags both belong inside their own component bracket, as `pgs="flex['column' 'wrap']"` or `pgs="header['headerScroll']"`. An option always belongs to a component: `pgs="flexCenter"` alone does nothing, `flex['flexCenter']` does.
- Only a genuine `key[payload]` value passed from HTML to JavaScript, such as `headerCompactFrom[600]` or `dropdownPosition[top left]`, belongs in `pgs-data`.
- Runtime states belong in `pgs-state` and are written by the library: `open`, `active`, `completed`, `locked`, `success`, `errorForm`, `errorField`, `errorFieldset`, `errorLabel`, `darkmode`… Do not write parallel classes such as `.open` or `.is-active`.
- A token starting with `_`, such as `_notification-close`, is markup the library builds at runtime. Style it and query it, but never write it by hand: see the "PGS generated by JavaScript" section of a reference.
- Color utilities share a prefix per property: `bg*` for the background, `txt*` for the text, `bd*` for the border color and `otl*` for the outline color, as in `background['bgPrimary']`, `textColor['txtError']`, `borderColor['bdSuccess']`, `outline['otlPrimary']`.
- `borderColor` only recolors a line that `border` (or a per-side root such as `borderTop`) draws, and that line's thickness comes from `bdThin`/`bdThick`/`bdThicker`; `outline` draws its own line, with thickness from `otlThin`/`otlThick`/`otlThicker`.
- Keep the base markup semantic even when the library adds ARIA attributes at runtime.

### Forms

A form is a column and styles none of its controls: `pgs="form"` lays its children out and draws the asterisk on the label or legend of a required control.

- Outside a field, a label with its control inside it is the pattern: `<label><span pgs="label['labelTab']">Name</span><input pgs="input" ...></label>`, with no `for` and no `id`.
- A text-like input or a textarea, and its label, can also be a `pgs="field"` (documented in Form Add-ons) around the same `label` and `input` tokens (a `textarea` also takes `input`, with a `placeholder`; a single space is enough). `field` is a modifier: it gives the background, the radius and the floating label.
- A select and its label are a `pgs="field"` too, with `<option value="" selected disabled>Choose a country</option>` as the first option. A field around a control that is not a text input (checkbox, radio, range, color, toggle) is `field['noInput']`.
- Every other control takes its own token: `label`, `input`, `select` and `textarea`, `range`, `file`, `inputColor`, `checkbox`, `radio`, `legend`, `fieldset`.
- A field printed by a third-party plugin gets its tokens from a filter on the markup the plugin prints, not from CSS that imitates them.
- Validation is `formValidate` (`reference/html/helper/formValidate.html`): do not write a parallel validator or error markup.

### Icons

- `pgs="icon"` draws a glyph of the myIcons variable font (its core part is embedded in mypgs), with an `icon`-prefixed flag in its bracket choosing which one, as in `<i pgs="icon['icon-check']"></i>`. Every glyph has the same stroke, `--icon-weight` (500 by default; 400 is the 2px stroke of Lucide), whatever the text around it, changed with the options `iconWeight100` to `iconWeight900`; the glyph is drawn as its outline, `iconSolid` draws the solid shape and `iconDuotone` the outline over a tint (`--icon-duotone-color`, `--icon-duotone-opacity`). mypgs carries only `chevronDown`, `check`, `close` and `circle`: load the myIcons stylesheet after it for every other glyph. That stylesheet has those 4 too, so a project that loads it sets `"iconFont": false` under `features` in `mypgs.config.json`. Without either, the core glyphs and those of the alerts, the search, the menu, the theme control and the star are replaced by simple characters of the system, and any other name draws nothing. A project with another icon pack draws them from it by setting `--icon-font`, `--icon-weight` and each `--icon-glyph-*` on `:root`, after mypgs.
- Only the glyphs the library's own components draw are inside the mypgs stylesheet (`reference/html/essential/icon.html` lists them). Every other glyph (`icon-arrowRight`, `icon-heart`, `icon-bell`…) is in the separate `@marcix/myicons` package, whose `style.css` or `style.min.css` is loaded after mypgs and is written with the same option. A project that uses a glyph outside the list must load it, or the element draws nothing.
- Written with no option, `pgs="icon"` draws nothing and only marks the element as an icon: that is how another icon set gets the same box and placement, so `<span pgs="icon" class="material-symbols-outlined">check</span>` is sized and placed like one. The library sets its own font only where an `icon-*` option is written, and paints the box only where a mask of a project class starting with `icon-` draws the glyph, so another font's glyph keeps its font and gets no filled square under it, and `<i class="fa-solid fa-star" pgs="icon['iconBoxed']"></i>` keeps the circle round despite the font's own `display` and `width`.
- `icon['iconBoxed']` turns the element into the circular surface a glyph sits inside.
- Size comes from `--icon-size`, which the components set per context and which can be overridden; the color follows the text, or `--icon-color` when set.
- A glyph that neither mypgs nor `@marcix/myicons` has is never an inline `<svg>` and never a new `pgs` token. Define the drawing as a custom property and paint it from a project class that sits on `pgs="icon"` and whose name starts with `icon-`: `:root { --icon-glyph-cookie: url("data:image/svg+xml,..."); }`, then `.icon-cookie:is([pgs~="icon"], [pgs*="icon\5B"]) { --icon: var(--icon-glyph-cookie); &::before { @include svgBase64(var(--icon)); } }` (plain CSS: `mask: var(--icon-glyph-cookie) center/contain no-repeat` plus the `-webkit-` prefix on `::before`). The markup is `<i class="icon-cookie" pgs="icon"></i>`, and `iconMedium`, `iconLarge`, `iconBoxed`, `--icon-size` and `--icon-color` work on it. The SVG needs a single `viewBox`, filled paths only (no `stroke`, no fixed colors), `fill-rule='evenodd'` for holes, and in the data URI `<` and `>` written as `%3C` and `%3E` with single quotes inside `url("...")`. If the glyph will serve several projects, add it to the myIcons pack instead.

## 5. The Project's Own Styles

### Theme the site through the custom properties

A project gives mypgs its look by setting the library's custom properties once, in `:root`, not by rewriting the rules that use them: the colors (`--color-primary`, `--color-secondary`, `--color-background`, `--color-text`, `--color-box`, `--color-link`…, from which the library derives the `-soft` and `-strong` shades), the typography (`--text-size`, `--text-family`, `--heading-size-h1`… `--heading-*-h6`), the control height (`--control-height`, which resizes buttons and inputs together), the page width and padding (`--page-width`, `--page-padding`). Then reuse the same properties in the project's rules: `--gap-*`, `--padding-elements`, `--borderRadius-*`, `--border-width`, `--border-color`, `--border-complete`, `--outline-color`, `--box-shadow`, `--focus-visible`.

Customize one component through its own public custom properties (`--card-background`, `--badge-color`, `--button-background`, `--footer-*`…, listed in its reference) from a project class, before touching its internal layout. Names starting with `--_` are private and may change at any time: never set or read them.

```scss
// Recommended: the library's properties, set from a project class
#products .products-card {
    --card-background: var(--color-box);
    --button-background: var(--color-primary);
}

// Avoid: values that duplicate the design system
.products-card {
    padding: 37px;
    border-radius: 19px;
    background: #f8f8f8;
}
```

Avoid overriding `display`, `position`, `overflow`, `padding` and `gap` on an element whose component already manages them.

### Spacing scale

Pick the step by what it separates, the same for gap, margin, padding and border radius: `details` (a quarter of `--SIZE`) between small pieces of text in a row, such as an icon and its label, a date next to an author or a badge next to a title; `paragraphs` (half) between paragraphs and blocks of text; `elements` between components; `groups` between groups of components; `sections` between sections. Do not use `paragraphs` for small pieces of text just because they are text. There is no `texts` step: it became `paragraphs` in 6.0.0.

### Dark mode

While the dark theme is on, the `html` element carries `pgs-state="darkmode"` and `color-scheme: dark`; every `--color-*` of the library switches by itself.

- A project color that must change with the theme uses `light-dark()`: `--services-soft: light-dark(#eaf6ff, #1b3a52);`. This is the default.
- `img`, `object` and `lottie-player` are always `color-scheme: light`, so a `light-dark()` resolved on them gives the light value. For a color on those elements, and to swap a light and a dark image, use the state: `:root[pgs-state~="darkmode"] .services-image { … }`.
- `--color-whiteFixed`, `--color-blackFixed` and the `*Fixed` utilities do not switch: use them for something that must stay white or black in both themes.
- `pgs="darkmode"` / `pgs="lightmode"` on an element force its color scheme (a dark band on a light page).
- Theme switches are `darkmodeToggle` or `darkmodeButtons` (`reference/html/features/darkmode.html`); external SVG and Lottie files are recolored by the `svg` feature from `--svg-color-N` pairs (`reference/html/features/svg.html`).

### Targeting mypgs elements from project CSS

Prefer a project class on the element. When a rule must target a mypgs component:

- the component: `:is([pgs~="card"], [pgs*="card\5B"])`, because `[pgs~="card"]` alone misses `card['cardMini']`;
- a child token: `[pgs~="card-content"]`;
- an option, on the component's element: `[pgs*="'cardMini'"]`;
- a state: `[pgs-state~="open"]`.

Never use a loose `[pgs*="card"]`: it also matches `cardHorizontal` inside another bracket and every token that contains the word.

### Breakpoints and containers

The breakpoint scale is shared: `$watch` 320px, `$mobile` 430px, `$phablet` 600px, `$tablet` 800px, `$notebook` 900px, `$laptop` 1100px, available from `mixin.scss`. Write `@container (max-width: $tablet)` or `@media (min-width: $tablet)` with these variables, never a new number in `px`.

`grid['column-N']`, `flex['column-N']` and `hide['hideContainer…']` step down by the width of the nearest container, not of the viewport. `section`, `container`, a `card['cardHorizontal']`, `slides`, the footer and the `pageShell` columns are containers; outside any of them the columns never step down, so wrap the grid in a `section` or a `pgs="container"`. Use `hide['hideMedia…']` when the viewport is what matters.

### Mixins

- Prefer the token and its options in the markup (`button['btnMini']`) to including a component mixin in a project rule. A project may include one, but the markup option keeps the same component the same size everywhere.
- Layout and helper mixins are fine anywhere: `row`, `column`, `center`, `section`…, `focusRing`, `list`, the typography mixins (`h1`…`h6`, `text`).
- Give a custom text-like control the box of the inputs with `controlBox()` (the `--input-*` properties, `--control-height`). A custom button that cannot be a `button` token starts from `buttonBase` plus the variant mixins it needs (`assets/scss/mixin/_mx-button.scss`); variant mixins do not include the base styles.
- `button`, `box` and `card` (a link) carry a plain CSS hover of their own; there is no shared hover token to write.

## 6. JavaScript

Importing the package initializes every registered behavior on the page. Use the public APIs instead of local implementations.

```js
const modal = pgs(document).querySelector("modal");

pgs(modal).add("custom-token"); // components only, one word per argument
pgs(modal).state.add("open");
pgs(modal).option("modal").contains("dialogHistory"); // an option of modal: always name its component
pgs(button).add("button").option("button").add("btnMini"); // add the component, then its options
pgs(modal).data.getValueBrackets("modalContainerID"); // a key[payload] value, so it lives in pgs-data
```

Use the registered modules directly:

```js
pgs.toast.success({ title: "Saved" });
pgs.modal.api(modal)?.open();
pgs.search.api(searchElement)?.setSource(async ({ query, signal }) => []);
```

- Each component module has `init(root)` and `api(element)`; an instance has `refresh()` and `destroy()` besides its own methods (`open`, `close`, `goTo`, `select`…). The `@api` block of each reference and `dist/index.d.ts` list them.
- Listen to the library's events instead of watching the DOM: `pgs:modal:open`, `pgs:modal:close`, `pgs:tabs:change`, `pgs:stepTabs:change`, `pgs:pageNav:change`, `pgs:selectBox:change`, `pgs:search:select`, `pgs:search:error`, `pgs:listbox:open`, `pgs:listbox:close`, `pgs:alert:close`, `pgs:alert:buttonClick`, `pgs:svg:changeColor` (also on every theme switch). They bubble, so a listener on `document` hears them, and they are typed in `dist/index.d.ts`.
- When JavaScript, JSX or an asynchronous request adds new markup, initialize its container: `pgs.helper.init(container)`.
- Composable search: `pgs="search"` is the root and `pgs="search-suggestions"` an optional empty `<div>` in which the JavaScript builds the list. Configure its source through `pgs.search.api(element)?.configure({ source })` and keep it backend-independent.
- Dropdown placement: `pgs-data="dropdownPosition[side align]"`, for example `dropdownPosition[top left]` or `dropdownPosition[left center]`.
- The small utilities the library is built on (`warn`, `dispatch`, `uniqueId`, `escapeHtml`, `onDocumentReady`…) are public under `pgs.helper` (`reference/html/helper/helper.html`).
- A module whose part is off in `mypgs.config.json` is `undefined`: check it (`pgs.modal?.api(...)`) or turn the part on.
- Do not duplicate initialization, open/close, state, notification, form-validation or accessibility logic, and do not call methods absent from the installed version's source or declarations.

## 7. Documentation

- `reference/html/`: the canonical markup, one file per component, with its full API in the opening comment.
- `reference/pgs-map.json`: every root token with its options, children, generated tokens and `pgs-data`.
- `docs/`: the same content as Markdown pages; their list is in `README.md`.
- `dist/index.d.ts`: the JavaScript API and the events, typed.

## 8. Checklist

- Did I check whether mypgs already provides it (the table in §2, `reference/pgs-map.json`) and open its reference?
- Is every grid, row, stack, section, surface, badge and sticky element written with mypgs tokens in the markup, with no `display: grid`/`flex`, `position: sticky`, pill CSS or `px` breakpoint left in the project SCSS for it?
- Where mypgs almost fit, did I propose the missing option for the library instead of copying the pattern locally?
- Did I avoid inventing `pgs` tokens and setting `--_` private properties?
- Did I use `pgs-state` for runtime state, component brackets for flags and `pgs-data` only for `key[payload]` values?
- Do the project's colors use `light-dark()` (or the darkmode state where it does not apply), and its breakpoints the mypgs variables?
- Did I use the `pgs.*` APIs and events instead of duplicating a registered behavior, and call `pgs.helper.init` on markup added later?
- Did I verify every API against the installed version, and turn on in `mypgs.config.json` each part I used?
- Did I keep project-specific code outside the library package?
