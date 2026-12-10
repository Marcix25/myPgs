<!-- Automatically generated from reference/html/components/button.html. Edit reference/html/components/button.html and run npm run docs:generate again. -->

# Button

Button and action-link variants with sizes, emphasis, and icon-text composition defined by the design system. Its size is two settings, as for every control: the height is --button-minHeight, --control-height by default (4.8rem), the height every control shares, so the size of its own label does not change it and changing --control-height resizes buttons and inputs together; --button-padding is the room on the sides (twice it, one and a half beside an icon) and the gap (half of it), and changes nothing of the height. A smaller button takes the small step, --control-height-details (btnMini, 3.6rem). The block padding (--button-paddingBlock, half of --button-padding) is only the least room round a label that wraps onto more lines.

## PGS

- `button`: identifies the standard button, which can also be used on anchor elements, and on a `<label>` wrapping its own checkbox or radio to make a two-state control. A button reads its state from its ARIA, with no option: any aria-current but false (page, step, location, true...) or aria-selected="true" takes the current look (--button-*-current), and aria-pressed="true", a toggle button that is on, the checked colors of a two-state button (--button-*-twoState). The attribute that marks it for assistive technology draws it too.

## PGS Options (component brackets)

- `btnForButtonGroup`: for a button inside a buttonGroup: transparent like btnTransparent, so the background of the group shows through, and its height less the padding and the border of the group on both sides (--buttonGroup-padding, --buttonGroup-borderWidth; never below 0), and its least block padding less the same, so the group with its buttons is as tall as a button outside it. An icon-only button stays square. Outside a group only the transparency is left.
- `btnForHeader`: for a button in a header: a long label breaks instead of overflowing. It keeps the border of the button: add btnTransparent or btnText for a button with none.
- `btnReverse`: for a button whose icon is written after the label: moves the short padding to the right side, next to the icon. It does not reorder anything, so the icon has to be written last in the markup.
- `btnIconBoth`: for an icon on each side of the label, a glyph before it and a chevron after it for example: the short padding on both sides, instead of on the side of the one icon.
- `btnStrong`: applies the variant with stronger visual emphasis.
- `btnIconOnly`: identifies a compact button composed primarily of an icon: a square as wide as the button is tall, or as the icon and its padding when the button has no height of its own (--button-minHeight: 0px).
- `btnMini`: applies the smallest size variant: --control-height-details tall (3.6rem by default) with --button-padding 0.9rem; the buttons of an alert are the same size, and btnMini with btnChip makes a small chip.
- `btnVertical`: stacks the content vertically, the icon above the label, with the same padding on every side.
- `btnTwoState`: for a label marked as a button that wraps its own checkbox or radio: hides the input, which still carries the semantics and the keyboard, and draws the checked state with --button-background-twoState, --button-color-twoState, --button-borderColor-twoState and --button-shadow-twoState. Without it the input stays visible and nothing changes when it is checked.
- `btnChip`: a two-state button (it includes btnTwoState) that shows its choice as a chip: its icon pale until the pointer is over it or it is checked, and, with no icon of its own, a mark once it is checked, a crossed circle for a checkbox and a dot for a radio. The size is the button's: write btnMini for a small chip. A group of chips is a row, flex['row'] on the fieldset or the div that holds them.
- `btnForNavSmart`: sizes the button as an item of the floating navSmart bar: icon above the label, no background, pill-shaped, and the current look for the page you are on (aria-current) or the panel that is open (aria-expanded). Next to btnIconOnly it drops the label's minimum width and becomes a square as wide as the bar is tall.
- `btnTransparent`: drops the background and the border at rest, so only the label shows; on hover it fills like any other button. Unlike btnText it leaves the other states alone, so the same button still fills in when it carries btnStrong or aria-current.
- `btnText`: text only: no border, no radius, no shadow and a transparent background in every state, so it never fills in on hover, aria-current or checked. Only the label color changes: --clickable-onlyText-color at rest, --hover-onlyText-color on hover, --current-onlyText-color when it is current (aria-current="page" or aria-selected="true") and --twoState-onlyText-color when checked (with btnTwoState). It has no padding on the sides (--button-paddingInline: 0px), so the button is exactly as wide as the label.
- `btnNotHover`: the button does not answer the pointer, so it keeps its look on hover; a button that is a container for something else, such as a search form or a step dot, takes it.
- `btnPrimary`: applies the primary color palette.
- `btnSecondary`: replaces the primary button accent with the secondary color palette.
- `btnTertiary`: replaces the primary button accent with the tertiary color palette.
- `btnQuaternary`: replaces the primary button accent with the quaternary color palette.
- `btnPaddingEqual`: sets the same padding on every side instead of the wider left/right default: the sides take --button-padding (not twice it), about the room left above and below the text at the height of the button, so the label keeps the same distance from every edge.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket. It lays out a group of chips as a row.
- `form`: wraps the checked example and the chips, so the control is shown where a form actually puts it.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.
- `legend`: the heading of a group of chips; see Form.

