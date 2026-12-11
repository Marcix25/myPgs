<!-- Automatically generated from reference/html/components/menu.html. Edit reference/html/components/menu.html and run npm run docs:generate again. -->

# Menu

A list of links drawn by the stylesheet alone, with no JavaScript: a row (menuHorizontal) or a column (menuVertical, the default), with recursively nested submenus. A submenu is a ul written in the item, after its link: the menu is layout only and always shows it, under the link, set in with a line on its side, in a horizontal menu as in a vertical one, so nothing is hidden without JavaScript or from a finger. Opening and closing come from the components written in the markup, as the examples show: a dropdown on the item for a panel (drpCascade for a submenu beside it), a dropdown holding a grid for a mega menu, an accordion for a list that unfolds.

## PGS

- `menu`: the root of the menu, usually a <nav> with an aria-label; it holds the ul list of the menu, each li a link and, if it has one, the ul of its submenu.

## PGS Options (component brackets)

- `menuHorizontal`: lays the first level out as a row, each link as wide as its text; the submenus under their item, in a column. An item with a submenu is taller than the others: the row keeps them all to the top.
- `menuVertical`: the counterpart of menuHorizontal, on the same footing: every level stacked in a column, each link as wide as the menu, every submenu under its item. It is also the default: a menu without menuHorizontal is vertical.

## Related elements

### PGS

- `dropdown`: written on an item, opens its submenu in a panel; see Dropdown.
- `dropdown-button`: the toggle of that item, after its link (or the whole item, a button with its label, when it has no page of its own).
- `dropdown-content`: the submenu of that item, or the panel of a mega menu.
- `grid`: lays the columns of a mega menu out inside the panel; see Grid.
- `accordion`: written on an item, unfolds its submenu under it; see Accordion.
- `accordion-button`: the label of that item, which unfolds it.
- `accordion-content`: the submenu of that item.
- `accordionContainer`: written on the list, keeps one item unfolded at a time.
- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `button`: styles a menu link, now that the menu no longer does it itself.
- `buttonGroup`: written on the ul, puts the list on a background of its own with a hairline between the items; see Button group.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `drpArrow`: the arrow of the panel, pointing back at the toggle; see Dropdown.
- `drpFit`: keeps the panel on the screen; see Dropdown.
- `drpMenu`: the padding and the radius of a dropdown for a panel of buttons; see Dropdown.
- `drpCascade`: a dropdown inside the panel of another opens beside it, as a submenu; see Dropdown.
- `column-2`: the two columns of the mega menu of the example.
- `btnMini`: the compact size of the toggle of a dropdown item; see Button.
- `btnIconOnly`: shapes that toggle as an icon-only button; see Button.
- `btnText`: leaves only the icon of that toggle, with no background or border; see Button.
- `btnReverse`: moves the short padding to the right, for the chevron written after the label of the mega menu toggle; see Button.
- `icon-chevronDown`: the chevron of the toggles.
- `btnForButtonGroup`: a button flag for the items of a group: transparent, and as much shorter as the group is padded, so the group is as tall as a button; see Button.
- `btnTransparent`: the appearance a navigation link takes, whatever the menu's direction; see Button for the whole set of variants.
- `row`: lays the top-level list out as a row, so a long menu can be measured against the space it has.
- `wrap`: lets that row break onto a second line instead of overflowing.
- `btgVertical`: the horizontal hairlines of the list of a vertical menu; see Button group.
- `btgFill`: makes the list as wide as the menu; see Button group.
- `icon-circle`: a plain disc, standing in for a section icon.
- `icon-circleInfo`: the information mark.
- `icon-sliders`: the sliders glyph, standing in for a section icon.

## CSS Variables

- `--menu-columnGap`
- `--menu-rowGap`

## Output

Horizontal and vertical menu examples, including recursively nested submenus.
## Examples

### Menu

The menu with no option: vertical, with recursively nested submenus, shown under their item. menuVertical writes the same layout explicitly.

