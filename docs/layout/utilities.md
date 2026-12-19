<!-- Automatically generated from reference/html/layout/utilities.html. Edit reference/html/layout/utilities.html and run npm run docs:generate again. -->

# Utilities

Focused layout, content, interaction, accessibility, and semantic-color utilities. Responsive visibility lives in Breakpoints.

## PGS

- `aspect`: gives an element an aspect ratio picked by the option in its bracket; written bare it does nothing.
- `block`: displays an element as a block.
- `cursorNotAllowed`: shows the unavailable cursor.
- `minWidth0`: allows flex or grid content to shrink below its intrinsic width.
- `overflow`: adds scrolling or clips overflowing content on both axes, or on one axis only with an axis option next to the scrolling behavior in its bracket.
- `pointerEvents`: sets pointer interaction to the value in its bracket; written bare it does nothing.
- `position`: positions an element the way the option in its bracket says; written bare it does nothing.
- `rotate`: rotates an element 180 degrees when written bare; a degree option in its bracket picks a different amount instead.
- `textAlign`: aligns text the way the option in its bracket says; written bare it does nothing.
- `truncate`: limits text to one line and adds an ellipsis when it overflows. Write it on the element that holds the text, not on a flex or grid container: there the text becomes an anonymous item of its own and no ellipsis is drawn.
- `userSelect`: allows or prevents text selection depending on the option in its bracket; written bare it does nothing.
- `zIndex`: sets the element's stack order to its own --zIndex property, set inline for the actual number, or picked from the options in its bracket (two numbers, ziOne and ziTen, and ziAuto to reset it); written bare with none set, it does nothing.

## PGS Options (component brackets)

- `aspSquare`: inside aspect's own bracket, gives it a 1:1 aspect ratio.
- `aspVideo`: inside aspect's own bracket, gives it a 16:9 aspect ratio.
- `aspAuto`: inside aspect's own bracket, takes the aspect ratio off an element that has one of its own.
- `ovAuto`: inside overflow's own bracket, adds scrolling only when content overflows, on both axes.
- `ovHidden`: inside overflow's own bracket, clips overflowing content on both axes.
- `ovVisible`: inside overflow's own bracket, lets overflowing content show, which takes an overflow off an element that has one of its own. There is no per-axis version: CSS turns a visible axis into auto as soon as the other one is not visible.
- `ovAutoX`: inside overflow's own bracket, adds scrolling only when content overflows, on the horizontal axis only.
- `ovAutoY`: inside overflow's own bracket, adds scrolling only when content overflows, on the vertical axis only.
- `ovHiddenX`: inside overflow's own bracket, clips overflowing content on the horizontal axis only.
- `ovHiddenY`: inside overflow's own bracket, clips overflowing content on the vertical axis only.
- `peNone`: inside pointerEvents's own bracket, ignores pointer interaction.
- `peAuto`: inside pointerEvents's own bracket, restores pointer interaction.
- `posRelative`: inside position's own bracket, creates a positioning context.
- `posAbsolute`: inside position's own bracket, positions an element absolutely.
- `posStatic`: inside position's own bracket, takes the positioning off an element that has one of its own, back to the normal flow.
- `posSticky`: inside position's own bracket, keeps an element sticky when offsets are supplied by the surrounding layout.
- `posStickyHeader`: inside position's own bracket, keeps an element sticky under the header that is visible, --position-stickyGap below it (default --gap-elements): when a headerScroll header hides, the element goes up with it.
- `posStickyTwoWay`: inside position's own bracket, a posStickyHeader that, when taller than the screen, follows the page down until its bottom is --position-stickyGap above the bottom of the screen and stops there, and follows it up until its top is back under the header; needs the position module (mypgs.config.json), without it the element stays a posStickyHeader. Set position: static on the screens where it should not stick: the module leaves it alone.
- `rot0`: inside rotate's own bracket, resets the rotation back to 0 degrees.
- `rot90`: inside rotate's own bracket, rotates 90 degrees clockwise.
- `rot180`: inside rotate's own bracket, rotates 180 degrees; this is also the default with no bracket at all.
- `rot270`: inside rotate's own bracket, rotates 270 degrees clockwise (90 degrees counter-clockwise).
- `selNone`: inside userSelect's own bracket, prevents text selection.
- `selText`: inside userSelect's own bracket, enables text selection.
- `taLeft`: inside textAlign's own bracket, aligns text to the left edge, whatever the writing direction.
- `taCenter`: inside textAlign's own bracket, centers text.
- `taRight`: inside textAlign's own bracket, aligns text to the right edge, whatever the writing direction.
- `taJustify`: inside textAlign's own bracket, stretches text to fill each full line.
- `taStart`: inside textAlign's own bracket, aligns text to the start of the line, which takes a left, center or right alignment off an element that has one of its own.
- `ziOne`: inside zIndex's own bracket, sets --zIndex to 1.
- `ziTen`: inside zIndex's own bracket, sets --zIndex to 10.
- `ziAuto`: inside zIndex's own bracket, sets --zIndex to auto, which takes a stacking order off an element that has one of its own.

