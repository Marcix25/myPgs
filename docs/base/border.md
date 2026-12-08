<!-- Automatically generated from reference/html/base/border.html. Edit reference/html/base/border.html and run npm run docs:generate again. -->

# Border

Border, outline and radius utilities, split out from the general-purpose set since together they cover an entire surface treatment on their own. Border's width has a shared base root (all four sides) plus one root per direction (borderTop, borderBlock, ...), each using a short direction-prefixed thickness flag (bdTpThin, bdBlThick, ...); color is a separate component, borderColor, independent of which of those draws the width.

## PGS

- `border`: draws the shared border, on every side by default.
- `borderBlock`: draws the shared border on both sides of the block axis only.
- `borderInline`: draws the shared border on both sides of the inline axis only.
- `borderTop`: draws the shared border above only.
- `borderRight`: draws the shared border on the right only.
- `borderBottom`: draws the shared border below only.
- `borderLeft`: draws the shared border on the left only.
- `borderColor`: recolors the border, whichever of the roots above draws its width.
- `outline`: draws the same line outside the box, taking no space in the layout; the otl* color utilities recolor it.
- `borderRadius`: applies the standard radius (--borderRadius-elements) to any surface; its bracket picks any of the five radius scales instead (radDetails, radParagraphs, radElements, radGroups, radSections), or radUnset to square the corners off. The radius is --borderRadius, which the options change and any other length can be set in; --borderRadius-padding is added to it (nothing by default, not inherited), and radPadding fills it with the padding of the element.

## PGS Options (component brackets)