### PGS Options (component brackets)

- `row`: lays the three two-state buttons of the checked example side by side.
- `wrap`: lets that row break instead of overflowing.
- `gapParagraphs`: spaces the three two-state buttons of the checked example.
- `icon-arrowRight`: the glyph that points forward, from the myIcons pack the demo loads: it is not one of the glyphs mypgs carries.
- `icon-chevronDown`: the glyph after the label of the button with an icon on each side.
- `column`: stacks the examples of chips.
- `gapElements`: spaces the examples of chips.
- `icon-star`: the neutral stand-in glyph, used where the example needs an icon but not a particular one.

## CSS Variables

- `--button-background`
- `--button-background-current`
- `--button-background-hover`
- `--button-background-twoState`
- `--button-borderColor`
- `--button-borderColor-current`
- `--button-borderColor-hover`
- `--button-borderColor-twoState`
- `--button-borderRadius`
- `--button-borderStyle`
- `--button-borderWidth`
- `--button-color`
- `--button-color-current`
- `--button-color-hover`
- `--button-color-twoState`
- `--button-fontSize`
- `--button-gap`
- `--button-height`
- `--button-minHeight`
- `--button-padding`
- `--button-paddingBlock`
- `--button-paddingInline`
- `--button-paddingInline-short`
- `--button-shadow`
- `--button-shadow-current`
- `--button-shadow-hover`
- `--button-shadow-twoState`

## Output

HTML collection of the main button variants, including the two-state control and the chips.
## Examples

### Link button

Anchor element styled as a standard button, combining an icon with text.

```html
<a pgs="button" href="#">
    <i pgs="icon['icon-star']"></i>
    About
</a>
```

### Disabled

A disabled button is dimmed, shows the not-allowed cursor and does not react to hover.

```html
<button pgs="button" type="button" disabled>
    Disabled
</button>
```

### Reversed order

The icon is written after the label, and btnReverse moves the short padding to that side.

```html
<button pgs="button['btnReverse']" type="button">
    Next
    <i pgs="icon['icon-arrowRight']" aria-hidden="true"></i>
</button>
```

### Icon on each side

A glyph before the label and a chevron after it, with the short padding on both sides using btnIconBoth.

```html
<button pgs="button['btnIconBoth']" type="button">
    <i pgs="icon['icon-star']" aria-hidden="true"></i>
    Change customer
    <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
</button>
```

### Strong emphasis

Applies the higher-emphasis strong variant.

```html
<button pgs="button['btnStrong']" type="button">
    Submit
</button>
```

### Icon only

Compact icon-only button using btnIconOnly.

```html
<button pgs="button['btnIconOnly']" type="button" aria-label="Settings">
    <i pgs="icon['icon-star']" aria-hidden="true"></i>
</button>
```

### Mini size

Smallest button size using btnMini.

```html
<button pgs="button['btnMini']" type="button">
    Mini
</button>
```

### Vertical

Stacks the icon above the label using btnVertical, with the same padding on every side.

