<!-- Automatically generated from reference/html/components/buttonGroup.html. Edit reference/html/components/buttonGroup.html and run npm run docs:generate again. -->

# Button group

A set of buttons on a background of its own, with padding, rounded corners and a hairline between them: a toolbar, a segmented choice, the separate buttons of darkmodeButtons, the list of a menu. It is only a look, with no JavaScript: the meaning comes from the markup, so give the group role="group" and an aria-label, and mark the chosen button with aria-pressed="true": it takes the checked colors of a two-state button (--button-*-twoState). Switching aria-pressed is up to your script; darkmodeButtons does it for the theme. The two lines that touch a button that is pressed, current, hovered or focused with the keyboard fade out, so its background is not cut by a hairline. On a list (the ul of a menu or of a navSmart bar) its items are the li, each holding its link, with no bullets and no margin of the list: write btgVertical on the list of a vertical menu, whose items the menu already stacks, so the lines are horizontal, and btgFill to make the list as wide as the menu. Tune it with --buttonGroup-background (--color-box), --buttonGroup-padding (half of --padding-details, also how far the lines stop from the edges), --buttonGroup-gap (half of --gap-details, with the line in its middle), --buttonGroup-borderWidth (0px, no border) and --buttonGroup-borderColor (--border-color) for a border round the group, --buttonGroup-borderRadius-inner (the radius its buttons really have: half their height, never more than --borderRadius-elements; set it when they have another, as btnText), --buttonGroup-borderRadius (that radius plus the padding and the border, so the corners stay concentric) and --buttonGroup-timing (400ms ease-out, how long a line takes to fade). An option reads the variables that carry its name instead of the plain ones: --buttonGroup-joined-background (transparent), --buttonGroup-joined-padding and --buttonGroup-joined-gap (0px) and --buttonGroup-joined-borderRadius-inner (--borderRadius-elements) for btgJoined, --buttonGroup-navSmart-borderRadius (999px) for btgForNavSmart, --buttonGroup-border-borderWidth (--border-width) for btgBorder. Set them all on :root for every group of the project, or in a class for one.

## PGS

- `buttonGroup`: the group. Its children are the items: buttons, elements that hold one as a direct child, or inputs with inputForButtonGroup. A row by default, as wide as its buttons and never wider than its container; keep it on one row. A button with aria-pressed="true" takes the checked colors of a two-state button by itself, in a group or not (see Button).

## PGS Options (component brackets)

- `btgVertical`: stacks the buttons in a column, all as wide as the widest, their icon and label at the start as in a list, with horizontal lines between them. The room between them is --buttonGroup-vertical-gap, twice the one of a row (--buttonGroup-gap), so a finger does not hit the next one.
- `btgFill`: the group takes the whole width of its container and the buttons share it in equal parts.
- `btgForNavSmart`: as round as the pill of a navSmart bar, whatever the height of its items; write it on the group of every pill of the bar, with btnForNavSmart on its buttons.
- `btgNotLines`: no hairline between the items, the gap alone parts them.
- `btgBorder`: a border round the group, as wide and as colored as every other border (--border-width, --border-color); the buttons inside lose its width from their height, so the group stays as tall as a control.
- `btgJoined`: the buttons side by side with no room between them or around them: no padding, no gap and no background of the group. Each button keeps its own look (write them without btnForButtonGroup), squared where it meets the next, with the line between them; in a column (btgVertical) the same from top to bottom. For a button with two actions, a link and the arrow of its dropdown: the item is the button, or holds it as a direct child, as the dropdown around the arrow does.

## Related elements

### PGS

