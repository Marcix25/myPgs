# MyPGS

`mypgs` is a shared frontend library for building consistent interfaces through `pgs` attributes, SCSS sources, UI components, and reusable JavaScript behaviors.

The library provides a design-system foundation: layouts, spacing, colors, buttons, forms, alerts, menus, modals, dropdowns, suggestion search, slides, and notifications are defined once and reused across projects.

## What it includes

- `assets/scss/`: SCSS sources divided into base, essential, layout, page, components, and mixins.
- `assets/javascript/`: the `pgs` helper, JavaScript components, and helpers.
- `reference/`: canonical HTML references for components, layouts, and guides.
- `dist/css/`: compiled CSS.
- `dist/javascript/`: compiled JavaScript bundle.
- `dist/index.d.ts`: TypeScript declarations exported by the package.
- `AGENTS.md`: operating guide for AI agents.

## Installation

From the **npm** registry:

```bash
npm install mypgs
```

### JavaScript

```js
import "mypgs";
```

To access the helper directly:

```js
import { pgs } from "mypgs";
```

**React/TSX with Vite:**

Configure the plugin that converts `pgsHtml` into `pgs`:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from "@vitejs/plugin-react";
import pgsVite from "mypgs/vite-plugin-pgs";

export default defineConfig({
  plugins: [pgsVite(), react()],
});
```

### SCSS

To compile a single CSS file, import the SCSS sources:

```scss
@use "sass:meta";
@use "../../node_modules/mypgs/assets/scss/mixin/mixin.scss" as * ;

// set by modules.sass when the project has a mypgs.config.json (see below), empty otherwise
$pgs-exclude: () !default;
@include meta.load-css("../../node_modules/mypgs/assets/scss/index.scss", $with: ("pgs-exclude": $pgs-exclude));
```

`meta.load-css` loads the library as its own module, so a `$pgs-exclude` set in the entry does not reach it
unless it is passed through `$with`, as above.

To import only the mixins:

```scss
@use "../../node_modules/mypgs/assets/scss/mixin/mixin.scss" as * ;
```

### Only what a project uses

Every part is in the bundle by default. A project sets the ones it uses in a `mypgs.config.json` in the
folder the build runs from (`pgsModules()` reads it from `process.cwd()`;
`pgsModules({ config: "path/to/mypgs.config.json" })` reads another one): each part `true` or `false`,
under `features` (what acts on the whole page rather than on a block of markup: darkmode, the theme switch
and its stored choice; svg, the recoloring and the aspect ratio of external SVGs; iconFont, the font of the 4
core icons, to set to `false` in a project that loads the myIcons stylesheet, which has them too), `page` (the parts of the
page: header, footer, pageShell, navSmart) and `components`, by the names of
[`assets/modules.json`](assets/modules.json).

```json
{
    "features": { "darkmode": true, "svg": false },
    "page": { "header": true, "footer": true, "pageShell": false, "navSmart": false },
    "components": { "form": true, "formAddon": true, "modal": true, "menu": true }
}
```

[`mypgs.config.example.json`](mypgs.config.example.json) has every part, on, in the order it was added to
the library, so a new one is always at the end of its section; it is rewritten at every release
(`npm run config:example`, run by `npm run precommit`). Copy it and set to `false` what the project does not
use; after an update, compare the end of each section with your file to see what is new.

A part that is `false` or missing is left out, a component added to the library later too, until the
project sets it to `true`. What a part that is on needs (the alerts of a toast, the listbox of a search) is
added, with a message. An unknown name, a name under the wrong section, a value that is not `true` or
`false`, or the old `"include"` list stops the build. Keys starting with `$` are comments. `mypgs/build`
reads the file and gives the build what it needs; it requires compiling the sources (the SCSS and
`import "mypgs"`), not the prebuilt `style.css`.

```js
// webpack.config.js
const modules = require("mypgs/build").pgsModules();

// the JavaScript bundle: a module left out becomes an empty one
resolve: { alias: modules.alias },
// the SCSS bundle: prepends $pgs-exclude (every part not included) to the entry, which passes it
// to the library through the $with of meta.load-css (see SCSS above)
{ loader: "sass-loader", options: { additionalData: modules.sass } },
```

```js
// vite.config.js
import { pgsModules } from "mypgs/build";
const modules = pgsModules();

