# Using `mypgs` in an External Project

This guide is for AI/Codex agents working in a project that consumes the `mypgs` NPM package. It explains how to use the library without modifying its source.

## 1. Purpose

`mypgs` is a frontend design-system library built around:

- HTML `pgs` attributes shared by markup, SCSS, and JavaScript;
- reusable layouts, components, CSS variables, and SCSS mixins;
- JavaScript behaviors for accordions, alerts, dropdowns, modals, notifications, toasts, page navigation (`pageNav`), search, a listbox (`pgs.listbox`), a select box (`pgs.selectBox`), slides, step tabs, tabs, summaries, form validation, headers, the floating `navSmart` bar, range sliders (`pgs.range`), and dark mode;
- canonical HTML examples in the package `reference/` directory;
- compiled CSS and JavaScript in `dist/`.

Use `mypgs` as the design-system foundation instead of recreating standard layouts, components, states, spacing, and interactions locally.

## 2. Consumer Rules

- Prefer existing `mypgs` layouts, components, helpers, variables, and utilities.
- Do not recreate components already supplied by the library.
- Do not duplicate behavior already handled by a `pgs.*` module.
- Prefer composing `pgs` tokens over adding custom classes.
- Classes are acceptable for external integrations and project-specific details, but must not replace existing PGS tokens.
- Configure components through their `pgs` brackets, `pgs-data` and CSS custom properties before overriding their internal layout.
- Use `pgs-state` for runtime state, component brackets for CSS flags, and `pgs-data` for JavaScript configuration.
- Keep base markup semantic even when the library adds ARIA attributes at runtime.

Write custom CSS or JavaScript only when the required pattern does not exist in `mypgs` or is genuinely specific to the consuming project.

## 2.1 Before Writing Any Project CSS

Agents refactoring a site have repeatedly rebuilt what mypgs already had: hand-written `display: grid` grids next to `grid['column-N']`, a `.servizi-card` with its own padding and radius instead of `card`, pill-shaped info labels instead of `badge`, a sticky sidebar with its own `top` instead of `position['posStickyHeader']`. Each one adds code to maintain, drifts from the rest of the site in dark mode and at the breakpoints, and misses the fixes the library gets later. Follow this order every time, also when the project already contains a custom version of the pattern (extending an existing local pattern is not a reason to keep it):

1. **Name the need in plain words** (a row of cards, a label with an icon, a box with a background, an element that stays visible while scrolling…).
2. **Look it up in mypgs**: the table below, then `reference/pgs-map.json` (every root token with its options and children) and the matching file in `reference/html/layout/` or `reference/html/components/`.
3. **Write it in the markup** with the token and its options. Adjust it with the component's public custom properties (`--badge-background`, `--card-background`, `--flexChild-basis`, `--position-stickyGap`…) from a project class on the same element.
4. **Project SCSS keeps only what mypgs has no option for**: the project's colors on a component (through its custom properties), a decoration, a specific illustration frame, a third-party integration.
5. **If mypgs almost fits but lacks one behavior**, do not fork it locally: say what is missing and propose adding the option to mypgs (in this repository, following `AGENTS-DEVELOPMENT.md`). The owner prefers an option in the library to a local copy.

