<!-- Automatically generated from reference/html/components/steps.html. Edit reference/html/components/steps.html and run npm run docs:generate again. -->

# Steps

A sequence of numbered steps drawn by the stylesheet alone, with no JavaScript: a counter numbers the steps (in a <ul> a dot takes the place of the number), the number sits in a circle beside the first child of the step (its title), what follows the title goes under it, and a line runs under the circle down to the next step. --steps-step-circle-size decides the circle, the column it sits in and where the line runs; --steps-step-line-size and --steps-step-line-color draw the line. The circle reads as the current state, as a current button does: --steps-step-circle-background (--current-background by default) behind it and --steps-step-circle-color (--current-color) on its number and its icon, which takes the color of the circle; set them on the list or on one step to change it. The first line of the title is centred on the circle however many lines it takes. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it.

## PGS

- `steps`: the list of the steps, an <ol> (a sequence of steps is an ordered list) or any other element: the token draws it, not the tag. Its steps are numbered from 1 in their order; on a <ul>, whose items have no order, every circle holds a dot instead of the number.
- `steps-step`: one step, a direct child of the list. Its first child is the title, beside the circle; every other child goes under the title. No wrapper is needed around them.
- `steps-step-circle`: optional, written in the step to put your own content in the circle in place of the number (an icon, say); it takes the size and the colors of the circle.

## PGS Options (component brackets)

- `stepsLarge`: a larger circle, one step up the heading scale: --steps-large-step-circle-size (--heading-size-h2) in place of --steps-step-circle-size (--heading-size-h3), and the number, the dot and the icon grow with it (the number and the icon are half the circle). The line and the title follow the circle as always.
- `stepsLastHighlight`: the circle of the last step in the primary color, for the goal the steps lead to: --steps-lastHighlight-step-circle-background (--color-primary) and --steps-lastHighlight-step-circle-color (--color-primary-text), as btnPrimary does on a button.

## Related elements

### PGS

- `icon`: draws the icon of a steps-step-circle written by hand.

### PGS Options (component brackets)

- `icon-magnifyingGlass`: the glyph of the first circle of the example.
- `icon-check`: the glyph of the second one.

## CSS Variables

- `--steps-large-step-circle-size`
- `--steps-lastHighlight-step-circle-background`
- `--steps-lastHighlight-step-circle-color`
- `--steps-step-circle-background`
- `--steps-step-circle-color`
- `--steps-step-circle-size`
- `--steps-step-line-color`
- `--steps-step-line-size`

## Output

Ordered HTML list of numbered steps, the same list with stepsLastHighlight, an unordered list whose circles hold a dot, a list with stepsLarge, then a list whose circles hold icons.
## Examples

### Steps

Every circle the same, joined by a line. The number comes from the stylesheet.

```html
<ol pgs="steps">
    <li pgs="steps-step">
        <h3>Lorem ipsum dolor</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </li>

    <li pgs="steps-step">
        <h3>Sit amet consectetur</h3>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
    </li>

    <li pgs="steps-step">
        <h3>Adipiscing elit sed</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
    </li>
</ol>
```

### Last step highlighted (stepsLastHighlight)

stepsLastHighlight gives the circle of the last step the primary color.

```html
<ol pgs="steps['stepsLastHighlight']">
    <li pgs="steps-step">
        <h3>Lorem ipsum dolor</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </li>

    <li pgs="steps-step">
        <h3>Sit amet consectetur</h3>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
    </li>

    <li pgs="steps-step">
        <h3>Adipiscing elit sed</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
    </li>
</ol>
```

### Unordered steps (ul)

On a ul the steps have no order: every circle holds a dot in place of the number.

```html
<ul pgs="steps">
    <li pgs="steps-step">
        <h3>Lorem ipsum dolor</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </li>

    <li pgs="steps-step">
        <h3>Sit amet consectetur</h3>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
    </li>

    <li pgs="steps-step">
        <h3>Adipiscing elit sed</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
    </li>
</ul>
```

### Larger circle (stepsLarge)

stepsLarge takes the circle one step up the heading scale; the number grows with it.

```html
<ol pgs="steps['stepsLarge']">
    <li pgs="steps-step">
        <h3>Lorem ipsum dolor</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </li>

    <li pgs="steps-step">
        <h3>Sit amet consectetur</h3>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
    </li>

    <li pgs="steps-step">
        <h3>Adipiscing elit sed</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
    </li>
</ol>
```

### Your own circle (steps-step-circle)

A steps-step-circle written in the step takes the place of the number: here an icon.

```html
<ol pgs="steps">
    <li pgs="steps-step">
        <span pgs="steps-step-circle"><i pgs="icon['icon-magnifyingGlass']" aria-hidden="true"></i></span>
        <h3>Find it</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </li>

    <li pgs="steps-step">
        <span pgs="steps-step-circle"><i pgs="icon['icon-check']" aria-hidden="true"></i></span>
        <h3>Done</h3>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
    </li>
</ol>
```
