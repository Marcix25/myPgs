<!-- Automatically generated from reference/html/components/dropdown.html. Edit reference/html/components/dropdown.html and run npm run docs:generate again. -->

# Dropdown

Popup component that connects a control to content positioned relative to its trigger and handles opening, closing, outside clicks, and Escape. The content is position: absolute inside the dropdown, as the suggestions of a search: it scrolls with the page with no script and goes under a fixed header as the rest of the page does, and an ancestor with overflow hidden or auto clips it. It is as wide as its content (--dropdown-inlineSize), up to a third of the page (--dropdown-maxInlineSize); taller than --dropdown-maxBlockSize (75dvh) it scrolls inside itself; open, its display is --dropdown-display (block). Set the variables on :root for every dropdown of the project, or in a class on one dropdown or on its dropdown-content; an option reads the ones that carry its name instead of the plain ones (--dropdown-small-inlineSize and --dropdown-small-maxInlineSize, the same with medium and full, and --dropdown-tooltip-*). It is behaviour only: the dropdown-content is placed, shown and hidden, and draws nothing of its own. Its look is what is written on it, a box, a card or a buttonGroup on the same element, or drpTooltip, the one complete look of the dropdown: a small panel with a border, a background and an arrow pointing back at the trigger. A dropdown written inside the content of another opens as a submenu, with no option: beside that panel, on the side dropdownPosition asks for (right unless it asks for left) or on the other when that side has no room, its first row level with the row of the dropdown, moved up when it runs off the bottom of the screen; while it is open the panel around it stops scrolling (overflow visible), so it is not clipped; when neither side has room, as on a phone, it opens in place, in the flow under its trigger inside the panel around it (state inPlace), and that panel is placed again for its new size. A drpTooltip does not: it opens around its own trigger wherever it sits.

## PGS

- `dropdown`: identifies the container initialized by the dropdown module.
- `dropdown-button`: identifies the control that opens or closes the content.
- `dropdown-content`: identifies the panel positioned relative to the control. It has to be a direct child of the dropdown.

## PGS Options (component brackets)

- `drpTooltip`: a small panel, complete, never capped in height (its arrow sticks out of it, so it does not scroll): the paragraph padding (--dropdown-tooltip-padding, 1.5rem), a radius worked out as box does (--dropdown-tooltip-borderRadius-inner, the radius of what is inside, plus the padding; --dropdown-tooltip-borderRadius for a fixed one), a border (--dropdown-tooltip-borderWidth, --dropdown-tooltip-borderColor), a background and a text color (--dropdown-tooltip-background, --dropdown-tooltip-color), and an arrow (--dropdown-tooltip-arrow-size) that points back at the trigger on whichever side the content was placed, following it even when the screen pushes the content off-center.
- `drpSmall`: a fixed width of a third of the page (--dropdown-small-inlineSize, --page-width / 3), as dialogSmall on a modal: the most the default takes, which is as wide as the content up to that, kept whatever the content is; on a narrower screen it takes the screen, 8px clear of each side. For a short form or a filter, which should not change width with its text.
- `drpMedium`: a fixed width of half the page (--dropdown-medium-inlineSize, --page-width / 2), as dialogMedium on a modal; on a narrower screen it takes the screen, 8px clear of each side. For a panel with text or two columns.
- `drpFull`: a fixed width of the whole page (--dropdown-full-inlineSize, --page-width), as dialogFull on a modal; on a narrower screen it takes the screen, 8px clear of each side. For a mega menu.
- `drpHover`: opens the dropdown when the pointer enters its trigger (for a submenu inside another dropdown, its whole row: the dropdown itself) and closes it after the pointer leaves; a click of the pointer does nothing, so it does not close what the hover just opened, and keyboard activation (Enter, Space) still toggles it.

## PGS Data

- `dropdownPosition`: configures the root as dropdownPosition[side alignment]; side accepts top, right, bottom, or left, while compatible alignment values are top, right, bottom, left, or center. The default is bottom center. Left or right, the content goes to the other side when it runs off the screen, and it is kept from going past the top of the screen. Above, it goes below when it does not fit on the screen and below has more room; below it stays where asked, the page growing to make room for it.

## PGS States

- `open`: indicates that the dropdown is open and its content is visible.
- `sideTop`: written by the module on the dropdown-content when it places the content above its trigger; the arrow of drpTooltip reads it to point back at the trigger. Never write it yourself.
- `sideRight`: written on the dropdown-content in the same way, when the content is placed to the right of its trigger.
- `sideBottom`: written on the dropdown-content in the same way, when the content is placed below its trigger, which is also where every dropdown falls back to.
- `sideLeft`: written on the dropdown-content in the same way, when the content is placed to the left of its trigger.
- `inPlace`: written on the dropdown-content of a submenu, a dropdown inside the content of another, that has no room on either side: it sits in the flow under its trigger, with no position and no tooltip look of its own, for what holds it to draw. Never write it yourself.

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
- `box`: written on the dropdown-content, draws the panel of the first example; see Card.
- `background`: the background of that box, which is see-through on its own and floats over the page here.
- `buttonGroup`: written on the dropdown-content, draws a panel of links; see Button group.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `btnForButtonGroup`: a button flag for the links of a panel drawn as a buttonGroup; see Button.
- `bgBox`: the opaque box color, for that background.
- `btgVertical`: stacks the links of that panel with horizontal hairlines; see Button group.
- `icon-chevronDown`: the glyph that says this button opens something.