| Need | mypgs | Do not write |
| --- | --- | --- |
| N equal columns that step down at the breakpoints | `grid['column-3' 'gapElements']`, `gridChild['colSpanM']` for an item spanning more; `flex['column-N']` when the last row must stretch | `display: grid; grid-template-columns: …` and media queries for it |
| A row or a stack | `flex['row' 'gapDetails']`, `flex['column' 'gapParagraphs']`, `flexCenter`, `wrap`/`nowrap`; `flexChild['flex1']`, `flexChild['flexValue']` + `--flexChild-basis` for one item | `display: flex; flex-direction; gap` in a project class |
| A surface with background, padding, radius | `box`, `box['boxMini']`/`box['boxLarge']`; a content card: `card` with `card-img` and `card-content` (on an `<a>` for a whole-card link) | a class with its own `padding`, `border-radius`, `background` |
| A small label, tag, info pill, counter | `badge[...]`: `badgeSoft`, `badgePrimary`, `badgeSecondarySoft`, `badgeLarge`, `badgeDot`, `badgeWrap`; colors with `--badge-background` / `--badge-color` | a pill class with `border-radius: 999px` and padding |
| Text that must not overflow a flex item | `minWidth0` on the flex item (and on each flex ancestor that shrinks); `truncate` for one line with ellipsis | `min-width: 0` / `text-overflow` in project CSS |
| Sticky under the header | `position['posStickyHeader']`; `position['posStickyTwoWay']` for an element taller than the screen; `--position-stickyGap` | `position: sticky; top: calc(header + …)` |
| A link or button that looks like a button | `button[...]` (`btnStrong`, `btnSecondary`, `btnMini`, `btnIconOnly`, `btnTransparent`…) | a class restyling an `<a>` as a button |
| An icon | `icon['icon-…']` (see §3 for glyphs outside the pack) | inline `<svg>`, a new token |
| Spacing, size, alignment | `gap[...]`, `padding[...]`, `margin[...]`, `width[...]`, `heightMin[...]`, `aspect['aspSquare']`, `textAlign['taCenter']` | fixed `px` margins and paddings |
| Colors | `background['bg…']`, `textColor['txt…']`, `borderColor['bd…']`; in SCSS the `--color-*` properties | hex values, or a dark-mode override for a color mypgs already switches |
| Accordion, tabs, modal, dropdown, toast, slides, form validation… | the component and its `pgs.*` API | a local open/close script or state class |

The mistakes this section exists for, side by side:

```html
<!-- Avoid: a local grid, a local card and local pills -->
<ul class="servizi-grid">
    <li class="servizi-card">
        <span class="servizi-pill"><i class="fa-solid fa-clock"></i> Full time</span>
    </li>
</ul>

<!-- Recommended: mypgs layout, card and badge; the class only carries the project's colors -->
<ul pgs="grid['column-3' 'gapElements']">
    <li class="servizi-card" pgs="card">
        <div pgs="card-content">
            <ul pgs="flex['row' 'wrap' 'gapDetails']">
                <li pgs="badge['badgeLarge']"><i class="fa-solid fa-clock"></i> Full time</li>
            </ul>
        </div>
    </li>
</ul>
```

```scss
// the project SCSS that is left: colors through the public custom properties
.servizi-card [pgs*="badge"] {
    --badge-background: var(--servizi-soft);
    --badge-color: var(--servizi-color);
}
```

Before finishing, search the project SCSS you touched for `display: grid`, `grid-template-columns`, `display: flex`, `flex-direction`, `position: sticky`, `border-radius: 999` and fixed `px` paddings: each hit must be something mypgs has no token for, or it goes back to the markup.

## 3. Public Conventions