export default defineConfig({
  plugins: [modules.vite()],
  css: { preprocessorOptions: { scss: { additionalData: modules.sass } } },
});
```

Always there, and not in the file: the essential parts (`button` and `icon`, in `assets/scss/essential/`,
which most components are built on; written in the file they are ignored, with a message), the base, the
patterns (color, border, typography, general) and the layout utilities (section, flex, grid, flexGrid,
breakpoints, utilities, spacing, size). A module left out is missing
from `pgs` (`pgs.slides` is `undefined`), and `formValidate` left out removes `pgs.helper.formValidate`.

### Markup

`pgs` identifies components and holds their CSS flags, quoted inside each component's bracket.
`pgs-data` holds JavaScript configuration, only as `key[payload]` values; the one bare key is
`tabsHistory` (`pgs-data="tabsHistory"`, the same as `tabsHistory[tab]`).
`pgs-state` holds runtime state. See [migration.md](migration.md) when updating from 5.0.8; the move from 4.x,
with the retired `pgs-option` attribute (no longer supported) and the old attribute grammar, is in the
`migration.md` of the `v5.0.0` tag.

```html
<div pgs="flex['column' 'wrap' 'flexCenter']">
  <button pgs="button['btnStrong']">Save</button>
</div>
<header pgs="header['headerCompactTablet' 'headerScroll']" pgs-data="headerCompactFrom[600]"></header>
```

```html
<html lang="en" pgs="htmlBase">
  <body pgs="body['bodyBase' 'bodyImg' 'bodyText' 'bodyHeading']">
    <main pgs="main"></main>
  </body>
</html>
```

## Documentation

Canonical component and layout examples are available in `reference/`. Use those files as the
reference source before creating new markup.

### Helper API reference

- [pgs](docs/helper/pgs.md)
- [init](docs/helper/init.md)
- [formValidate](docs/helper/formValidate.md)
- [helper](docs/helper/helper.md)

### Base

- [body](docs/base/body.md)
- [general](docs/base/general.md)
- [typography](docs/base/typography.md)
- [color](docs/base/color.md)
- [border](docs/base/border.md)

### Features

What acts on the whole page; a project can leave each one out.

- [darkmode](docs/features/darkmode.md)
- [svg](docs/features/svg.md)

### Essential

Always loaded: a project cannot leave them out.

- [button](docs/essential/button.md)
- [icon](docs/essential/icon.md)

### Components

- [accordion](docs/components/accordion.md)
- [alerts](docs/components/alerts.md)
- [badges](docs/components/badges.md)
- [breadcrumb](docs/components/breadcrumb.md)
- [buttonGroup](docs/components/buttonGroup.md)
- [card](docs/components/card.md)
- [dropdown](docs/components/dropdown.md)
- [form](docs/components/form.md)
- [formAddon](docs/components/formAddon.md)
- [formControls](docs/components/formControls.md)
- [listGroup](docs/components/listGroup.md)
- [listbox](docs/components/listbox.md)
- [logo](docs/components/logo.md)
- [menu](docs/components/menu.md)
- [modal](docs/components/modal.md)
- [notification](docs/components/notification.md)
- [pageNav](docs/components/pageNav.md)
- [pagination](docs/components/pagination.md)
- [rating](docs/components/rating.md)
- [search](docs/components/search.md)
- [slides](docs/components/slides.md)
- [steps](docs/components/steps.md)
- [stepTabs](docs/components/stepTabs.md)
- [summary](docs/components/summary.md)
- [table](docs/components/table.md)
- [tabs](docs/components/tabs.md)
- [toast](docs/components/toast.md)

### Layout

- [section](docs/layout/section.md)
- [flex](docs/layout/flex.md)
- [grid](docs/layout/grid.md)
- [breakpoints](docs/layout/breakpoints.md)
- [spacing](docs/layout/spacing.md)
- [size](docs/layout/size.md)
- [utilities](docs/layout/utilities.md)

### Page

- [pageShell](docs/page/pageShell.md)
- [header](docs/page/header.md)
- [navSmart](docs/page/navSmart.md)
- [footer](docs/page/footer.md)
