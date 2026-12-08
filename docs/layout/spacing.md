<!-- Automatically generated from reference/html/layout/spacing.html. Edit reference/html/layout/spacing.html and run npm run docs:generate again. -->

# Spacing

Margin and padding utilities based on the same spacing scale gap uses: details (smallest, a quarter of the base size, between small pieces of text in a row), paragraphs (half, between paragraphs and blocks of text, also the default), elements (base size), groups (double), sections (viewport-based, biggest). A shared base root for each property (margin, padding) covers all four sides at once, with the direction folded into a short prefix (mgParagraphs, pdPage, ...) instead of a separate root token per direction. Each direction also has its own root component (marginBlock, paddingTop, ...), using the same short direction-prefixed flags (mgBlParagraphs, pdTpPage, ...) — a physical side always wins over its logical shorthand when both are written, because CSS resolves that by which one comes later in the cascade, not by specificity. The gap has a root of its own too, with the same scales plus gapNone: it only takes effect on a flex or grid container, and Flex and Grid take the same options in their own bracket.

## PGS

- `margin`: applies configurable spacing on every side. The length is --margin: the options change it, any other length can be set there (style="--margin: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginBlock`: applies configurable spacing on the block axis only. The length is --marginBlock: the options change it, any other length can be set there (style="--marginBlock: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginInline`: applies configurable spacing on the inline axis only. The length is --marginInline: the options change it, any other length can be set there (style="--marginInline: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginTop`: applies configurable spacing on the top only. The length is --marginTop: the options change it, any other length can be set there (style="--marginTop: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginRight`: applies configurable spacing on the right only. The length is --marginRight: the options change it, any other length can be set there (style="--marginRight: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginBottom`: applies configurable spacing on the bottom only. The length is --marginBottom: the options change it, any other length can be set there (style="--marginBottom: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `marginLeft`: applies configurable spacing on the left only. The length is --marginLeft: the options change it, any other length can be set there (style="--marginLeft: 4rem"), and the Negative option of the root flips it; auto is the Auto option only.
- `padding`: applies configurable inner spacing on every side. The value is --padding: the options change it, and any other length can be set there (style="--padding: 4rem").
- `paddingBlock`: applies configurable inner spacing on the block axis only. The value is --paddingBlock: the options change it, and any other length can be set there (style="--paddingBlock: 4rem").
- `paddingInline`: applies configurable inner spacing on the inline axis only. The value is --paddingInline: the options change it, and any other length can be set there (style="--paddingInline: 4rem").
- `paddingTop`: applies configurable inner spacing on the top only. The value is --paddingTop: the options change it, and any other length can be set there (style="--paddingTop: 4rem").
- `paddingRight`: applies configurable inner spacing on the right only. The value is --paddingRight: the options change it, and any other length can be set there (style="--paddingRight: 4rem").
- `paddingBottom`: applies configurable inner spacing on the bottom only. The value is --paddingBottom: the options change it, and any other length can be set there (style="--paddingBottom: 4rem").
- `paddingLeft`: applies configurable inner spacing on the left only. The value is --paddingLeft: the options change it, and any other length can be set there (style="--paddingLeft: 4rem").
- `gap`: applies a configurable gap between the children of an element that is a flex or grid container by other means (a main, a section), without writing it as flex or grid. Alone it draws nothing; the option says which gap. It has no effect on an element that is neither a flex nor a grid container.

## PGS Options (component brackets)

- `mgDetails`: inside margin's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on every side.
- `mgParagraphs`: inside margin's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on every side; also the default with no option at all.
- `mgElements`: inside margin's own bracket, the element spacing scale, on every side.
- `mgGroups`: inside margin's own bracket, the double scale, on every side.
- `mgSections`: inside margin's own bracket, the section spacing scale, on every side.
- `mgPage`: inside margin's own bracket, the page padding token, on every side.
- `mgAuto`: inside margin's own bracket, auto on every side, to center an element or push it away.
- `mgUnset`: inside margin's own bracket, resets every side to its initial value.
- `mgNegative`: inside margin's own bracket, negates the base (all four sides) value it's combined with, or the default margin on its own — every direction below has its own Negative instead, independent of this one.
- `mgBlDetails`: inside marginBlock's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the block axis only.
- `mgBlParagraphs`: inside marginBlock's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the block axis only; also the default with no option at all.
- `mgBlElements`: inside marginBlock's own bracket, the element spacing scale, on the block axis only.
- `mgBlGroups`: inside marginBlock's own bracket, the double scale, on the block axis only.
- `mgBlSections`: inside marginBlock's own bracket, the section spacing scale, on the block axis only.
- `mgBlPage`: inside marginBlock's own bracket, the page padding token, on the block axis only.
- `mgBlAuto`: inside marginBlock's own bracket, auto on the block axis only, to center an element or push it away.
- `mgBlUnset`: inside marginBlock's own bracket, resets the block axis to its initial value.
- `mgBlNegative`: inside marginBlock's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `mgInDetails`: inside marginInline's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the inline axis only.
- `mgInParagraphs`: inside marginInline's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the inline axis only; also the default with no option at all.
- `mgInElements`: inside marginInline's own bracket, the element spacing scale, on the inline axis only.
- `mgInGroups`: inside marginInline's own bracket, the double scale, on the inline axis only.
- `mgInSections`: inside marginInline's own bracket, the section spacing scale, on the inline axis only.
- `mgInPage`: inside marginInline's own bracket, the page padding token, on the inline axis only.
- `mgInAuto`: inside marginInline's own bracket, auto on the inline axis only, to center an element or push it away.
- `mgInUnset`: inside marginInline's own bracket, resets the inline axis to its initial value.
- `mgInNegative`: inside marginInline's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `mgTpDetails`: inside marginTop's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the top only.
- `mgTpParagraphs`: inside marginTop's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the top only; also the default with no option at all.
- `mgTpElements`: inside marginTop's own bracket, the element spacing scale, on the top only.
- `mgTpGroups`: inside marginTop's own bracket, the double scale, on the top only.
- `mgTpSections`: inside marginTop's own bracket, the section spacing scale, on the top only.
- `mgTpPage`: inside marginTop's own bracket, the page padding token, on the top only.
- `mgTpAuto`: inside marginTop's own bracket, auto on the top only, to center an element or push it away.
- `mgTpUnset`: inside marginTop's own bracket, resets the top to its initial value.
- `mgTpNegative`: inside marginTop's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `mgRtDetails`: inside marginRight's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the right only.
- `mgRtParagraphs`: inside marginRight's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the right only; also the default with no option at all.
- `mgRtElements`: inside marginRight's own bracket, the element spacing scale, on the right only.
- `mgRtGroups`: inside marginRight's own bracket, the double scale, on the right only.
- `mgRtSections`: inside marginRight's own bracket, the section spacing scale, on the right only.
- `mgRtPage`: inside marginRight's own bracket, the page padding token, on the right only.
- `mgRtAuto`: inside marginRight's own bracket, auto on the right only, to center an element or push it away.
- `mgRtUnset`: inside marginRight's own bracket, resets the right to its initial value.
- `mgRtNegative`: inside marginRight's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `mgBtDetails`: inside marginBottom's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the bottom only.
- `mgBtParagraphs`: inside marginBottom's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the bottom only; also the default with no option at all.
- `mgBtElements`: inside marginBottom's own bracket, the element spacing scale, on the bottom only.
- `mgBtGroups`: inside marginBottom's own bracket, the double scale, on the bottom only.
- `mgBtSections`: inside marginBottom's own bracket, the section spacing scale, on the bottom only.
- `mgBtPage`: inside marginBottom's own bracket, the page padding token, on the bottom only.
- `mgBtAuto`: inside marginBottom's own bracket, auto on the bottom only, to center an element or push it away.
- `mgBtUnset`: inside marginBottom's own bracket, resets the bottom to its initial value.
- `mgBtNegative`: inside marginBottom's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `mgLtDetails`: inside marginLeft's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the left only.
- `mgLtParagraphs`: inside marginLeft's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the left only; also the default with no option at all.
- `mgLtElements`: inside marginLeft's own bracket, the element spacing scale, on the left only.
- `mgLtGroups`: inside marginLeft's own bracket, the double scale, on the left only.
- `mgLtSections`: inside marginLeft's own bracket, the section spacing scale, on the left only.
- `mgLtPage`: inside marginLeft's own bracket, the page padding token, on the left only.
- `mgLtAuto`: inside marginLeft's own bracket, auto on the left only, to center an element or push it away.
- `mgLtUnset`: inside marginLeft's own bracket, resets the left to its initial value.
- `mgLtNegative`: inside marginLeft's own bracket, negates whatever value is combined with it in the same bracket, independently of the base mgNegative sign.
- `pdDetails`: inside padding's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on every side.
- `pdParagraphs`: inside padding's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on every side; also the default with no option at all.
- `pdElements`: inside padding's own bracket, the element spacing scale, on every side.
- `pdGroups`: inside padding's own bracket, the double scale, on every side.
- `pdSections`: inside padding's own bracket, the section spacing scale, on every side.
- `pdPage`: inside padding's own bracket, the page padding token, on every side.
- `pdUnset`: inside padding's own bracket, resets every side to its initial value.
- `pdBlDetails`: inside paddingBlock's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the block axis only.
- `pdBlParagraphs`: inside paddingBlock's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the block axis only; also the default with no option at all.
- `pdBlElements`: inside paddingBlock's own bracket, the element spacing scale, on the block axis only.
- `pdBlGroups`: inside paddingBlock's own bracket, the double scale, on the block axis only.
- `pdBlSections`: inside paddingBlock's own bracket, the section spacing scale, on the block axis only.
- `pdBlPage`: inside paddingBlock's own bracket, the page padding token, on the block axis only.
- `pdBlUnset`: inside paddingBlock's own bracket, resets the block axis to its initial value.
- `pdInDetails`: inside paddingInline's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the inline axis only.
- `pdInParagraphs`: inside paddingInline's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the inline axis only; also the default with no option at all.
- `pdInElements`: inside paddingInline's own bracket, the element spacing scale, on the inline axis only.
- `pdInGroups`: inside paddingInline's own bracket, the double scale, on the inline axis only.
- `pdInSections`: inside paddingInline's own bracket, the section spacing scale, on the inline axis only.
- `pdInPage`: inside paddingInline's own bracket, the page padding token, on the inline axis only.
- `pdInUnset`: inside paddingInline's own bracket, resets the inline axis to its initial value.
- `pdTpDetails`: inside paddingTop's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the top only.
- `pdTpParagraphs`: inside paddingTop's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the top only; also the default with no option at all.
- `pdTpElements`: inside paddingTop's own bracket, the element spacing scale, on the top only.
- `pdTpGroups`: inside paddingTop's own bracket, the double scale, on the top only.
- `pdTpSections`: inside paddingTop's own bracket, the section spacing scale, on the top only.
- `pdTpPage`: inside paddingTop's own bracket, the page padding token, on the top only.
- `pdTpUnset`: inside paddingTop's own bracket, resets the top to its initial value.
- `pdRtDetails`: inside paddingRight's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the right only.
- `pdRtParagraphs`: inside paddingRight's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the right only; also the default with no option at all.
- `pdRtElements`: inside paddingRight's own bracket, the element spacing scale, on the right only.
- `pdRtGroups`: inside paddingRight's own bracket, the double scale, on the right only.
- `pdRtSections`: inside paddingRight's own bracket, the section spacing scale, on the right only.
- `pdRtPage`: inside paddingRight's own bracket, the page padding token, on the right only.
- `pdRtUnset`: inside paddingRight's own bracket, resets the right to its initial value.
- `pdBtDetails`: inside paddingBottom's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the bottom only.
- `pdBtParagraphs`: inside paddingBottom's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the bottom only; also the default with no option at all.
- `pdBtElements`: inside paddingBottom's own bracket, the element spacing scale, on the bottom only.
- `pdBtGroups`: inside paddingBottom's own bracket, the double scale, on the bottom only.
- `pdBtSections`: inside paddingBottom's own bracket, the section spacing scale, on the bottom only.
- `pdBtPage`: inside paddingBottom's own bracket, the page padding token, on the bottom only.
- `pdBtUnset`: inside paddingBottom's own bracket, resets the bottom to its initial value.
- `pdLtDetails`: inside paddingLeft's own bracket, the detail spacing scale (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), on the left only.
- `pdLtParagraphs`: inside paddingLeft's own bracket, the paragraph spacing scale (half the base size, the space between paragraphs and blocks of text), on the left only; also the default with no option at all.
- `pdLtElements`: inside paddingLeft's own bracket, the element spacing scale, on the left only.
- `pdLtGroups`: inside paddingLeft's own bracket, the double scale, on the left only.
- `pdLtSections`: inside paddingLeft's own bracket, the section spacing scale, on the left only.
- `pdLtPage`: inside paddingLeft's own bracket, the page padding token, on the left only.
- `pdLtUnset`: inside paddingLeft's own bracket, resets the left to its initial value.
- `gapDetails`: inside gap's own bracket, the detail gap between the children (a quarter of the base size, for small pieces of text in a row: icon and label, meta info), and --gap with it.
- `gapParagraphs`: inside gap's own bracket, the paragraph gap between the children; also sets --gap.
- `gapElements`: inside gap's own bracket, the element gap between the children, and --gap with it.
- `gapGroups`: inside gap's own bracket, the double gap between the children, and --gap with it.
- `gapSections`: inside gap's own bracket, the section gap between the children, and --gap with it.
- `gapNone`: inside gap's own bracket, removes the gap, and sets --gap to 0.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `box`: makes the padding and the centered margin example visible, so pdParagraphs/mgInAuto are actually observable.

### PGS Options (component brackets)

- `column`: arranges the spacing groups vertically.
- `row`: arranges the scale examples in a row.
- `wrap`: lets the scale examples flow onto a second row.
- `gapParagraphs`: separates the examples inside a group.

## Output

Margin and padding usage examples using all available directions and spacing scales.
## Scales

### Padding scales

The five spacing scales, from smallest to biggest, plus the page padding and unset, shown with padding and box so the size difference is visible on the page. Paragraphs is also the default with no option at all — margin uses the exact same scale, just on the outside of the box instead of the inside.

```html
<span pgs="box padding['pdDetails']">pdDetails</span>
<span pgs="box padding['pdParagraphs']">pdParagraphs</span>
<span pgs="box padding['pdElements']">pdElements</span>
<span pgs="box padding['pdGroups']">pdGroups</span>
<span pgs="box padding['pdSections']">pdSections</span>
<span pgs="box padding['pdPage']">pdPage</span>
<span pgs="box padding['pdUnset']">pdUnset</span>
```

## Margin

### Extra options

Margin adds two options padding doesn't have: mgAuto pushes the element away to center it, and mgNegative negates whatever else is combined with it in the same bracket — each direction's own root has its own Negative flag (mgInNegative, mgTpNegative, ...), independent of the base one, and is how a child reaches past the padding of the box it sits in.

```html
<p pgs="box marginInline['mgInAuto']">Centered by auto.</p>
<div pgs="box padding['pdElements']">
    <p pgs="box marginInline['mgInNegative' 'mgInElements']">Pulled out to the edges of the padded box.</p>
</div>
```

### Margin directions

Each side of the margin is its own root component; bare, with no bracket, it already carries the default paragraph scale shown above, on that side only.

```html
<p pgs="marginLeft">Spacing on the left.</p>
<p pgs="marginRight">Spacing on the right.</p>
<p pgs="marginTop">Spacing above.</p>
<p pgs="marginBottom">Spacing below.</p>
<p pgs="marginInline">Spacing on the inline axis.</p>
<p pgs="marginBlock">Spacing on the block axis.</p>
<p pgs="margin">Spacing on every side.</p>
```

## Padding

### Padding directions

Each side of the padding is its own root component; bare, with no bracket, it already carries the default paragraph scale shown above, on that side only.

```html
<p pgs="box paddingLeft">Spacing on the left.</p>
<p pgs="box paddingRight">Spacing on the right.</p>
<p pgs="box paddingTop">Spacing above.</p>
<p pgs="box paddingBottom">Spacing below.</p>
<p pgs="box paddingInline">Spacing on the inline axis.</p>
<p pgs="box paddingBlock">Spacing on the block axis.</p>
<p pgs="box padding">Spacing on every side.</p>
```

### Padding, any other value

Each padding root reads its own custom property (--padding, --paddingBlock, --paddingTop, ...): a length the scale does not have goes there, in a style or in a rule of the theme. Two roots on one element never read each other's value.

```html
<span pgs="box padding" style="--padding: 4rem">--padding: 4rem</span>
<span pgs="box padding paddingTop" style="--padding: .4rem; --paddingTop: 3rem">--padding: .4rem, --paddingTop: 3rem</span>
```

### Margin, any other value

Each margin root reads its own custom property too (--margin, --marginBlock, --marginTop, ...), and its Negative option flips whatever length is there. Auto is not a length: it is the Auto option only.

```html
<div pgs="box"><p pgs="box marginInline" style="--marginInline: 6rem">--marginInline: 6rem</p></div>
<div pgs="box padding"><p pgs="box marginInline['mgInNegative']" style="--marginInline: 1.5rem">--marginInline: 1.5rem with mgInNegative: out to the edge of the box</p></div>
```

## Gap

### Gap on its own

gap is a root of its own for the gap options: an element that is already a flex container by other means takes a gap without being written as flex. Here the containers are plain elements made flex with an inline style, to show the gap root alone.

```html
<div pgs="gap['gapParagraphs']" style="display: flex">
    <span pgs="box">gapParagraphs</span>
    <span pgs="box">gapParagraphs</span>
</div>
<div pgs="gap['gapElements']" style="display: flex">
    <span pgs="box">gapElements</span>
    <span pgs="box">gapElements</span>
</div>
<div pgs="gap['gapGroups']" style="display: flex">
    <span pgs="box">gapGroups</span>
    <span pgs="box">gapGroups</span>
</div>
<div pgs="gap['gapNone']" style="display: flex">
    <span pgs="box">gapNone</span>
    <span pgs="box">gapNone</span>
</div>
```