- `button`: draws each button of the group.
- `input`: an input of the form, as an item of the group in the example with an input; see Form.
- `menu`: the navigation whose ul can be a button group; see Menu.
- `darkmodeButtons`: the separate buttons of the theme, which the group can hold; see Darkmode.
- `darkmodeButtons-system`: the button that follows the theme of the operating system; see Darkmode.
- `darkmodeButtons-light`: the button of the light theme; see Darkmode.
- `darkmodeButtons-dark`: the button of the dark theme; see Darkmode.
- `dropdown`: the arrow of the joined example opens one; see Dropdown.
- `dropdown-button`: the arrow that opens it.
- `dropdown-content`: its panel, a vertical group itself.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `inputForButtonGroup`: an input flag: drops the box of the input and fits its height to the group; see Form.
- `btnForButtonGroup`: a button flag for the items of a group: transparent, and as much shorter as the group is padded, so the group is as tall as a button; see Button.
- `btnIconOnly`: shapes a button as an icon-only square; see Button.
- `btnPrimary`: the look of the two buttons of the joined example; see Button.
- `icon-chevronDown`: the glyph of that arrow.
- `icon-minus`: a quantity glyph, from the myIcons pack the demo loads.
- `icon-plus`: a quantity glyph, from the myIcons pack the demo loads.
- `icon-alignLeft`: a toolbar glyph, from the myIcons pack the demo loads.
- `icon-alignCenter`: a toolbar glyph, from the myIcons pack the demo loads.
- `icon-alignRight`: a toolbar glyph, from the myIcons pack the demo loads.
- `icon-list`: a view glyph, from the myIcons pack the demo loads.
- `icon-grid`: a view glyph, from the myIcons pack the demo loads.
- `icon-monitor`: the glyph of the system theme, from the myIcons pack the demo loads.
- `icon-sun`: the glyph of the light theme.
- `icon-moon`: the glyph of the dark theme.

## CSS Variables

- `--buttonGroup-background`
- `--buttonGroup-border-borderWidth`
- `--buttonGroup-borderColor`
- `--buttonGroup-borderRadius`
- `--buttonGroup-borderRadius-inner`
- `--buttonGroup-borderWidth`
- `--buttonGroup-gap`
- `--buttonGroup-joined-background`
- `--buttonGroup-joined-borderRadius-inner`
- `--buttonGroup-joined-gap`
- `--buttonGroup-joined-padding`
- `--buttonGroup-navSmart-borderRadius`
- `--buttonGroup-padding`
- `--buttonGroup-timing`
- `--buttonGroup-vertical-gap`

## Output

HTML examples of button groups.
## Examples

### Base

A row of buttons on the background of the group. btnForButtonGroup on each button lets that background show through and takes the padding of the group off the button, so the group is as tall as a button next to it; the button marked aria-pressed=&quot;true&quot; is the chosen one: it takes the checked colors, and the lines next to it fade out. Switching aria-pressed on click is up to your script.

```html
<div pgs="buttonGroup" role="group" aria-label="Period">
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="false">Day</button>
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="true">Week</button>
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="false">Month</button>
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="false">Year</button>
</div>
```

### Icon-only toolbar

Icon-only buttons make a toolbar. Each one needs its own aria-label.

```html
<div pgs="buttonGroup" role="group" aria-label="Text alignment">
    <button pgs="button['btnIconOnly' 'btnForButtonGroup']" type="button" aria-label="Align left"><i pgs="icon['icon-alignLeft']" aria-hidden="true"></i></button>
    <button pgs="button['btnIconOnly' 'btnForButtonGroup']" type="button" aria-label="Align center"><i pgs="icon['icon-alignCenter']" aria-hidden="true"></i></button>
    <button pgs="button['btnIconOnly' 'btnForButtonGroup']" type="button" aria-label="Align right"><i pgs="icon['icon-alignRight']" aria-hidden="true"></i></button>
</div>
```

### With an input

An input can be an item of the group too: inputForButtonGroup drops its box and its height fits the group, as btnForButtonGroup does for a button. An input has no pseudo-elements, so the item before it draws the line between them; write the input as it is, with no wrapper.

```html
<div pgs="buttonGroup" role="group" aria-label="Quantity">
    <button pgs="button['btnForButtonGroup' 'btnIconOnly']" type="button" aria-label="Less"><i pgs="icon['icon-minus']" aria-hidden="true"></i></button>
    <input pgs="input['inputForButtonGroup']" type="number" name="quantity" value="1" aria-label="Quantity">
    <button pgs="button['btnForButtonGroup' 'btnIconOnly']" type="button" aria-label="More"><i pgs="icon['icon-plus']" aria-hidden="true"></i></button>
</div>
```

### Vertical (btgVertical)

btgVertical stacks the buttons in a column, all as wide as the widest, their icon and label at the start as in a list, with horizontal lines between them.

```html
<div pgs="buttonGroup['btgVertical']" role="group" aria-label="View">
    <button pgs="button['btnForButtonGroup']" type="button"><i pgs="icon['icon-list']" aria-hidden="true"></i>List</button>
    <button pgs="button['btnForButtonGroup']" type="button"><i pgs="icon['icon-grid']" aria-hidden="true"></i>Grid</button>
</div>
```

### Full width (btgFill)

btgFill makes the group as wide as its container, and the buttons share that width in equal parts.

