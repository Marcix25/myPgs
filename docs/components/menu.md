<!-- Automatically generated from reference/html/components/menu.html. Edit reference/html/components/menu.html and run npm run docs:generate again. -->

# Menu

A list of links drawn by the stylesheet alone, with no JavaScript: a row (menuHorizontal) or a column (menuVertical, the default). The menu is layout only: a submenu, a plain ul written in the item after its link, is hidden. To show it, make the item a component that opens it, as the usage examples do: a dropdown for a panel, an accordion for a list that unfolds; its ul then becomes the content of that component, which shows and hides it. A buttonGroup on the list draws a grouped menu. --menu-columnGap and --menu-rowGap space the items. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it.

## PGS

- `menu`: the root of the menu, usually a <nav> with an aria-label; it holds the ul list of the menu, each li a link and, if it has one, the ul of its submenu.

## PGS Options (component brackets)

- `menuHorizontal`: lays the first level out as a row, each link as wide as its text.
- `menuVertical`: the counterpart of menuHorizontal, on the same footing: the list stacked in a column, each link as wide as the menu. It is also the default: a menu without menuHorizontal is vertical.

## Related elements

### PGS

- `dropdown`: written on an item, opens its submenu in a panel; see Dropdown.
- `dropdown-button`: the toggle of that item, after its link.
- `dropdown-content`: the submenu of that item.
- `accordion`: written on an item, unfolds its submenu under it; see Accordion.
- `accordion-button`: the label of that item, which unfolds it.
- `accordion-content`: the submenu of that item.
- `accordionContainer`: written on the list, keeps one item unfolded at a time.
- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `button`: styles a menu link, now that the menu no longer does it itself.
- `buttonGroup`: written on the ul, puts the list on a background of its own with a hairline between the items: the grouped menus, and the panel of the dropdown; see Button group.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `btnMini`: the compact size of the toggle of a dropdown item; see Button.
- `btnIconOnly`: shapes that toggle as an icon-only button; see Button.
- `btnText`: text only, with no background, border or side padding in any state: the links of the accordion menu, and the toggle of a dropdown item; see Button.
- `icon-chevronDown`: the chevron of the toggles.
- `btnForButtonGroup`: a button flag for the items of a group, in the grouped menus and in the panel of the dropdown: transparent, and as much shorter as the group is padded, so the group is as tall as a button; see Button.
- `btnPaddingEqual`: the same padding on every side of the links of a dropdown panel, so a label set at the start of the row keeps the same distance from the edge as from the top; see Button.
- `btnTransparent`: the appearance a navigation link takes, whatever the menu's direction; see Button for the whole set of variants.
- `row`: lays the top-level list out as a row, so a long menu can be measured against the space it has.
- `wrap`: lets that row break onto a second line instead of overflowing.
- `btgVertical`: the horizontal hairlines of a list in a column: the grouped vertical menu and the panel of the dropdown; see Button group.
- `btgFill`: makes the list as wide as the menu; see Button group.
- `icon-circle`: a plain disc, standing in for a section icon.
- `icon-circleInfo`: the information mark.
- `icon-sliders`: the sliders glyph, standing in for a section icon.

## CSS Variables

- `--menu-columnGap`
- `--menu-rowGap`

## Output

A vertical and a horizontal menu, then usage examples with a dropdown, a button group and an accordion.

## Example

### Menu

The menu with no option: vertical, each link as wide as the menu. menuVertical writes the same layout explicitly. Services has a submenu, a plain ul, and it is hidden: the menu does not open it.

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
                <li><a pgs="button['btnTransparent']" href="/services/one">First page</a></li>
                <li><a pgs="button['btnTransparent']" href="/services/two">Second page</a></li>
            </ul>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>About</span>
            </a>
        </li>
    </ul>
</nav>
```

### Horizontal menu

menuHorizontal lays the first level out as a row; flex['row' 'wrap'] on the list lets it break onto a second line. The submenu of Services is hidden here too.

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
                <li><a pgs="button['btnTransparent']" href="/services/one">First page</a></li>
                <li><a pgs="button['btnTransparent']" href="/services/two">Second page</a></li>
            </ul>
        </li>
        <li>
            <a pgs="button['btnTransparent']" href="/about">
                <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
                <span>About</span>
            </a>
        </li>
    </ul>
</nav>
```

## Usage examples

### With a dropdown

The menu draws no panel, and neither does the dropdown: write a dropdown on the item, with its toggle (dropdown-button) after the link and the submenu as its dropdown-content, and draw the panel on that ul, here a buttonGroup with btgVertical, its links btnForButtonGroup.

```html
<nav pgs="menu['menuHorizontal']" aria-label="Menu with dropdowns">
    <ul>
        <li><a pgs="button['btnTransparent']" href="/" aria-current="page">Home</a></li>
        <li pgs="dropdown">
            <a pgs="button['btnTransparent']" href="/services">Services</a>
            <button pgs="dropdown-button button['btnMini' 'btnIconOnly' 'btnText']" type="button" aria-label="Show the submenu of Services">
                <i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>
            </button>
            <ul pgs="dropdown-content buttonGroup['btgVertical']">
                <li><a pgs="button['btnForButtonGroup' 'btnPaddingEqual']" href="/services/one">First service</a></li>
                <li><a pgs="button['btnForButtonGroup' 'btnPaddingEqual']" href="/services/two">Second service</a></li>
            </ul>
        </li>
        <li><a pgs="button['btnTransparent']" href="/about">About</a></li>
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

### With an accordion

For a list that unfolds, as on a phone: the item is an accordion, its accordion-button the label and its accordion-content a div holding the submenu, so the two stay apart: the accordion opens the div, the ul is the list; an accordionContainer on the list keeps one open at a time.

```html
<nav pgs="menu" aria-label="Menu with an accordion">
    <ul pgs="accordionContainer">
        <li><a pgs="button['btnText']" href="/" aria-current="page">Home</a></li>
        <li pgs="accordion">
            <button pgs="accordion-button" type="button">
                <span>Services</span>
            </button>
            <div pgs="accordion-content" hidden>
                <ul>
                    <li><a pgs="button['btnText']" href="/services/one">First service</a></li>
                    <li><a pgs="button['btnText']" href="/services/two">Second service</a></li>
                </ul>
            </div>
        </li>
        <li pgs="accordion">
            <button pgs="accordion-button" type="button">
                <span>About</span>
            </button>
            <div pgs="accordion-content" hidden>
                <ul>
                    <li><a pgs="button['btnText']" href="/about/team">Team</a></li>
                    <li><a pgs="button['btnText']" href="/about/history">History</a></li>
                </ul>
            </div>
        </li>
    </ul>
</nav>
```