- `pgs` tokens are separated by spaces, for example `pgs="button modal-button"`.
- Compound tokens normally use camelCase, such as `menuHorizontal`, `btnStrong`, `column`, and `gapElements`.
- Component child tokens normally use a component prefix, such as `accordion-button`, and `modal-dialog-content`.
- A token starting with `_`, such as `_notification-close`, is markup the library builds at runtime. Style it and query it, but never write it by hand: see the "PGS generated by JavaScript" section of a reference.
- Color utilities share a prefix per property: `bg*` for the background, `txt*` for the text, `bd*` for the border color and `otl*` for the outline color, as in `background['bgPrimary']`, `textColor['txtError']`, `borderColor['bdSuccess']`, `outline['otlPrimary']`.
- `borderColor` only recolors a line that `border` (or a per-side root such as `borderTop`) draws, and that line's thickness comes from `bdThin`/`bdThick`/`bdThicker`; `outline` draws its own line, with thickness from `otlThin`/`otlThick`/`otlThicker`.
- A form is a column and styles none of its controls: `pgs="form"` lays its children out and draws the asterisk on the label or legend of a required control. Outside a field, a label with its control inside it is the pattern: `<label><span pgs="label['labelTab']">Name</span><input pgs="input" ...></label>`, with no `for` and no `id`. A text-like input or a textarea, and its label, can also be a `pgs="field"` (documented in Form Add-ons) around the same `label` and `input` tokens (a `textarea` also takes `input`, with a `placeholder`, a single space is enough): `field` is a modifier, it gives the background, the radius and the floating label; a select and its label are a `pgs="field"` too, with `<option value="" selected disabled>Choose a country</option>` as its first option, and a field around a control that is not a text input (checkbox, radio, range, color, toggle) is `field['noInput']`. Every other control takes its own token: `label`, `input`, `select` and `textarea`, `range`, `file`, `inputColor`, `checkbox`, `radio`, `legend`, `fieldset`. A field a plugin prints (Contact Form 7 and the like) gets its tokens from a filter on the markup it prints.
- Runtime states belong in `pgs-state`, for example `open`, `active`, `completed`, `locked`, `success`, `errorForm`, `errorField`, `errorFieldset`, and `errorLabel`.
- CSS flags and JavaScript-only boolean flags both belong inside their own component bracket, as `pgs="flex['column' 'wrap']"` or `pgs="header['headerScroll']"`. Only a genuine `key[payload]` value passed from HTML to JavaScript, such as `headerCompactFrom[600]`, belongs in `pgs-data`. Copy their exact syntax from the relevant reference instead of guessing it.
- Composable search uses `pgs="search"` as its visual and behavioral root and optionally `pgs="search-suggestions"`, an empty `<div>` (the box of the suggestions: the JavaScript builds the list in it). Configure its source through `pgs.search.api(element)?.configure({ source })` and keep it backend-independent.
- `pgs="icon"` draws a glyph from the library's own inline SVG, with an `icon`-prefixed flag in its bracket choosing which one, as in `<i pgs="icon['icon-check']"></i>`. It needs no icon font: every icon the library builds for itself goes through it. Only those glyphs are inside the mypgs stylesheet (`docs/components/icon.md` lists them); every other glyph (`icon-arrowRight`, `icon-heart`, `icon-bell`, ...) is in the separate `@marcix/myicons` package, whose `style.css` or `style.min.css` is loaded after mypgs and is written with the same option. A project that uses a glyph outside that list must load it, or the element draws nothing. Written on its own, with no option, it draws nothing and only marks the element as an icon: that is how another icon set gets the same box and placement the library gives an `<i>`, so `<span pgs="icon" class="material-symbols-outlined">check</span>` is sized and placed like one. The library paints the box only where a mask draws the glyph (an `icon-*` option or a project class starting with `icon-`), so a font glyph gets no filled square under it, and `<i class="fa-solid fa-star" pgs="icon['iconBoxed']"></i>` keeps the circle round despite the font's own `display` and `width`. `pgs="icon['iconBoxed']"` is a different thing — it turns the element into the circular surface a glyph sits inside, and it belongs to Icon too.
- A glyph that neither mypgs nor `@marcix/myicons` has is never an inline `<svg>` and never a new `pgs` token (tokens belong to the library). Define the drawing as a custom property and paint it from a project class that still sits on `pgs="icon"` and whose name starts with `icon-` (the box is painted only for those and for the `icon-*` options): `:root { --icon-glyph-cookie: url("data:image/svg+xml,..."); }`, then `.icon-cookie:is([pgs~="icon"], [pgs*="icon\5B"]) { --icon: var(--icon-glyph-cookie); &::before { @include svgBase64(var(--icon)); } }` (plain CSS: `mask: var(--icon-glyph-cookie) center/contain no-repeat` plus the `-webkit-` prefix on `::before`). The markup is `<i class="icon-cookie" pgs="icon"></i>`, and `iconMedium`, `iconLarge`, `iconBoxed`, `--icon-size` and `--icon-color` work on it. The `:is()` is needed because `[pgs~="icon"]` alone misses `icon['iconLarge']`. The SVG needs a single `viewBox`, filled paths only (no `stroke`, no fixed colors), `fill-rule='evenodd'` for holes, and in the data URI `<` and `>` written as `%3C` and `%3E` with single quotes inside `url("...")`. If the glyph will serve several projects, add it to the myIcons pack instead.

The complete page must enable the library through the current tokens shown in `reference/html/base/body.html`. Do not infer the root markup from the demo.

## 4. Imports

JavaScript and compiled CSS:

```js
import "mypgs";
import "mypgs/style.css";
```

Import the helper when direct access is required:

```js
import { pgs } from "mypgs";
```

**Multiple JS entry points on the same page:** if the project builds more than one bundle that ends
up loaded on the same page (a main script plus a separate one for a specific page/section, for
example), only the file that is genuinely the first to load should `import ... from "mypgs"`. A
shared helper file that other bundles also import must not re-import "mypgs" itself — every module
inside the package runs its own top-level side effects (component init, event listeners) on import,
so a second bundle importing it gets a second, independent copy running alongside the first, each
fighting over the same DOM. `mypgs`'s own entry sets `globalThis.pgs` once it loads, so a shared
helper needing it should read the ambient global (`pgs(...)`, `pgs.toast.info(...)`, etc.) instead
of importing it.

