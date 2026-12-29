<!-- Automatically generated from reference/html/components/accordion.html. Edit reference/html/components/accordion.html and run npm run docs:generate again. -->

# Accordion

Expandable panels with synchronized visibility, ARIA attributes and keyboard activation: Enter and Space toggle the focused panel's button (there is no arrow-key movement between panels). An accordion on its own answers for itself: opening it leaves every other panel on the page alone. Wrap a set of them in an accordionContainer to get the one-at-a-time behavior, scoped to that group. When opening one closes a taller panel above it, the page scrolls with the change, so the button just clicked stays where it was on screen instead of the page jumping below it. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one accordion or for all the ones inside an element.

## PGS

- `accordionContainer`: groups the accordions inside it, so opening one closes the others of the same group. The group is the nearest container above each accordion, so a nested container keeps its own panels to itself. --accordionContainer-gap is the space between them, with the divider line in the middle. (Optional)
- `accordion`: identifies each expandable element initialized by the JavaScript module. The look reads --accordion-background, --accordion-icon and --accordion-timing; --accordion-padding is 2/3 of --accordion-borderRadius: worked out, set one to fix it. An accordion inside another one has --accordion-nested-paddingInline at its sides.
- `accordion-button`: identifies the control that opens or closes the associated panel.
- `accordion-content`: identifies the content panel managed through the hidden attribute.

## PGS Options (component brackets)

- `accAutoOpen`: written on an accordion, the module opens that panel by itself on load and leaves it open while the rest of its group is used, so opening a sibling does not take it down. That protection lasts until the reader works that panel themselves: the first time it is opened or closed by hand the module drops the token, and from there it is an ordinary panel of the group. It is the authored form of the open state: pgs-state belongs to the runtime, and the module writes it from here.
- `accMultiOpen`: written on an accordionContainer, it lifts the one-at-a-time rule for that group, so its panels can be open together. Without a container this is already the behavior, so the option only means something on the container.
- `accOpenBox`: an open accordion becomes a box, with the open background (--accordion-openBox-background) and rounded corners (--accordion-borderRadius), and the divider lines above and below it fade out, so the box is not cut by a line. Written on an accordion it applies to that one; written on an accordionContainer it applies to every accordion of the group. Without it an open accordion keeps the lines and has no background.
- `accPaddingInlineUnset`: drops the padding at the sides of an accordion, so its button, its panel and the divider line start and end where the text around it does, as inside a box or a column of its own; the padding above and below stays. Written on an accordion it applies to that one; written on an accordionContainer it applies to every accordion of the group. With accOpenBox the open box then has no inner space at the sides, so the two are meant for different places.

## PGS States

- `open`: indicates the accordion element that is currently open and visible. It styles only that accordion's own button and content, so an accordion nested inside an open panel keeps its own closed state.

## JavaScript API

- `pgs.accordion.init(root)`: initializes unregistered accordions within the specified Document or Element, including the element itself when it is an accordion. An accordion without a direct accordion-button and a direct accordion-content child is skipped, with a warning in the console.
- `pgs.accordion.api(element)`: returns the instance associated with an initialized accordion root.
- `instance.open()`: opens the panel and, inside an accordionContainer without accMultiOpen, closes the other panels of the same group.
- `instance.close()`: closes the current panel.
- `instance.toggle()`: toggles the panel between its open and closed states.
- `instance.refresh()`: destroys the instance and initializes this accordion again from its current markup and state, then returns the new instance.
- `instance.destroy()`: releases the listeners of this accordion and forgets its instance. The markup and the open state stay as they are, and pgs.accordion.init() can enhance it again.
- `instance.isOpen()`: returns true when the open state is active.

## CSS Variables

- `--accordion-background`
- `--accordion-borderRadius`
- `--accordion-icon`
- `--accordion-nested-paddingInline`
- `--accordion-openBox-background`
- `--accordion-padding`
- `--accordion-timing`

## Output

Four groups of accessible accordion items, each with its button and panel: the default divider lines, an open accordion as a box with accOpenBox, a group lined up with the text around it with accPaddingInlineUnset, and a last panel open on load with accAutoOpen.
## Examples

### Accordion

The default look: a divider line between the accordions, which stays when one is open.

```html
<ul pgs="accordionContainer">
    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Lorem ipsum dolor</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Sit amet consectetur</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Tempor incididunt</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
        </div>
    </li>
</ul>
```

### Open accordion as a box (accOpenBox)

accOpenBox on the container: the open accordion takes a background and rounded corners, and the lines next to it fade out.

```html
<ul pgs="accordionContainer['accOpenBox']">
    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Lorem ipsum dolor</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Sit amet consectetur</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Tempor incididunt</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
        </div>
    </li>
</ul>
```

### No padding at the sides (accPaddingInlineUnset)

accPaddingInlineUnset on the container: the buttons, the panels and the lines start and end where the paragraph above does, for an accordion inside a box or a column of text.

```html
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
<ul pgs="accordionContainer['accPaddingInlineUnset']">
    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Lorem ipsum dolor</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Sit amet consectetur</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
        </div>
    </li>
</ul>
```

### Open on load (accAutoOpen)

accAutoOpen on an accordion: it is open when the page loads and stays open while the others of the group are used, until the reader opens or closes it by hand.

```html
<ul pgs="accordionContainer">
    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Lorem ipsum dolor</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
    </li>

    <li pgs="accordion">
        <button pgs="accordion-button" type="button">
            <span>Sit amet consectetur</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
        </div>
    </li>

    <li pgs="accordion['accAutoOpen']">
        <button pgs="accordion-button" type="button">
            <span>Tempor incididunt (accAutoOpen)</span>
        </button>

        <div pgs="accordion-content" hidden>
            <p>This panel is already open when the page loads, and stays open while the other two are used.</p>
        </div>
    </li>
</ul>
```
