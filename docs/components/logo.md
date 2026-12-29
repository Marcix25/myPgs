<!-- Automatically generated from reference/html/components/logo.html. Edit reference/html/components/logo.html and run npm run docs:generate again. -->

# Logo

Component for displaying a graphical or text logo, with image variants that support dark mode. The look reads --logo-height, --logo-text-fontSize and --logo-filter (what inverts the image). Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it.

## PGS

- `logo`: identifies the brand link container.
- `logo-image`: identifies the graphical logo image.
- `logo-text`: identifies the text-based brand variant.

## PGS Options (component brackets)

- `logoDarkmode`: inverts the logo image when the global darkmode state is active.
- `logoDarkmodeFixed`: keeps the image inversion enabled regardless of the current theme.
- `logoFooter`: the big logo of a footer's brand column: the image in a square box as tall as --logo-footer-height (200px), the text in --logo-footer-text-fontSize (4rem).

## PGS States

- `darkmode`: global document state that activates the darkmode variant.

## CSS Variables

- `--logo-filter`
- `--logo-footer-height`
- `--logo-footer-text-fontSize`
- `--logo-height`
- `--logo-text-fontSize`

## Output

HTML examples of the graphical logo, the same logo inverted in dark mode, the text logo, the always-inverted logo and the big footer logo.
## Examples

### Graphical logo

Image-based brand logo, shown as it is in both themes.

```html
<a pgs="logo" href="/">
    <img pgs="logo-image" src="../assets/img/logo.svg" alt="MyPGS">
</a>
```

### Dark mode logo

The same logo with logoDarkmode: it inverts automatically when dark mode is active.

```html
<a pgs="logo['logoDarkmode']" href="/">
    <img pgs="logo-image" src="../assets/img/logo.svg" alt="MyPGS">
</a>
```

### Text logo

Text-based brand variant, used when no logo image is available.

```html
<a pgs="logo" href="/">
    <span pgs="logo-text">MyPGS</span>
</a>
```

### Always-inverted logo

Image-based brand logo that stays inverted using logoDarkmodeFixed, regardless of the current theme.

```html
<a pgs="logo['logoDarkmodeFixed']" href="/">
    <img pgs="logo-image" src="../assets/img/logo.svg" alt="MyPGS">
</a>
```

### Footer logo (logoFooter)

logoFooter makes the logo big, for the brand column of a footer: the image 200px tall in a square box, the text at 4rem.

```html
<a pgs="logo['logoFooter']" href="/">
    <img pgs="logo-image" src="../assets/img/logo.svg" alt="MyPGS">
</a>
```
