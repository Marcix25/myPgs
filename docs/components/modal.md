<!-- Automatically generated from reference/html/components/modal.html. Edit reference/html/components/modal.html and run npm run docs:generate again. -->

# Modal

A native dialog driven by the library. The dialog is moved out of its wrapper on initialization — to the body by default, or into the container named by modalContainerID or modalContainerPGS — so a modal written inside a header or a card is never clipped by it; dialogTopLevel keeps it in place and opens it with showModal(), on the browser's top layer. Options are authored on the wrapper — modal-dialog stays bare, like every other generated child token, and the module copies each option it finds onto _dialog, a second generated token on the dialog element itself that exists to carry them. A close button is generated when neither element holds one, and focus moves to the content header on open, or to the dialog itself when there is no header, instead of the first focusable descendant the dialog spec would otherwise pick. Position and size options are placed by CSS alone, so a script that owns a modal can swap them while the dialog is closed. Opening and closing raise pgs:modal:open and pgs:modal:close, both bubbling, with detail.modal and detail.dialog always naming the wrapper and the dialog, and detail.element the element the event was raised on. pgs:modal:close is raised once the dialog has actually closed, whatever closed it — the close button, the backdrop, Escape, a drag, the browser's back button or a plain dialog.close() — and pgs:modal:open when the module opens it. A listener hears each of them once wherever it sits: the event goes out on the dialog and bubbles up from there, which already passes through the wrapper when dialogTopLevel keeps the dialog inside it; a dialog moved elsewhere is not under the wrapper, so the wrapper gets an event of its own, held back from the ancestors the two share, and a listener on the wrapper, one on the dialog, and one on the body or document each hear it once. Escape closes the modal whether or not dialogTopLevel is set (a dialog opened without showModal() gets no Escape from the browser, so the module reads the key itself, unless something already used it). Opening one modal closes the other modals of the library, and only those: a dialog that is not one of them stays as it is. A modal written inside another one's dialog opens over it and leaves it open: closing the inner one leaves the outer one, closing the outer one closes the inner one with it, and Escape closes the one opened last. A modal-button that is a link does not follow its href. A press that starts inside the panel and ends on the backdrop (selecting text) does not close the dialog, only a press that also started on the backdrop does. The click of the modal-button, of the close button and of the backdrop is not stopped: other listeners, on the button or on document, still hear it. Before it opens, a modal-button that sits inside a focusable ancestor (a li with tabindex=-1 in a slide), which Safari focuses on a click instead of the button, takes the focus itself, so the native close puts it back on the button and not on that ancestor. A close whose animation is cancelled halfway (the dialog hidden by a breakpoint) is finished instead of leaving the modal stuck open. With dialogHistory the open adds a history entry and the close takes its address back instead of adding another, so Back after a close leaves the page. The tabindex the module adds to the focus target is removed by destroy(); a tabindex the author wrote stays and keeps its focus ring. While a modal is open the page under it does not scroll: the html with htmlBase takes overflow: hidden, and the width of the scrollbar it loses as padding-right (--_modal-scrollbarWidth, measured when the first modal opens), so the page does not move and the backdrop covers the whole screen. A wrapper with no dialog inside it is left alone, with a warning in the console.

## PGS