```html
<nav pgs="menu" aria-label="Vertical menu">
    <ul>
        <li>
            <a pgs="button['btnTransparent']" href="/" aria-current="page">
                <i pgs="icon['icon-circle']" aria-hidden="true"></i>
                <span>Home</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/services">
                <i pgs="icon['icon-sliders']" aria-hidden="true"></i>
                <span>Services</span>
            </a>
            <ul>
                <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                <li><a pgs="button['btnTransparent']" href="/services/two">Second service</a></li>
            </ul>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>about</span>
            </a>
            <ul>
                <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                <li>
                    <a pgs="button['btnTransparent']" href="/services/two">Second service</a>
                    <ul>
                        <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                        <li><a pgs="button['btnTransparent']" href="/services/two">Second service</a></li>
                    </ul>
                </li>
            </ul>
        </li>
    </ul>
</nav>
```

### Horizontal menu

Top-level navigation arranged horizontally. A submenu is shown under its item, in a column, and the row keeps its items to the top. To open it in a panel, see the dropdown below.

```html
<nav pgs="menu['menuHorizontal']" aria-label="Horizontal menu">
    <ul pgs="flex['row' 'wrap']">
        <li>
            <a pgs="button['btnTransparent']" href="/" aria-current="page">
                <i pgs="icon['icon-circle']" aria-hidden="true"></i>
                <span>Home</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/services">
                <i pgs="icon['icon-sliders']" aria-hidden="true"></i>
                <span>Services</span>
            </a>
            <ul>
                <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                <li><a pgs="button['btnTransparent']" href="/services/two">Second service</a></li>
            </ul>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>about</span>
            </a>
            <ul>
                <li><a pgs="button['btnTransparent']" href="/about/team">Team</a></li>
                <li>
                    <a pgs="button['btnTransparent']" href="/about/offices">Offices</a>
                    <ul>
                        <li><a pgs="button['btnTransparent']" href="/about/offices/rome">Rome</a></li>
                        <li><a pgs="button['btnTransparent']" href="/about/offices/milan">Milan</a></li>
                        <li><a pgs="button['btnTransparent']" href="/about/offices/turin">Turin</a></li>
                    </ul>
                </li>
                <li>
                    <a pgs="button['btnTransparent']" href="/about/history">History</a>
                    <ul>
                        <li><a pgs="button['btnTransparent']" href="/about/history/start">The beginning</a></li>
                        <li><a pgs="button['btnTransparent']" href="/about/history/today">Today</a></li>
                    </ul>
                </li>
            </ul>
        </li>
    </ul>
</nav>
```

### With a dropdown

The menu draws no panel: write a dropdown on the item, with its toggle (dropdown-button) after the link and the submenu as its dropdown-content. drpArrow, drpFit and drpMenu (the padding and the radius for a panel of buttons) are the dropdown's options. Inside the panel, drpCascade opens a submenu beside it: on the right, on the left when the right has no room, in place when neither side has.

```html
<nav pgs="menu['menuHorizontal']" aria-label="Menu with dropdowns">
    <ul>
        <li><a pgs="button['btnTransparent']" href="/" aria-current="page">Home</a></li>
        <li pgs="dropdown['drpArrow' 'drpFit' 'drpMenu']">
            <a pgs="button['btnTransparent']" href="/services">Services</a>
            <button pgs="dropdown-button button['btnMini' 'btnIconOnly' 'btnText']" type="button" aria-label="Show the submenu of Services">
                <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
            </button>
            <ul pgs="dropdown-content">
                <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                <li pgs="dropdown['drpCascade' 'drpMenu']">
                    <a pgs="button['btnTransparent']" href="/services/two">Second service</a>
                    <button pgs="dropdown-button button['btnMini' 'btnIconOnly' 'btnText']" type="button" aria-label="Show the submenu of Second service">
                        <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
                    </button>
                    <ul pgs="dropdown-content">
                        <li><a pgs="button['btnTransparent']" href="/services/two/a">Part A</a></li>
                        <li><a pgs="button['btnTransparent']" href="/services/two/b">Part B</a></li>
                    </ul>
                </li>
            </ul>
        </li>
        <li><a pgs="button['btnTransparent']" href="/about">About</a></li>
    </ul>
</nav>
```

