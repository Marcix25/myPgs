<!-- Automatically generated from reference/html/components/listGroup.html. Edit reference/html/components/listGroup.html and run npm run docs:generate again. -->

# List group

The list of rows of an app, as the settings of a phone: a group on a background of its own with rounded corners, a title above it, a note below it and a hairline between the rows that starts where the text starts and stops as far from the other side as the rows are. Each row is a li holding one element that fills it, and the element says what the row does: a link goes somewhere and takes a chevron at the end, a button does something and takes the color of a link, a label holds a toggle (the switch at the end, the whole row turns it) or a radio (a check mark at the end of the row chosen, the radio itself is not drawn), a div only shows a value. Inside the element, in this order: an icon if any, the label in a span (the first span takes the room left, a small under it is its second line), then what goes at the end: listGroup-detail, the toggle's input, the radio. It is only a look, with no JavaScript: the meaning comes from the elements, so give the ul an aria-labelledby that names its listGroup-header. A row is as tall as a control and a half at least. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one list group or for all the ones inside an element. Tune it with --listGroup-background (--color-box), --listGroup-borderRadius (half a row, never more than --borderRadius-elements, as a button: worked out, set one to fix it), --listGroup-gap (the room between the title, the group and the note), --listGroup-item-minHeight (one and a half --control-height), --listGroup-item-paddingInline (--padding-paragraphs, also where the hairline starts), --listGroup-item-paddingBlock (--padding-paragraphs), --listGroup-item-gap (--gap-paragraphs), --listGroup-item-color (--color-black), --listGroup-item-background-hover and --listGroup-item-color-hover (the hover tokens), --listGroup-item-action-color (--color-link, the row of a button), --listGroup-detail-color (--color-text, the value, the second line, the title and the note), --listGroup-small-fontSize (seven eighths of the text), --listGroup-chevron-icon, --listGroup-check-icon, --listGroup-check-color (--twoState-color) and --listGroup-timing (400ms ease-out, how long a hairline takes to fade).

## PGS

- `listGroup`: the list group, usually a section: it holds the listGroup-header, the ul of the rows and the listGroup-footer.
- `listGroup-header`: the title above the group, a heading.
- `listGroup-footer`: the note below the group, a paragraph.
- `listGroup-detail`: the value at the end of a row, a span after its label.

## PGS Options (component brackets)

- `lsgPlain`: the rows on the page itself, with no background and no rounded corners (--listGroup-plain-background, --listGroup-plain-borderRadius), only the hairlines, one under the last row too: for a long list that is the content of the page, as the contacts or a feed.

## Related elements

### PGS

- `toggle`: the label of a row with a switch; see Form addon.
- `textColor`: the color of the destructive action; see Color.
- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `txtError`: the error color of that action; see Color.
- `iconBoxed`: the icon on a surface of its own, in the example with boxed icons; see Icon.
- `icon-wifi`: a settings glyph, from the myIcons pack the demo loads.
- `icon-bluetooth`: a settings glyph, from the myIcons pack the demo loads.
- `icon-bell`: a settings glyph, from the myIcons pack the demo loads.
- `icon-moon`: a settings glyph.
- `icon-user`: a settings glyph, from the myIcons pack the demo loads.
- `icon-lock`: a settings glyph, from the myIcons pack the demo loads.
- `icon-globe`: a settings glyph, from the myIcons pack the demo loads.

### Other

- `iconBoxedInverted`: the same surface filled with the text color, which the rows line up the same way; see Icon.

## CSS Variables

- `--listGroup-background`
- `--listGroup-borderRadius`
- `--listGroup-check-color`
- `--listGroup-check-icon`
- `--listGroup-chevron-icon`
- `--listGroup-detail-color`
- `--listGroup-gap`
- `--listGroup-item-action-color`
- `--listGroup-item-background-hover`
- `--listGroup-item-color`
- `--listGroup-item-color-hover`
- `--listGroup-item-gap`
- `--listGroup-item-minHeight`
- `--listGroup-item-paddingBlock`
- `--listGroup-item-paddingInline`
- `--listGroup-plain-background`
- `--listGroup-plain-borderRadius`
- `--listGroup-small-fontSize`
- `--listGroup-timing`