```html
<button pgs="button['btnVertical']" type="button">
    <i pgs="icon['icon-star']"></i>
    Vertical
</button>
```

### Transparent

Only the label shows at rest and it fills like any other button on hover; strong and aria-current still fill in.

```html
<button pgs="button['btnTransparent']" type="button">
    Read more
</button>
```

### Current

A button takes the look of the current one, the --button-*-current color, background, border and shadow, as soon as it carries aria-current=&quot;page&quot; (a link) or aria-selected=&quot;true&quot; (a tab). No option: the attribute that tells assistive technology it is the current one draws it too.

```html
<a pgs="button" href="/" aria-current="page">Current page</a>
<a pgs="button" href="/other">Another page</a>
```

### Text only

Only the label, with no background, border or side padding in any state: its color follows --clickable-onlyText-color at rest and --hover-onlyText-color on hover.

```html
<button pgs="button['btnText']" type="button">
    Text only
</button>
```

### Without hover

btnNotHover keeps the button still while the pointer is over it.

```html
<button pgs="button['btnNotHover']" type="button">
    No hover
</button>
```

### Equal padding

Sets the same padding on every side using btnPaddingEqual, instead of the wider left/right default.

```html
<button pgs="button['btnPaddingEqual']" type="button">
    Equal
</button>
```

### Primary color

Strong button using the primary color palette.

```html
<button pgs="button['btnPrimary']" type="button">
    Primary
</button>
```

### Secondary color

Strong button using the secondary color palette.

```html
<button pgs="button['btnSecondary']" type="button">
    Secondary
</button>
```

### Tertiary color

Strong button using the tertiary color palette.

```html
<button pgs="button['btnTertiary']" type="button">
    Tertiary
</button>
```

### Quaternary color

Strong button using the quaternary color palette.

```html
<button pgs="button['btnQuaternary']" type="button">
    Quaternary
</button>
```

### Checked

A label marked as a button wrapping its own checkbox or radio: the input carries the semantics and the keyboard behavior, the button draws the state. Retune the checked look with --button-background-twoState, --button-color-twoState and --button-borderColor-twoState (or, for every button at once, --twoState-background, --twoState-color and --twoState-borderColor).

```html
<label pgs="button['btnTwoState']">
    <input type="checkbox" name="favorite" value="yes">
    <i pgs="icon['icon-star']"></i>
    Add to favorites
</label>
<label pgs="button['btnTwoState']">
    <input type="radio" name="plan" value="monthly" checked>
    Monthly
</label>
<label pgs="button['btnTwoState']">
    <input type="radio" name="plan" value="yearly">
    Yearly
</label>
```

### Chips

btnChip on a label that wraps its checkbox or radio: a two-state button whose icon stays pale until it is hovered or checked, and which shows a mark once it is checked when it has no icon of its own (a crossed circle for a checkbox, a dot for a radio). btnMini makes it small, flex['row'] lays a group out.

```html
<div pgs="flex['row']" role="group" aria-label="Chip actions">
    <label pgs="button['btnMini' 'btnChip']">
        <input type="checkbox" name="like" value="basic">
        <i pgs="icon['icon-star']"></i>
        Like
    </label>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="checkbox" name="share" value="basic">
        <i pgs="icon['icon-star']"></i>
        Share
    </label>
</div>

<fieldset pgs="flex['row']">
    <legend pgs="legend">Chips checkbox</legend>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="checkbox" name="colors" value="red" checked>
        Red
    </label>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="checkbox" name="colors" value="blue">
        Blue
    </label>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="checkbox" name="colors" value="green">
        Green
    </label>
</fieldset>

<fieldset pgs="flex['row']">
    <legend pgs="legend">Chips radio</legend>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="radio" name="characters" value="Crow" checked>
        Crow
    </label>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="radio" name="characters" value="Dove">
        Dove
    </label>
    <label pgs="button['btnMini' 'btnChip']">
        <input type="radio" name="characters" value="Dragon">
        Dragon
    </label>
</fieldset>
```