## PGS States

- `stickyTall`: written by the position module on a posStickyTwoWay element taller than the room under the header, while the module moves it with the page.
- `stuckTop`: written by the position module while a posStickyTwoWay element stands still under the header.
- `stuckBottom`: written by the position module while a posStickyTwoWay element taller than the screen stands still with its bottom above the bottom of the screen.

## JavaScript API

- `pgs.position.init(root)`: starts the posStickyTwoWay elements within the specified Document or Element, including the element itself when it is one.
- `pgs.position.api(element)`: returns the instance associated with the specified initialized element.
- `instance.update()`: places the element again now, as a scroll would.
- `instance.destroy()`: stops the module on the element and takes its states and position off.
- `instance.refresh()`: destroy() then a fresh init of the element; returns the new instance.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `box`: makes demonstration cells visible.
- `background`: applies the semantic info color as the background here.
- `border`: draws the border shown here; borderColor is what recolors it.
- `borderColor`: applies the semantic info color as the border color here.
- `textColor`: applies the semantic info color to text here.
- `flexChild`: sizes or orders one item inside a flex (or grid) container, the option in its bracket picking how.
- `focusRing`: shows the shared focus ring when keyboard focus is visible; see General.
- `motionReduce`: removes non-essential animation and transitions when reduced motion is preferred; see General.
- `skipLink`: creates a link that is revealed only when keyboard-focused; see General.
- `visuallyHidden`: hides content visually while keeping it available to assistive technology; see General.
- `visuallyHiddenFocusable`: hides content until it or one of its children receives focus; see General.
- `icon`: draws the glyph rotated by the example; see Icon for the whole set.

### PGS Options (component brackets)

- `bgInfo`: inside background's own bracket, applies the semantic info color.
- `bdInfo`: inside borderColor's own bracket, applies the semantic info color.
- `txtInfo`: inside textColor's own bracket, applies the semantic info color.
- `column`: stacks demonstration groups vertically.
- `flex1`: inside flexChild's own bracket, lets a flex item grow and shrink to occupy available space.
- `flexNone`: inside flexChild's own bracket, prevents a flex item from growing or shrinking.
- `flexOrderFirst`: inside flexChild's own bracket, places a flex item before its siblings.
- `flexOrderLast`: inside flexChild's own bracket, places a flex item after its siblings.
- `row`: arranges demonstration items in a row.
- `gapSections`: separates the demonstration sections.
- `gapParagraphs`: separates items within each demonstration group.
- `wrap`: allows the layout examples to wrap onto multiple rows.
- `flexCenter`: centers items on both axes in a flex container.
- `inlineFlex`: displays a flex container inline.
- `icon-chevronDown`: the glyph rotated in the example, standing in for any icon that needs to point another way.

### Other

- `container`: establishes an inline-size container; see Breakpoints for hide's hideContainerDown* and hideContainerUp* options measured against it.

## Output

Examples of the standalone MyPGS utility API.

