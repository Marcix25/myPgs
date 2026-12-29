<!-- Automatically generated from reference/html/page/navSmart.html. Edit reference/html/page/navSmart.html and run npm run docs:generate again. -->

# NavSmart

A floating navigation bar pinned to the bottom of the screen, made of floating pills: the way a phone's tab bar looks. Every navSmart-element is one pill, and the pills sit side by side, so a group of links and a lone button (a profile, a search) read as separate shapes. The pill only floats: round, with a soft shadow over the page (--navSmart-boxShadow). Its surface is a buttonGroup with btgForNavSmart written in the markup, so it looks like a group of buttons in the header: on the ul of a list of links, where it also draws the gap and the hairlines between the items, hidden beside the highlighted one, or on the pill itself when it holds a lone button; btgForNavSmart makes the group as round as the pill. Only the shape of the items and the label under the icon are the bar's. It needs no other token, and every item inside it is a button of the button component with three options: btnForButtonGroup (transparent on the group), btnIconTop (the icon above the label) and btnForNavSmart (the size of an item of the bar: a small label, the icon at --navSmart-icon-size, at least --navSmart-item-height tall, pill-shaped); a link of a nav list, or a button written straight in the pill. An item shows its icon above its label, at least --navSmart-item-minWidth wide (wider when its label is): btnForNavSmart reads it. The item the page is on, marked with aria-current="page", or the one whose panel is open, kept in step by modal-button through aria-expanded, is highlighted as a smaller pill inside the bigger one. The bar spans the width only to center its pills: the empty space on either side lets the clicks through to the page. --navSmart-gap spaces the pills and --navSmart-edge keeps the bar from the edges of the screen. Every variable is on :root, at the top of the file of the part, so a project sets it in its own :root, or in a class for one element or for what holds it.

## PGS

- `navSmart`: identifies the bar, pinned to the bottom of the viewport and centered; it is a header element, so write it on header.
- `navSmart-element`: identifies one pill: it lays its items out side by side, round and with a soft shadow. Write it as many times as the bar needs pills; the surface is the buttonGroup in it or on it.

## PGS States

- `installedApp`: set by pgs.navSmart on a bar when the site runs as an installed app (added to the Home Screen), where the bar keeps --navSmart-edge-pwa from the edges of the screen instead of the page padding, to stay clear of the phone's home indicator. Safari on iOS reports it through navigator.standalone, not through the display-mode media query.

## JavaScript API

- `pgs.navSmart.init(root)`: measures the bars inside the specified root, or the root itself when it is one; runs automatically on page load and again via pgs.helper.init(root) for a bar added later. The bar pinned to the screen publishes --_navSmart-height, the whole distance from the bottom edge of the screen to the top of the bar (the pills plus the gap the bar keeps from the edge, and the safe area on a phone), and --_navSmart-heightScroll, kept equal to it (the header publishes the same pair). Both are 0 while the bar is hidden, for instance by a media query. A navSmart written as an example inside a page flows with it, takes no room at the bottom and never owns them. Padding the end of a page by either one keeps its last lines from sitting under the bar.
- `pgs.navSmart.api(element)`: the instance of one bar, with element, destroy() and refresh(). destroy() disconnects its observers and listeners, and the bar stops owning --_navSmart-height and --_navSmart-heightScroll even while it stays in the page: another pinned bar takes them over, or they go to 0px when none is left.

## Related elements

### PGS

- `buttonGroup`: the surface of a pill, as in the header: on the ul of a list of links (it draws the hairlines between them too) or on the navSmart-element itself around a lone button; see Button group.
- `button`: the component every item is.
- `modal`: wraps a pill's button and the dialog it opens. The dialog is moved out of the pill when the modal initializes, so nothing written on a pill (a filter, a transform) can become the box a fixed dialog is sized against.
- `modal-button`: the control of a pill that opens the dialog; it is highlighted while the dialog is open.
- `modal-dialog`: the dialog a pill opens; see Modal.
- `modal-dialog-content`: the panel drawn inside the dialog.
- `modal-dialog-content-header`: the fixed heading area of that panel.
- `modal-dialog-content-scroll`: the part of the panel that scrolls.
- `icon`: draws the glyph above each label; see Icon for the whole set.