- `modal`: identifies the wrapper the module initializes, and the element the instance is stored against; write every option here.
- `modal-dialog`: the panel of the modal, written inside its wrapper as <dialog pgs="modal-dialog">: the module finds it by this token, never by its tag. It must be a <dialog> (showModal(), the top layer, Escape): written on another element, a div for example, it stays hidden until the module replaces it with a <dialog> carrying the same attributes and children, and warns in the console. Its radius is --modal-borderRadius-inner (the radius of what is inside, --borderRadius-details) plus --modal-dialog-content-padding: change either and the corners stay concentric (--modal-borderRadius fixes it). The other variables: --modal-backdrop (--backdrop), --modal-offset (--gap-paragraphs, the room over and under the panel, and beside it with dialogLeft and dialogRight), --modal-paddingInline (--page-padding, the room beside it), --modal-background, --modal-color, --modal-maxWidth (--page-width) and --modal-dialog-content-padding (--padding-elements). Set them on :root for every modal of the project, or in a class on the dialog, and the ones of the panel on its modal-dialog-content too; an option reads the ones that carry its name instead of the plain ones.
- `modal-button`: the control that opens the dialog; without one the modal only opens through its API.
- `modal-dialog-content`: the panel drawn inside the dialog, and the element every position and width option sizes. The room beside it is --modal-paddingInline (--modal-offset with dialogLeft and dialogRight); on a phone it is --modal-paddingInline-mobile, 0 by default, so the panel is as wide as the screen.
- `modal-dialog-content-header`: the fixed heading area at the top of the panel; it is also what takes focus when the dialog opens.
- `modal-dialog-content-scroll`: the part of the panel that scrolls, leaving the header and the footer still. Its scrollbar runs along the right edge of the panel; when it is the last part of the panel the text scrolls down to the bottom edge, over a footer it is cut by the footer's border.
- `modal-dialog-content-footer`: the actions of the panel, a Cancel and a confirm for example, under the part that scrolls: a row on the right, with --modal-dialog-content-footer-gap between the buttons, that wraps on a narrow screen, with a border above it like the one under the header. It stays in view only next to a modal-dialog-content-scroll, which is what gives up the room; without one the whole dialog scrolls and the footer is at the bottom of the panel. A modal-close written in it closes the modal and does not take the place of the generated close button.
- `modal-close`: write one yourself, bare like this, anywhere inside the wrapper or the dialog to place the close button yourself; the module leaves it alone and never generates a second one. Every modal-close of the modal closes it, so there can be more than one: a cross in the header and a Cancel in the footer. One written in the modal-dialog-content-footer does not count as the close button, and the cross is still generated; a modal-close of another modal written inside the dialog closes only that one. Written on the modal-button itself, it makes that button a toggle: it opens the dialog when closed and closes it when open, the way a hamburger that turns into a cross does, and no close button is generated in the dialog.

## PGS generated by JavaScript

- `_dialog`: added alongside modal-dialog to carry whichever options were authored on the wrapper; never write it by hand.
- `_modal-close`: appended to the content header, or to the dialog itself when there is no header, when no modal-close was written by hand outside the footer.

## PGS Options (component brackets)

- `dialogBottom`: aligns the dialog content to the bottom of the viewport, instead of the top.
- `dialogCenter`: centers the dialog content both horizontally and vertically. Without it the content sits at the top and is centered only horizontally; it replaces that default on both axes, so it is not combined with dialogLeft, dialogRight, dialogTop or dialogBottom.
- `dialogDisableBackdropClose`: keeps a click on the backdrop from closing the dialog, so it only closes through its own controls or its API.
- `dialogDragClose`: on a touch screen, dragging the panel down follows the finger and fades the backdrop, the way PhotoSwipe pulls a photo away; let go past 15% of the screen height, or with a quick flick, and it carries on down and the dialog closes, otherwise it springs back. A drag only starts where nothing would scroll instead: outside form fields, and with the panel and the dialog scrolled to their top.
- `dialogFull`: lets the panel take the whole width of the dialog (the viewport less the page padding, the whole viewport on a phone, --modal-full-maxWidth), instead of the page width it is capped at by default.
- `dialogLeft`: aligns the dialog content to the left edge of the viewport, instead of the horizontal center.
- `dialogMedium`: narrows the panel to half the page width (--modal-medium-maxWidth), instead of the page width it is capped at by default; where the screen is narrower it takes the whole width.
- `dialogSmall`: narrows the panel to a third of the page width (--modal-small-maxWidth), instead of the page width it is capped at by default; where the screen is narrower it takes the whole width.
- `dialogRight`: aligns the dialog content to the right edge of the viewport, instead of the horizontal center.
- `dialogTop`: aligns the dialog content to the top of the viewport. This is already the default height, so it only changes anything when it replaces dialogBottom or dialogCenter, as a script that swaps position options does.
- `dialogTopLevel`: leaves the dialog inside its wrapper and opens it with showModal(), on the browser's top layer above everything else, instead of moving it into a container and opening it with show().
- `modalSheet`: makes the modal a bottom sheet, the way a phone shows one: the panel sits at the bottom of the screen with only its top corners round and a grip above it, comes in from the bottom and is pulled down to close, and it covers the floating navSmart bar and the header, the way a sheet of the system covers the tab bar. It has the width of dialogSmall, centered (a third of the page, and the whole screen where the screen is narrower); dialogMedium makes it wider and dialogFull makes it as wide as the screen. It is modal (it sets dialogTopLevel: showModal(), a backdrop and the top layer, so a scroller around the button, a slide for one, never clips it), and it sets dialogBottom, dialogDragClose, dialogSmall and dialogAnimationBottom itself, so none of them is written next to it. What the author writes next to it is kept: dialogMedium or dialogFull instead of dialogSmall, another dialogAnimation* instead of dialogAnimationBottom, and modalContainerID or modalContainerPGS instead of dialogTopLevel (the dialog is then moved into that container, as for any modal, and sits above navSmart and the header by z-index). dialogDisableBackdropClose and dialogHistory work as on any modal. Not supported next to it: dialogLeft, dialogRight, dialogTop and dialogCenter, which move the panel away from the bottom edge. Its bottom corners stay square and its content is padded clear of a phone's home indicator.
- `dialogAnimationZoom`: grows the panel out of the modal-button that opened it and shrinks it back into the button on close, with the backdrop fading alongside; the animation lives in the stylesheet, tuned by --modal-animation-timing and --modal-animation-easing and turned off under prefers-reduced-motion, while the module only measures the button and the panel; it is skipped when there is no visible button to zoom from.
- `dialogAnimationLeft`: slides the panel in from the left edge of the screen and back out to it on close, with the backdrop fading alongside; timing, curve and reduced motion as dialogAnimationZoom. Use one dialogAnimation* option at a time.
- `dialogAnimationRight`: slides the panel in from the right edge of the screen and back out to it on close, like dialogAnimationLeft.
- `dialogAnimationTop`: slides the panel down from the top edge of the screen and back up on close, like dialogAnimationLeft.
- `dialogAnimationBottom`: slides the panel up from the bottom edge of the screen and back down on close, like dialogAnimationLeft.
- `dialogHistory`: writes ?modal=<id of the opening button> into the URL while the dialog is open, and opens or closes it again on back and forward. It needs a modal-button with an id.