### Mega menu

A mega menu is a dropdown whose panel holds a grid: each column a title and a list of links. The item has no page of its own here, so the toggle is the whole item, a button with its label.

```html
<nav pgs="menu['menuHorizontal']" aria-label="Menu with a mega menu">
    <ul>
        <li><a pgs="button['btnTransparent']" href="/" aria-current="page">Home</a></li>
        <li pgs="dropdown['drpArrow' 'drpFit']">
            <button pgs="dropdown-button button['btnTransparent' 'btnReverse']" type="button">
                Products
                <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
            </button>
            <div pgs="dropdown-content">
                <div pgs="grid['column-2']">
                    <div>
                        <p>Software</p>
                        <ul>
                            <li><a pgs="button['btnTransparent']" href="/software/office">Office</a></li>
                            <li><a pgs="button['btnTransparent']" href="/software/design">Design</a></li>
                        </ul>
                    </div>
                    <div>
                        <p>Hardware</p>
                        <ul>
                            <li><a pgs="button['btnTransparent']" href="/hardware/laptops">Laptops</a></li>
                            <li><a pgs="button['btnTransparent']" href="/hardware/printers">Printers</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </li>
        <li><a pgs="button['btnTransparent']" href="/about">About</a></li>
    </ul>
</nav>
```

### With an accordion

For a list that unfolds, as on a phone: the item is an accordion, its accordion-button the label and the submenu its accordion-content; an accordionContainer on the list keeps one open at a time.

```html
<nav pgs="menu" aria-label="Menu with an accordion">
    <ul pgs="accordionContainer">
        <li><a pgs="button['btnTransparent']" href="/" aria-current="page">Home</a></li>
        <li pgs="accordion">
            <button pgs="accordion-button" type="button">
                <span>Services</span>
            </button>
            <ul pgs="accordion-content" hidden>
                <li><a pgs="button['btnTransparent']" href="/services/one">First service</a></li>
                <li><a pgs="button['btnTransparent']" href="/services/two">Second service</a></li>
            </ul>
        </li>
        <li pgs="accordion">
            <button pgs="accordion-button" type="button">
                <span>About</span>
            </button>
            <ul pgs="accordion-content" hidden>
                <li><a pgs="button['btnTransparent']" href="/about/team">Team</a></li>
                <li><a pgs="button['btnTransparent']" href="/about/history">History</a></li>
            </ul>
        </li>
    </ul>
</nav>
```

### Grouped menu

buttonGroup on the ul puts the list on a background of its own with a hairline between the items. A vertical menu stacks the items, and btgVertical draws the horizontal lines that go with it; btgFill makes the list as wide as the menu.

```html
<nav pgs="menu" aria-label="Grouped vertical menu">
    <ul pgs="buttonGroup['btgVertical' 'btgFill']">
        <li>
            <a pgs="button['btnForButtonGroup']" href="/" aria-current="page">
                <i pgs="icon['icon-circle']" aria-hidden="true"></i>
                <span>Home</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnForButtonGroup']" href="/services">
                <i pgs="icon['icon-sliders']" aria-hidden="true"></i>
                <span>Services</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnForButtonGroup']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>About</span>
            </a>
        </li>
    </ul>
</nav>
```

### Grouped menu - horizontal

In a menuHorizontal the list is a row, the default of buttonGroup, with vertical hairlines. Keep it on a single row.

```html
<nav pgs="menu['menuHorizontal']" aria-label="Grouped horizontal menu">
    <ul pgs="buttonGroup">
        <li>
            <a pgs="button['btnForButtonGroup']" href="/" aria-current="page">
                <i pgs="icon['icon-circle']" aria-hidden="true"></i>
                <span>Home</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnForButtonGroup']" href="/services">
                <i pgs="icon['icon-sliders']" aria-hidden="true"></i>
                <span>Services</span>
            </a>
        </li>
        <li>
            <a pgs="button['btnForButtonGroup']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>About</span>
            </a>
        </li>
    </ul>
</nav>
```
