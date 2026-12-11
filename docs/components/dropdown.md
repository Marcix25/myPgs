<!-- Automatically generated from reference/html/components/dropdown.html. Edit reference/html/components/dropdown.html and run npm run docs:generate again. -->

# Dropdown

Popup component that connects a control to content positioned relative to its trigger and handles opening, closing, outside clicks, and Escape. The panel is drawn as a box: --dropdown-padding is a paragraph and a detail (2.25rem), and its radius is --dropdown-borderRadius-inner (--borderRadius-paragraphs, the radius of what is inside) plus that padding, worked out on the panel, so a padding written on the dropdown-content counts too: change either and the corners stay concentric. Set --dropdown-borderRadius for a fixed radius instead.

## PGS

- `dropdown`: identifies the container initialized by the dropdown module.
- `dropdown-button`: identifies the control that opens or closes the content.
- `dropdown-content`: identifies the panel positioned relative to the control. It has to be a direct child of the dropdown.

## PGS Options (component brackets)

- `drpArrow`: draws a small arrow on the content, in its border and background colors (--dropdown-arrow-size). The arrow points back at the trigger on whichever side the content was placed, and follows it even when the viewport pushes the content off-center.
- `drpFit`: keeps the content on the screen. Below or above its trigger, it goes to the other side when it does not fit on its own and that side has more room, and still taller than the room it is capped to it and scrolls (state capped); on the left or the right it is also kept inside the screen from top to bottom. A content longer than its own --dropdown-maxBlockSize scrolls as well (state capped), arrow or not. Without it the content stays on the side dropdownPosition asks for, as it always did.
- `drpMenu`: for a panel that holds a menu of buttons: the detail padding (.75rem) and the radius of the buttons inside (--borderRadius-elements) as the inner radius, so the corner of the panel goes round theirs at the distance of the padding.
- `drpMini`: the paragraph padding (1.5rem) for a small panel, a tooltip or a short confirmation; the radius follows it, as boxMini and cardMini do.
- `drpCascade`: for a dropdown inside the content of another, as the submenu of a menu: the content opens beside the panel the dropdown sits in (beside its own row when it sits in none), its first row level with the row of the dropdown. It goes on the side dropdownPosition asks for (right unless it asks for left), on the other when that side has no room, and it is kept inside the screen from top to bottom, capped and scrolling when taller than the screen (state capped). When neither side has room, as on a phone, it opens in place instead: in the flow under its trigger, inside the panel around it, with no panel look of its own (state inPlace), and that panel is placed again for its new size.
- `drpHover`: opens the dropdown when the pointer enters its trigger (with drpCascade, its whole row: the dropdown itself) and closes it after the pointer leaves; a click of the pointer does nothing, so it does not close what the hover just opened, and keyboard activation (Enter, Space) still toggles it.

## PGS Data

- `dropdownPosition`: configures the root as dropdownPosition[side alignment]; side accepts top, right, bottom, or left, while compatible alignment values are top, right, bottom, left, or center. The default is bottom center. Left or right, the content goes to the other side when it runs off the screen; above or below it stays where asked, unless the dropdown has drpFit.

## PGS States

- `open`: indicates that the dropdown is open and its content is visible.
- `sideTop`: written by the module on the dropdown-content when it places the content above its trigger; drpArrow reads it to point the arrow back at the trigger. Never write it yourself.
- `sideRight`: written on the dropdown-content in the same way, when the content is placed to the right of its trigger.
- `sideBottom`: written on the dropdown-content in the same way, when the content is placed below its trigger, which is also where every dropdown falls back to.
- `sideLeft`: written on the dropdown-content in the same way, when the content is placed to the left of its trigger.
- `inPlace`: written on the dropdown-content of a drpCascade dropdown that has no room on either side: it sits in the flow under its trigger, with no position, border, background, padding or arrow of its own, for what holds it to draw. Never write it yourself.
- `capped`: written on the dropdown-content of a drpFit dropdown when it is taller than the room above or below its trigger: it is as tall as that room and scrolls, and drpArrow draws no arrow, since an arrow needs a content that does not clip.

## JavaScript API

- `pgs.dropdown.init(root)`: initializes unregistered dropdowns within the specified Document or Element, including the element itself when it is a dropdown. A dropdown without a dropdown-content as a direct child is skipped, with a warning in the console.
- `pgs.dropdown.api(element)`: returns the instance associated with an initialized dropdown root.
- `instance.open()`: opens the dropdown and closes any other open dropdowns.
- `instance.close()`: closes the current dropdown.
- `instance.toggle()`: toggles between the open and closed states.
- `instance.reposition()`: recalculates where the content sits, for when its size changed without reopening.
- `instance.refresh()`: destroys the instance and initializes this dropdown again from its current markup and state, which also recalculates the content position, then returns the new instance.
- `instance.destroy()`: releases the listeners of this dropdown and forgets its instance. The markup and the open state stay as they are, and pgs.dropdown.init() can enhance it again.
- `instance.isOpen()`: returns true when the dropdown is open.

## Related elements

### PGS

