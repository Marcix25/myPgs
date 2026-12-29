# Developing and Maintaining `mypgs`

This guide is for AI/Codex agents modifying the `mypgs` repository itself. For projects that only consume the package, follow `AGENTS-USAGE.md` instead.

## 1. Repository Scope

The source of truth is organized as follows:

- `assets/scss/base/`: global foundations and variables;
- `assets/scss/essential/`: the components most others are built on (button, icon), always loaded;
- `assets/scss/features/`: what acts on the whole page rather than on a block of markup (darkmode, iconFont; `_svg.scss` is only the source of the svg documentation), each one a project can leave out;
- `assets/scss/layout/`: reusable layout tokens (section, flex, grid, spacing...), always loaded;
- `assets/scss/page/`: the parts of the page (pageShell, header, navSmart, footer), each one a project can leave out;
- `assets/scss/components/`: component selectors, each one a project can leave out;
- `assets/scss/mixin/`: public and private SCSS mixins;
- `assets/javascript/features/`: the behavior of the features (darkmode, svg), each one a project can leave out;
- `assets/javascript/components/`: reusable component modules;
- `assets/javascript/page/`: the behavior of the parts of the page (header, navSmart);
- `assets/javascript/helper/`: reusable JavaScript helpers;
- icons: mypgs carries no `.svg`. The original files and the full pack live in the sibling `myIcons` repository (`../myIcons/svg/`, built into `dist/icons.css` with `npm run build` there). `assets/scss/features/_iconFont.scss` (the `iconFont` feature, which a project that loads the myIcons stylesheet turns off) holds only the glyphs listed in `CORE_ICONS` of `scripts/sync-icons.js`, the ones a component of the library draws by itself; `npm run icons:sync` regenerates it from the pack and never hand-edit its data URIs; it also rewrites the grid and the counts of `site/page/icons.html` (between its `icons:grid` comments) through `scripts/sync-icons-page.js`, which `npm run icons:page` runs alone. When a component starts to draw a new glyph, add the name to `CORE_ICONS` (and `reference/html/essential/icon.html`), never copy an `.svg` into this repository. A glyph that is not in `CORE_ICONS` is written by the library's own JavaScript or SCSS only with a stand-in, its `--icon-glyph-*` and its option in `assets/scss/essential/_icon.scss`, drawn when the myIcons stylesheet is not loaded; the demo site loads the pack only to show it in the examples, through a copy `npm run sitebuild` makes in `site/assets/css/myicons.min.css` (the site is served from this repository, which cannot reach `../myIcons`).
- `reference/html/`: canonical markup and documentation metadata, including `reference/html/guides/` for narrative guide pages (rendered as prose, not a component example — see `scripts/generate-guide-docs.js`);
- `docs/`: generated documentation, entirely produced by `scripts/generate-component-docs.js` and `scripts/generate-guide-docs.js` — there is no hand-maintained file left under `docs/`;
- `dist/`: compiled package assets, except `dist/index.d.ts`, which no build writes: it is maintained by hand;
- `site/`: complete integration assembly, not a design reference.

Do not edit generated `dist/` files as the source of truth; `dist/index.d.ts` is the one file in `dist/` edited by hand. Modify `assets/`, regenerate documentation when needed, and rebuild the distribution.

## 2. Before Changing the Library

- Check `README.md`, `reference/`, `assets/scss/`, and `assets/javascript/` for an existing implementation.
- Search for related tokens, selectors, mixins, and APIs with `rg`.
- Determine whether the change is a fix, extension, new component, or breaking public API change.
- Preserve backward compatibility unless the user explicitly accepts or requests a breaking change.
- Keep HTML, SCSS, JavaScript, declarations, references, documentation, demo, and compiled assets synchronized where applicable.
- Preserve unrelated work already present in the worktree.

## 3. Library Contracts