## PGS Data

- `modalContainerID`: moves the dialog into the element with this id instead of the body, with the syntax modalContainerID[myContainer] — the id is written without the #.
- `modalContainerPGS`: moves the dialog into the first element carrying this pgs token instead of the body, with the syntax modalContainerPGS[header].

## PGS States

- `animationIn`: set on the dialog while a dialogAnimation* option brings the panel in, and removed when it has finished.
- `animationOut`: set on the dialog while a dialogAnimation* option takes the panel back out; the dialog really closes when it has finished.
- `dragging`: set on the dialog while dialogDragClose follows a finger pulling the panel down.
- `dragClose`: set on the dialog while dialogDragClose carries a released panel off the bottom of the screen; the dialog really closes when it has finished.

## JavaScript API

- `pgs.modal.init(root)`: initializes matching elements within the specified root, the root itself included.
- `pgs.modal.api(element)`: returns the instance associated with the specified initialized element. Besides its methods, the instance carries element: the modal wrapper; button: the modal-button of this modal (never one of a modal written inside its dialog), or null when it opens only through the API; dialog: the dialog element, wherever it has been moved; closeButton: the generated cross, or the first modal-close written outside the footer.
- `instance.open()`: opens the dialog, and does nothing when it is already open.
- `instance.close()`: closes the dialog.
- `instance.toggle()`: opens the dialog, or closes it when it is already open.
- `instance.refresh()`: destroys the instance and builds it again from the markup, re-reading the dialog and the options, and returns the new instance.
- `instance.destroy()`: removes every listener, observer and pending timer of the instance and releases it, leaving the generated markup where it is; pgs.modal.init(root) builds the instance again. An open dialog is closed first, with the modals written inside it, and pgs:modal:close is dispatched; a dialog moved out of a wrapper that is no longer in the page is removed with it.
- `instance.isOpen()`: returns true while the dialog is open.

## Related elements

### PGS

- `modal-container-pgs-demo`: demo-only target token for the modalContainerPGS example; write your own token on your own real target instead.
- `button`: draws the buttons that open the modals and the actions of the footer; see Button.

### PGS Options (component brackets)

- `btnStrong`: applies stronger emphasis to the save action.

### Other

- `icon`: draws the cross inside the generated close button; see Icon for the whole set.
- `icon-close`: the glyph in that button.

## CSS Variables

- `--modal-animation-easing`
- `--modal-animation-timing`
- `--modal-backdrop`
- `--modal-background`
- `--modal-borderRadius`
- `--modal-borderRadius-inner`
- `--modal-color`
- `--modal-dialog-content-footer-gap`
- `--modal-dialog-content-padding`
- `--modal-full-maxWidth`
- `--modal-maxWidth`
- `--modal-medium-maxWidth`
- `--modal-offset`
- `--modal-paddingInline`
- `--modal-paddingInline-mobile`
- `--modal-small-maxWidth`

## Output

Complete HTML markup and usage example for Modal, a modal with every part of the panel (header, scroll and footer), and the options.
## Modal

### Standard modal

Basic modal dialog, at the top of the page and centered horizontally, which is where it sits without any option; the close button is added automatically when missing.