- `bd`: inside border's own bracket, an explicit way to write the same default a bare border with no bracket already gets.
- `bdThin`: inside border's own bracket, draws it at a fixed 1px instead of the --border-width default, on every side.
- `bdThick`: inside border's own bracket, draws it at 3px, on every side.
- `bdThicker`: inside border's own bracket, draws it at 4.5px, on every side.
- `bdUnset`: inside border's own bracket, takes the border off an element that has one of its own, on every side.
- `bdBl`: inside borderBlock's own bracket, an explicit way to write the same default a bare borderBlock with no bracket already gets.
- `bdBlThin`: inside borderBlock's own bracket, draws it on both sides of the block axis, at 1px.
- `bdBlThick`: inside borderBlock's own bracket, draws it on both sides of the block axis, at 3px.
- `bdBlThicker`: inside borderBlock's own bracket, draws it on both sides of the block axis, at 4.5px.
- `bdBlUnset`: inside borderBlock's own bracket, takes the border off an element that has one of its own, on both sides of the block axis.
- `bdIn`: inside borderInline's own bracket, an explicit way to write the same default a bare borderInline with no bracket already gets.
- `bdInThin`: inside borderInline's own bracket, draws it on both sides of the inline axis, at 1px.
- `bdInThick`: inside borderInline's own bracket, draws it on both sides of the inline axis, at 3px.
- `bdInThicker`: inside borderInline's own bracket, draws it on both sides of the inline axis, at 4.5px.
- `bdInUnset`: inside borderInline's own bracket, takes the border off an element that has one of its own, on both sides of the inline axis.
- `bdTp`: inside borderTop's own bracket, an explicit way to write the same default a bare borderTop with no bracket already gets.
- `bdTpThin`: inside borderTop's own bracket, draws it above only, at 1px.
- `bdTpThick`: inside borderTop's own bracket, draws it above only, at 3px.
- `bdTpThicker`: inside borderTop's own bracket, draws it above only, at 4.5px.
- `bdTpUnset`: inside borderTop's own bracket, takes the border off an element that has one of its own, above only.
- `bdRt`: inside borderRight's own bracket, an explicit way to write the same default a bare borderRight with no bracket already gets.
- `bdRtThin`: inside borderRight's own bracket, draws it on the right only, at 1px.
- `bdRtThick`: inside borderRight's own bracket, draws it on the right only, at 3px.
- `bdRtThicker`: inside borderRight's own bracket, draws it on the right only, at 4.5px.
- `bdRtUnset`: inside borderRight's own bracket, takes the border off an element that has one of its own, on the right only.
- `bdBt`: inside borderBottom's own bracket, an explicit way to write the same default a bare borderBottom with no bracket already gets.
- `bdBtThin`: inside borderBottom's own bracket, draws it below only, at 1px.
- `bdBtThick`: inside borderBottom's own bracket, draws it below only, at 3px.
- `bdBtThicker`: inside borderBottom's own bracket, draws it below only, at 4.5px.
- `bdBtUnset`: inside borderBottom's own bracket, takes the border off an element that has one of its own, below only.
- `bdLt`: inside borderLeft's own bracket, an explicit way to write the same default a bare borderLeft with no bracket already gets.
- `bdLtThin`: inside borderLeft's own bracket, draws it on the left only, at 1px.
- `bdLtThick`: inside borderLeft's own bracket, draws it on the left only, at 3px.
- `bdLtThicker`: inside borderLeft's own bracket, draws it on the left only, at 4.5px.
- `bdLtUnset`: inside borderLeft's own bracket, takes the border off an element that has one of its own, on the left only.
- `otlThin`: inside outline's own bracket, draws it at a fixed 1px instead of the --outline-width default.
- `otlThick`: inside outline's own bracket, draws it at 3px.
- `otlThicker`: inside outline's own bracket, draws it at 4.5px.
- `otlUnset`: inside outline's own bracket, takes the outline off an element that has one of its own.
- `bdTransparent`: inside borderColor's own bracket, makes the border fully transparent.
- `bdPrimary`: inside borderColor's own bracket, recolors the border with the primary color.
- `bdSecondary`: inside borderColor's own bracket, recolors the border with the secondary color.
- `bdTertiary`: inside borderColor's own bracket, recolors the border with the tertiary color.
- `bdQuaternary`: inside borderColor's own bracket, recolors the border with the quaternary color.
- `bdWhite`: inside borderColor's own bracket, recolors the border white.
- `bdBlack`: inside borderColor's own bracket, recolors the border black.
- `bdBox`: inside borderColor's own bracket, recolors the border with the box surface color.
- `bdBoxDark`: inside borderColor's own bracket, recolors the border with the dark box surface color.
- `bdLink`: inside borderColor's own bracket, recolors the border with the link color.
- `bdInfo`: inside borderColor's own bracket, recolors the border with the info color.
- `bdError`: inside borderColor's own bracket, recolors the border with the error color.
- `bdWarning`: inside borderColor's own bracket, recolors the border with the warning color.
- `bdSuccess`: inside borderColor's own bracket, recolors the border with the success color.
- `bdGray`: inside borderColor's own bracket, recolors the border gray.
- `otlPrimary`: inside outline's own bracket, recolors it with the primary color.
- `otlSecondary`: inside outline's own bracket, recolors it with the secondary color.
- `otlTertiary`: inside outline's own bracket, recolors it with the tertiary color.
- `otlQuaternary`: inside outline's own bracket, recolors it with the quaternary color.
- `otlWhite`: inside outline's own bracket, recolors it white.
- `otlBlack`: inside outline's own bracket, recolors it black.
- `otlBox`: inside outline's own bracket, recolors it with the box surface color.
- `otlBoxDark`: inside outline's own bracket, recolors it with the dark box surface color.
- `otlLink`: inside outline's own bracket, recolors it with the link color.
- `otlInfo`: inside outline's own bracket, recolors it with the info color.
- `otlError`: inside outline's own bracket, recolors it with the error color.
- `otlWarning`: inside outline's own bracket, recolors it with the warning color.
- `otlSuccess`: inside outline's own bracket, recolors it with the success color.
- `otlGray`: inside outline's own bracket, recolors it gray.
- `radElements`: inside borderRadius's own bracket, uses the standard radius of an element (--borderRadius-elements), the one borderRadius gives on its own.
- `radDetails`: inside borderRadius's own bracket, uses the smallest radius (a quarter of the base size), for tiny details such as badges or chips.
- `radParagraphs`: inside borderRadius's own bracket, uses the smaller radius used by form controls instead of the standard one.
- `radGroups`: inside borderRadius's own bracket, uses the wider radius used by outer containers instead of the standard one.
- `radSections`: inside borderRadius's own bracket, uses the widest radius, read from the section scale (viewport-based).
- `radUnset`: inside borderRadius's own bracket, squares the corners off an element that has a radius of its own.
- `radPadding`: inside borderRadius's own bracket, adds the padding of the element (--padding, from the padding root) to the radius, so the step names the radius of what is inside and the outer corner goes round it at the same distance: padding + inner radius = outer radius. With radUnset the radius is the padding alone. Only the padding root counts: a padding set any other way goes in --borderRadius-padding by hand.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `padding`: applies the shared padding utility to each example.
- `box`: gives the transparent-border example a visible surface to sit on, so the missing border actually reads as missing.