- `button`: applies standard styling to dropdown controls.
- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `btnTransparent`: a button flag: the links of the menu examples have no background until hovered or current.
- `column`: stacks the links of the menu examples.
- `gapDetails`: the detail gap between the links of the menu examples.
- `btnReverse`: a button flag: moves the short padding to the right, since the chevron of the example buttons is written after the label.
- `icon-chevronDown`: the glyph that says this button opens something.

## CSS Variables

- `--dropdown-arrow-size`
- `--dropdown-background`
- `--dropdown-border`
- `--dropdown-borderColor`
- `--dropdown-borderRadius`
- `--dropdown-borderRadius-inner`
- `--dropdown-borderWidth`
- `--dropdown-color`
- `--dropdown-display`
- `--dropdown-inlineSize`
- `--dropdown-maxBlockSize`
- `--dropdown-maxInlineSize`
- `--dropdown-padding`

## Output

The default dropdown, one example for each option, then every placement dropdownPosition supports.

## Example

### Dropdown

The dropdown with no option: below its trigger and centered on it, drawn as a box (a paragraph and a detail of padding, the radius of a paragraph plus the padding), so a text keeps clear of the round corners.

```html
<span pgs="dropdown">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Dropdown
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
    </div>
</span>
```

## Options

### Arrow (drpArrow)

An arrow that points the panel back at its trigger, on whichever side the panel is placed.

```html
<span pgs="dropdown['drpArrow']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Arrow
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
    </div>
</span>
```

### Kept on the screen (drpFit)

A panel taller than the room below its trigger goes above when there is more room there, and is capped to the room and scrolls when it is taller still. Scroll the page so the trigger sits low on the screen to see it.

```html
<span pgs="dropdown['drpFit']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Fit
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        <p>Paragraph 1: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 2: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 3: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 4: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 5: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 6: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 7: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 8: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 9: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 10: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 11: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Paragraph 12: lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
</span>
```

### Menu (drpMenu)

For a panel that holds a menu of buttons: the detail padding and the radius of the buttons, so the corners of the panel and of the buttons are concentric.

```html
<span pgs="dropdown['drpMenu']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Menu
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        <nav pgs="flex['column' 'gapDetails']" aria-label="Pages">
            <a pgs="button['btnTransparent']" href="#">About us</a>
            <a pgs="button['btnTransparent']" href="#" aria-current="page">Projects</a>
            <a pgs="button['btnTransparent']" href="#">Contact</a>
        </nav>
    </div>
</span>
```

### Small (drpMini)

The paragraph padding, for a small panel such as a tooltip: the radius follows the padding, as boxMini and cardMini do.

```html
<span pgs="dropdown['drpMini']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Small
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        A short help text.
    </div>
</span>
```

### Cascade (drpCascade)

A dropdown inside the panel of another opens beside that panel, as a submenu: on the right, on the left when the right has no room, in place inside the panel when neither side has.

```html
<span pgs="dropdown['drpMenu']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Cascade
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        <nav pgs="flex['column' 'gapDetails']" aria-label="Pages">
            <a pgs="button['btnTransparent']" href="#">About us</a>
            <div pgs="dropdown['drpCascade' 'drpMenu']">
                <button pgs="dropdown-button button['btnTransparent']" type="button">Projects</button>

                <div pgs="dropdown-content">
                    <nav pgs="flex['column' 'gapDetails']" aria-label="Projects">
                        <a pgs="button['btnTransparent']" href="#">First project</a>
                        <a pgs="button['btnTransparent']" href="#">Second project</a>
                    </nav>
                </div>
            </div>
            <a pgs="button['btnTransparent']" href="#">Contact</a>
        </nav>
    </div>
</span>
```

### Hover (drpHover)

Opens when the pointer enters the trigger and closes after it leaves; the keyboard still toggles it with Enter and Space.

```html
<span pgs="dropdown['drpHover']">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Hover
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
    </div>
</span>
```

## Position

### Bottom center

The default: below the trigger, centered on it. dropdownPosition sets the side and the alignment, as in the examples that follow.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[bottom center]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Bottom center
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        Content below, centered.
    </div>
</span>
```

### Top left

Dropdown content positioned above the trigger, aligned to the left.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[top left]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Top left
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        top left content
    </div>
</span>
```

### Top center

Dropdown content positioned above the trigger, centered.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[top center]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Top center
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        top center content
    </div>
</span>
```

### Top right

Dropdown content positioned above the trigger, aligned to the right.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[top right]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Top right
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        top right content
    </div>
</span>
```

### Bottom left

Dropdown content positioned below the trigger, aligned to the left.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[bottom left]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Bottom left
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        bottom left content
    </div>
</span>
```

### Bottom right

Dropdown content positioned below the trigger, aligned to the right.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[bottom right]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Bottom right
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        bottom right content
    </div>
</span>
```

### Left center

Dropdown content positioned to the left of the trigger, vertically centered.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[left center]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Left center
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        left center content
    </div>
</span>
```

### Right center

Dropdown content positioned to the right of the trigger, vertically centered.

```html
<span pgs="dropdown" pgs-data="dropdownPosition[right center]">
    <button pgs="dropdown-button button['btnReverse']" type="button">
        Right center
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        right center content
    </div>
</span>
```
