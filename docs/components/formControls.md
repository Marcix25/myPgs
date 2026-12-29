<!-- Automatically generated from reference/html/components/formControls.html. Edit reference/html/components/formControls.html and run npm run docs:generate again. -->

# Form Controls

The secondary controls of a form: a range slider, a file input, a color input and a select, each one with its own token, anywhere on the page. A text-like input, a textarea, a checkbox and a radio are in Form. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it. The box of select and file is the one of input (--input-*, see Form).

## PGS

- `select`: applies the look of an input to a native select. In a field it keeps its token and the field reshapes it (the padding of the field and room above for the label; the field adds the background and the radius around it, and no border; the select takes --field-borderRadius as its own radius), and its first option takes the part of the placeholder, <option value="" selected disabled>Choose a country</option> (the value must be empty, so the browser still counts a required select as empty; disabled keeps it from being chosen again). A select with the multiple attribute is a list that is always open: the options are spaced, the ones that are chosen take the current color, the hovered one the hover color and a disabled one a lighter one (Safari draws the list itself and ignores the colors of the options). --select-padding, the room round an option of a list, and --select-chevron-inset, the chevron from the edge, are half the padding of the box: worked out, set one to fix it; --select-chevron-size is the chevron.
- `range`: styles a native range slider anywhere on the page: the same thumb as the toggle (--range-size sets it, as --toggle-size does; both read --control-mark-size, as the checkbox and the radio), which grows a little on hover, on a rounded track half as tall as the thumb (--range-track-height), centered on it, so the thumb stands out above and below. The track is --range-background (the clickable background), the part the thumb has already passed is filled with --range-progress-background (the two-state color) and the thumb is --range-thumb-background (the two-state background), the colors of a checked toggle, framed as the thumb of a checked toggle is by its rail: a ring as thick as the space and the border of that rail, in --range-thumb-borderColor (the color of the painted part), so it stands out on the light part of the track too. Under the pointer it behaves as a toggle: the part still to travel and the border take the hover colors (--range-background-hover, --range-borderColor-hover; the border at rest is --range-borderColor), the painted part keeps its own and the thumb grows, keeping its color (--range-thumb-background-hover, the thumb color by default); --_range-progress, which pgs.range keeps up to date on the slider, tells where the thumb is; a disabled slider is dimmed.
- `file`: styles a native file input, anywhere on the page: the box has the look of an input (--input-padding, --input-border, --input-borderRadius, --input-background) and its button is a band at its start, the whole height of the box, in the clickable colors (the hover ones under the pointer) and parted from the name of the file by a line: one box, not a button inside a box. The box is as tall as the other controls (--input-minHeight); in a field the band fills the row under the label, so the field is as tall as the others.
- `inputColor`: styles a native color input, anywhere on the page: a box of --inputColor-width (twice the height, set one to fix it) by --inputColor-height (--control-height, as tall as the other controls) holding the swatch, with the border and the radius of an input.

## PGS Options (component brackets)

- `rangePlayer`: inside range's own bracket, `range['rangePlayer']`: the seek bar of a media player. The bar runs from the middle of the thumb at the start to its middle at the end, with round ends in the color the bar has there, so at 0 nothing is painted and the thumb stands half out of the bar as in a player. Between the progress and the rest it paints the part already loaded, --range-buffered (from 0 to 1, written by the player from video.buffered) in --range-buffered-background. The thumb shows only under the pointer, with the keyboard focus or while it is dragged. The value is the slider's as always: the player writes it as the media plays (pgs.range follows the write) and reads it on input to seek; aria-valuetext, the time read out by a screen reader, is the player's to set.

## JavaScript API

- `pgs.range.init(root)`: reads every input of type range inside the Document or Element, or the element itself, and keeps its --_range-progress up to date while it moves; runs on page load and again via pgs.helper.init(root) for content added later.
- `pgs.range.api(input)`: the instance of one slider, with element, update() to read the value again, destroy() and refresh(). A value a script writes (input.value, valueAsNumber, stepUp(), stepDown(), or the min, max and value attributes) moves the painted part by itself, although it raises no event: those writes are wrapped on each slider, and destroy() gives them back.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `form`: identifies the form that holds the examples, laid out in a column; it styles none of the controls; see Form.
- `label`: the plain text above each control, written on a span inside the label that wraps it; see Form.

### PGS Options (component brackets)

- `column`: vertically arranges each example with its heading and control.
- `gapElements`: applies element spacing between the examples.

## Output

HTML examples of the range, file, inputColor and select controls using native inputs.

## JavaScript Usage

```js
// a player keeps the seek bar in step with its video: the value as it plays (pgs.range follows the
// write), the part loaded as --range-buffered, and the time read out by a screen reader
const video = document.querySelector("video");
const seek = document.querySelector("[name='seek']");
const time = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
let dragging = false;

video.addEventListener("timeupdate", () => {
    if (dragging || !video.duration) return;
    seek.value = (video.currentTime / video.duration) * 100;
    seek.setAttribute("aria-valuetext", `${time(video.currentTime)} of ${time(video.duration)}`);
});

video.addEventListener("progress", () => {
    if (!video.duration || !video.buffered.length) return;
    const loaded = video.buffered.end(video.buffered.length - 1) / video.duration;
    seek.style.setProperty("--range-buffered", String(loaded));
});

// seeking while the thumb is dragged; the bar is not overwritten meanwhile
seek.addEventListener("pointerdown", () => { dragging = true; });
seek.addEventListener("change", () => { dragging = false; });
seek.addEventListener("input", () => { video.currentTime = (seek.value / 100) * video.duration; });
```

## Examples

### Range

A slider with a rounded track, filled up to the thumb.

```html
<label>
    <span pgs="label">Range</span>
    <input pgs="range" type="range" name="volume" min="0" max="100" value="40">
</label>
```

### Media player (rangePlayer)

The seek bar of a video or an audio player: the progress, the part already loaded (--range-buffered, here 0.6) and the rest, with the thumb shown only under the pointer, with the focus or while it is dragged. The player script below keeps the value and --range-buffered in step with the media.

```html
<label>
    <span pgs="label">Seek</span>
    <input pgs="range['rangePlayer']" type="range" name="seek" min="0" max="100" step="0.1" value="30" style="--range-buffered: 0.6;" aria-valuetext="0:30 of 1:40">
</label>
```

### File

A native file input, with its button.

```html
<label>
    <span pgs="label">File</span>
    <input pgs="file" type="file" name="attachment">
</label>
```

### Color

A native color input, a box that holds the swatch.

```html
<label>
    <span pgs="label">Color</span>
    <input pgs="inputColor" type="color" name="accent" value="#3aa561">
</label>
```

### Select

A native select with the look of an input; its first option is the placeholder.

```html
<label>
    <span pgs="label">Country</span>
    <select pgs="select" name="country" required>
        <option value="" selected disabled>Choose a country</option>
        <option value="it">Italy</option>
        <option value="fr">France</option>
    </select>
</label>
```

### Select, several options

A select with the multiple attribute is a list that is always open. The rounded options take --input-borderRadius less half the padding, so they follow the radius of the select.

```html
<label>
    <span pgs="label">Languages</span>
    <select pgs="select" name="languages" multiple size="4">
        <option value="it" selected>Italian</option>
        <option value="en">English</option>
        <option value="fr">French</option>
        <option value="de" disabled>German, not available</option>
    </select>
</label>
```