- `pgs` is the component and layout contract shared by markup, SCSS, and JavaScript.
- `pgs-state` contains runtime state.
- CSS flags and JavaScript-only boolean flags both live inside their component bracket, and each flag carries its component's own prefix: `pgs="button['btnTransparent']"`, `pgs="header['headerScroll']"`, `pgs="card['cardMini']"`. The prefix table below is the authoritative list.
- `pgs-data` holds only genuine `key[payload]` values passed from HTML to JavaScript, such as `headerCompactFrom[600]`. A flag with no payload never belongs there, and its key keeps its component prefix (`headerCompactFrom`, `modalContainerID`) — `pgs-data` is a flat attribute with no bracket to give a bare key context, unlike a CSS flag.
- `.option` and `.data` are two separate accessors, split by attribute as well as by purpose: `.option(component)` (`add`/`remove`/`toggle`/`contains`/`list`) only ever reads/writes the bracket of that component in the `pgs` attribute; `.data` (`getValueBrackets`/`setValueBrackets`/`value`) only ever reads/writes `pgs-data`. Neither one touches the other's attribute.
- The JavaScript API keeps components and options apart. `pgs(el).add/remove/toggle/contains` take component names only, one word per argument (`pgs(el).add("button", "_modal-close")`); the options always go through `pgs(el).option("component")`, which names the bracket: `pgs(el).add("button").option("button").add("btnMini", "btnIconOnly")`. Nothing guesses the owner of an option from its name, so an abbreviated prefix (`btn`, `drp`, `acc`) needs no table. `option(component).add` on an element without the component throws a TypeError instead of creating it, so a misspelled name is caught. An array, a name with a space, a bracket or a quote throws a TypeError in every one of these methods and in `state`; the query methods (`querySelector`, `querySelectorAll`, `closest`) still take an array or a comma-separated list.
- A flag with no payload always lives in `pgs`, inside the bracket of its component. `pgs-data` holds only a genuine `key[payload]` value; `tabsHistory` is the one flag that can be either, and its bare form is set through `.data.value` directly (`.data` has no `contains`/`add`/`remove`/`toggle`), since it never belongs in the `pgs` bracket.
- Components use a stable root token and consistently prefixed child tokens.
- Naming is normally camelCase for compound root/options and component-prefixed naming for child tokens.
- A child token carries the name of the element it sits in, not only the one of the root, so the name reads the nesting: `listbox` > `listbox-list` > `listbox-list-option`, `_selectBox-panel` > `_selectBox-panel-list`, `_selectBox-chips` > `_selectBox-chips-item` > `_selectBox-chips-item-remove`, `_slides-arrows` > `_slides-arrows-next`, `search-suggestions` > `_search-suggestions-list` > `_search-suggestions-list-item`. The one exception is a child the author may place anywhere inside the root, whose parent is not fixed (`stepTabs-next`, `pageNav-back`, `modal-close`, `form-requiredHere`): it carries the name of the root only. Its custom properties follow the same name (`--selectBox-chips-item-background`, `--listbox-list-option-padding`).
- A token exists only when the SCSS or the JavaScript reads it. A part the component gives no style and no behavior (the row and the columns of `footer-top`) takes no token of the component: the markup lays it out with the layout tokens (`flex['row' 'column-3']`).
- Every bracket flag carries a prefix of its own component, so two components on the same element can never match each other's flag (`[pgs*="'btnMini'"]` cannot be mistaken for card's `[pgs*="'cardMini'"]`). A short component name is written in full (`alertInfo`, `badgeDot`, `cardMini`, `headerScroll`, `iconLarge`, `menuVertical`, `slidesSingleScroll`); a long one is abbreviated, as the table below lists. Once a component has a prefix, every new flag of it uses the same one. The documented exceptions are flex/grid's layout flags (`column`, `row`, `wrap`, `gapParagraphs`, `itemCenter`, `justifyBetween`, and the child flags `flexM`, `colSpanL`, ...), which are the one family still bare, the `icon-*` glyphs, which keep their `icon-` form (`icon['icon-check']`), `noInput`, the option of `field` (`field['noInput']`), and `legend`, which takes the flags of `label` as they are (`legend['labelBox']`, `legend['labelTab']`).

  The abbreviated prefixes, derived from `reference/pgs-map.json` and `assets/scss` (a flag that starts with its component's own full name, such as `badgeDot`, `bodyBase`, `boxMini`, `gridDense`, `hideMediaUpTablet`, `imgCover`, `logoDarkmode`, `searchMinWidth`, `toastLeft` or the `height*`/`width*` families, needs no row):

  | prefix | component or utility roots | example flags |
  | --- | --- | --- |
  | `acc` | `accordion`, `accordionContainer` | `accAutoOpen`, `accMultiOpen` |
  | `asp` | `aspect` | `aspSquare`, `aspVideo` |
  | `bd` | `border`, `borderTop` and the other sides, `borderColor` | `bdThin`, `bdTpThick`, `bdPrimary` |
  | `bg` | `background` | `bgPrimary`, `bgBoxDark` |
  | `blr` | `blur` | `blrUnset` |
  | `btn` | `button` | `btnMini`, `btnStrong`, `btnTransparent`, `btnIconOnly` |
  | `btg` | `buttonGroup` | `btgVertical`, `btgFill` |
  | `bxs` | `boxShadow` | `bxsUnset` |
  | `cnt` | `container` | `cntNone` |
  | `dialog` | `modal` | `dialogRight`, `dialogAnimationZoom` (they act on the `<dialog>`, not on the wrapper) |
  | `drp` | `dropdown` | `drpHover`, `drpTooltip` |
  | `lsg` | `listGroup` | `lsgPlain` |
  | `mg` | `margin`, `marginTop` and the other sides | `mgAuto`, `mgElements`, `mgTpElements` |
  | `otl` | `outline` | `otlPrimary`, `otlThin` |
  | `ov` | `overflow` | `ovHidden`, `ovAutoY` |
  | `pd` | `padding`, `paddingTop` and the other sides | `pdPage`, `pdBlParagraphs` |
  | `pe` | `pointerEvents` | `peNone` |
  | `pos` | `position` | `posRelative`, `posSticky` |
  | `rad` | `borderRadius` | `radParagraphs`, `radGroups` |
  | `rot` | `rotate` | `rot90`, `rot180` |
  | `sct` | `section` | `sctFull`, `sctMax` |
  | `sel` | `userSelect` | `selNone`, `selText` |
  | `shell` | `pageShell` | `shellAsideScroll`, `shellFullPage`, `shellNested` |
  | `ta` | `textAlign` | `taCenter`, `taJustify` |
  | `tgl` | `darkmodeToggle` | `tglLabeled` |
  | `txs` | `textShadow` | `txsUnset` |
  | `txt` | `textColor` | `txtPrimary`, `txtError` |
  | `zi` | `zIndex` | `ziOne`, `ziTen` |

  Margin, padding and border have one root per side next to the root for all four sides (`marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `marginBlock`, `marginInline`, and the same for `padding*` and `border*`; see `assets/scss/layout/_spacing.scss` and `assets/scss/base/_border.scss`). Every root of a family shares the abbreviated prefix, and a per-side flag adds a side code (`Tp`, `Rt`, `Bt`, `Lt`, `Bl`, `In`) before the scale: `marginTop['mgTpElements']`, `paddingInline['pdInPage']`, `borderTop['bdTpThin']`. The side code alone (`mgTp`) is that side's default size. Margin and padding take the same scale as `gap` (`Details`, `Paragraphs`, `Elements`, `Groups`, `Sections`, `Page`, `Unset`; margin also `Auto` and `Negative`), border takes `Thin`, `Thick`, `Thicker` and `Unset`. Border color is its own root, `borderColor['bdPrimary']`, and outline is a single root, `outline['otlThin' 'otlPrimary']`.
- A child element the JavaScript may need to build from scratch — because the author can place it by hand but doesn't have to — takes two forms of the same token: the bare name when the author writes it, an `_`-prefixed name when the module generates it instead. Both forms mean the same thing to the component, so every check has to recognize either: an existence check reads `pgs(el).querySelector(["childToken", "_childToken"])` (array-argument `querySelector` accepts either form as one call), and the generated markup itself is written with only the underscore form. The SCSS selector styling that child needs both too, normally as `:where([pgs~="childToken"]), :where([pgs~="_childToken"])`. Document the split the same way: the bare name under `@pgs` ("write one yourself... the module leaves it alone and never generates a second one"), the underscore name under `@pgs-generated`. See `_modal.js`/`_modal.scss`/`modal.html` (`modal-close`/`_modal-close`) for the pattern applied end to end. This is a different case from the `modal-dialog`/`_dialog` one below: there the child is never author-placeable at all, so it only ever needs the one, always-bare form, with a second underscore-only token carrying its options instead of switching name.
- A token's CSS selector needs the full `:is([pgs~="X"], [pgs*="X\5B"])` form only if X itself ever carries its own bracket. "Root" here means "gets its own bracket," not "has no prefix in its name": a true child token (`accordion-button`, `modal-dialog-content`) never carries one and simplifies to a plain `[pgs~="X"]`. When adding a selector for a new child-shaped token, check whether it will ever receive its own option before simplifying it. There is no exception left for a child that also happens to be its own DOM element, addressable and movable independently of its nominal parent (`modal-dialog`, the `<dialog>` the JavaScript can move anywhere): it stays plain like every other child, and options land instead on a second, pgs-generated-only token added alongside it for that purpose (`_dialog`) — see `assets/javascript/components/_modal.js` and `assets/scss/components/_modal.scss`. A future case shaped like this should follow the same pattern rather than reopening the exception: never write the underscore-prefixed token by hand, add it in the same place the JavaScript already adds the plain child token, and copy each option onto it instead of onto the child.
- Markup must remain semantic and accessible before runtime enhancement.
- Canonical HTML references define the supported structure and option syntax.

When changing a token, update every selector, query, reference, declaration, demo usage, and documentation entry that depends on it.

## 4. SCSS Development

### SCSS comment hierarchy

Every SCSS comment uses one of these markers, chosen by what it introduces, never mixed with plain
prose. The headings follow Markdown (`#` is the title, more `#` is one level down); the file index
is the one marker that uses `=`:

| marker (followed by a space) | use |
| --- | --- |
| `//=` | file index, once per file, when the file has several components or sections and it helps to know what's inside from the first line — like an HTML `<title>`. Example: `//= BORDER - BORDER RADIUS - OUTLINE` |
| `//#` | a title, like an `<h1>`. Example: `//# SLIDES` |
| `//##` | a subtitle, like an `<h2>`. Example: `//## CONTAINER SLIDES` |
| `//###` | a sub-subtitle, like an `<h3>`. Example: `//### SLIDE` |
| `//####` | one level further down, like an `<h4>` |
| `//+` | the block that follows is an option, `&[pgs*="'slidesArrowsCenter'"]`, or a `@media (min-width: …)` |
| `//+(` | the block that follows is a `@container (min-width: …)` |
| `//-` | the block that follows is a `@media (max-width: …)` |
| `//-(` | the block that follows is a `@container (max-width: …)` |
| `////` | an important paragraph, such as `//// BREAKING CHANGE !!` |
| `//` (nothing after the slashes) | a plain paragraph, a description or explanation at any depth. Never reuse the markers above for prose. |

The same headings (`//=`, `//#`, `//##`, `//###`, `//####`) are used in the JavaScript and PHP files.
The `//+`, `//+(`, `//-` and `//-(` markers only make sense in SCSS, where they announce an option or a
media/container query.

- Add reusable styles to the correct `base`, `layout`, `components`, or `mixin` group.
- Import new source files from `assets/scss/index.scss` or forward mixins from `assets/scss/mixin/mixin.scss` as appropriate.
- Reuse existing custom properties and naming conventions.
- Prefer configurable custom properties over hardcoded values.
- Custom properties are named `--component-property[-state]`, and every segment is one word in camelCase; the hyphen only separates segments, in this order: the component, any sub-element, the property, then the state or variant. A property that takes two words in CSS is one camelCase word: `--button-borderColor`, `--button-paddingBlock`, `--heading-letterSpacing-h1`, `--button-borderRadius`, `--button-fontSize`, `--footer-colorScheme`. The state goes last, so the plain name is the prefix of all its variants: `--button-color`, `--button-color-hover`, `--button-color-current`, `--button-color-twoState`, `--listbox-list-option-background-active`. The global tokens that carry a state are named the other way round, state first, because there the state is the family (`--hover-color`, `--current-background`, `--twoState-borderColor`, `--clickable-borderColor`), and a component reads them: `--button-color-hover: var(--hover-color)`. The older global design tokens keep the hyphen as the one written exception: `--border-color`, `--border-width`, `--border-style`, `--outline-*`, `--font-size-text`, `--font-weight-*`, `--box-shadow`, `--text-shadow`. A property written by the JavaScript takes a `_` prefix (`--_header-height`).
- Variables of a component, one rule for all. `button` is the model (`assets/scss/essential/_button.scss`, `assets/scss/mixin/_mx-button.scss`) and `badge`, `buttonGroup`, `search`, `listbox`, `dropdown`, `modal`, `card`, `box`, `alert`, `toast`, the form family (`form`, `formControls`, `formAddon`), `accordion`, `stepTabs`, `pagination`, `summary`, `logo`, `menu`, `breadcrumb`, `rating`, `steps`, `table`, `slides`, `listGroup`, `header`, `footer`, `navSmart`, `pageShell` and `icon` follow it, so every component that has variables does; the layouts (`flex`, `grid`, `size`, `spacing`) set theirs on the element. Follow the rule in a new component:
  1. The public variables are all in `:where(:root)`, at the top of the file of the component, so a project sets them once from its own `:root`, or on one element from a class.
  2. An option has its own public variables, with its name before the property: `--button-mini-minHeight`, `--button-primary-background`, `--button-text-color-hover`. One for each value the option changes, not one for each combination of options.
  3. The component reads them into private ones on its root, the value in use: `--_button-minHeight: var(--button-minHeight)`. An option or a state changes only the private ones (`--_button-minHeight: var(--button-mini-minHeight)`, `--_button-background: var(--_button-background-hover)`), never a public one. The exception is what an icon takes from around it (`--icon-size`, `--icon-color`, `--icon-weight`, `--icon-fill`, `--icon-duotone-*`): a component, an option or a state sets these public ones, and every icon inside follows the nearest.
  4. A property that has a private variable is written once, in the base. An option writes a property only when it has no variable (`display`, `flex-direction`).
  5. A value worked out from another variable of the component is worked out in the private one, never on `:root`, where it would be fixed, deaf to the options and to a class. The public one has no value on `:root` and replaces the result when it is set: `--_button-gap: var(--button-gap, calc(var(--_button-padding) / 2))`.
  6. The order is base, options, states: options and states write the same variables, and the current page has to win over `btnPrimary`.
  7. Two private variables never read each other, not even through two options used together: both would be lost.
  8. Every variable is written out in full, with no `@each` and no name put together with `#{}`, so a search finds it.
  9. A global token (`--color-box`, `--border-color`, `--clickable-background`) reaches the components only from `:root`: the public variables have read it there, so setting it on an element or on a container, `borderColor[...]` included, changes nothing in a component inside. Set the variable of the component instead (`--buttonGroup-borderColor`).
- A custom property written only by JavaScript (a measured position, height or ratio that an author override would be overwritten on) takes a leading `_`: `--_dropdown-left`, `--_slides-height`. The underscore says "read it if you need it, never set it". A private SCSS-only helper property uses the same prefix (`--_dropdown-arrow-inset`). A property the author is meant to set stays unprefixed even when JavaScript reads it (`--header-compact-breakpoint`, `--svg-color-N`). `--_header-height` and the three like it are written by the JS and read by the SCSS and by themes: the underscore keeps authors from setting them.
- Keep component selectors scoped consistently with the existing stylesheet architecture.
- Inside a component, everything below the root is written in `:where()`: the child tokens (`:where([pgs~="card-img"])`), the HTML tags (`:where(h1, p)`, `:where(a)`, `:where(li)`) and the flags a component only toggles (`&:where([pgs*="'btnMini'"])`), so a project overrides any of them with one class or attribute. What stays outside is the root itself (`:is([pgs~="card"], [pgs*="card\5B"])`), conditions (`:has()`, `:not()`, `[pgs-state~="open"]`, `[aria-current]`). A bare tag costs one point of specificity, so check what a new `:where()` ties with before relying on source order.
- Use private mixins with a leading `_` when they are implementation details of a public mixin.
- Do not duplicate layout or component logic already available elsewhere in the library.
- A component never includes the mixins of another component (`buttonMini()` in an alert, a footer or a chip): it would size and style that component from outside, so the same button would be one size in one place and another elsewhere. The look of another component comes from the markup: the element carries that token with its options (`button['btnMini']`), written by the author or by the JavaScript that builds it. The mixins that are not a component can be included anywhere: layout and helpers such as `row()`, `column()`, `center()`, `focusRing()`, `icon()`, and the shared bases of a family, `buttonBase()` for the buttons, `controlBox()` for the box of every text-like control (input, textarea, select, file, select box), `labelCheckboxAndRadio()` for the label of a checkbox, a radio and a toggle. A component also does not resize another one through its custom properties (`--button-minHeight`, `--button-padding`), except to fit it inside its own box (the inset of a `buttonGroup`, the border of a `search`).
- Compose button variants from `buttonBase` plus the variant mixins that exist in `assets/scss/mixin/_mx-button.scss` (`buttonIconOnly`, `buttonMini`, `buttonIconTop`, `buttonTransparent`, `buttonText`, `buttonPaddingEqual`, `buttonStrong`, `buttonPrimary`, `buttonSecondary`, `buttonTertiary`, `buttonQuaternary`, `buttonCurrent`, `buttonOpen`, `buttonPressed`, `buttonTwoState`, `buttonChip`, `buttonForHeader`, `buttonForNavSmart`); variant mixins do not include the base. The hover is a plain CSS hover on each component (`buttonHover`, `boxHover`, the link rule in `assets/scss/components/_card.scss`, the table row, the search suggestion, the slides dot, the checkbox), all read from the three global tokens `--hover-background`, `--hover-borderColor` and `--hover-color` in `assets/scss/base/_variables.scss`; there is no `hover` token, `hoverNot`, `bodyHoverAuto`, `pgs.hover` or hover mixin to compose. A button that must not answer the pointer takes `button['btnNotHover']`.
- Treat a removed or renamed public mixin, token, option, or custom property as a potential breaking change.

Example component structure:

```scss
@use "../mixin/mixin" as *;

[pgs~=myComponent] {
    @include myComponent();
}
```

## 5. JavaScript and TypeScript Development

- Prefer extending an existing module or helper over creating overlapping behavior.
- Component initialization accepts a root, `init(root = document)`: see "Module lifecycle" below.
- Use `WeakMap` for per-element public APIs when the component owns instances.
- Export modules with `init` and/or `api` when public lifecycle access is needed.
- Register a module in its own file in `assets/javascript/modules/` (it imports the component and calls `pgs.registerModules`), and import that file from `assets/javascript/_imports.js` (`index.js` loads it): a module starts itself on import, so there is no second list to keep in `index.js`. The file is what a project leaves out when its `mypgs.config.json` does not include the module: `mypgs/build` resolves it to an empty module. Every module can be left out, the features (darkmode, svg) included: no other code may import a feature's file or expect `pgs.darkmode` or `pgs.svg` to be there (darkmode writes out the name of the svg event instead of importing it).
- Keep visual state in `pgs-state`, not arbitrary CSS classes.
- Update `dist/index.d.ts` by hand when a public API changes: no build or script generates it (webpack does not emit declarations), so it is the one `dist/` file edited directly. It ships with `plugins/vite-plugin-pgs.d.ts`, the declaration file of the Vite plugin.
- Validate options and produce clear errors for invalid public input.
- Escape user-provided content before inserting it through HTML templates.

Registration example, `assets/javascript/modules/myNewComponent.js`:

```js
import { pgs } from "../_pgs.js";
import { PGS_myNewComponent } from "../components/_myNewComponent.js";

pgs.registerModules({ myNewComponent: PGS_myNewComponent });
```

### Module lifecycle

Every component module follows one contract; its helpers live in `assets/javascript/helper/` and every module imports `pgs` from `../_pgs.js` instead of relying on the global.

Inside the library a module reaches every helper as `pgs.helper.<name>` (`pgs.helper.warn(...)`, `pgs.helper.dispatch(...)`), never through an import of the helper file, so the code reads the same as a theme's. `_pgs.js` fills `pgs.helper` with the helpers that stand alone, before any module runs, `modules/formValidate.js` adds `formValidate`, and `_imports.js` adds `init` once the modules are registered. The helper files in `assets/javascript/helper/` still import each other directly (`_dom.js` uses `_warn.js`). A new helper is added to `pgs.helper` in `_pgs.js` (or in `_imports.js` when it needs the registered modules), to `PgsHelper` in `dist/index.d.ts`, and to `reference/html/helper/helper.html`. `PGS_init` skips the `helper` key when it walks `pgs`, because `pgs.helper.init` is `PGS_init` itself.

- `init(root = document)` resolves its elements with `PGS_roots(root, token)` (`_dom.js`), which always includes the root itself when it carries the token, then skips every element that is already in the module's `WeakMap`: the map is the only double-init guard, never a `data-*` marker. It checks the required markup before writing to the DOM and, when it is invalid, calls `PGS_warn("module.init", "...")` and returns.
- One `AbortController` per instance: every listener the instance adds (element, `document` or `window`) takes `{ signal }`, and observers, timers and animation frames are released in `destroy()`. A `document`/`window` listener that serves all instances is registered once at module level, never inside `init`.
- The instance API (what `api(el)` returns) has `element`, `destroy()` and `refresh()` next to the module's own methods. `destroy()` aborts the controller and removes the instance from the `WeakMap`; it leaves the markup the module generated in place, so a new `init` reuses it. `refresh()` is `destroy()` plus a rebuild of that one element, and it returns the new instance.
- Events go only through `PGS_dispatch(target, "pgs:module:name", detail)`: they bubble, and `detail.element` is always the target.
- Messages share one voice, `pgs.<module>.<method>(): message`: `PGS_warn(scope, message)` for invalid markup or a request that can be skipped, `throw PGS_invalid(scope, message)` (a `TypeError`) for an invalid argument to a public method.
- The helpers: `_dom.js` (`PGS_roots`, `PGS_directChild`, `PGS_directChildren`, `PGS_uniqueId`, `PGS_dispatch`), `_throttle.js` (`PGS_rafThrottle`, `PGS_watchDocument`), `_warn.js` (`PGS_warn`, `PGS_invalid`), `_text.js` and `_onDocumentReady.js`.

### What `registerModules` and `globalThis.mypgs` are for

They are two separate mechanisms, both at the end of `assets/javascript/_pgs.js`; keep both when touching the entry point.

- `pgs.registerModules({ name: module })` is the list of modules on the `pgs` object, which is what makes `pgs.modal.init()`, `pgs.toast.success()` or `pgs.darkmode.init()` exist. A name already taken by another module throws (`"name" is already defined on pgs`) instead of overwriting it, which is why a module never assigns `pgs.name` by hand. `pgs.helper.init(root)` walks every registered module that has an `init` and calls it once, so a module that is not registered is never initialized by it. A new module is therefore registered in its file under `assets/javascript/modules/` and declared in `dist/index.d.ts`; `scripts/pgs.test.cjs` fails when the two lists differ.
- `globalThis.pgs` is the library for a page that loads the bundle with a script tag, and `globalThis.mypgs ??= { pgs }` is the same library under the package name (`??=`: a copy that is already published is kept, never replaced by a second one). The webpack configs of the themes (`PGS_theme-*`) declare `externals: { mypgs: "mypgs" }`, so `import ... from "mypgs"` in their own bundles resolves to that global object at runtime instead of bundling and running a second copy of the library. `PGS_theme`'s own `index.js` is the only bundle that includes mypgs, loaded blocking in the `<head>`; every other bundle of the page reuses it. The demo site does the same through an import map (`site/assets/js/mypgs-module.js`), and the bundle is built as UMD with `library: { name: "mypgs" }` so a script tag publishes the same name. Removing `globalThis.mypgs` breaks every theme that has that `externals` entry; renaming it means changing it in all of them.

## 6. Adding or Changing a Component

For a reusable component:

1. Add or update its mixins in `assets/scss/mixin/` when composition is useful.
2. Add its public selector in `assets/scss/components/` (in `assets/scss/page/` for a part of the page).
3. Import it from `assets/scss/index.scss`, gated as `@if pgs-module("name") { @include loader.load("components/name"); }`, after the parts it is built on. When it is built on other parts, name them at the top of its file, `@use "../loader";` then `@include loader.load("components/other");` with the reason beside it: `_loader.scss` writes each part once, so the line loads nothing when index.scss already did, and the same parts go in its `requires` (step 6).
4. Add JavaScript only when behavior is required.
5. Register the JavaScript module when it needs a `pgs.*` public API, in its own file under `assets/javascript/modules/`.
6. Add it at the end of its section of `assets/modules.json` (`components` or `page`: the lists are in the order the parts were added, so a project sees what is new at the end of `mypgs.config.example.json`), with `scss`, `js`, and in `requires` what it cannot work without: the components whose markup its JavaScript builds, the ones whose rules it builds on (not `button` and `icon`, which are essential and always there). `scripts/pgs.test.cjs` fails when `modules.json`, `index.scss` and `_imports.js` disagree, when the JavaScript of a part builds the tokens of a part missing from its `requires`, and when `mypgs.config.example.json` is not up to date (`npm run precommit` rewrites it). A new essential part is the exception: a change of what every project gets, to agree on first; it goes under `essential`, in `assets/scss/essential/`, loaded with no gate.
7. Add or update the canonical HTML reference.
8. Update declarations and README when the public usage changes.
9. Regenerate generated documentation.
10. Rebuild distributed CSS and JavaScript assets.

Do not create a separate reference page when the new token is intentionally part of an existing component API. Document it in that component's canonical reference instead.

## 7. Canonical References

Use `reference/html/` as the single source of truth. Each reference must:

- document every `pgs`, `pgs-state`, and `pgs-data` value used by its example;
- contain only meaningful public examples, not temporary test markup;
- keep the demo scaffolding out of the copyable code, with `demo="wrapper"`;
- preserve required structure and accessibility attributes;
- avoid duplicating full examples in other guides under `reference/html/guides/`.

### How the documentation system works

Each file in `reference/html/` is both the canonical example and its own documentation. A single
source feeds two renderers, which must stay in agreement:

- `scripts/generate-component-docs.js` writes `docs/**/*.md` and validates the reference;
- `scripts/demo-render.js` renders the same file as a demo panel, at build time, in Node.

Hand-authored shells feed the build, none of them a page on its own: `site/page/demo.html` (the
pageShell that hosts the reference nav and panels, empty until the build fills it in) and
`site/index.html` (the page around every page — the head, shared by all of them),
which names `header.html` (header and navSmart) and `footer.html` with `<!-- include: <file name> -->` comments, one
fragment per component. The site's own CSS/JS/images live under `site/assets/css/`,
`site/assets/js/`, `site/assets/img/` and `site/assets/font/`, the shells and fragments under
`site/parts/`; `npm run sitebuild`
(`scripts/build-site-static.js`) combines
them with the rendered reference files into generated output across two places:
`site/page/*.html` — one page's own content each, no shell around it, hand-kept (`home.html`,
`icons.html`; the build writes nothing there, and the only generated part is the glyph grid of `icons.html`,
which `npm run icons:sync` rewrites) — and `site/build/*.html`: one output per file in
`page/`, named the same, plus `demo.html`, with `site/index.html` and `assets/js/demo.js`
wrapped around it. The demo page's own content (page/demo.html merged with the nav+panels that
`scripts/demo-render.js` renders from `reference/html`) is built in memory and goes straight into
`build/demo.html`, with no file of its own. Every page renders nothing at runtime, so it opens instantly whatever the
reference count, and `demo.js` only wires navigation, copy buttons and the interactive examples —
most of that specific to whichever page carries the reference panels, harmless on any other.
The `index.html` at the repo root redirects to `site/build/home.html`, the one place that names
the current home page's filename. Adding a brand-new page needs no script change: drop its own content in
`site/page/<name>.html` and the next `npm run sitebuild` produces `site/build/<name>.html` from it,
sharing the same shell as every other page (`demo.html` is the one page the script fills in with the rendered reference, and it has to exist). Everything in `site/build/` is generated; `site/page/` is all hand-kept:
never edit any `site/build/*.html` by hand — edit
`reference/html/`, the two `site/parts/*.html` files, or a page's own file under
`site/page/`, and rerun the script.