A second bundle can keep writing `import { pgs } from "mypgs"` when its build declares the package as
an external, so the import resolves at runtime to the copy the first bundle already published
(`globalThis.mypgs`, which holds `{ pgs }`) instead of bundling a second one. With webpack:

```js
// webpack.config.js of the second bundle
externals: { mypgs: "mypgs" },
```

The bundle that includes mypgs must load first (blocking, or earlier in the page), or the external
is `undefined` when the second bundle runs. This is how the `PGS_theme-*` child themes reuse the
library of `PGS_theme`.

Load the SCSS source and public mixins:

```scss
@use "sass:meta";
@use "../../node_modules/mypgs/assets/scss/mixin/mixin.scss" as *;

// set by modules.sass when the project has a mypgs.config.json, empty otherwise
$pgs-exclude: () !default;
@include meta.load-css("../../node_modules/mypgs/assets/scss/index.scss", $with: ("pgs-exclude": $pgs-exclude));
```

Keep the `$with`: `meta.load-css` loads the library as its own module, so without it the `$pgs-exclude`
that `modules.sass` prepends to the entry never reaches the library and every component is compiled.

Import only the mixins when the project does not need the library stylesheet source:

```scss
@use "../../node_modules/mypgs/assets/scss/mixin/mixin.scss" as *;
```

### Only the components a project uses

A project that compiles the sources can keep its bundle to the parts it uses: it sets each one `true` or
`false` in `mypgs.config.json`, under `features` (darkmode, svg), `page` and `components`
(`{ "features": { "darkmode": true, "svg": false }, "page": { "header": true }, "components": { "modal": true } }`, the names of `mypgs/modules.json`; start
from `mypgs/mypgs.config.example.json`, which has all of them in the order they were added; read from the
folder the build runs from, `process.cwd()`, unless `pgsModules({ config })` names another file; a part that
is `false` or missing is left out, a new one of the library too, so a file without `features` has no theme switch and no SVG recoloring) and passes `require("mypgs/build").pgsModules()` to its build: `alias` to the
`resolve.alias` of the JavaScript bundle, `sass` to the `additionalData` of `sass-loader` (the SCSS entry
must pass `$pgs-exclude` on through `$with`, as above), or `vite()` as a Vite plugin. The README has the
full setup.

- Build the list from what the project uses: search it (templates, PHP, JS, content) for the tokens and the
  `pgs.<module>` API. A component not listed has no CSS and no JavaScript, and `pgs.<module>` is `undefined`.
- When using a new component in a project with the file, set it to `true` under its section; after updating
  mypgs, compare the end of each section of `mypgs.config.example.json` with the file to see what is new.
- `button` and `icon` are essential: always in, never written in the file.
- When one bundle serves several sites (a parent theme loaded by its child themes), the config belongs to
  the project that builds the bundle, and it lists what any of those sites uses.
- What a component that is on requires is added anyway, with a message.

## 5. SCSS Usage

- Icon size comes from `--icon-size`, which the components set per context and you can override. Color follows the text color, or `--icon-color` when you set it.
- Reuse existing properties such as `--color-primary`, `--color-box`, `--color-text`, `--padding-elements`, `--page-padding`, `--gap-paragraphs`, `--gap-elements`, `--gap-sections`, `--borderRadius-elements`, `--borderRadius-paragraphs`, `--border-width`, `--border-color`, `--border-complete`, `--outline-width`, `--outline-color`, `--box-shadow`, and `--focus-visible`.
- Pick the spacing step by what it separates, the same for gap, margin, padding and border radius: `details` (a quarter of `--SIZE`) between small pieces of text in a row, such as an icon and its label, a date next to an author or a badge next to a title; `paragraphs` (half) between paragraphs and blocks of text; `elements` between components; `groups` between groups of components; `sections` between sections. Do not use `paragraphs` for small pieces of text just because they are text.
- The spacing scale has no `texts` step: write `paragraphs` (`gapParagraphs`, `--gap-paragraphs`, ...), the step that replaced it in 6.0.0.
- Use existing layout and component mixins instead of rewriting them. Prefer the token and its options in the markup (`button['btnMini']`) to including the mixin of a component in your own rule: a project may include a component mixin, the library itself never does inside another component.
- Give a custom text-like control the box of the inputs with `controlBox()` (the `--input-*` properties, `--control-height`), as `buttonBase` does for the buttons.
- Compose custom buttons with `buttonBase` plus the variant mixins you need (`buttonIconOnly`, `buttonMini`, `buttonVertical`, `buttonTransparent`, `buttonText`, ...; see `assets/scss/mixin/_mx-button.scss` for the list). Variant mixins do not include the base styles. `button`, `box` and `card` (a link) carry a plain CSS hover of their own; there is no shared hover token to write.
- Configure dropdown placement with `pgs-data="dropdownPosition[side align]"`, for example `dropdownPosition[top left]`, `dropdownPosition[bottom right]`, or `dropdownPosition[left center]`.
- Avoid overriding `display`, `position`, `overflow`, `padding`, and `gap` when the component already manages them.
- Prefer component-level custom properties for project customization.