```html
<div pgs="modal">
    <button pgs="modal-button button" type="button">
        Open modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Example modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content. The close button is added automatically when missing.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Header, scroll and footer

Every part of the panel: modal-dialog-content-header on top, modal-dialog-content-scroll in the middle and modal-dialog-content-footer with the actions under it, always in view, while the text scrolls between the two. Cancel is a modal-close and closes the modal, and the cross is still generated in the header; Save is left to the page.

```html
<div pgs="modal">
    <button pgs="modal-button button" type="button">
        Header, scroll and footer
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Terms of service</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Maecenas sed diam eget risus varius blandit sit amet non magna.</p>
                <p>Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Curabitur blandit tempus porttitor.</p>
                <p>Donec sed odio dui. Etiam porta sem malesuada magna mollis euismod. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh.</p>
                <p>Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Sed posuere consectetur est at lobortis. Maecenas faucibus mollis interdum.</p>
            </div>

            <div pgs="modal-dialog-content-footer">
                <button pgs="button modal-close" type="button">Cancel</button>
                <button pgs="button['btnStrong']" type="button">Accept</button>
            </div>
        </div>
    </dialog>
</div>
```

## Modal Position

### Right-aligned modal

Dialog content against the right edge of the viewport, using pgs=&quot;modal['dialogRight']&quot;; it stays at the top, the default height.

```html
<div pgs="modal['dialogRight']">
    <button pgs="modal-button button" type="button">
        Open modal right
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Side modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogRight']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Left-aligned modal

Dialog content against the left edge of the viewport, using pgs=&quot;modal['dialogLeft']&quot;; it stays at the top, the default height.

```html
<div pgs="modal['dialogLeft']">
    <button pgs="modal-button button" type="button">
        Open modal left
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Left-side modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogLeft']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Top-aligned modal

Dialog content at the top of the viewport, centered horizontally, using pgs=&quot;modal['dialogTop']&quot;. This is the default height, so the example looks like the standard modal.

```html
<div pgs="modal['dialogTop']">
    <button pgs="modal-button button" type="button">
        Open modal top
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Top modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogTop']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Bottom-aligned modal

Dialog content at the bottom of the viewport, centered horizontally, using pgs=&quot;modal['dialogBottom']&quot;.

```html
<div pgs="modal['dialogBottom']">
    <button pgs="modal-button button" type="button">
        Open modal bottom
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Bottom modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogBottom']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Centered modal

Dialog content in the middle of the viewport, on both axes, using pgs=&quot;modal['dialogCenter']&quot;.

```html
<div pgs="modal['dialogCenter']">
    <button pgs="modal-button button" type="button">
        Open modal centered
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Centered modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogCenter']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Modal Size

### Small modal

Dialog width of a third of the page, using pgs=&quot;modal['dialogSmall']&quot;, for short confirmations rather than full content.

```html
<div pgs="modal['dialogSmall']">
    <button pgs="modal-button button" type="button">
        Open small modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Small modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogSmall']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Medium modal

Dialog width of half the page, using pgs=&quot;modal['dialogMedium']&quot;, between the small and full-width sizes.

```html
<div pgs="modal['dialogMedium']">
    <button pgs="modal-button button" type="button">
        Open medium modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Medium modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogMedium']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Full-width modal

Dialog content expanded to the full viewport width using pgs=&quot;modal['dialogFull']&quot;, instead of capping it at the page width.

```html
<div pgs="modal['dialogFull']">
    <button pgs="modal-button button" type="button">
        Open full-width modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Full-width modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogFull']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Modal Animation

### Zoom from the button

The panel grows out of the button that opened it and shrinks back into it on close, using pgs=&quot;modal['dialogAnimationZoom']&quot;; it combines with every position and size option.

```html
<div pgs="modal['dialogAnimationZoom']">
    <button pgs="modal-button button" type="button">
        Open zoom modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Zoom modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogAnimationZoom']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Slide from left

The panel slides in from the left edge of the screen and goes back there on close, using pgs=&quot;modal['dialogAnimationLeft']&quot;.

```html
<div pgs="modal['dialogAnimationLeft']">
    <button pgs="modal-button button" type="button">
        Open modal from left
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Modal from left</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogAnimationLeft']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Slide from right

The panel slides in from the right edge of the screen and goes back there on close, using pgs=&quot;modal['dialogAnimationRight']&quot;.

```html
<div pgs="modal['dialogAnimationRight']">
    <button pgs="modal-button button" type="button">
        Open modal from right
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Modal from right</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogAnimationRight']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Slide from top

The panel slides in from the top edge of the screen and goes back there on close, using pgs=&quot;modal['dialogAnimationTop']&quot;.