Every reference opens with a JSDoc-style block. Tags must appear in this order, and each entry is a
single line in the form `- value: description` — the parser accepts no continuation lines:

| tag | holds |
| --- | --- |
| `@title`, `@description` | name and prose, `@description` is the place for events and behavior |
| `@pgs` | tokens you write yourself |
| `@pgs-generated` | tokens the library puts in the DOM; an `_` prefix marks the ones you can never write |
| `@pgs-options` | CSS flags and JavaScript-only boolean flags inside each component bracket |
| `@pgs-data` | key[payload] configuration passed from HTML to JavaScript |
| `@pgs-state` | runtime state |
| `@api` | public JavaScript entry points |
| `@related` | tokens borrowed from other components, grouped automatically by kind |
| `@return` | what the example renders |

The markup below the block is annotated with `demo` attributes that tell both renderers how to split
and present it:

The `demo` attribute is a space-separated token list, the same convention as `pgs-state` (component brackets keep their internal spaces in `pgs`):

| token | effect |
| --- | --- |
| `demo="component"` | one independent example — the outer boundary of a group, or (nested inside another `component`) one variant/entry within it |
| `demo="wrapper"` | a purely nested grouping element inside a `component`'s own markup: its tag never reaches the copied code, only its children do — repeatable at any depth or side by side (see `base/border.html`'s several rows) |
| `demo="disabled"` | keeps the element in the live preview, hides it from the code |
| `demo="previewNone"` | keeps the element in the code, hides the preview — for markup that only carries a payload and is consumed on init, such as `toastLoad` |
| `demo="codeNone"` | keeps the title and description, drops the code block entirely — for markup with nothing worth copying |