## CSS Variables

- `--dropdown-display`
- `--dropdown-full-inlineSize`
- `--dropdown-full-maxInlineSize`
- `--dropdown-inlineSize`
- `--dropdown-maxBlockSize`
- `--dropdown-maxInlineSize`
- `--dropdown-medium-inlineSize`
- `--dropdown-medium-maxInlineSize`
- `--dropdown-small-inlineSize`
- `--dropdown-small-maxInlineSize`
- `--dropdown-tooltip-arrow-size`
- `--dropdown-tooltip-background`
- `--dropdown-tooltip-border`
- `--dropdown-tooltip-borderColor`
- `--dropdown-tooltip-borderRadius`
- `--dropdown-tooltip-borderRadius-inner`
- `--dropdown-tooltip-borderWidth`
- `--dropdown-tooltip-color`
- `--dropdown-tooltip-padding`

## Output

The dropdown drawn by a box written on its content, a submenu, one example for each option, then every placement dropdownPosition supports.

## Example

### Dropdown

The dropdown with no option: below its trigger and centered on it. It draws nothing of its own: the panel here is a box written on the dropdown-content, with the opaque box background, since it floats over the page.

```html
<span pgs="dropdown">
    <button pgs="dropdown-button button" type="button">
        Dropdown
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content box">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
    </div>
</span>
```

### Submenu

A dropdown written inside the panel of another opens beside that panel, as a submenu, with no option: on the right, on the left when the right has no room, in place inside the panel when neither side has. Both panels are a buttonGroup written on the dropdown-content.

```html
<span pgs="dropdown">
    <button pgs="dropdown-button button" type="button">
        Submenu
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <nav pgs="dropdown-content buttonGroup['btgVertical']" aria-label="Pages">
        <a pgs="button['btnForButtonGroup']" href="#">About us</a>
        <div pgs="dropdown">
            <button pgs="dropdown-button button['btnForButtonGroup']" type="button">Projects</button>

            <nav pgs="dropdown-content buttonGroup['btgVertical']" aria-label="Projects">
                <a pgs="button['btnForButtonGroup']" href="#">First project</a>
                <a pgs="button['btnForButtonGroup']" href="#">Second project</a>
            </nav>
        </div>
        <a pgs="button['btnForButtonGroup']" href="#">Contact</a>
    </nav>
</span>
```

## Options

### Tooltip (drpTooltip)

The one complete look of the dropdown: a small panel with a border, a background and an arrow that points back at the trigger, on whichever side the panel is placed.

```html
<span pgs="dropdown['drpTooltip']">
    <button pgs="dropdown-button button" type="button">
        Tooltip
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        A short help text.
    </div>
</span>
```

### Small (drpSmall)

A fixed width of a third of the page, the most the default takes, kept however short the content is; on a narrower screen the panel takes the screen.

```html
<span pgs="dropdown['drpSmall']">
    <button pgs="dropdown-button button" type="button">
        Small
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>
    <div pgs="dropdown-content box background['bgBox']">
        Lorem ipsum dolor sit amet.
    </div>
</span>
```

### Medium (drpMedium)

A fixed width of half the page; on a narrower screen the panel takes the screen.

```html
<span pgs="dropdown['drpMedium']">
    <button pgs="dropdown-button button" type="button">
        Medium
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content box background['bgBox']">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </div>
</span>
```

### Full (drpFull)

A fixed width of the whole page, for a mega menu; on a narrower screen the panel takes the screen.

```html
<span pgs="dropdown['drpFull']">
    <button pgs="dropdown-button button" type="button">
        Full
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content box background['bgBox']">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </div>
</span>
```

### Hover (drpHover)

Opens when the pointer enters the trigger and closes after it leaves; the keyboard still toggles it with Enter and Space. Here with drpTooltip.

```html
<span pgs="dropdown['drpTooltip' 'drpHover']">
    <button pgs="dropdown-button button" type="button">
        Hover
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </div>
</span>
```

## Position

### Bottom center

The default: below the trigger, centered on it. dropdownPosition sets the side and the alignment, as in the examples that follow, drawn with drpTooltip so the arrow shows the side.

```html
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[bottom center]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[top left]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[top center]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[top right]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[bottom left]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[bottom right]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[left center]">
    <button pgs="dropdown-button button" type="button">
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
<span pgs="dropdown['drpTooltip']" pgs-data="dropdownPosition[right center]">
    <button pgs="dropdown-button button" type="button">
        Right center
        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
    </button>

    <div pgs="dropdown-content">
        right center content
    </div>
</span>
```
