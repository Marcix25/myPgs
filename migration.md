# Migrating from 5.0.8 to 6.0.0

This guide is the net difference between `mypgs` 5.0.8 and 6.0.0, written for whoever updates a project that
consumes it (a theme, a plugin, a site). For each change it says what 5.0.8 had and what to write or expect now.
Names from the work in between never appear: a name in the "5.0.8" column is one 5.0.8 really had, a name in the
"now" column is one 6.0.0 really has. A project still on an older 5.0.x updates to 5.0.8 first.

The guide for moving from 4.x (4.7.1) to 5.0.0 is the `migration.md` of the `v5.0.0` tag.

## How to use it

1. **Do the breaking changes first** ([list below](#breaking-changes)): each one has a `grep` in the
   [Sweep](#sweep) that finds it.
2. **Read the silent changes of each area you use.** The name stayed and the look or the behavior moved under it,
   so nothing errors and the page just looks different.
3. **Open the pages.** Headings, labels, tables, dropdowns and the spacing scale look different by default.

Reading the tables: a flag is written inside the bracket of the component that owns it, `pgs="label['labelBox']"`.
`(none)` in the "5.0.8" column means the thing is new. `-> see` points to the section that owns the item.

## Breaking changes

| # | 5.0.8 | now |
| --- | --- | --- |
| 1 | `toggleDarkmode`, `toggleDarkmode-light`, `toggleDarkmode-dark` | `darkmodeToggle`, `darkmodeToggle-light`, `darkmodeToggle-dark`; the options keep their names (`darkmodeToggle['tglLabeled']`). The old name does nothing any more |
| 2 | the `texts` step: `gapTexts`, `mgTexts`, `mgTpTexts`, `pdTexts`, `radTexts`, ..., `--gap-texts`, `--padding-texts`, `--margin-texts`, `--borderRadius-texts`, `--SIZE-texts` | the `paragraphs` step: `gapParagraphs`, `mgParagraphs`, `--gap-paragraphs`, ..., same value (1.5rem). No alias: an old name does nothing any more |
| 3 | `label` and `pgs="legend"`: a white box with a border | plain text above the control. The box is `label['labelBox']` / `legend['labelBox']` -> see [Forms](#forms) |
| 4 | every dropdown drew a panel (border, background, padding 1rem, radius) with an arrow; `dropdown['drpNotArrow']` removed the arrow | the dropdown is behaviour only and draws nothing: the look is what is written on the `dropdown-content` (`box`, `card`, `buttonGroup`, a class of your own), or `dropdown['drpTooltip']`, the panel with its arrow (padding 1.5rem). `drpNotArrow` is gone (just delete it). The content is `position: absolute` inside the dropdown: it scrolls with the page and goes under a fixed header, and an ancestor with `overflow` hidden or auto clips it. Taller than `--dropdown-maxBlockSize` (`75dvh`) it scrolls inside itself, except a `drpTooltip`, which is not capped |
| 5 | `table`: zebra rows and row hover by default | header background and a line under each row only; `table['tableStriped']`, `['tableHover']`, `['tableBordered']` add the rest |
| 6 | `pageShell` with its own vertical room (`--pageShell-offsetTop`, `--pageShell-paddingBottom`), sticky sidebar at `--pageShell-asideScroll-top` | the shell has no room above or below of its own: write `pgs="main pageShell"` or put it in a `main`. Those three variables and `--pageShell-asideScroll-maxHeight` are gone -> see [Layout](#layout) |
| 7 | `--search-suggestions-*` custom properties | the list of suggestions is a `listbox`: `--listbox-*` -> see [Search, selectBox and listbox](#search-selectbox-and-listbox) |
| 8 | `@include legend()` | gone: `[pgs~=legend]` takes `label()` itself, options included |
| 9 | the generated slides arrows `_slides-prev` and `_slides-next`, in the `_slides-arrows` wrapper | `_slides-arrows-prev` and `_slides-arrows-next`, in the same wrapper: a selector on the old names stops matching. The arrows written by hand keep `slides-prev` / `slides-next` |
| 10 | a `pageNav` panel addressed by its `id` | addressed by `pgs-data="pageNavHash[name]"` (the id still works as a fallback); the root takes a bracket, so a project selector on it is `:is([pgs~="pageNav"], [pgs*="pageNav["])` |
| 11 | `footer-top-content`, `footer-brand`, `footer-content` | gone: the footer gives no style to the row of the upper section or to its columns, so they have no token; the layout is `flex` in the markup (`flex['row' 'column-3']` for the row, `flex['column']` for a column). A project selector on the old names stops matching |
| 12 | `search-suggestions` a list (`<ul>`), the list of the suggestions and its box at once, with `_search-suggestions-item` and the messages `_search-suggestions-placeholder` and `_search-suggestions-empty` in it; the active suggestion `aria-selected="true"` and the state `selected` | `search-suggestions` is the box, written as a `<div>` (a `<ul>` is left alone, with a warning): the JavaScript makes it the `listbox` and builds in it the list `_search-suggestions-list` with the suggestions `_search-suggestions-list-item`, and one `_search-suggestions-message` under the list. The active suggestion takes the state `active`, `aria-selected` stays `false` -> see [Search, selectBox and listbox](#search-selectbox-and-listbox) |
| 13 | `header['headerCompactBottom']`: documented as moving `header-element` to the bottom of the screen while the header is compact, but it did nothing any more (its rules were gone) | removed, with `--header-compactBottom-active`. Delete the option; for a header at the bottom write `header['headerBottom']` |
| 14 | custom properties whose names broke the naming rule (`--component-subElement-property-state`, one camelCase word per segment), such as `--label-size`, `--modal-content-padding`, `--steps-circle-*`, `--navSmart-itemMinWidth` | renamed, with no alias: an old name set by a project does nothing any more -> see [Renamed custom properties](#renamed-custom-properties) |
| 15 | `@include focus()` | gone: every element that takes the focus already has the ring (`:focus-visible` in `base/_body.scss`); for an element that draws the ring for another one, `@include focusRing()` inside the rule that says when |
| 16 | the JavaScript API mixed components and options: `pgs(el).add("button['btnMini']")` added an option, `pgs(el).option.add/remove/toggle/contains("btnMini")` guessed the component from the start of the name (so `btnMini`, `drpHover`, `accOpenBox` landed outside their bracket), `pgs(el).state("open")` added a state, and an array or a string with spaces was read in a different way by each method | components and options apart -> see [The pgs() API](#the-pgs-api) |
| 17 | the old names kept alive: `label['labelTabNoGap']` (old name of `labelTab`), `heightMax['heightMaxAuto']` (same as `heightMaxNone`), and in the JSON of `toastLoad` / `notificationLoad` the keys `message`, `duration` and `title-close` | gone: write `labelTab`, `heightMaxNone`, and `description`, `timeout`, `closeTitle`. `base/_deprecated.scss` is gone too (the `texts` step, breaking change 2) |
| 18 | `button['btnCurrent']`: the current look (`--button-*-current`) only on a button that had the option, and only while it carried `aria-current="page"` or `aria-selected="true"` | gone: every button with `aria-current="page"` or `aria-selected="true"` takes the current look by itself. Delete the option; a button that carries one of those attributes without the option before now looks current too |
| 19 | `@include input()` | renamed `@include controlBox()`: the box every text-like control shares (input, textarea, select, file, select box), as `buttonBase` is for the buttons. Same rules and the same `--input-*` properties; only the name changed, so no component includes the mixin of another one |
| 20 | `chip` and `chips`: `<fieldset pgs="chips">` around `<label pgs="button['btnMini' 'btnTwoState'] chip">`, and every label inside `chips` drawn as a chip even without the token | gone: the chip is an option of the button, `button['btnMini' 'btnChip']` (it includes `btnTwoState`), and the group is a row, `flex['row']`. Same look, sizes and marks; the content of a chip no longer wraps inside it, as on any button |
| 21 | `modal`: the module took the first `<dialog>` inside the wrapper and added `modal-dialog` to it | the panel is found by its token: write `<dialog pgs="modal-dialog">`. A bare `<dialog>` is no longer picked up (the modal warns that it has no modal-dialog); `modal-dialog` on another element, a `div`, is turned into a `<dialog>` with a warning |
| 22 | `selectBox`: the module and the stylesheet took the first `<select>` child, with or without a token | the select is found by its token: write `<select pgs="select">` as a direct child of the `selectBox` (the references always did). A bare `<select>` is no longer picked up, with a warning |
| 23 | `search`: the field was `<input pgs="input" type="search">`, a direct child found by its tag | the field is the child token `search-input`: write `<input pgs="search-input" type="search">` (a `<textarea pgs="search-input">` works too). It takes the look of a search field without `input`, so drop `input` from it. An `input` in a search is no longer picked up, with a warning |
| 24 | `steps`: a JavaScript module (`pgs.steps`) that wrote the number in `_steps-step-circle` and added `_steps-step-line`; each step held `steps-step-circle` and `steps-step-content`, and an author could write `steps-step-line` | the stylesheet alone draws it, with no JavaScript: a counter numbers the steps and the line is drawn by the step. Write the title and the text right inside `steps-step` (the first child is the title, beside the circle), with no `steps-step-content` and no circle; `steps-step-circle` stays optional, for your own content in the circle (an icon). `pgs.steps`, `steps-step-content`, `steps-step-line` and the `_` forms are gone. The number follows the order of the steps (from 1) |
| 25 | `menu['menuShort']` (the links overlapped by half their side padding) and `menu['menuIconOnlyCurrent']` (the icon of a link shown only on the current one) | gone, with no replacement: delete them. A menu without them keeps the full padding between its links and shows every icon; for an icon only on the current link, write the icon only in that link |
| 26 | `menu`: a JavaScript module (`pgs.menu`) gave every item with a submenu a toggle (`_menu-submenuButton`, or a `menu-submenuButton` written by hand) that opened the submenu in place (state `open`); in a `menuHorizontal` the submenus of the first level floated as dropdowns (the module made the item a `dropdown`) | the stylesheet alone draws it, with no JavaScript: the menu is layout only, a row or a column, and a submenu written as a plain `ul` in an item is hidden. Opening and closing are written in the markup with the components that do them: a `dropdown` on the item (toggle `dropdown-button`, submenu `dropdown-content` with the look written on it, a `buttonGroup` for one; a dropdown inside its panel opens beside it as a submenu) or an `accordion` for a list that unfolds; the submenu, now their content, is shown by them. The reference of menu shows both, with the grouped menu of `buttonGroup`. `pgs.menu`, `menu-submenuButton`, `_menu-submenuButton`, `--menu-submenuButton-translateX` and the state `open` of its items are gone, and no `dropdown` is added to them. Delete a `menu-submenuButton` written by hand. |
| 27 | `button['btnReverse']` moved the short side padding next to an icon written after the label; `--button-paddingInline-short` was the side next to an icon | the two sides of a button are the same, wherever the icon is written: `btnReverse` and `--button-paddingInline-short` are gone (just delete them) |
| 28 | `assets/scss/components/_button.scss`, `_icon.scss`; `assets/scss/layout/_header.scss`, `_navSmart.scss`, `_footer.scss`, `_pageShell.scss`; `assets/javascript/layout/`; `assets/scss/base/_darkmode.scss`, `assets/javascript/base/` (`_darkmode.js`, `_svg.js`); and their pages in `docs/components/`, `docs/layout/` and `docs/base/` | `assets/scss/essential/` (button, icon: always loaded), `assets/scss/page/` (header, navSmart, footer, pageShell), `assets/javascript/page/`; `assets/scss/features/` and `assets/javascript/features/` (darkmode, svg); `docs/essential/`, `docs/page/` and `docs/features/`. Tokens, mixins and the compiled CSS are the same: only a project that `@use`s or links one of these files by its path changes it |
| 29 | the fixed variants `--color-primary-light`, `--color-primary-dark` (and the same for secondary, tertiary, quaternary), with their flags `background['bgPrimaryLight']`, `['bgPrimaryDark']`, `textColor['txtPrimaryLight']`, `['txtPrimaryDark']`, ... | gone, with no alias: `--color-*-soft` and `--color-*-strong` (`bgPrimarySoft`, `txtPrimaryStrong`, ...) are the variants, and follow the theme. Where the fixed one is wanted, write it in the project: `color-mix(in srgb, var(--color-primary), var(--color-blackFixed) 60%)` for the dark one, `color-mix(in srgb, var(--color-primary), var(--color-whiteFixed) 78%)` for the light one |
| 30 | `svgChangeColor`, written anywhere on the page, turned on the recoloring of external SVGs and Lottie players | gone: the recoloring runs wherever the svg feature is on in `mypgs.config.json` (`"features": { "svg": true }`) and some `--svg-color-N` pair is declared. Delete the token; left in place it does nothing |
| 31 | `box['boxNavSmart']`: a frosted pill (round, thin border, shadow, blur), and the surface every `navSmart-element` drew by itself | gone: a pill of the navSmart only floats (round, `--navSmart-boxShadow`) and its surface is a `buttonGroup['btgForNavSmart']` written in the markup, as in the header: `<ul pgs="buttonGroup['btgForNavSmart']">` for a list of links, `<div pgs="navSmart-element buttonGroup['btgForNavSmart']">` around a lone button. Without it a pill has no background, and a plain `ul` in it is no longer laid out by the bar. For another floating surface, write `box` and a class of your own |
| 32 | `button['btnVertical']`, `@include buttonVertical()` | renamed `btnIconTop`, `@include buttonIconTop()`: the icon above the label (the name no longer reads as `btgVertical`, which stacks the items of a group). Same rules |
| 33 | `button['btnForNavSmart']`: shape, transparency, current look on `aria-expanded` and the size of the bar in one option | only the size of an item of the bar is left in it: write `button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']` (add `'btnIconOnly'` for an icon alone). `btnForButtonGroup` makes it transparent and gives the current look to an item whose panel is open (`aria-expanded`, now for every `btnForButtonGroup`), `btnIconTop` puts the icon above the label |
| 34 | a button inside a `search` (the submit, the close) took the height of the bar inside its border by itself, and was written `button['btnIconOnly' 'btnTransparent']` | the search no longer sizes it: write `button['btnForButtonGroup' 'btnIconOnly']`, as in a buttonGroup (transparent, and as tall as the bar inside its border). The private `--_buttonGroup-inset` is now `--_control-inset`, set by every container of controls. Without the option the button is as tall as a control and the bar grows by twice its border; a close button in the bar turns transparent too |
| 35 | in the alert card (`alert`, toasts) the icon stood bare on the card, the buttons were `button['btnTransparent' 'btnMini']` in a tinted strip across the bottom, the close button `btnMini` | the card keeps the soft color of its severity (white with none), and the icon now sits in a circle a step stronger (`--alert-icon-background`, `--alert-icon-boxSize`). The buttons sit under the card as wide as their label, still `btnMini`, the first `btnStrong` and the others plain buttons; the close button is `button['btnIconOnly' 'btnTransparent']`. |
| 36 | the `notification` component: `notificationBell`, `notificationBell-counter`, `notificationLoad`, `pgs.notification.*`, the `notification` key in `mypgs.config.json` | gone. A message that goes away is a toast: `pgs.toast.error(...)`, `toastLoad`. A panel of messages (a bell) is a `modal` holding `alert` cards the app renders from its own list, the counter a `badge`; a hand-written alert closes with a `button['btnIconOnly' 'btnTransparent'] alert-dismiss` written inside it (cancelable `pgs:alert:close`). Delete the `notification` key from `mypgs.config.json`: the build stops on it |
| 37 | the `--button-*` variables were set on every button, so a project's `:root { --button-*: ... }` did nothing; an option wrote the plain ones (`btnMini` set `--button-minHeight`), so a class that set `--button-minHeight` or `--button-background` won over the option too | they are on `:root`, where a project can set them for every button, and each option has its own: `--button-mini-*`, `--button-iconTop-*`, `--button-transparent-*` (`btnTransparent` and `btnForButtonGroup`), `--button-text-*`, `--button-strong-*`, `--button-primary-*`, `--button-secondary-*`, `--button-tertiary-*`, `--button-quaternary-*`, `--button-navSmart-*`. A class that sets a plain variable an option changes sets the one of the option instead: `--button-transparent-background` on a `btnTransparent`. A button with no option, and the values an option does not change (the hover colors of a `btnTransparent`), work as before |
| 38 | the `--badge-*` variables were set on every badge, so a project's `:root { --badge-*: ... }` did nothing, and a class that set `--badge-background` won over a color option too | as for the button (37): they are on `:root` and each option has its own, `--badge-large-*`, `--badge-dot-size`, `--badge-primary-*`, `--badge-strong-*`, `--badge-soft-*`, `--badge-secondary-*`, `--badge-secondarySoft-*`, `--badge-success-*`, `--badge-warning-*`, `--badge-error-*`, `--badge-info-*`, `--badge-neutral-*`. A class that recolors a badge with a color option sets the one of the option: `--badge-soft-background` on a `badgeSoft`. `--badge-size` is `--badge-padding` |
| 39 | the `--buttonGroup-*` variables were set on every group, so a project's `:root { --buttonGroup-*: ... }` did nothing, and a class that set `--buttonGroup-borderWidth` won over `btgBorder` too | as for the button (37): they are on `:root` and each option has its own, `--buttonGroup-vertical-gap` (`btgVertical`, `--gap-details`: twice the gap of a row, easier to tap), `--buttonGroup-joined-*` (`btgJoined`), `--buttonGroup-navSmart-borderRadius` (`btgForNavSmart`), `--buttonGroup-border-borderWidth` (`btgBorder`). `--buttonGroup-borderRadius` and `--buttonGroup-borderRadius-inner` are still worked out from the others and still replace the result when set, but have no value to read: do not use them in a `var()` without a fallback. A variable set on a container now reaches the groups inside it |
| 40 | the `--search-*` variables were set on every search, so a project's `:root { --search-*: ... }` did nothing; a search with no submit button wrote `--search-input-padding` itself, and the width of `searchMinWidth` was fixed | as for the button (37): they are on `:root`. The padding of the field with no submit button is `--search-input-padding-noSubmit`, the width of `searchMinWidth` is `--search-minWidth` (`21.4rem`). A variable set on a container now reaches the searches inside it |
| 41 | the `--listbox-*` variables were set on every listbox, so a project's `:root { --listbox-*: ... }` did nothing | as for the button (37): they are on `:root`; a rule on `[pgs~="listbox"]` works as before. An option also has its own `--listbox-list-option-background` (`transparent`) and `--listbox-list-option-color` (`--listbox-color`) at rest. A variable set on a container now reaches the lists inside it |
| 42 | a global token set on an element or on a container (`--clickable-background`, `--clickable-onlyText-color`, `--color-box`, `--border-color`, also through `borderColor[...]`) changed the button, badge, buttonGroup, search, listbox, dropdown, modal, card, box, alert, accordion, pagination, logo, breadcrumb, rating, steps, table, slides, listGroup, header, footer, navSmart, pageShell, icon (`iconBoxed`, `iconBoxedInverted`) and the controls of a form there | with their variables on `:root` (37-41, 43-53) these components read the global tokens from `:root` only: set the variable of the component on that element (`--button-background`, `--button-transparent-color`, `--buttonGroup-borderColor`) |
| 43 | the `--dropdown-*` variables were set on every dropdown, so a project's `:root { --dropdown-*: ... }` did nothing, and the look of `drpTooltip` was in plain ones (`--dropdown-background`) | as for the button (37): they are on `:root` and each option has its own. The ones of `drpTooltip` are renamed `--dropdown-tooltip-*` (table below); the sizes are `--dropdown-small-inlineSize`, `--dropdown-medium-inlineSize`, `--dropdown-full-inlineSize`, each with its `-maxInlineSize`. They can be set on the dropdown or on its `dropdown-content`. A variable set on a container, or on a dropdown, now reaches the submenus inside it |
| 44 | the `--modal-*` variables were set on every dialog, so a project's `:root { --modal-*: ... }` did nothing; the widths of `dialogSmall`, `dialogMedium` and `dialogFull` were fixed | as for the button (37): they are on `:root`; the widths are `--modal-maxWidth`, `--modal-small-maxWidth`, `--modal-medium-maxWidth`, `--modal-full-maxWidth`, and the room beside the panel is `--modal-paddingInline`. `--modal-borderRadius` is worked out from the others and has no value to read: a `var(--modal-borderRadius)` in a project is `calc(var(--modal-borderRadius-inner) + var(--modal-dialog-content-padding))`. A variable set on the `modal` wrapper or on a container now reaches the dialogs inside it |
| 45 | the `--card-*` and `--box-*` variables were set on every card and box, so a project's `:root { --card-*: ... }` did nothing; the options and a card or box written on an `<a>` changed the plain ones | as for the button (37): they are on `:root`; the options have `--card-mini-padding`, `--card-large-padding`, `--box-mini-padding`, `--box-large-padding`, and a card or box on an `<a>` has `--card-link-background`, `--card-link-color`, `--card-link-borderColor` (each with `-hover`) and the same with `--box-link-*`. So: a class that sets `--card-background` on an `a[pgs~="card"]` sets `--card-link-background`; what lines up with the padding of a `boxLarge` reads `var(--box-large-padding)`, not `var(--box-padding)`; `--card-borderRadius`, `--card-child-borderRadius` and `--box-borderRadius` are worked out and have no value to read. **A variable set on a card or a box now reaches the ones inside it**: `--box-background` on an outer box colors the inner boxes too, set theirs back |
| 46 | the `--alert-*` variables were set on every alert, so a project's `:root { --alert-*: ... }` did nothing, and a severity changed the plain ones | as for the button (37): they are on `:root` and each severity has its own `-accent`, `-background` and `-icon-background`: `--alert-info-*`, `--alert-success-*`, `--alert-warning-*`, `--alert-error-*`. A class that sets `--alert-background` on an `alertInfo` sets `--alert-info-background`. `--alert-borderRadius` and `--alert-description-color` are worked out and have no value to read; `--alert-content-icon-color`, which nothing read, is gone. `toast` has `--toast-maxWidth`, `--toast-padding` and `--toast-paddingBottom`, which were fixed |
| 47 | the `--label-*`, `--input-*`, `--textarea-*`, `--checkbox-*`, `--radio-*`, `--range-*`, `--inputColor-*`, `--select-*`, `--checkboxBackground-*`, `--toggle-*`, `--selectBox-*`, `--field-*`, `--form-gap` and `--formValidate-*` variables were set on every element, so a project's `:root { --input-*: ... }` did nothing, and an option, a field or a failing form changed the plain ones | as for the button (37): they are on `:root` and each option has its own: `--input-mini-*`, `--input-buttonGroup-*`, `--label-box-*` (`labelBox` and `labelTab`), `--label-tab-gap`, `--label-tab-offsetInline` (table below). The ones worked out from the others have no value to read, set one to fix it: `--input-paddingBlock`, `--checkbox-icon-size`, `--checkbox-borderRadius`, `--radio-dot-size`, `--range-thumb-width`, `--range-thumb-height`, `--range-thumb-borderColor`, `--range-thumb-background-hover`, `--range-track-height`, `--range-buffered-background`, `--inputColor-width`, `--select-padding`, `--select-chevron-inset`, `--toggle-borderRadius`, `--field-paddingTop`, `--field-label-paddingTop`. The color of the label of a field is `--field-label-color`, not `--label-color`. **A variable set on a container now reaches the controls inside it**; inside a `field` a control takes its padding and its radius from the field, so `--input-padding` set on that control does nothing: set `--field-padding`. `labelCheckboxAndRadio()` takes the color and the size, not a name |
| 48 | the `--accordion-*` variables were set on every accordion, so a project's `:root { --accordion-*: ... }` did nothing | as for the button (37): they are on `:root`. `--accordion-background-open`, read only by `accOpenBox`, is `--accordion-openBox-background`; `--accordion-padding` is worked out from `--accordion-borderRadius` and has no value to read, set one to fix it; the sides of an accordion inside another one, which were fixed, are `--accordion-nested-paddingInline`. A variable set on an accordion or on a container now reaches the accordions inside it |
| 49 | the `--pagination-*`, `--logo-*` and `--menu-*` variables were set on every element, so a project's `:root { --logo-*: ... }` did nothing | as for the button (37): they are on `:root`. `logoFooter` has its own `--logo-footer-height` and `--logo-footer-text-fontSize`: a class that sets `--logo-height` on a `logoFooter` sets `--logo-footer-height`. A variable set on a container now reaches the ones inside it. The dot of a completed step of `stepTabs` has `--stepTabs-dots-dot-background-completed`, `-color-completed` and `-borderColor-completed` (the two-state colors of the button by default) and no longer reads `--button-background`; the size of its icon, which was fixed, is `--stepTabs-dots-dot-icon-size` |
| 50 | the `--breadcrumb-*`, `--rating-*`, `--steps-*`, `--table-*` and `--slides-*` variables were set on every element, so a project's `:root { --table-*: ... }` did nothing | as for the button (37): they are on `:root` and each option has its own (table below): `--steps-large-*`, `--steps-lastHighlight-*`, `--table-striped-*`, `--table-hover-*`, `--table-bordered-*`, `--slides-shadowDesktop-maskSize`. `--rating-color-hover` is `--rating-color` and has no value to read, set one to change it. `slidesFullWidth` holds at every breakpoint, whatever `--slides-width-tablet` and `--slides-width-mobile` say. `--slides-maskStart` and `--slides-maskEnd`, written by the stylesheet, are private (`--_slides-maskStart`). **A variable set on a container now reaches the ones inside it**: a `--slides-width` on the wrapper of a slides, which did nothing, now sizes its slides |
| 51 | the `--listGroup-*` variables were set on every list group, so a project's `:root { --listGroup-*: ... }` did nothing | as for the button (37): they are on `:root`, and `lsgPlain` has its own `--listGroup-plain-background` and `--listGroup-plain-borderRadius`. `--listGroup-borderRadius` is worked out from the height of a row and has no value to read, set one to fix it. A disabled row no longer takes the hover colors. A variable set on a container now reaches the list groups inside it |
| 52 | the `--header-*`, `--footer-*`, `--navSmart-*` and `--pageShell-*` variables were set on every element, so a project's `:root { --header-*: ... }` did nothing | as for the button (37): they are on `:root`. `headerBottom` has its own `--header-bottom-*` (table below), and a compact header `--header-gap-compact` and `--header-paddingInline-compact`: a rule that sets `--header-gap` with enough weight to win while the header is compact sets `--header-gap-compact`. `--footer-colorScheme` has no value until you set it. `--pageShell-width` is worked out and has no value to read, set one to fix it (`shellFullPage` is still 100%); `shellNested` no longer changes `--pageShell-paddingInline`: a rule that reads it inside a nested shell reads the plain one. `--pageShell-asideShadow-maskStart` and `-maskEnd`, written by the stylesheet, are private. A variable set on a container now reaches what is inside it |
| 53 | the circle of `iconBoxed` and `iconBoxedInverted` had its own `--boxed-*` variables, set on every one, so a project's `:root { --boxed-*: ... }` did nothing | they are on `:root` as `--icon-boxed-*` and `--icon-boxedInverted-*` (table below), and so are the sizes of `iconMedium` and `iconLarge` (`--icon-medium-size`, `--icon-large-size`), `--icon-weight`, `--icon-fill`, `--icon-font` and `--icon-duotone-opacity`. `--icon-size`, `--icon-color`, `--icon-weight`, `--icon-fill` and `--icon-duotone-*` work as before, on the icon or on anything above it. A `@include boxed()` stays, with the new names |
| 54 | the `summary` component: `summary-content`, `summary-button`, `summaryShowMore[...]`, `summaryShowLess[...]`, `--summary-*`, `pgs.summary.*`, the `summary` key in `mypgs.config.json` | gone. Text that opens on a click is an `accordion`; a preview of a few lines is `line-clamp` in the CSS of the project, with a button that takes it off. Delete the `summary` key from `mypgs.config.json`: the build stops on it |

## Renamed custom properties

Breaking change 14. Each one keeps its value and its role; only the name changed. `--checkboxRadio-labelColor`, one
property for the text of a checkbox, a radio and a toggle, is now one per component: `--checkbox-label-color`,
`--radio-label-color`, `--toggle-label-color`.

| 5.0.8 | now |
| --- | --- |
| `--dropdown-inline-size` | `--dropdown-inlineSize` |
| `--dropdown-background` (`drpTooltip`) | `--dropdown-tooltip-background` |
| `--dropdown-color` (`drpTooltip`) | `--dropdown-tooltip-color` |
| `--dropdown-border` (`drpTooltip`) | `--dropdown-tooltip-border` |
| `--dropdown-borderWidth` (`drpTooltip`) | `--dropdown-tooltip-borderWidth` |
| `--dropdown-borderColor` (`drpTooltip`) | `--dropdown-tooltip-borderColor` |
| `--dropdown-borderRadius` (`drpTooltip`) | `--dropdown-tooltip-borderRadius` |
| `--dropdown-borderRadius-inner` (`drpTooltip`) | `--dropdown-tooltip-borderRadius-inner` |
| `--dropdown-padding` (`drpTooltip`) | `--dropdown-tooltip-padding` |
| `--dropdown-arrow-size` (`drpTooltip`) | `--dropdown-tooltip-arrow-size` |
| `--label-size` | `--label-fontSize` |
| `--button-size` | `--button-padding` (only the sides and the gap now, see Buttons) |
| `--badge-textSize` | `--badge-fontSize` |
| `--badge-size` | `--badge-padding` |
| `--breadcrumb-size` | `--breadcrumb-fontSize` |
| `--logo-textSize` | `--logo-text-fontSize` |
| `--footer-titleSize` | `--footer-title-fontSize` |
| `--header-paddingBlock`, `--header-paddingInline`, `--header-gap`, `--header-background` (`headerBottom`) | `--header-bottom-paddingBlock`, `--header-bottom-paddingInline`, `--header-bottom-gap`, `--header-bottom-background` |
| `--header-element-borderRadius-inner` | `--header-bottom-borderRadius-inner` |
| `--header-gap` (compact) | `--header-gap-compact` |
| `--flex-flexValue` | `--flexChild-basis` |
| `--modal-content-padding` | `--modal-dialog-content-padding` |
| `--modal-footer-gap` | `--modal-dialog-content-footer-gap` |
| `--steps-circle-background` | `--steps-step-circle-background` |
| `--steps-circle-color` | `--steps-step-circle-color` |
| `--steps-circle-size` | `--steps-step-circle-size` |
| `--steps-step-circle-size` (`stepsLarge`) | `--steps-large-step-circle-size` |
| `--steps-step-circle-background`, `--steps-step-circle-color` (last step of `stepsLastHighlight`) | `--steps-lastHighlight-step-circle-background`, `--steps-lastHighlight-step-circle-color` |
| `--table-row-background-even`, `--table-row-background-odd` | `--table-striped-row-background-even`, `--table-striped-row-background-odd` |
| `--table-row-background-hover`, `--table-row-color-hover` | `--table-hover-row-background`, `--table-hover-row-color` |
| `--steps-line-color` | `--steps-step-line-color` |
| `--steps-line-size` | `--steps-step-line-size` |
| `--range-background-thumb-hover` | `--range-thumb-background-hover` |
| `--range-background-thumb` | `--range-thumb-background` |
| `--range-background-progress` | `--range-progress-background` |
| `--range-thumbWidth` | `--range-thumb-width` |
| `--menu-gap-row` | `--menu-rowGap` |
| `--menu-gap-column` | `--menu-columnGap` |
| `--slides-sizeMaskImage`, `--slides-maskSize` | `--slides-shadowDesktop-maskSize` |
| `--pageShell-asideShadow-sizeMaskImage` | `--pageShell-asideShadow-maskSize` |
| `--slides-arrowSize` | gone: the generated arrows are `btnMini`, their size is the one of the button (`--control-height-details`); set it on the button |
| `--slides-arrowsSpace` | `--slides-arrows-space` |
| `--selectBox-chips-item-removeIcon` | `--selectBox-chips-item-remove-icon` |
| `--pagination-justify` | `--pagination-justifyContent` |
| `--alert-iconSize` | `--alert-icon-size` |
| `--boxed-background` (`iconBoxed`) | `--icon-boxed-background` |
| `--boxed-background` (`iconBoxedInverted`) | `--icon-boxedInverted-background` |
| `--boxed-color` (`iconBoxedInverted`) | `--icon-boxedInverted-color` |
| `--boxed-padding` | `--icon-boxed-padding` |
| `--boxed-size` | `--icon-boxed-size`, now the diameter of the circle: three times the old value |
| `--badge-iconSize` | `--badge-icon-size` |
| `--checkbox-iconSize` | `--checkbox-icon-size` |
| `--listbox-list-option-iconSize` | `--listbox-list-option-icon-size` |
| `--navSmart-iconSize` | `--navSmart-icon-size` |
| `--select-chevronSize` | `--select-chevron-size` |
| `--select-chevronInset` | `--select-chevron-inset` |
| `--navSmart-itemHeight` | `--navSmart-item-height` |
| `--boxNavSmart-shadow` | `--navSmart-boxShadow` |
| `--navSmart-itemMinWidth` | `--navSmart-item-minWidth` |
| `--navSmart-edgeHomeIndicator` | `--navSmart-edge-homeIndicator` |
| `--navSmart-edgePWA` | `--navSmart-edge-pwa` |
| `--checkbox-borderStyleWidth` | `--checkbox-border` |
| `--radio-borderStyleWidth` | `--radio-border` |
| `--toggle-borderStyleWidth` | `--toggle-border` |
| `--card-horizontal-borderRadius-item` | gone: the corners follow where the image is (`--card-child-borderRadius`) |
| `--card-borderRadius-item` | `--card-child-borderRadius`, one length now: the radius of a corner of a child of the card (card-img, card-imgForChild, card-content) where it meets a corner of the card, not the four corners of the image |
| `--card-horizontal-content-grow` | `--card-content-grow-horizontal` |
| `--card-horizontal-img-grow` | `--card-img-grow-horizontal` |
| `--card-horizontal-img-minHeight` | `--card-img-minHeight-horizontal` |
| `--label-left`, `--label-offsetInline` (`labelTab`) | `--label-tab-offsetInline` |
| `--label-gap` (`labelTab`) | `--label-tab-gap` |
| `--label-background` | `--label-box-background` |
| `--label-border` | `--label-box-border` |
| `--label-borderWidth` | `--label-box-borderWidth` |
| `--label-paddingInline`, `--label-paddingBlock` (`labelBox`, `labelTab`) | `--label-box-paddingInline`, `--label-box-paddingBlock` |
| `--input-padding`, `--input-minHeight` (`inputMini`) | `--input-mini-padding`, `--input-mini-minHeight` |
| `--input-border`, `--input-background` (`inputForButtonGroup`) | `--input-buttonGroup-border`, `--input-buttonGroup-background` |
| `--label-color` (in a `field`) | `--field-label-color` |
| `--accordion-background-open` | `--accordion-openBox-background` |
| `--logo-height`, `--logo-text-fontSize` (`logoFooter`) | `--logo-footer-height`, `--logo-footer-text-fontSize` |
| `--checkboxRadio-labelColor` | `--checkbox-label-color`, `--radio-label-color`, `--toggle-label-color` |

## The pgs() API

Breaking change 16. `pgs(el)` adds, removes and checks components; the options of a component go through
`pgs(el).option("component")`, which always names the bracket. Every name is one word, passed as its own argument.

| 5.0.8 | now |
| --- | --- |
| `pgs(el).add("button['btnMini' 'btnIconOnly']")` | `pgs(el).add("button").option("button").add("btnMini", "btnIconOnly")`; a component in brackets is a TypeError |
| `pgs(el).add("_toast", "_toast['toastBottom']")` | `pgs(el).add("_toast").option("_toast").add("toastBottom")` |
| `pgs(el).option.contains("dialogHistory")` | `pgs(el).option("modal").contains("dialogHistory")` |
| `pgs(el).option.remove("accAutoOpen")` | `pgs(el).option("accordion").remove("accAutoOpen")` |
| `pgs(el).option.add("cardMini")`, `pgs(el).option.toggle("btnMini")` | `pgs(el).option("card").add("cardMini")`, `pgs(el).option("button").toggle("btnMini")`: always right, `btnMini` included |
| `pgs(el).option.querySelector/querySelectorAll/closest(flag)` | gone (nothing used them); `pgs(el).querySelector`, `querySelectorAll` and `closest` find components as before |
| (none) | `pgs(el).option("button").list()`: the options written in the bracket, as an array |
| `pgs(el).state("open")` | `pgs(el).state.add("open")`: `state` is no longer callable |
| `add(["a", "b"])`, `add("a b")` | `add("a", "b")` (or `add(...list)`): an array, a name with a space, a bracket or a quote is a TypeError in `add`, `remove`, `toggle` and `contains` of `pgs(el)`, `state` and `option(component)` |

Two rules to know. `option("button").add()` on an element without `button` is a TypeError: add the component
first, so a misspelled name is an error instead of a component nobody styles; `remove` and `contains` on it change
nothing and say `false`. The last option removed leaves the component bare (`button`): only
`pgs(el).remove("button")` takes the component away. `pgs.helper.directChild/directChildren` take a comma-separated
token string too, as `roots` does.

## Foundation

### Silent changes

| what | 5.0.8 | now |
| --- | --- | --- |
| headings | weight 900 (`--heading-weight`) | `--heading-weight` = `--font-weight-title`, 700 |
| textarea | 120px tall, at least 100px (`height`, `min-height`) | counted in lines: `--textarea-lines` (5) to start, `--textarea-lines-min` (3) at least, plus padding and border: 128px and 89.6px with the defaults; in a field it keeps the 3 lines too (it was 48px) |
| inputColor | 10rem × 5rem (100 × 50px) | `--inputColor-height` = `--control-height` (48px), `--inputColor-width` twice it (96px): as tall as the other controls |
| `--page-padding` | `min(3vw, --SIZE)`: from about 10px on a phone to 30px from 1000px of screen | `--SIZE-paragraphs` (15px) on every screen, one value that does not follow the viewport: wider on a phone, narrower above 500px of screen (sections, header, footer, modal, toast, navSmart) |
| `--font-weight-title` | 800 | 700 (also the `heading()` mixin default `$weight`) |
| `bodyText` list items | `line-height: normal` | `line-height: var(--text-lineHeight)` (1.5), so a menu or a nav built on `<ul>` may grow a little |
| `textBlock` headings indent | 25px | `--margin-elements` (30px) |
| lists of `list()` (`pgs="list"`, `textBlock`) | `margin-left: 25px`; every item `margin-top: calc(var(--gap-texts) / 2)`, a nested item `--gap-texts` | a column (`flex`): the items, nested ones included, spaced by the gap alone (`--gap-details`), a nested list the same gap below its item's text; in `pgs="list"` a list after another element (a paragraph, as an editor writes it) `--gap-paragraphs` below it, in `textBlock` its gap does it; the markers in a `padding-left: 1.5em`, no margin. A `pgs="list"` wrapper after a paragraph is spaced by its parent: `flex['column']` on it |
| `--icon-size` in em | counted twice (1.25em drew 1.56em) | counted once; `iconMedium` is 1.5em and `iconLarge` 2.25em, so they draw as before, but a custom `--icon-size` in em now draws smaller |
| `hamburgerTwo` glyph | bars almost touching | bars spaced like the two layers of the duo icon |

### Renames and removals

| 5.0.8 | now |
| --- | --- |
| `toggleDarkmode*` | `darkmodeToggle*` (breaking change 1) |
| the `texts` step | the `paragraphs` step (breaking change 2) |
| `margin['mg']`, `marginTop['mgTp']`, `padding['pd']`, `paddingBlock['pdBl']`, ... (the bare step, one per root) | gone: they wrote the default the root already gives. Delete the option (`marginTop['mgTp']` -> `marginTop`); left in place it does nothing and the space stays the same |

### New (opt-in)

- `--control-height` (`--SIZE-paragraphs` × 2 + `--font-size-text` + the border, 48px): the one height of the controls. Buttons, inputs, selects, the select box and the search take it: changing it resizes them all.
- `--control-height-details` (three quarters of `--control-height`, 36px): the small step of the controls, named as the steps of the other scales: the height of `btnMini`, `inputMini`, the chips and the buttons of an alert (dismiss and actions). Set `--control-height` on `:root` and the step follows; for a single control pick the step instead of writing another `--control-height`.
- `--control-borderRadius` (half of `--control-height`, never more than `--borderRadius-elements`: 24px): the corner of input, field, search,
  listbox and buttonGroup, written in one place; a button follows its own height (`--button-minHeight`).
- `--control-mark-size` (2rem): the one size of the mark of a checkbox, a radio, a toggle and the thumb of a range; `--checkbox-size`, `--radio-size`, `--toggle-size` and `--range-size` read it and can still be set one by one. It is not a share of `--control-height`, so a taller control does not bring a bigger mark.
- The `details` step, 0.75rem: `gapDetails`, `mgDetails`, `pdDetails`, `radDetails`, `--gap-details`,
  `--padding-details`, `--margin-details`, `--borderRadius-details`, `--SIZE-details`; for the space between small
  pieces of text in a row, such as an icon and its label. Also `radSections` / `--borderRadius-sections`.
- The padding roots take any other value: each one reads its own custom property, `--padding`, `--paddingBlock`,
  `--paddingInline`, `--paddingTop`, `--paddingRight`, `--paddingBottom`, `--paddingLeft` (`pgs="padding"
  style="--padding: 4rem"`); the options set the same property. `pdUnset` and the other `Unset` options give 0 even
  inside a padded parent.
- The margin roots the same: `--margin`, `--marginBlock`, `--marginInline`, `--marginTop`, `--marginRight`,
  `--marginBottom`, `--marginLeft` take any other length, and the `Negative` option of the root flips it
  (`pgs="marginInline['mgInNegative']" style="--marginInline: 1.5rem"`). `auto` stays the `Auto` option.
- `borderRadius['radPadding']`: the padding of the element (`--padding`) added to its radius, so a box and what is
  inside it take the same step and the corners stay concentric (padding + inner radius = outer radius). The radius
  is `--borderRadius`, the options change it and any other length can be set there; `--borderRadius-padding` is
  added to it, for a padding not set by the padding root. `--padding` and `--borderRadius-padding` are not inherited.
- Dark mode that follows the operating system:
  - `<html pgs="htmlBase htmlDarkmodeFollowSystem">`: with no choice stored, the page takes the theme of the system
    and changes with it while open. Without it the page starts light, as before.
  - `darkmodeToggle['tglFollowSystem']`: one switch with three states, light, dark, system, and a third icon
    `darkmodeToggle-system`; with `tglLabeled` the third label is `--darkmode-label-system` ("System theme").
  - `darkmodeButtons` with `darkmodeButtons-light`, `-dark`, `-system`: the three states on separate buttons; the one
    of the current state has `aria-pressed="true"` and the state `active`.
  - `screenIsDarkMode` in localStorage can now be `"system"`; the html carries the state `darkmodeSystem` while the
    page follows the system.

## Layout

### Silent changes

| what | 5.0.8 | now |
| --- | --- | --- |
| `pageShell` vertical room | `padding-top: var(--pageShell-offsetTop)`, `padding-bottom: var(--pageShell-paddingBottom)` on the shell | none; `main` gives it: `pgs="main pageShell"` on the same element (`--main-paddingTop/-paddingBottom` stay), or the shell inside a `main`. A shell at the top of the page with no `main` starts under the header |
| `pageShell['shellAsideScroll']` | sticky at `--pageShell-asideScroll-top` (default `--_header-height`), shell top moved to the content | sticky right under the header (`top: var(--_header-height)`); on `main pageShell` it climbs into main's top padding and gives it back as its own `padding-top`, so its content stays level with the content; no variable of its own |
| `pageShell['shellAsideShadow']` | a mask on both edges | a mask `--pageShell-asideShadow-maskSize` tall that follows the scroll: at the top only once scrolled, at the bottom only while there is more below, none on a sidebar that does not scroll (Firefox: only the bottom one) |
| `pageShell` content of a sticky-aside shell | `min-height: 100dvh` | no forced height |
| `main` bottom room | `--page-top` | `--page-bottom` (`7lvh`) |
| logo of `footer-brand` | resized by the footer (`aspect-ratio: 1; height: 200px`) | not resized: write `logo['logoFooter']` for the big footer logo |
| links of `footer` | in `footer-top` `--color-primary-strong`, bold, underlined on hover; in `footer-legal` `--footer-color`, underlined on hover | `--footer-color`, always underlined (the underline the link color at half strength), `--footer-color-hover` (default `--color-link`) on hover and keyboard focus, anywhere in the footer; bold in `footer-top`, not in `footer-legal`; a link drawn as a `button` or a `logo` keeps its own look |
| `footer-brand` and the menu of `footer-content` | the brand a column; menu links 5px apart, an icon 18px wide before the text | no layout from the footer, and no token (breaking change 11): `flex['column']` on the brand column, `flex['column' 'gapDetails']` on the `ul` of the menu; an icon keeps its own size and color |
| `footer-legal` | padding 60px; a logo on the left, full width below 800px of screen; text, links and buttons 1.3rem | padding `--padding-groups`, wrapping; a logo centered with the rest, full width below 800px of the legal section (container query); text, links and buttons at `--footer-legal-fontSize` (1.3rem); a button keeps its own size, as tall as a control: write `button['btnMini']` for the small one it was |
| `header['headerBottom']` compact | the box of each `header-element` 0.75rem (`--padding-details`) on the sides, 1.5rem above and below | 1.5rem on every side, as in the full layout: the block padding, `--header-bottom-paddingBlock`, is what compact uses for the sides |

### New (opt-in)

- `pgs="main pageShell"` on one element.
- `pageShell['shellNested']`: no padding on the sides, for a shell inside a section or another element with its own.
- `logo['logoFooter']`: the image in a square box of 200px (`--logo-footer-height`), text at 4rem (`--logo-footer-text-fontSize`).
- `--page-bottom` (`7lvh`), the room at the bottom of the page.
- `footer` variables: `--footer-color-hover` (`--color-link`), `--footer-paddingBlock` (`calc(var(--gap-sections) / 3)`), `--footer-title-fontSize` (`2rem`), `--footer-borderColor` (`--color-boxDark-transparent`), `--footer-legal-fontSize` (`1.3rem`, also the size of its buttons); `--footer-background` takes an image too.
- `--header-bottom-borderRadius-inner` (`--borderRadius-elements`): with `headerBottom` the radius of each
  `header-element` is that plus `--header-bottom-paddingBlock`. The option reads the `--header-bottom-*` variables
  instead of writing the values on the element, so they tune it.

## Buttons

### Silent changes

| what | 5.0.8 | now |
| --- | --- | --- |
| button states from ARIA | the current look with `btnCurrent` and `aria-current="page"` or `aria-selected="true"` (breaking change 18); no button read `aria-pressed` | any `aria-current` but `false` (`step`, `location`, `true`...) takes the current look, and `aria-pressed="true"` the checked colors of a two-state button, on every button: a button with `aria-current="true"` or a pressed one outside a group now shows it |
| `btnVertical` icon | 1.2em (drawn at about 1.44em) | 1.45em, the same size on screen |
| `--button-size` | the size of a button: its padding on every side, so its height too | renamed `--button-padding`: only the room on the sides (twice it, one and a half beside an icon) and the gap (half of it); the height is `--button-minHeight`. Rename `--button-size` in the project |
| `--button-gap` | a third of `--button-size` | half of `--button-padding` |
| button height | the block padding (`--button-size`) round its label: `--button-size` × 2 + the size of its own text + the border, so a bigger label made a taller button (49px with an icon) | `--button-minHeight`: `--control-height` (48px, `btnMini` and the chips `--control-height-details`, 36px), whatever its own text and its `--button-padding`; `--button-paddingBlock` is half of `--button-padding`, only the least room round a label that wraps. A rule that read `--button-paddingBlock` as the padding of a button reads `--button-minHeight` now |
| button `line-height` | 1 | 1.2, as an input (whose line is now 1.2 of its own text, no longer of `--font-size-text`): the height is `--button-minHeight` anyway, so only a label on more lines and a button with no height of its own (`btnVertical`: 109px -> 113px) grow |
| `btnPaddingEqual` | `padding: var(--button-paddingBlock)` on every side | the block padding is the least one, the sides `--button-padding` (1.5rem by default, as before), the room left above and below the text at the height of the button |
| `btnText` side padding | `padding-inline: var(--button-paddingBlock)`, written as a property, so a `--button-paddingInline` of the project did nothing | `--button-paddingInline: 0px`: the label and its bottom edge are as wide as the text; set `--button-paddingInline` to give it room again |
| `btnForHeader` border | no border style (`--button-borderStyle: unset`) | keeps the border of the button: add `btnTransparent` or `btnText` to a header button that should have none |
| `btnForNavSmart` with `aria-expanded="true"` | documented as current, drawn as a plain item | the current look, as for `aria-current="page"`: the item whose panel is open is highlighted |

### New (opt-in)

- `button['btnForButtonGroup']`, for the items of a `buttonGroup`: transparent, and its block padding less `--buttonGroup-padding` and `--buttonGroup-borderWidth`, so the group with its buttons is as tall as a button outside it. Use it where the items had `btnTransparent`.
- `--buttonGroup-borderRadius-inner` (`--borderRadius-elements`, the radius of its buttons): `--buttonGroup-borderRadius`
  is that plus the padding and the border. Set it when the buttons of the group have another radius.
- `--buttonGroup-borderWidth` (`0px`) and `--buttonGroup-borderColor` (`--border-color`): a border round the group;
  `btnForButtonGroup` takes its width off the buttons too.

## Forms

### Silent changes

| what | 5.0.8 | now |
| --- | --- | --- |
| file input | a rounded button inside the box; 50px, its button (48px) out of the box; in a field 103.5px | the button is a band at the start of the box, its whole height, in the clickable colors, parted from the name of the file by a line; the box is `--input-minHeight` (48px), in a field the band fills the row under the label and the field is as tall as the others (74.7px) |
| input, select, select box height | `--input-padding` on every side round a line of 1.2 × the text: 51.2px | `--input-minHeight` (`--control-height`, 48px, as a button) with `--input-paddingBlock` (half of `--input-padding`, as on a button) only the least room round the text: the height decides. A textarea and a select with `multiple` take `--input-padding` above and below, a control in a `field` the padding of the field |
| input, select and select box button in a `field` | their own `--input-borderRadius`: a `--field-borderRadius` of the project was covered by the corners of the control and showed nothing | the control takes the radius of the field (`--control-borderRadius`, 24px, as an input on its own; the field was `--borderRadius-paragraphs`, 1.5rem) |
| input, select and select box button radius | `--input-borderRadius` `--borderRadius-paragraphs` (1.5rem) | `--control-borderRadius`: half of `--control-height`, at most `--borderRadius-elements` (24px), a pill as a button |
| `label` | `--label-paddingInline` `--padding-paragraphs` (1.5rem), the corners only on `labelBox` | `--padding-details` (0.75rem): `labelBox`, `labelTab` and the label of a `field` sit closer to their edge; `--label-borderRadius` is set on every label (it shows only where the label has a box) |
| options of a `select` with `multiple` | radius `--borderRadius-paragraphs` less half the padding, written as a fixed value | `--input-borderRadius` less half the padding: a project that changes the radius of the inputs rounds the options with it (by default the same) |
| `label` | white box with a border, rounded on every corner | plain text in `--label-color`, `--label-fontSize` 1.1em, `--label-weight` bold. The box is `label['labelBox']` (on one line with an ellipsis) |
| `pgs="legend"` | the same box as `label` | the same as `label` under its own token, options included: `legend['labelBox']`, `legend['labelTab']` |
| label to control | `margin-bottom` plus the form gap when the two were siblings | always `--label-gap` (`--gap-details`), in a wrapper, a div, or next to it in a `form` / `fieldset` / `flex['column']`; `labelTab` has its own, `--label-tab-gap`, 0 in every context (breaking change 17 for `labelTabNoGap`) |
| `fieldset` top | `padding-top` of the form gap (1.5rem): the legend 2.25rem from the first option, a fieldset with no legend 1.5rem empty at the top | no padding: the legend `--label-gap` (0.75rem) from the first option, as a label from its control; a fieldset with no legend starts at its first option. To keep the old room, `padding-top: var(--gap-paragraphs)` on the fieldset |
| `--label-background` | read by every label | `--label-box-background`, read only by `labelBox` and `labelTab` |
| required asterisk | a label was marked by any required control after it | only by its own control (the one right after it, or inside the element right after it); a `legend` still reads the whole group |
| label hidden with its control | hidden when anything inside it was `hidden` (an icon, a span) | hidden only when the control inside it or right after it is |
| `textarea` | bottom-right radius 40px | the radius of an input on every corner |
| `range` | `--range-size` `--borderRadius-texts` | `--range-size` 2.0rem: the thumb is the toggle's (grows 20% on hover; the toggle thumb grows 20% too, was 40%), on a track half as tall as the thumb (`--range-track-height`), centered on it; painted part `--twoState-color`, thumb `--twoState-background` framed by a ring in `--range-thumb-borderColor`, as a checked toggle; under the pointer, as a toggle, the part still to travel and the border take the hover colors (`--range-background-hover`, `--range-borderColor-hover`) and the thumb keeps its color (`--range-thumb-background-hover` was `--hover-color`) |
| `toggle` and `range` radius | rail and thumb `--borderRadius-paragraphs` (15px), so a larger `--toggle-size` turned them into rounded rectangles; a border or padding on the input from elsewhere drew a second shape offset from the rail | `--toggle-borderRadius`, half the height of the rail, and the thumb half its own height: pills at any size; the input has no border or padding of its own, the rail is the whole box |

### New (opt-in)

- `input['inputForButtonGroup']`: an input as an item of a `buttonGroup`, as `btnForButtonGroup`: no box of its own, the radius of the buttons of the group, its height fitted to the group. Written straight in the group, with no wrapper: the item before it draws the line between them.
- `input['inputMini']`: a small input, as tall as a `btnMini` (`--control-height-details`), with `--input-mini-padding` .9rem.
- `selectBox`: a `<select>` wrapped in `pgs="selectBox"` gets a button and a list of its own, the same in every
  browser (combobox / listbox, keyboard of a native select, typeahead, optgroups, `multiple`); the select stays in
  the form with its value. API `pgs.selectBox.init/api`, `open()`, `close()`, `toggle()`, `isOpen()`, `update()`,
  `destroy()`, `refresh()`; event `pgs:selectBox:change`; `--selectBox-icon`, `--selectBox-timing`. An option draws
  what its `<template>` holds before its text. Options in its bracket: `selectBoxSearch`, `selectBoxChips`,
  `selectBoxCollapse`; in `pgs-data`: `selectBoxMax[n]`, `selectBoxSearchPlaceholder[text]`,
  `selectBoxNoResults[text]`, `selectBoxChipRemove[text]`. `pgs.selectBox` ships in the `formAddon` module, so a
  `mypgs.config.json` lists `formAddon` to have it.
- `label['labelBox']`, `legend['labelBox']`.
- `range['rangePlayer']`: the seek bar of a media player, with the part already loaded (`--range-buffered`, `--range-buffered-background`) and the thumb shown only under the pointer, with the focus or while dragged. `range` takes a bracket for it, so a project selector on the bare token is `:is([pgs~="range"], [pgs*="range["])`.

## Search, selectBox and listbox

The suggestions of `search` and the options of `selectBox` are a `listbox`, also usable by hand, always with the
same shape: the box `listbox`, the list in it `listbox-list` (role listbox, the part that scrolls) with
`listbox-list-option` and `listbox-list-group`, and `listbox-message` in the box under the list. `--listbox-*` set
on `:root` change every list. One behavior too: `pgs.listbox.attach(list, settings)`, which search
and selectBox use (keys, pointer, opening, placing, closing).

| 5.0.8 | now |
| --- | --- |
| `--search-suggestions-item-background-selected` / `-color-selected` | `--listbox-list-option-background-selected` / `--listbox-list-option-color-selected` |
| `--search-suggestions-item-background-hover` / `-color-hover` | `--listbox-list-option-background-active` / `--listbox-list-option-color-active` |
| `--search-suggestions-offset` / `-maxHeight` / `-padding` | `--listbox-offset` (`0px`) / `--listbox-maxHeight` (`30rem`, was `70vh`) / `--listbox-padding` (`calc(var(--padding-details) / 2)`, also the gap between the options, `--listbox-gap`) |
| `--search-suggestions-item-padding` | `--listbox-list-option-padding` (`var(--padding-details) var(--padding-paragraphs)`) |

Silent changes and new features of `search`:

- The bar has a border by default: `--search-borderWidth` (`--border-width`) and `--search-borderColor`; the
  suggestions take the same border on the sides and at the bottom. Set `--search-borderWidth: 0px` for none.
- A search without a submit button pads its input inline (`--SIZE-paragraphs`).
- The input of the search carries the token `input` (`<input pgs="input" type="search">`): it takes the look and
  the height of an input, and the search only drops its box (border, background) and fits it inside the bar.
  Without the token the browser draws its own box inside the bar. Add `pgs="input"` to every search input.
- The search field of a `selectBoxSearch` panel is an input of the library, `input['inputMini']` (36px), generated
  by the JavaScript as `_selectBox-panel-search`: `_selectBox-panel-search-input` and the field around it are
  gone, with `--selectBox-panel-search-height`; the input takes its look from Form, and
  `--selectBox-panel-search-margin` (the side padding of the options, the same on every side) is the room round it.
- New variable of `selectBox`: `--selectBox-gap` (the room in the button and between the chips).
- The chips of `selectBoxChips` are chips of the library: each `_selectBox-chips-item` holds a
  `<label pgs="button['btnMini' 'btnChip']">` round a checked checkbox (`_selectBox-chips-item-checkbox`), drawn by
  Button with the colors of a checked button and the crossed circle; unchecking it takes the option away, and
  `selectBoxChipRemove` is now its title. `_selectBox-chips-item-label`, `_selectBox-chips-item-remove` and
  `--selectBox-chips-item-background` / `-color` / `-borderRadius` / `-padding` / `-remove-icon` are gone: style the
  chips as buttons. One row of chips keeps the box `--control-height` tall. `button` and `icon`, which
  they need, are essential parts, always loaded.
- The box of a `listbox` is `--color-box` (`--listbox-background`, was `--color-white`) and its corners are
  `--control-borderRadius` (`--listbox-borderRadius`, was `--borderRadius-paragraphs`): the corners of the field above it.
- The options of a `listbox` have square corners: `--listbox-list-option-borderRadius` is `0px` (it followed the
  radius of the box less its padding).
- An option of a `listbox` is at least `--listbox-list-option-minHeight` tall: `--control-height-details` with a
  mouse, `--control-height` on a touch screen (`pointer: coarse`).
- With `pgs.listbox` (search, selectBox), a moving mouse makes the option under it the active one (the state
  `active` and `aria-activedescendant`), as a native list: the option the keys were on no longer stays lit.
- The options after a `listbox-list-group` (the optgroups of a select box) stand in by
  `--listbox-list-group-indent` and the gap, with a line on their left, `--listbox-list-group-line`, under the
  start of the text of the heading.
- The bar is `--control-height` tall (48px), its input filling it, as the other controls: `--search-height` is gone
  (set `--control-height` on the search for another height), `--search-paddingBlock` is gone too (the input
  fills the bar with its text centred), and a submit
  button inside fills the height within the border (with one, the bar was 50px).
- An object item can carry its own icon as markup (`icon`), shown before its label in place of
  `searchIconSuggestion`.
- The keys are those of every listbox: the arrows and Page Up / Page Down stop at the first and the last suggestion
  (they no longer wrap), disabled and hidden ones are skipped, Home and End stay with the text; a click chooses (was
  a pointer down); the focus moving to another element of the page closes the list.
- `instance.panel` (the box), `instance.listbox` (its controller).

## Content components

### Silent changes

| what | 5.0.8 | now |
| --- | --- | --- |
| `slides-container` | no padding: the shadow or the focus outline of a slide was cut at the edge of the track | `--slides-container-bleed` (`--padding-details`, 0.75rem) of padding round the slides; `0` for the old look |
| `breadcrumb` colors | links `--color-primary-strong`, separator `--color-primary-soft` | links `--color-text` (`--breadcrumb-color`), separator `--color-gray` (`--breadcrumb-separator-color`) |
| `stepTabs-next` | the primary colors of its own (`--button-background` `--color-primary`) | the look of the button: write `button['btnPrimary']` on it to keep the primary look |
| `dropdown` look | a panel: `--dropdown-padding` 1rem, `--dropdown-borderRadius` the padding, border, background, an arrow | none (breaking change 4). `drpTooltip` draws the panel and the arrow: `--dropdown-tooltip-padding` 1.5rem (`--padding-paragraphs`), the radius the inner one plus the padding (`--dropdown-tooltip-borderRadius-inner`, `--borderRadius-paragraphs`, + `--dropdown-tooltip-padding`, 3rem), worked out on the panel; `--dropdown-tooltip-borderRadius` has no default any more: set, it wins. Every variable of `drpTooltip` is named `--dropdown-tooltip-*` |
| `card`, `box` padding | `--padding-elements` (3rem), radius 4.5rem | the paragraph padding plus the detail one (2.25rem), radius 3.75rem (the inner 1.5rem plus the padding). For the old room write `card['cardLarge']` / `box['boxLarge']` |
| `card` corners of the image | always the top ones (`R R 0 0`), in a horizontal card the left ones, wherever the image was | the corners of the card it touches: an image at the bottom the bottom ones, on the right of a horizontal card the right ones, between two contents none, alone all four; a badge or a link written before it does not count. `card-content` the same, where it had the corners of the image. An image at the top, as before, does not change |
| `box['boxMini']` radius | `--borderRadius-paragraphs` (1.5rem), as tight as the radius inside it | the inner radius plus its padding (3rem): the corners concentric, as on every other box and card |
| `card` on an `<a>` | a `border` in `--clickable-borderColor` | an `outline` in the same color, as `box` on an `<a>`: it takes no room, so the card is a border wider inside; a project rule on its `border-color` does nothing any more, `outline-color` does |
| `table` | zebra and hover by default | plain base (breaking change 5); `tableBordered` draws a line round every cell and round the table, radius `--borderRadius-paragraphs` |
| `steps` | the last circle highlighted | every circle the same; `steps['stepsLastHighlight']` for the old look |
| `steps` circle | `--color-primary-soft` behind it, the number in the text color, the icon black; `--steps-circle-color` was the background | the current state: `--steps-step-circle-background` (`--current-background`) and `--steps-step-circle-color` (`--current-color`) for the number and the icon. A `--steps-circle-color` set by a project was the background: move it to `--steps-step-circle-background` (breaking change 14) |
| `steps` on an element other than `<ol>` | the stylesheet drew only `ol[pgs~="steps"]`: on a `<ul>` or a `<div>` the module numbered the steps but nothing was laid out | the token draws it on any element; an `<ol>` stays the advised one and looks the same; on a `<ul>` every circle holds a dot in place of the number |
| `textBlock` / `list` with a component inside (an `ol` of `steps`, a `menu`, a `card` with an `h3`) | the markers, the padding and the `list-item` of the text reached the lists of the component, and the margin of the headings its titles: steps fell apart, the menu took a bullet | only the text is drawn: a list with a token of its own, and every list, heading and rule inside a component written in the block, are left to that component |
| `stepTabs` dots | completed: `--color-primary-soft` / `--color-primary-strong`; active: `--current-*`, the icon `--color-whiteFixed` | the button's own state colors: active `--button-*-current`, completed `--button-*-twoState`; the icon takes the color of the dot |
| `accordion` open | a box with a background | keeps the divider lines, no background or radius; `accordion['accOpenBox']` (or on `accordionContainer`) for the box; the lines next to an open accordion fade out |
| `badge` | weight `--font-weight-title` (800) | 600 |
| `modal` page lock | `overflow: clip` on an `<html>` with `htmlBase` while a modal is open | `overflow: hidden` on the html while a modal is open, and the width of its scrollbar as `padding-right` (`--_modal-scrollbarWidth`, measured by the JavaScript), so the page does not move and the backdrop covers the whole screen |
| `modal` look | (none) | the scrollbar of `modal-dialog-content-scroll` runs along the right edge of the panel; `--modal-borderRadius` is `--borderRadius-details` + `--modal-dialog-content-padding`; the generated close button has `background['bgBackground']` |
| `modal` on a phone | the page padding beside the panel (`--modal-offset` with `dialogLeft` and `dialogRight`) | none: the panel is as wide as the screen. `:root { --modal-paddingInline-mobile: var(--page-padding); }` puts the room back |
| `modal-close` | only the first one closed the modal | every `modal-close` of the modal closes it; a button that is both `modal-button` and `modal-close` toggles |
| `slides` dots | (none) | spaced by `--gap-details`, pointer cursor |
| `slides-dots` written by hand | its children took the layout of the row but no dot shape and no active color | every child of the row is drawn as the dots of the generated row |
| `stepTabs` `instance.next()` | went on past a step marked `locked` | stops on it, like the next button |
| `toastLoad` / `notificationLoad` with no `title` | an empty title, the title of the type lost | the title of the type (Error, Success, ...) |
| `card` written on an `<a>` | `display: block`, so `cardHorizontal` never laid out as a row | a flex column like any other card |
| `card` written on an `<a>`, hover | the background and the text changed, the border did not | the border takes `--hover-borderColor` too, as a box on an `<a>` does |
| `dropdown-content` | a nested one was positioned by the JS but never shown by the CSS | only a direct child of `dropdown` is its content; a nested one is skipped with a warning |
| `dropdown` left / right that flips for lack of room | the pgs-state kept the side asked for, the arrow pointed away | the state of the side it ended on (`sideLeft` / `sideRight`) |
| `dropdown` above its trigger with no room above | it ran off the top of the page, out of reach | it goes below when below has more room |
| `--zIndex-dropdown` | 1000, above the header: a dropdown, the list of a select box or the suggestions of a search covered a fixed header | 99, under the header and the navSmart bar (100): scrolled under the header they go under it, as the rest of the page; one inside the header is above the page with it |
| `button` sides | `--button-paddingInline` twice `--button-padding` (3rem), 2.25rem (`--button-paddingInline-short`) beside an icon | four thirds of `--button-padding`, the same beside an icon wherever it is written, as the buttons of Apple: 2rem on a button of 4.8rem, 1.2rem on `btnMini`. Buttons are narrower. `--button-paddingInline-short` is gone (breaking change 27) |
| `accordion` on a native `<button>` | `role="button"` and `tabindex="0"` added | added only to a trigger that is not a `<button>` |
| alert close (`toast`, `notification`, `alertContainer`) | removed at once | fades out in 300ms (none under `prefers-reduced-motion`) |
| empty `alertContainer` | in the layout: the one the JavaScript makes before the submit button took a gap of the form | out of the layout while it holds no alert (`display: none`), shown when one comes in |
| `toast` container written by hand | no live region | `aria-live="polite"` and `aria-relevant="additions"` unless it has its own |
| `listbox` / `selectBox` `destroy()` | left `aria-hidden`, `aria-expanded` and the `tabindex` of the select behind | removes what it wrote and gives the select back its own `tabindex` |
| `selectBox` search field (`selectBoxSearch`), its input | the JavaScript gave it the token `input` too, and the select box reshaped it through `--input-*` | only `_selectBox-panel-search-input`: the select box draws it (the text of the controls, no box of its own). Same look; a rule written for `[pgs~="input"]` no longer reaches it |
| `--steps-*` | declared on every `steps-step`, so a value set on the list did nothing | declared on `:root`: a value on the list reaches every step, one on a step changes that step |
| `table['tableBordered']` | `border-collapse: collapse`, the radius never showed | `border-collapse: separate; border-spacing: 0`, each cell draws its right and bottom line, the corners round; CSS of a project that drew borders per cell needs a look |
| `modal-dialog-content-header` followed by `modal-dialog-content-scroll` | a `margin-bottom` under the header | the room is the `padding-top` of the scroll, so the text scrolls up to the border of the header; the same spacing at rest |
| `search` squared corners while open | read from `aria-hidden="false"` on the suggestions | read from the state `open` of the search, written at the same moment |
| `range` value written by a script (`input.value = 50`) | no event, so the painted part stayed where it was while the thumb moved; `pgs.range.api(input).update()` had to be called | the writes of `value`, `valueAsNumber`, `stepUp()`, `stepDown()` and the `min` / `max` / `value` attributes update it by themselves |
| `--search-border` | declared, never read | gone: `--search-borderWidth` and `--search-borderColor` |
| `stepTabs` steps | focused only when the markup gave them `tabindex="-1"` | the module adds `tabindex="-1"` where there is none (and removes it on `destroy()`); the current dot carries `aria-current="step"` |
| `pgs.modal.api(el).button` of a modal with no button of its own | could be the `modal-button` of a modal written inside its dialog | `null` |
| `pageNav` mounted after the page has loaded | opened the panel of the hash the page was opened with | reads the URL as it is by then |
| `search` with `searchOnFocus` | choosing a suggestion opened the list again | the list stays closed after a choice |

### New (opt-in)

- `--table-bordered-borderRadius` (`--borderRadius-paragraphs`): the corners of a `tableBordered` table, and of its corner cells minus the line; it was written five times as a fixed value.
- `card['cardLarge']`, `box['boxLarge']`: the padding of 5.0.8 (3rem, radius 4.5rem), more room than the new default.
- `--modal-borderRadius-inner` (`--borderRadius-details`) and `--alert-borderRadius-inner` (`--borderRadius-paragraphs`), with
  `--alert-borderRadius` (it had none): the outer radius is the inner one plus the padding, as on box and card. Both look
  as before.
- `--box-borderRadius-inner` and `--card-borderRadius-inner` (`--borderRadius-paragraphs`): the radius of what is inside;
  the outer radius is that plus the padding, so changing either keeps the corners concentric. A project that set
  `--box-borderRadius` or `--card-borderRadius` keeps its value.
- `icon['iconBoxedInverted']`: an iconBoxed (it needs no iconBoxed next to it) filled with the text color and the glyph in `--color-background`;
  `color` changes the fill, `--icon-boxedInverted-color` the glyph.
- `modal-dialog-content-footer`: the actions under the part that scrolls, always in view.
- `accordion['accOpenBox']`, `steps['stepsLastHighlight']`, `table['tableStriped' 'tableHover' 'tableBordered']`.
- `dropdown['drpSmall' 'drpMedium' 'drpFull']`: a fixed width of a third of the page, half the page or the whole
  page, as the sizes of a modal; on a narrower screen the screen. The default is as wide as the content up to a third of the page (it was up to 400px).
- `dropdown['drpTooltip']`: the one complete look of the dropdown, a small panel with a border, a background and an
  arrow pointing back at the trigger (breaking change 4).
- `steps['stepsLarge']`: a larger circle, `--heading-size-h2` instead of `--heading-size-h3`, with the number and the
  icon half the circle.
- `dropdown` inside the content of another `dropdown`: it opens as a submenu, beside that panel, with no option: on the right, on the left when the right has no room, its first row level with its own, and in place under its trigger (state `inPlace`, no position of its own) when neither side has room. On hover (`drpHover`) it opens from its whole row, not from its trigger alone. A `drpTooltip` inside a panel still opens around its own trigger.
- `buttonGroup['btgJoined']`: the buttons side by side with no room between them or around them, each with its own
  look, squared where it meets the next: a button with two actions, a link and the arrow of its dropdown.
- `listGroup`: the list of rows of an app, as the settings of a phone: a group with rounded corners, a title
  (`listGroup-header`), a note (`listGroup-footer`), a value at the end of a row (`listGroup-detail`) and hairlines
  that start where the text starts. The element of each `li` decides the row: a link takes a chevron, a button is an
  action, a label holds a `toggle` or a radio (a check mark on the one chosen), a div only shows; `lsgPlain` sets
  the rows on the page with only the hairlines; `--listGroup-*`. CSS only, a part of `assets/modules.json`.
- `buttonGroup`: a set of buttons on a background of its own with a hairline between them, for a toolbar, a
  segmented choice or the list of a menu (`<ul pgs="buttonGroup['btgVertical' 'btgFill']">` inside a vertical
  `menu`, plain `buttonGroup` in a `menuHorizontal`); `btgVertical`, `btgFill`, `--buttonGroup-*`; a child with
  `aria-pressed="true"` takes the checked colors of a two-state button. CSS only, a part of `assets/modules.json`.
- `pageNav['pageNavDrillDown']`: while a `pageShell` stacks its sidebar (or on a screen up to 900px without one),
  the list is the first screen and a panel opens on its own, with `pageNav-back`; `pageNav-home` marks what hides
  with the list. The root carries the state `home` while the URL names no panel, and `pgs:pageNav:change` has
  `detail.home`.
- `pgs-data="pageNavHash[name]"` on a panel: the browser never scrolls to it on load.
- `pageNav` in an app: `pgs-data="pageNavHome[name]"` gives the list a hash of its own, `pageNav['pageNavNested']`
  makes a name stand for the addresses under it, `pageNav['pageNavLinksOnly']` marks the links and leaves the pages
  to the app; `update()` reads the links again, and `pgs:pageNav:change` has `detail.name` and `detail.rest`. In
  `index.d.ts` `panels`, `getCurrentPanel()` and `detail.panel` are `Element | null` (null only with
  `pageNavLinksOnly`): strict TypeScript asks for a check.
- `pagination` (`pagination-item`, `pagination-ellipsis`): the links to the pages of a list split in several
  pages, written as buttons; the current one carries `aria-current="page"`.
- `rating` (`rating-star`): a score drawn as a row of stars (`--rating-value`, `--rating-max`); `rating['ratingInput']`
  makes it a fieldset of radios to choose a score. `icon-star` is a core glyph for it.
- `listbox`: the list of options of search and selectBox, usable by hand (`pgs.listbox.attach(list, settings)`),
  its own module in `assets/modules.json`. -> see [Search, selectBox and listbox](#search-selectbox-and-listbox)

## JavaScript core

| what | 5.0.8 | now |
| --- | --- | --- |
| header compact breakpoint with no stylesheet loaded | 600px | none (only an overflowing content makes the header compact): the default (100px) and the named options live in the SCSS alone |
| a `pgs(el)`, `state` or `option(...)` call that changes nothing (adding what is there, removing what is not) | wrote the attribute again, so a `MutationObserver` saw a change | writes nothing |
| `pgs(el).value = null`, `pgs(el).state.value = null` | wrote the string `"null"` | remove the attribute, as `pgs(el).data.value = null` does |
| `header['headerScroll']` | a header hidden by the scroll stayed hidden once the window grew past 900px; `destroy()` left the transform | it comes back above 900px; `destroy()` removes the transform and `hiddenByScroll` |
| `pgs.header.api(el).destroy()`, `pgs.navSmart.api(el).destroy()` | a destroyed header or bar still in the page kept `--_header-height*` / `--_navSmart-height*` | another one takes them over, or they go to 0px |
| `--_header-height`, `--_navSmart-heightScroll` before the JS runs | 6.8rem / 8.9rem even with `header` / `navSmart` left out of the build | 0px when the module is left out (`$pgs-exclude`) |
| `pgs.helper.roots(root, token, scope?)` | a comma-separated token string never matched the root; the error always named `helper.init` | the root is matched too; the error names the scope passed (default `helper.roots`) |
| `pgs.helper.watchDocument(...).disconnect()` | a callback already queued for the next frame still ran | it is cancelled |
| `formValidate` checkbox group | only the boxes marked `required` made the group: a box of the same name without `required` was ignored, even when it was the one checked | one required box makes the whole group (every enabled box of its name) required, and any checked box of it passes, as for radios |
| `formValidate` error of a field | cleared only by a click on the field | cleared by a click, a keystroke (`input`) or a change (a select, a file picker, the keyboard on a checkbox) |
| `new pgs.helper.formValidate(form, { message })` with an invalid `message` | threw after the form had been changed | throws before touching the form |
| `index.d.ts` | `pgs.helper`, `pgs.darkmode`, `pgs.svg` optional | required, as they always are |

## Packaging and build

- A project that compiles the sources can keep only the parts it uses: `mypgs.config.json`, each part `true` or
  `false` under `features` (darkmode, svg), `page` (pageShell, header, navSmart, footer) and `components`, the names of `assets/modules.json`,
  read by the new export `mypgs/build` (`pgsModules()`: `alias` for webpack `resolve.alias`, `sass` for
  `sass-loader` `additionalData`, `vite()` for Vite). A part that is `false` or missing is left out; what a part
  that is on requires is added; without the file everything is in, as before.
- `mypgs.config.example.json` at the root of the package (also `mypgs/mypgs.config.example.json`) has every part,
  on, in the order it was added: copy it and set to `false` what the project does not use. It is rewritten at
  every release and a new part is always at the end of its section, so the end of each section is what is new.
- `button` and `icon` are essential (`assets/scss/essential/`): always loaded, not in the file.
- The features act on the whole page rather than on a block of markup: `darkmode` (the theme switch, its stored
  choice and the CSS of its label and icons) and `svg` (the recoloring of external SVGs and Lottie players and the
  `preserveAspectRatio` of every `<object>` SVG). They are parts like the others, so a `mypgs.config.json` without
  `features` has neither: write `"features": { "darkmode": true, "svg": true }` to keep them. `pgs.darkmode` and
  `pgs.svg` are missing when they are off. The color pairs of the theme stay in `base/_variables.scss` either way.
- A part names at the top of its SCSS the parts it is built on (`@include loader.load("components/alerts")` in
  `_toast.scss`), the same as its `requires`: `assets/scss/_loader.scss` writes each part once, so a `$pgs-exclude`
  written by hand that leaves out a part another one needs still gets it, without a second copy.
- Each module is registered from its own file in `assets/javascript/modules/`, and `index.scss` loads each part
  only when `$pgs-exclude` does not list it (default `()`). A project that imports `index.scss` or `"mypgs"` sees
  no difference.
- With `meta.load-css`, the exclusion reaches the library only through `$with`: write
  `$pgs-exclude: () !default;` and `@include meta.load-css("mypgs/assets/scss/index.scss", $with: ("pgs-exclude": $pgs-exclude));`
  (see the README). A plain `load-css` loads every part whatever the config says.

## Sweep

Run each over the consuming project (markup, PHP, SCSS, JS).

```sh
# 1 dark mode switch renamed. Hit: toggleDarkmode -> darkmodeToggle (also the -light / -dark children)
grep -rn 'toggleDarkmode' .

# 2 the texts step, no alias. Hit: Texts -> Paragraphs, --*-texts -> --*-paragraphs
grep -rnE "(gap|mg|pd|rad|mg(Tp|Rt|Bt|Lt|Bl|In)|pd(Tp|Rt|Bt|Lt|Bl|In))Texts|--(gap|padding|margin|borderRadius|SIZE)-texts" .

# 3 labels and legends that should stay boxes. Hit: add label['labelBox'] / legend['labelBox'] where the box is wanted
grep -rnE 'pgs(=\\?["'"'"']|\()[^"'"'"']*\b(label|legend)\b' .

# 4 dropdown draws nothing. Hit: delete drpNotArrow; write drpTooltip where the panel with its arrow is wanted, or a
# box / card / buttonGroup on the dropdown-content
grep -rn "drpNotArrow\|pgs=\"[^\"]*dropdown" .

# 5 tables. Hit: add table['tableStriped' 'tableHover'] where the zebra and the hover are wanted
grep -rnE 'pgs(=\\?["'"'"']|\()[^"'"'"']*\btable\b' .

# 6 pageShell room. Hit: write pgs="main pageShell" or wrap the shell in a main; drop the removed variables
grep -rnE 'pgs(=\\?["'"'"']|\()[^"'"'"']*pageShell|--pageShell-(offsetTop|paddingBottom|asideScroll-top|asideScroll-maxHeight)' .

# 7 search suggestions variables. Hit: rename to --listbox-* (table above)
grep -rn -- '--search-suggestions-' .

# 8 legend() mixin. Hit: @include label()
grep -rn '@include legend' .

# 9 slides arrows renamed. Hit: _slides-prev -> _slides-arrows-prev, _slides-next -> _slides-arrows-next
grep -rnE '_slides-(next|prev)' .

# 10 pageNav panels and selectors. Hit: add pgs-data="pageNavHash[name]"; write :is([pgs~="pageNav"], [pgs*="pageNav["])
grep -rn 'pageNav' .

# 11 footer columns without a token. Hit: drop footer-top-content, footer-brand and footer-content; lay the row
# out with flex['row' 'column-3'] and a column with flex['column']; add logo['logoFooter'] to the logo of the brand
# that should stay big and flex['column' 'gapDetails'] to the ul of a menu
grep -rnE 'footer-(top-content|brand|content)' .

# 12 search suggestions as a box. Hit: write search-suggestions as a <div>; _search-suggestions-item ->
# _search-suggestions-list-item; _search-suggestions-placeholder / -empty -> _search-suggestions-message;
# state selected -> active
grep -rn 'search-suggestions' .

# 13 headerCompactBottom removed. Hit: delete it, or write headerBottom for a header at the bottom
grep -rn 'headerCompactBottom\|--header-compactBottom-active' .

# 14 renamed custom properties. Hit: the new name in the table "Renamed custom properties"; a --steps-circle-color
# of the project was the background of the circle: it becomes --steps-step-circle-background
grep -rnE -- '(--button-size|--dropdown-inline-size|--dropdown-(background|color|border|padding|arrow)|--label-size|--badge-textSize|--badge-size|--breadcrumb-size|--logo-textSize|--footer-titleSize|--flex-flexValue|--modal-content-padding|--modal-footer-gap|--steps-circle-background|--steps-circle-color|--steps-circle-size|--steps-line-color|--steps-line-size|--range-background-thumb-hover|--range-background-thumb|--range-background-progress|--range-thumbWidth|--menu-gap-row|--menu-gap-column|--slides-sizeMaskImage|--pageShell-asideShadow-sizeMaskImage|--slides-arrowSize|--slides-arrowsSpace|--selectBox-chips-item-removeIcon|--pagination-justify|--alert-iconSize|--badge-iconSize|--checkbox-iconSize|--listbox-list-option-iconSize|--navSmart-iconSize|--select-chevronSize|--select-chevronInset|--navSmart-itemHeight|--navSmart-itemMinWidth|--navSmart-edgeHomeIndicator|--navSmart-edgePWA|--checkbox-borderStyleWidth|--radio-borderStyleWidth|--toggle-borderStyleWidth|--card-horizontal-borderRadius-item|--card-borderRadius-item|--card-horizontal-content-grow|--card-horizontal-img-grow|--card-horizontal-img-minHeight|--label-left|--checkboxRadio-labelColor|--boxed-(background|color|padding|size))([^a-zA-Z-]|$)' .

# 15 focus() mixin. Hit: delete it (the ring is already there), or @include focusRing() inside a :focus-visible rule
grep -rn '@include focus\b\|@include focus(' .

# 16 the pgs() API. Hit: pgs(el).add("x['flag']") -> pgs(el).add("x").option("x").add("flag");
# .option.contains/remove/add/toggle(flag) -> .option("component").contains/...; .state("s") -> .state.add("s");
# an array or a "a b" string -> one argument each
grep -rnE "pgs\([^)]*\)\.(add|remove|toggle|contains)\([^)]*\[|\.option\.(add|remove|toggle|contains|querySelector|closest)|\.state\(" --include=*.js --include=*.ts --include=*.php .

# 17 old names removed. Hit: labelTabNoGap -> labelTab, heightMaxAuto -> heightMaxNone; in the toast / notification
# JSON message -> description, duration -> timeout, title-close -> closeTitle
grep -rnE "labelTabNoGap|heightMaxAuto|title-close|[\"']message[\"']|[\"']duration[\"']" .

# 18 btnCurrent removed. Hit: delete it (aria-current="page" / aria-selected="true" draw the look). Also look for a
# button with one of those attributes that should not look current
grep -rn "btnCurrent" .

# 19 input() mixin renamed. Hit: @include input() -> @include controlBox()
grep -rn '@include input\b' .

# 20 chip and chips removed. Hit: pgs="chips" -> pgs="flex['row']"; on the labels 'btnTwoState' ... chip -> 'btnChip'
# (and a selector on [pgs~="chips"] needs a class of its own)
grep -rnE "pgs(=\\\\?[\"']|\\()[^\"']*\\bchips?\\b|\\] chips?\\b|pgs~=.?chips?\\b" .

# 21 the dialog of a modal says modal-dialog. Hit: <dialog> -> <dialog pgs="modal-dialog">, or add modal-dialog to its pgs
grep -rnE '<dialog\b' . | grep -v 'modal-dialog'

# 22 the select of a selectBox says select. Hit: a <select> without pgs="select" right inside a selectBox
grep -rn -A3 'selectBox' . | grep '<select' | grep -v 'pgs="select'

# 23 the field of a search says search-input. Hit: an input of type search that still says input
grep -rnE -B1 -A1 'type="search"' . | grep -E 'pgs="input"'

# 24 steps without JavaScript. Hit: markup of the old structure (a wrapper of the content, a numbered circle, a
# line) or a call of the API: drop the wrapper and the number, keep steps-step-circle only for an icon
grep -rnE 'steps-step-content|steps-step-line([^-]|$)|_steps-step|pgs\.steps|PGS_steps|steps-step-circle"?>[[:space:]]*([0-9]|<\?)' .

# 25 menuShort and menuIconOnlyCurrent removed. Hit: delete the option
grep -rnE 'menuShort|menuIconOnlyCurrent' .

# 26 menu without JavaScript. Hit: a toggle written by hand or a call of the API: delete them. Then check every
# menu whose items have submenus (a WordPress menu with children, a nested ul): they are hidden now; write a
# dropdown or an accordion on the item where it should open and close
grep -rnE 'menu-submenuButton|pgs\.menu|PGS_menu' .
grep -rnE "menu(Horizontal|Vertical)|pgs=[^ ]?.menu[\"' ]" .

# 27 btnReverse and --button-paddingInline-short removed. Hit: delete them
grep -rnE "btnReverse|button-paddingInline-short" .

# 28 essential/, page/ and features/. Hit: the new path (components/_button|_icon -> essential/, layout/_header|_navSmart|_footer|_pageShell -> page/, base/_darkmode|_svg -> features/)
grep -rnE "scss/components/_?(button|icon)|scss/layout/_?(header|navSmart|footer|pageShell)|javascript/layout/|scss/base/_?darkmode|javascript/base/|docs/components/(button|icon)|docs/layout/(header|navSmart|footer|pageShell)|docs/base/(darkmode|svg)" --include=*.scss --include=*.js --include=*.php --include=*.md .

# 29 the fixed -light / -dark variants removed. Hit: --color-*-soft / -strong, or the color-mix written in the project
grep -rnE -- "--color-(primary|secondary|tertiary|quaternary)-(light|dark)\b|(bg|txt)(Primary|Secondary|Tertiary|Quaternary)(Light|Dark)\b" .

# 30 svgChangeColor removed. Hit: delete the token (the svg feature in mypgs.config.json is the switch)
grep -rn 'svgChangeColor' .

# 54 summary removed. Hit: an accordion, or line-clamp in the project; the key in mypgs.config.json: delete it
grep -rnE "pgs\.summary|PGS_summary|summary-(content|button)|summaryShow(More|Less)|--summary-" .
grep -rn '"summary"' --include=mypgs.config.json .

# steps. Hit: add steps['stepsLastHighlight'] to keep the highlighted last circle
grep -rnE 'pgs(=\\?["'"'"']|\()[^"'"'"']*\bsteps\b' .


# accordion. Hit: add accordion['accOpenBox'] (or on accordionContainer) to keep the open box
grep -rnE 'pgs(=\\?["'"'"']|\()[^"'"'"']*\baccordion(Container)?\b' .
```
