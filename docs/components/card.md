<!-- Automatically generated from reference/html/components/card.html. Edit reference/html/components/card.html and run npm run docs:generate again. -->

# Card and Box

Reusable surfaces for presenting structured card content or grouping simpler content inside a box.

## PGS

- `card`: identifies the main card container. Written on an `<a>` it becomes a clickable surface, with an outline as its edge. Its radius is --card-borderRadius-inner (the radius of what is inside, --borderRadius-paragraphs) plus --card-padding: change either and the corners stay concentric (--card-borderRadius fixes it). Its background is --card-background; on an `<a>` it reads --card-link-background, --card-link-color and --card-link-borderColor, each with its -hover. Set the variables on :root for every card of the project, or in a class for one.
- `card-img`: identifies the main card image, written on the `<img>` or `<object>` itself; a bare image with no token inside a card is not styled. It rounds the corners of the card it touches, wherever it is written: on top the top ones, at the bottom the bottom ones, on the right of a horizontal card the right ones, between two card-content none (--card-child-borderRadius, the radius of the card).
- `card-imgForChild`: a wrapper for card media the card does not write itself, such as an image printed by a helper or a block of elements: the card-img treatment lands on its direct child, and in cardHorizontal/cardHorizontalFixed the wrapper is the one taking the 40/60 split.
- `card-content`: groups the text and actions of a card.
- `box`: identifies a lightweight content container or clickable surface. Written on an `<a>` it is a clickable surface, like a card. Its radius is --box-borderRadius-inner plus --box-padding, as on the card; its background is --box-background, and on an `<a>` --box-link-background, --box-link-color and --box-link-borderColor, each with its -hover.

## PGS Options (component brackets)

- `cardHorizontal`: switches intrinsically between a horizontal 40/60 layout and a stacked layout according to the card's available width.
- `cardHorizontalFixed`: the same 40/60 layout as cardHorizontal, with no container query behind it — the card reads side-by-side whatever its own width is, which is what a card already known to be wide enough, or one deliberately narrow but still meant to stay horizontal, wants instead of the responsive switch.
- `cardMini`: reduces the content padding on the card's own card-content (--card-mini-padding).
- `cardLarge`: more room: the content padding of an element (3rem) instead of the card's 2.25rem; the radius follows the padding (--card-large-padding).
- `boxMini`: inside box's own bracket, the same reduced padding on the box itself; the radius follows the padding (--box-mini-padding).
- `boxLarge`: inside box's own bracket, more room: the padding of an element (3rem) instead of the box's 2.25rem; the radius follows it (--box-large-padding).

## Related elements

### PGS

- `button`: presents the card action as a standard button.
- `marginTop`: provides the spacing utility used here, separating the card action from the preceding text.

## CSS Variables

- `--card-background`
- `--card-borderRadius`
- `--card-borderRadius-inner`
- `--card-child-borderRadius`
- `--card-content-grow-horizontal`
- `--card-img-grow-horizontal`
- `--card-img-minHeight-horizontal`
- `--card-img-padding`
- `--card-large-padding`
- `--card-link-background`
- `--card-link-background-hover`
- `--card-link-borderColor`
- `--card-link-borderColor-hover`
- `--card-link-color`
- `--card-link-color-hover`
- `--card-mini-padding`
- `--card-padding`

## Output

Standard, wrapped-image, clickable, horizontal, fixed horizontal, large and compact cards, followed by standard, clickable, large and compact boxes.
## Examples

### Standard card

Descriptive card content suitable for lists, previews, and grids.

```html
<article pgs="card">
    <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

    <div pgs="card-content">
        <h3>Lorem ipsum dolor</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <a pgs="button marginTop" href="#">Read more</a>
    </div>
</article>
```

### Card with a wrapped image

card-imgForChild wraps media the card does not write itself: the image treatment lands on its direct child.

```html
<article pgs="card">
    <div pgs="card-imgForChild">
        <img src="../assets/img/placeholder.jpg" alt="Placeholder image">
    </div>

    <div pgs="card-content">
        <h3>Sed ut perspiciatis</h3>
        <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur.</p>
    </div>
</article>
```

### Clickable card

The complete card surface behaves as a link.

```html
<article>
    <a href="#" pgs="card">
        <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

        <div pgs="card-content">
            <h3>Sit amet consectetur</h3>
            <p>Sed do eiusmod tempor incididunt ut labore et dolore.</p>
        </div>
    </a>
</article>
```

### Horizontal card

This card switches intrinsically between horizontal and stacked layouts.

```html
<article pgs="card['cardHorizontal']">
    <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

    <div pgs="card-content">
        <h3>Adipiscing elit sed</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation.</p>
    </div>
</article>
```

### Fixed horizontal card

cardHorizontalFixed keeps the row layout with no container query behind it, so it stays side-by-side even narrower than horizontal's own breakpoint would allow.

```html
<article pgs="card['cardHorizontalFixed']">
    <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

    <div pgs="card-content">
        <h3>Sed do eiusmod</h3>
        <p>Tempor incididunt ut labore et dolore magna aliqua.</p>
    </div>
</article>
```

### Large card

cardLarge gives the content more room than the card: the padding of an element (3rem) instead of 2.25rem, and the radius with it.

```html
<article pgs="card['cardLarge']">
    <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

    <div pgs="card-content">
        <h3>Do eiusmod tempor</h3>
        <p>Duis aute irure dolor in reprehenderit in voluptate.</p>
    </div>
</article>
```

### Compact card

The compact option reduces the content padding.

```html
<article pgs="card['cardMini']">
    <img pgs="card-img" src="../assets/img/placeholder.jpg" alt="Placeholder image">

    <div pgs="card-content">
        <h3>Do eiusmod tempor</h3>
        <p>Duis aute irure dolor in reprehenderit in voluptate.</p>
    </div>
</article>
```

### Standard box

Lightweight content grouped inside a neutral surface.

```html
<div pgs="box">
    <h3>Ut labore et</h3>
    <p>Excepteur sint occaecat cupidatat non proident sunt.</p>
</div>
```

### Clickable box

The complete box surface behaves as a link.

```html
<a pgs="box" href="#">
    <h3>Dolore magna aliqua</h3>
    <p>Sunt in culpa qui officia deserunt mollit anim.</p>
</a>
```

### Large box

boxLarge gives the content more room than the box: the padding of an element (3rem) instead of 2.25rem, and the radius with it.

```html
<div pgs="box['boxLarge']">
    <h3>Enim ad minim</h3>
    <p>Ut labore et dolore magna aliqua ut enim.</p>
</div>
```

### Compact box

The compact option reduces the internal spacing.

```html
<div pgs="box['boxMini']">
    <h3>Enim ad minim</h3>
    <p>Ut labore et dolore magna aliqua ut enim.</p>
</div>
```