```html
<div pgs="buttonGroup['btgFill']" role="group" aria-label="View">
    <button pgs="button['btnForButtonGroup']" type="button"><i pgs="icon['icon-list']" aria-hidden="true"></i>List</button>
    <button pgs="button['btnForButtonGroup']" type="button"><i pgs="icon['icon-grid']" aria-hidden="true"></i>Grid</button>
</div>
```

### Without lines (btgNotLines)

btgNotLines leaves out the hairlines between the items: the gap alone parts them.

```html
<div pgs="buttonGroup['btgNotLines']" role="group" aria-label="View">
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="true">Day</button>
    <button pgs="button['btnForButtonGroup']" type="button">Week</button>
    <button pgs="button['btnForButtonGroup']" type="button">Month</button>
</div>
```

### With a border (btgBorder)

btgBorder draws a border round the group, the width and color of every other border. The buttons with btnForButtonGroup take it off their height, so the group is still as tall as a button next to it.

```html
<div pgs="buttonGroup['btgBorder']" role="group" aria-label="Text alignment">
    <button pgs="button['btnForButtonGroup']" type="button" aria-pressed="true">Left</button>
    <button pgs="button['btnForButtonGroup']" type="button">Center</button>
    <button pgs="button['btnForButtonGroup']" type="button">Right</button>
</div>
```

### Joined (btgJoined)

No room between the buttons or around them: each keeps its own look, squared where it meets the next, with the line between them. A button with two actions: the link on the left, the arrow of its dropdown on the right.

```html
<div pgs="buttonGroup['btgJoined']" role="group" aria-label="Save">
    <a pgs="button['btnPrimary']" href="#">Save</a>
    <span pgs="dropdown">
        <button pgs="dropdown-button button['btnPrimary' 'btnIconOnly']" type="button" aria-label="More ways to save">
            <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
        </button>
        <nav pgs="dropdown-content buttonGroup['btgVertical']" aria-label="Save as">
            <a pgs="button['btnForButtonGroup']" href="#">Save as a copy</a>
            <a pgs="button['btnForButtonGroup']" href="#">Save as a template</a>
        </nav>
    </span>
</div>
```

### The list of a menu

buttonGroup on the ul of a menu: the items are the li, each with its link. The menu is vertical by default and stacks them; btgVertical draws the horizontal lines, btgFill makes the list as wide as the menu.

```html
<nav pgs="menu" aria-label="Account">
    <ul pgs="buttonGroup['btgVertical' 'btgFill']">
        <li><a pgs="button['btnForButtonGroup']" href="#" aria-current="page"><i pgs="icon['icon-list']" aria-hidden="true"></i><span>Orders</span></a></li>
        <li><a pgs="button['btnForButtonGroup']" href="#"><i pgs="icon['icon-grid']" aria-hidden="true"></i><span>Downloads</span></a></li>
        <li><a pgs="button['btnForButtonGroup']" href="#"><i pgs="icon['icon-monitor']" aria-hidden="true"></i><span>Account details</span></a></li>
    </ul>
</nav>
```

### A child page is open

aria-current=&quot;page&quot; belongs to the link of the open page alone. The item that leads to it, when the open page is one of its children, carries aria-current=&quot;true&quot;: the button takes the same current look and the group fades the lines next to it.

```html
<nav aria-label="Main">
    <ul pgs="buttonGroup">
        <li><a pgs="button['btnForButtonGroup']" href="#">Home</a></li>
        <li><a pgs="button['btnForButtonGroup']" href="#" aria-current="true">Services</a></li>
        <li><a pgs="button['btnForButtonGroup']" href="#">Contact</a></li>
    </ul>
</nav>
```

### Theme buttons

The separate buttons of darkmodeButtons in a group: the script marks the button of the current theme aria-pressed=&quot;true&quot;, and the group fades the lines next to it.

```html
<div pgs="darkmodeButtons buttonGroup" role="group" aria-label="Theme">
    <button pgs="button['btnForButtonGroup'] darkmodeButtons-system" type="button"><i pgs="icon['icon-monitor']" aria-hidden="true"></i>System</button>
    <button pgs="button['btnForButtonGroup'] darkmodeButtons-light" type="button"><i pgs="icon['icon-sun']" aria-hidden="true"></i>Light</button>
    <button pgs="button['btnForButtonGroup'] darkmodeButtons-dark" type="button"><i pgs="icon['icon-moon']" aria-hidden="true"></i>Dark</button>
</div>
```
