<!-- Automatically generated from reference/html/components/badges.html. Edit reference/html/components/badges.html and run npm run docs:generate again. -->

# Badge

Collection of compact indicators for displaying categories, priorities, and visual states with consistent color variants. Its variables have their value on :root, so a project restyles every badge from its own :root and one badge from a class: --badge-color, --badge-background, --badge-borderRadius, --badge-padding, --badge-fontSize, --badge-fontWeight, --badge-icon-size, and --badge-gap, the space after the icon or the dot, half the padding unless it is set. An option reads the variables that carry its name, not the plain ones: --badge-large-padding, --badge-large-fontSize and --badge-large-icon-size for badgeLarge, --badge-dot-size for badgeDot, --badge-primary-background and --badge-primary-color for badgePrimary, and the same two for every color.

## PGS

- `badge`: identifies the base badge variant. It stays on one line and, when it is wider than its container, ends its text with an ellipsis; an icon goes before the text. A flex item that holds a badge needs minWidth0 to let it shrink.

## PGS Options (component brackets)

- `badgePrimary`: applies the solid primary color, with the text of a primary surface; the same look as btnPrimary.
- `badgeStrong`: applies the stronger primary color with white text; the same look as btnStrong.
- `badgeSoft`: applies the light primary background with the strong primary text.
- `badgeSecondary`: applies the solid secondary color, with the text of a secondary surface; the same look as btnSecondary.
- `badgeSecondarySoft`: applies the light secondary background with the strong secondary text.
- `badgeLarge`: sets the text at the size of the body text, with the icon and the padding in proportion; for a badge that carries information to read, such as a place or a date.
- `badgeSuccess`: represents a successful result.
- `badgeDot`: adds a dot indicator to the badge.
- `badgeWrap`: lets the text go to the next line beside the icon, with no ellipsis.
- `badgeWarning`: represents a warning.
- `badgeError`: represents an error.
- `badgeInfo`: represents informational content.
- `badgeNeutral`: applies the neutral variant.

## Related elements

### PGS

- `icon`: draws the glyphs this example shows; see Icon for the whole set.

### PGS Options (component brackets)

- `icon-circleInfo`: the information mark.
- `icon-circleXmark`: the error mark.
- `icon-triangleExclamation`: the warning mark.

## Output

HTML examples of the available badge variants.
## Examples

### Base

Default badge variant with no color emphasis.

```html
<span pgs="badge">
    Base
</span>
```

### Primary

Badge using the solid primary color, like btnPrimary.

```html
<span pgs="badge['badgePrimary']">
    Primary
</span>
```

### Strong

Badge using the stronger primary color, like btnStrong.

```html
<span pgs="badge['badgeStrong']">
    Strong
</span>
```

### Soft

Light primary background with the strong primary text.

```html
<span pgs="badge['badgeSoft']">
    Soft
</span>
```

### Secondary

Badge using the solid secondary color, like btnSecondary.

```html
<span pgs="badge['badgeSecondary']">
    Secondary
</span>
```

### Secondary soft

Light secondary background with the strong secondary text.

```html
<span pgs="badge['badgeSecondarySoft']">
    Secondary soft
</span>
```

### Large

badgeLarge sets the text at the size of the body text, for information to read; it combines with any color.

```html
<span pgs="badge['badgeSecondarySoft' 'badgeLarge']">
    <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
    Full time
</span>
```

### Ellipsis

A badge wider than its container ends its text with an ellipsis.

```html
<div style="max-width: 20rem">
    <span pgs="badge['badgeSoft']">
        <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
        Full time in presence, national collective agreement
    </span>
</div>
```

### Wrap

badgeWrap lets the text go to the next line beside the icon.

```html
<div style="max-width: 20rem">
    <span pgs="badge['badgeSoft' 'badgeWrap']">
        <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
        Full time in presence, national collective agreement
    </span>
</div>
```

### Dot

badgeDot adds a dot indicator before the text.

```html
<span pgs="badge['badgeDot']">
    Active
</span>
```

### Success

Badge representing a positive or completed state.

```html
<span pgs="badge['badgeSuccess']">
    Completed
</span>
```

### Warning

Badge representing a warning, paired with an icon.

```html
<span pgs="badge['badgeWarning']">
    <i pgs="icon['icon-triangleExclamation']" aria-hidden="true"></i>
    Warning
</span>
```

### Error

Badge representing an error, paired with an icon.

```html
<span pgs="badge['badgeError']">
    <i pgs="icon['icon-circleXmark']" aria-hidden="true"></i>
    Error
</span>
```

### Info

Badge representing informational content, paired with an icon.

```html
<span pgs="badge['badgeInfo']">
    <i pgs="icon['icon-circleInfo']" aria-hidden="true"></i>
    Info
</span>
```

### Neutral

Neutral badge variant with muted colors.

```html
<span pgs="badge['badgeNeutral']">
    Neutral
</span>
```