### PGS Options (component brackets)

- `btgForNavSmart`: on every buttonGroup of the bar: the group as round as the pill, whatever the height of the items.
- `btnForButtonGroup`: on every item, as in any buttonGroup: transparent, so the surface of the group shows through, and the item whose panel is open (aria-expanded) takes the current look; see Button.
- `btnIconTop`: on every item: the icon above the label; see Button.
- `btnForNavSmart`: on every item: the size of an item of the bar, and only that (no height of the controls, a small label on one line, the icon at --navSmart-icon-size, at least --navSmart-item-minWidth wide and --navSmart-item-height tall, pill-shaped); belongs to the button component, the way btnForHeader is for the header.
- `btnIconOnly`: on an item, with only an icon it becomes a square as wide as the pill is tall; see Button.
- `dialogBottom`: opens the dialog against the bottom edge of the viewport, where the bar is.
- `icon-home`: the glyph of the first link.
- `icon-gear`: the glyph of the second link.
- `icon-circleInfo`: the glyph of the third link.
- `icon-user`: the glyph of the button that opens the dialog.
- `icon-magnifyingGlass`: the glyph of the icon-only item.

## CSS Variables

- `--navSmart-boxShadow`
- `--navSmart-edge`
- `--navSmart-edge-homeIndicator`
- `--navSmart-edge-pwa`
- `--navSmart-gap`
- `--navSmart-icon-size`
- `--navSmart-item-height`
- `--navSmart-item-minWidth`

## Output

A bar with one pill of three links, the current one highlighted, and a second pill holding a button that opens a dialog from the bottom.
## Examples

### Tab bar

A pill of links and a pill with one button, side by side. aria-current=&quot;page&quot; marks the link of the page you are on, and the button is highlighted while its dialog is open.

```html
<header pgs="navSmart">
    <div pgs="navSmart-element">
        <nav aria-label="Main menu">
            <ul pgs="buttonGroup['btgForNavSmart']">
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/" aria-current="page"><i pgs="icon['icon-home']" aria-hidden="true"></i> Home</a></li>
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/services"><i pgs="icon['icon-gear']" aria-hidden="true"></i> Services</a></li>
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/about"><i pgs="icon['icon-circleInfo']" aria-hidden="true"></i> About</a></li>
            </ul>
        </nav>
    </div>

    <div pgs="navSmart-element buttonGroup['btgForNavSmart']">
        <div pgs="modal['dialogBottom']">
            <button pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart'] modal-button" type="button" aria-label="Open profile">
                <i pgs="icon['icon-user']" aria-hidden="true"></i>
                Profile
            </button>

            <dialog pgs="modal-dialog">
                <div pgs="modal-dialog-content">
                    <div pgs="modal-dialog-content-header">
                        <h3>Profile</h3>
                    </div>

                    <div pgs="modal-dialog-content-scroll">
                        <p>Anything fits here: the dialog is a normal modal, opened from the bottom where the bar is.</p>
                    </div>
                </div>
            </dialog>
        </div>
    </div>
</header>
```

### Icon only

An item with no label takes no minimum width: add btnIconOnly to the item and it becomes a square as wide as the pill is tall. Give it an aria-label, since the text is what named it.

```html
<header pgs="navSmart">
    <div pgs="navSmart-element">
        <nav aria-label="Main menu">
            <ul pgs="buttonGroup['btgForNavSmart']">
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/" aria-current="page"><i pgs="icon['icon-home']" aria-hidden="true"></i> Home</a></li>
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/services"><i pgs="icon['icon-gear']" aria-hidden="true"></i> Services</a></li>
                <li><a pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart']" href="/about"><i pgs="icon['icon-circleInfo']" aria-hidden="true"></i> About</a></li>
            </ul>
        </nav>
    </div>

    <div pgs="navSmart-element buttonGroup['btgForNavSmart']">
        <button pgs="button['btnForButtonGroup' 'btnIconTop' 'btnForNavSmart' 'btnIconOnly']" type="button" aria-label="Search">
            <i pgs="icon['icon-magnifyingGlass']" aria-hidden="true"></i>
        </button>
    </div>
</header>
```