Recommended:

```scss
#products .products-card {
    --card-background: var(--color-box);
    --button-background: var(--color-primary);
    border-radius: var(--borderRadius-elements);
}
```

Avoid:

```scss
.products-card {
    padding: 37px;
    border-radius: 19px;
    background: #f8f8f8;
}
```

## 6. JavaScript Usage

The package entrypoint initializes the registered base behaviors and components. Prefer their public APIs over local implementations.

```js
const modal = pgs(document).querySelector("modal");

pgs(modal).add("custom-token"); // components only, one word per argument
pgs(modal).state.add("open");
pgs(modal).option("modal").contains("dialogHistory"); // an option of modal: always name its component
pgs(button).add("button").option("button").add("btnMini"); // add the component, then its options
pgs(modal).data.getValueBrackets("modalContainerID"); // a key[payload] value, so it lives in pgs-data
```

Use registered modules directly:

```js
pgs.toast.success({ title: "Saved" });
pgs.modal.api(modal)?.open();
pgs.search.api(searchElement)?.setSource(async ({ query, signal }) => []);
```

When JavaScript, JSX or an asynchronous request adds new markup, initialize its container:

```js
pgs.helper.init(container);
```

- The small utilities the library is built on (`warn`, `dispatch`, `uniqueId`, `escapeHtml`, ...) are public under `pgs.helper`; see `reference/html/helper/helper.html`.
- Verify the current public shortcut before using `pgs.moduleName`.
- Do not duplicate initialization, open/close, state, notification, form-validation, or accessibility logic.
- Do not use parallel `.open` classes when a component reads `pgs-state~="open"`.
- Do not call methods that are absent from the installed version's source or TypeScript declarations.

## 7. Markup and References

The installed package's `reference/html/` files are the single source of truth for markup. Before creating or changing a component:

1. Open the relevant reference file.
2. Copy its current root and child tokens.
3. Preserve semantic elements and ARIA attributes.
4. Copy the exact component bracket and `pgs-data` syntax.
5. Do not remove elements queried by the component's JavaScript.

Use layout references from `reference/html/layout/`, component references from `reference/html/components/`.

`site/` is only a complete assembly of the modules and must not be used as the canonical component reference.

## 8. Consumer Checklist

- Did I check whether `mypgs` already provides the requested feature (the table in §2.1, `reference/pgs-map.json`)?
- Did I open the relevant canonical HTML reference?
- Is every grid, row, stack, surface, badge and sticky element written with mypgs tokens in the markup, with no `display: grid`/`flex`, `position: sticky` or pill CSS left in the project SCSS for it?
- Where mypgs almost fit, did I propose the missing option for the library instead of copying the pattern locally?
- Did I avoid inventing `pgs` tokens? Project components use ordinary CSS classes, optionally on the same element as a mypgs token.
- Did I use `pgs-state` for runtime state and component brackets and `pgs-data` for configuration?
- Did I use library variables and mixins instead of hardcoded replacements?
- Did I avoid duplicating a registered JavaScript behavior?
- Did I verify APIs against the installed package version?
- Did I keep project-specific code outside the library package?

## Documentation

Canonical component and layout examples are available in `reference/`. Use those files as the
reference source before creating new markup. The list of the generated documentation pages is in `README.md`.