## Output

HTML examples of lists.
## Examples

### Base

Rows of every kind: a link with its value and the chevron, a link on two lines, a toggle and a value that only shows. The title names the group for assistive technology through aria-labelledby.

```html
<section pgs="listGroup">
    <h3 pgs="listGroup-header" id="listGroupNetwork">Network</h3>
    <ul aria-labelledby="listGroupNetwork">
        <li>
            <a href="#">
                <i pgs="icon['icon-wifi']" aria-hidden="true"></i>
                <span>Wi-Fi</span>
                <span pgs="listGroup-detail">Home</span>
            </a>
        </li>
        <li>
            <a href="#">
                <i pgs="icon['icon-user']" aria-hidden="true"></i>
                <span>Account<small>Password, security, devices</small></span>
            </a>
        </li>
        <li>
            <label pgs="toggle">
                <i pgs="icon['icon-bell']" aria-hidden="true"></i>
                <span>Notifications</span>
                <input type="checkbox" name="notifications" checked>
            </label>
        </li>
        <li>
            <div>
                <span>Version</span>
                <span pgs="listGroup-detail">2.1.0</span>
            </div>
        </li>
    </ul>
    <p pgs="listGroup-footer">Notifications arrive even when the app is closed.</p>
</section>
```

### Choice

A label with a radio in every row: the check mark shows on the row chosen, the radio itself is not drawn. The arrows move the choice, as in any group of radios.

```html
<section pgs="listGroup">
    <h3 pgs="listGroup-header" id="listGroupLanguage">Language</h3>
    <ul aria-labelledby="listGroupLanguage">
        <li><label><span>Italiano</span><input type="radio" name="language" value="it" checked></label></li>
        <li><label><span>English</span><input type="radio" name="language" value="en"></label></li>
        <li><label><span>Deutsch</span><input type="radio" name="language" value="de"></label></li>
    </ul>
</section>
```

### Actions

A button in every row: an action, in the color of a link and with no chevron. textColor['txtError'] marks the one that destroys something.

```html
<section pgs="listGroup">
    <ul>
        <li><button type="button">Sign out</button></li>
        <li><button pgs="textColor['txtError']" type="button">Delete account</button></li>
    </ul>
</section>
```

### Boxed icons

iconBoxed puts each icon on a surface of its own; the hairline still starts where the text starts.

```html
<section pgs="listGroup">
    <ul aria-label="Connections">
        <li>
            <a href="#">
                <i pgs="icon['icon-wifi' 'iconBoxed']" aria-hidden="true"></i>
                <span>Wi-Fi</span>
                <span pgs="listGroup-detail">Home</span>
            </a>
        </li>
        <li>
            <a href="#">
                <i pgs="icon['icon-bluetooth' 'iconBoxed']" aria-hidden="true"></i>
                <span>Bluetooth</span>
                <span pgs="listGroup-detail">On</span>
            </a>
        </li>
        <li>
            <label pgs="toggle">
                <i pgs="icon['icon-moon' 'iconBoxed']" aria-hidden="true"></i>
                <span>Dark mode</span>
                <input type="checkbox" name="dark">
            </label>
        </li>
    </ul>
</section>
```

## Options

### Plain (lsgPlain)

lsgPlain sets the rows on the page itself, with only the hairlines: for a long list that is the content of the page.

```html
<section pgs="listGroup['lsgPlain']">
    <ul aria-label="Settings">
        <li><a href="#"><i pgs="icon['icon-lock']" aria-hidden="true"></i><span>Privacy</span></a></li>
        <li><a href="#"><i pgs="icon['icon-globe']" aria-hidden="true"></i><span>Language</span><span pgs="listGroup-detail">Italiano</span></a></li>
        <li><a href="#"><i pgs="icon['icon-user']" aria-hidden="true"></i><span>Account</span></a></li>
    </ul>
</section>
```