`component` marks structure — every independent example is one, whether it's the only one in the
file or nested inside another as one of several; `wrapper` and the two modifiers never define
structure on their own. `previewNone`/`codeNone` combine with `component` on the same element, e.g.
`demo="component previewNone"` — never write more than one `component` role marker's worth of intent
on an element; a `wrapper` is never itself a `component` and vice versa.

A heading is never an attribute on the example itself: a standalone, self-closing `<demo>` element
placed immediately before it carries the title and description instead, so the two never compete for
the same tag. `<demo demo-h3="Title" demo-description="...">` titles the `demo="component"` element it
immediately precedes; `<demo demo-h2="Title" demo-description="...">` introduces a heading one level
up, grouping every example that follows until the next `demo-h2` (used when a file's examples split
into named groups, such as `page/pageShell.html`'s "Page Shell" and "Page Shell - Scroll" sets — most files only
ever need `demo-h3`). A `demo="component"` that itself contains a nested `demo="component"` (as in
`formAddon.html`'s outer `<form>` around several inner examples) is transparent: it carries no heading
of its own, and a `<demo>` marker only ever precedes an actual titleable leaf.

A `<script type="application/json">` block becomes the "PGS Data fields" section and a
`<script type="text/x-example-js">` block becomes "JavaScript Usage". Both are documentation, so
annotate every field with its accepted values and its default, read from the JavaScript rather than
guessed. Keep the annotations in that one block instead of repeating the field list in `@pgs-data`.

**Example HTML must contain only the markup someone copies to reuse the component, never the markup
that exists to arrange the demo.** When an example needs a layout wrapper to be presentable, mark
that wrapper `demo="wrapper"`: it stays in the live preview and disappears from the code. The same
applies to any element whose only job is grouping, spacing or aligning the example, and it can repeat
at any depth within one example (see `base/border.html`'s several rows, each its own `wrapper`).

Generate component documentation with:

```sh
npm run docs:generate
```

The generator must complete with zero blocking validation errors. It also enforces the contracts
that cannot be checked by reading: every documented value must exist in the associated source, every
`@pgs-generated` entry must really be emitted by the JavaScript, a token the JavaScript builds
cannot sit in `@pgs` unless an example writes it, and an `_` prefix is only allowed on a
`@pgs-generated` entry.

`reference/pgs-map.json` is the whole token surface grouped by component, rebuilt with
`node scripts/generate-pgs-map.js` after adding or renaming a token.

Both renderers read the reference's source text and only dedent it, so an "Example HTML" block in
the demo and the fenced block in `docs/**/*.md` are the same characters by construction. That used
to take deliberate work, when the demo rebuilt its code blocks from the live DOM and had to undo
what the serializer normalized; keep it that way — a renderer that goes through the DOM brings the
drift back.

## 8. Build and Verification

After relevant changes:

```sh
npm run webpack                     # compiles assets/ into dist/
node scripts/generate-pgs-map.js    # reads dist/css/index.css
npm run config:example              # writes mypgs.config.example.json from assets/modules.json
npm run docs:generate               # reads the SCSS and JavaScript sources
npm run sitebuild                   # reads dist/css/index.css and reference/html/
npm test
git diff --check
```

`npm run precommit` runs this whole chain, in this order, and stops at the first failure.

Keep that order: `generate-pgs-map.js` and `build-site-static.js` both read the compiled CSS, so
running either before webpack describes the previous compile.

While iterating, `npm run webpack:watch` and `npm run sitebuild:watch` keep `dist/` and every
`site/build/*.html` up to date on their own; the map and the documentation are still generated on
demand.

Apply verification in proportion to the change. Also inspect generated output when selectors, markup contracts, public APIs, or distribution files change.

Before a release:

- inspect the complete diff from the previous release;
- select the version according to SemVer;
- update `package.json` and `package-lock.json` together (`npm version X.Y.Z --no-git-tag-version` bumps both);
- `migration.md` covers only the step from the previous release to this one, named in its title and in the column headers: check that both versions are right, and after the release start it over for the next step;
- document all breaking changes explicitly;
- confirm references, documentation, demo, declarations, and `dist/` are synchronized;
- after the release commit, bring `master` up to `dev` with `npm run syncmaster` (or `npm run syncmaster:commit` for a merge commit with its own message).

## 9. What Not to Do

- Do not edit `dist/` as the primary implementation (`dist/index.d.ts`, hand-maintained, is the exception).
- Do not create duplicate components or JavaScript services.
- Do not invent APIs without implementing and documenting them.
- Do not silently change public tokens, selectors, markup, mixins, method signatures, or source import paths.
- Do not use `site/` as inspiration or as the canonical component structure.
- Do not keep temporary test examples in canonical references.
- Do not let demo scaffolding reach an Example HTML block: a layout wrapper added to arrange the example belongs in the preview only.
- Do not repeat a field list in `@pgs-data` when the option block already documents it.
- Do not hardcode values when an established variable or custom property exists.
- Do not make a reusable feature project-specific.

## 10. Maintainer Checklist

- Did I search for an existing implementation first?
- Is the source file in the correct architectural group?
- Are `pgs`, `pgs-state`, and `pgs-data` synchronized everywhere?
- Is the HTML reference canonical, minimal, and fully documented?
- Does every Example HTML block contain only reusable markup, and match the generated `.md` exactly?
- Did I update public APIs and TypeScript declarations together?
- Did I preserve compatibility or clearly identify a breaking change?
- Did I regenerate documentation and rebuild `dist/`?
- Did I run `git diff --check`?
- Did I avoid changing unrelated user work?