## Example

```html
<a pgs="skipLink" href="#utility-content">Skip to utility examples</a>

<main id="utility-content" pgs="flex['column' 'gapSections']">
    <section pgs="flex['column' 'gapParagraphs']">
        <strong>Layout</strong>
        <div pgs="flex['row' 'gapParagraphs' 'wrap']">
            <span pgs="box block">Block</span>
            <span pgs="box flex['row' 'inlineFlex']">Inline flex</span>
            <span pgs="box flex['row' 'flexCenter'] aspect['aspSquare']">Centered</span>
        </div>
        <div pgs="flex['row' 'gapParagraphs']">
            <span pgs="box flex['row'] flexChild['flexNone']">Fixed</span>
            <span pgs="box minWidth0 truncate flexChild['flex1']">Flexible content that is safely truncated when needed.</span>
            <span pgs="box flex['column'] flexChild['flexOrderFirst']">First</span>
            <span pgs="box flex['column'] flexChild['flexOrderLast']">Last</span>
        </div>
        <div pgs="box position['posRelative']">
            Relative parent
            <span pgs="position['posAbsolute']">Absolute child</span>
        </div>
        <aside pgs="box position['posSticky']">Sticky element</aside>
        <aside pgs="box position['posStickyHeader']">Sticky under the visible header</aside>
        <aside pgs="box position['posStickyTwoWay']">Sticky under the header, both ways when taller than the screen</aside>
        <div pgs="box position['posRelative']">
            Base
            <span pgs="box position['posAbsolute'] zIndex" style="inset: 1rem auto auto 1rem; --zIndex: 2;">On top (zIndex: 2)</span>
            <span pgs="box position['posAbsolute'] zIndex['ziTen']" style="inset: 1rem auto auto 6rem;">ziTen</span>
        </div>
        <div pgs="flex['row' 'gapParagraphs']">
            <i pgs="icon['icon-chevronDown'] rotate['rot0']" aria-hidden="true"></i>
            <i pgs="icon['icon-chevronDown'] rotate['rot90']" aria-hidden="true"></i>
            <i pgs="icon['icon-chevronDown'] rotate" aria-hidden="true"></i>
            <i pgs="icon['icon-chevronDown'] rotate['rot270']" aria-hidden="true"></i>
        </div>
    </section>

    <section pgs="flex['column' 'gapParagraphs']">
        <strong>Content and interaction</strong>
        <div pgs="box overflow['ovAuto']">Scrollable content when its container has constrained dimensions.</div>
        <div pgs="box overflow['ovAutoX']">Horizontally scrollable content when required.</div>
        <div pgs="box overflow['ovHidden']">Overflowing content is clipped.</div>
        <div pgs="box aspect['aspVideo']">16:9 media area</div>
        <span pgs="userSelect['selNone']">Selection disabled</span>
        <span pgs="userSelect['selText']">Selection enabled</span>
        <span pgs="pointerEvents['peNone']">Pointer events disabled</span>
        <span pgs="pointerEvents['peAuto']">Pointer events enabled</span>
        <button type="button" pgs="cursorNotAllowed">Unavailable action</button>
        <p pgs="box textAlign['taCenter']">Centered text</p>
        <p pgs="box textAlign['taRight']">Right-aligned text</p>
        <p pgs="box textAlign['taJustify']">Justified text stretches to fill each full line, spacing words out to meet the right edge except on its last line.</p>
    </section>

    <section pgs="flex['column' 'gapParagraphs']">
        <strong>Accessibility and color</strong>
        <button type="button" pgs="focusRing">Keyboard focus ring</button>
        <span pgs="visuallyHidden">Screen-reader-only description.</span>
        <a pgs="visuallyHiddenFocusable" href="#utility-content">Visible while focused</a>
        <span pgs="motionReduce">Motion is reduced for users who request it.</span>
        <span pgs="background['bgInfo'] border borderColor['bdInfo']">Info background</span>
        <span pgs="textColor['txtInfo']">Info text</span>
    </section>
</main>
```