```html
<div pgs="modal['dialogAnimationTop']">
    <button pgs="modal-button button" type="button">
        Open modal from top
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Modal from top</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogAnimationTop']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Slide from bottom

The panel slides in from the bottom edge of the screen and goes back there on close, using pgs=&quot;modal['dialogAnimationBottom']&quot;.

```html
<div pgs="modal['dialogAnimationBottom']">
    <button pgs="modal-button button" type="button">
        Open modal from bottom
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Modal from bottom</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogAnimationBottom']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Modal Gesture

### Drag down to close

On a touch screen, pull the panel down to close it, using pgs=&quot;modal['dialogDragClose']&quot;: it follows the finger, the backdrop fades, and a short drag springs back. For a bottom sheet that is pulled down, modalSheet sets it together with the position, the size and the animation.

```html
<div pgs="modal['dialogDragClose']">
    <button pgs="modal-button button" type="button">
        Open drag-to-close modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Drag me down</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogDragClose']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Modal sheet

### Bottom sheet

A bottom sheet in one option, using pgs=&quot;modal['modalSheet']&quot;: at the bottom of the screen, the width of dialogSmall and centered, round at the top, from the bottom and pulled down to close.

```html
<div pgs="modal['modalSheet']">
    <button pgs="modal-button button" type="button">
        Open sheet
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Sheet</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['modalSheet']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Bottom sheet, full width

The size chosen by the author is kept, using pgs=&quot;modal['modalSheet' 'dialogFull']&quot;: the sheet is as wide as the screen. With dialogMedium it keeps that max-width, centered at the bottom; on a narrow screen every size fills it.

```html
<div pgs="modal['modalSheet' 'dialogFull']">
    <button pgs="modal-button button" type="button">
        Open full-width sheet
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Full-width sheet</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['modalSheet' 'dialogFull']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Modal container by an HTML ID

### Container by id

The dialog is moved into the element with this id instead of the body, using pgs-data=&quot;modalContainerID[modal-container]&quot;; the id is written without the #. A modal written inside a header or a card is then never clipped by it.

```html
<div pgs="modal" pgs-data="modalContainerID[modal-container]">
    <button pgs="modal-button button" type="button">
        Open container ID
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Moved by id</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs-data="modalContainerID[modal-container]"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

## Other Modal

### Container by a pgs token

The dialog is moved into the first element carrying this pgs token instead of the body, using pgs-data=&quot;modalContainerPGS[modal-container-pgs-demo]&quot;.

```html
<div pgs="modal" pgs-data="modalContainerPGS[modal-container-pgs-demo]">
    <button pgs="modal-button button" type="button">
        Open modal moved by token
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Moved modal</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs-data="modalContainerPGS[modal-container-pgs-demo]"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Modal with history

The dialog pushes a browser history entry when it opens, using pgs=&quot;modal['dialogHistory']&quot;, so the back button closes it. It needs a modal-button with an id.

```html
<div pgs="modal['dialogHistory']">
    <button pgs="modal-button button" id="modal-history-demo" type="button">
        Open modal with history
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Modal with history</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogHistory']"</code>.</p>
            </div>
        </div>
    </dialog>
</div>
```

### Top-level confirmation

A confirmation with cancel and save actions in the footer, using pgs=&quot;modal['dialogTopLevel']&quot;: the dialog stays in its wrapper and opens on the browser's top layer, above everything else. btnStrong marks the primary action.

```html
<div pgs="modal['dialogTopLevel']">
    <button pgs="modal-button button" type="button">
        Confirmation
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Save changes?</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>You have unsaved changes. Confirm to apply them or cancel to return to the page.</p>
            </div>

            <div pgs="modal-dialog-content-footer">
                <button pgs="button modal-close" type="button">Cancel</button>
                <button pgs="button['btnStrong']" type="button">Save changes</button>
            </div>
        </div>
    </dialog>
</div>
```

### Backdrop click does not close

A click on the backdrop leaves the dialog open, using pgs=&quot;modal['dialogDisableBackdropClose']&quot;: it closes only through its own controls or its API, so an accidental click outside it does not lose what is inside.

```html
<div pgs="modal['dialogDisableBackdropClose']">
    <button pgs="modal-button button" type="button">
        Open modal
    </button>

    <dialog pgs="modal-dialog">
        <div pgs="modal-dialog-content">
            <div pgs="modal-dialog-content-header">
                <h3>Only the close button</h3>
            </div>

            <div pgs="modal-dialog-content-scroll">
                <p>Modal content with <code>pgs="modal['dialogDisableBackdropClose']"</code>: click outside it, it stays open.</p>
            </div>
        </div>
    </dialog>
</div>
```