### PGS Options (component brackets)

- `column`: stacks the utility groups vertically.
- `row`: arranges the examples in a row.
- `pdSections`: inside padding's own bracket, uses the section spacing scale for the radius example's padding.
- `pdGroups`: inside padding's own bracket, gives the inner block of the radPadding example its size.
- `wrap`: lets the border and outline examples flow onto a second row.
- `gapParagraphs`: spaces the examples inside a group.

## CSS Variables

- `--border-color`
- `--border-complete`
- `--border-style`
- `--border-width`

## Output

One example per utility, grouped by border, outline and radius.
## Examples

### Border

A line drawn on the edge of the box, taking its space in the layout. Each direction is its own root component, named like the margin and padding utilities. Recolor it with borderColor, its own dedicated component — it works alongside border or any of its directions, whichever draws the width — and change its weight with a thickness option.

```html
<span pgs="padding border">border</span>
<span pgs="padding border borderColor['bdPrimary']">borderColor['bdPrimary']</span>
<span pgs="padding border borderColor['bdError']">borderColor['bdError']</span>
<span pgs="padding box border borderColor['bdTransparent']">borderColor['bdTransparent']</span>

<span pgs="padding border['bdThin']">thin</span>
<span pgs="padding border['bdThick']">thick</span>
<span pgs="padding border['bdThicker']">thicker</span>

<span pgs="padding borderTop['bdTpThin'] borderColor['bdPrimary']">borderTop</span>
<span pgs="padding borderRight['bdRtThin'] borderColor['bdPrimary']">borderRight</span>
<span pgs="padding borderBottom['bdBtThin'] borderColor['bdPrimary']">borderBottom</span>
<span pgs="padding borderLeft['bdLtThin'] borderColor['bdPrimary']">borderLeft</span>
<span pgs="padding borderInline['bdInThin'] borderColor['bdPrimary']">borderInline</span>
<span pgs="padding borderBlock['bdBlThin'] borderColor['bdPrimary']">borderBlock</span>
```

### Outline

The same line drawn outside the box, so it takes no space and never moves what sits around it. CSS draws it as a single ring, which is why there is no per-side form. It has its own color utilities, otl*, and its own thickness options: an element carrying both a border and an outline needs one from each family.

```html
<span pgs="padding outline">outline</span>
<span pgs="padding outline['otlPrimary']">outline['otlPrimary']</span>
<span pgs="padding outline['otlError']">outline['otlError']</span>

<span pgs="padding outline['otlThin']">thin</span>
<span pgs="padding outline['otlThick']">thick</span>
<span pgs="padding outline['otlThicker']">thicker</span>
```

### Border radius

Five radius tokens: the widest one read from the section scale, the wider one for outer containers, the standard one, the smaller one used by form controls and the smallest one for tiny details.

```html
<span pgs="padding['pdSections'] border borderRadius['radSections']">borderRadius['radSections']</span>
<span pgs="padding['pdSections'] border borderRadius['radGroups']">borderRadius['radGroups']</span>
<span pgs="padding['pdSections'] border borderRadius">borderRadius</span>
<span pgs="padding['pdSections'] border borderRadius['radParagraphs']">borderRadius['radParagraphs']</span>
<span pgs="padding['pdSections'] border borderRadius['radDetails']">borderRadius['radDetails']</span>
```

### Radius around the padding

radPadding adds the padding of the element to its radius: the box and the image inside take the same step, and the corner of the box stays the same distance from the corner of the image all the way round. Without it (right) the outer corner is as tight as the inner one and the gap widens at the corners.

```html
<div pgs="padding border borderRadius['radElements' 'radPadding']">
    <div pgs="padding['pdGroups'] borderRadius['radElements']" style="background: var(--color-primary)"></div>
</div>
<div pgs="padding border borderRadius['radElements']">
    <div pgs="padding['pdGroups'] borderRadius['radElements']" style="background: var(--color-primary)"></div>
</div>
```
