<!-- Automatically generated from reference/html/essential/icon.html. Edit reference/html/essential/icon.html and run npm run docs:generate again. -->

# Icon

The glyphs the library draws itself, as characters of the myIcons variable font, whose core part (chevronDown, check, close and circle) is embedded in the stylesheet. The others listed here come from the myIcons stylesheet, loaded after mypgs, which has the core ones too: a project that loads it sets iconFont to false under features in its mypgs.config.json, and the font is not there twice. Without the font of a glyph, a character of the system stands in for it. Every glyph has the same stroke, --icon-weight (500 by default, a little heavier than the 2px stroke of Lucide, which is 400; 100 to 900), whatever the weight of the text around it, and comes as an outline (the default), solid (iconSolid) or duotone (iconDuotone). The token marks the element as an icon and the option chooses which one. To draw them from another icon pack, set on :root, after mypgs, --icon-font to its font family, --icon-weight to the weight it needs and each --icon-glyph-* to its character (--icon-glyph-close: "\f00d"): what the components add by themselves, in CSS and in JavaScript, follows; iconSolid and iconDuotone need the myIcons font.Only the glyphs a component of the library draws on its own are carried inside the stylesheet (the arrows of the accordion, menu and slides, the close buttons, the marks on alerts and toasts, the search and dark-mode glyphs, the hamburger): they come in with the library, by structure, so a page that never loaded a font or anything else still gets its controls instead of an empty box. The rest of the set lives in the separate myIcons pack, whose stylesheet is loaded next to this one and writes the same option, so `icon['icon-star']` is written the same whichever of the two holds it: the pack declares the rest of the same font, under the same family, and the browser takes each glyph from the part that has it. The same token is yours to write, so an icon you place by hand costs no dependency either. Written on its own, with no option, it draws nothing and only marks the element as an icon: that is how any icon set you bring gets the same box and placement the library gives an <i>, so a span, an svg or a custom element is sized and positioned like one. The font of myIcons is set on ::before only where an icon-* option is written, and the box is painted only where a mask of your own draws the glyph (a class that starts with icon-), so another icon font, whose glyph is a character on that same ::before, sits on the token in its own font with nothing painted under it, `<i class="fa-solid fa-star" pgs="icon"></i>`, and its second layer on ::after (a duotone glyph) takes the same --icon-size as the first. It is not iconBoxed: that one is the circular surface a glyph can sit inside, this one is the drawing. A glyph of your own is not a new token (the tokens belong to the library) but a class of the project, whose name starts with icon- (that is what paints its box): put the drawing in a custom property, `--icon-glyph-cookie: url("data:image/svg+xml,...")`, and paint it as a mask on the ::before of `.icon-cookie:is([pgs~="icon"], [pgs*="icon\5B"])` with `mask: var(--icon-glyph-cookie) center/contain no-repeat` (the mixin svgBase64() writes both prefixes); the markup is `<i class="icon-cookie" pgs="icon"></i>`, so the box, --icon-size, --icon-color, iconMedium, iconLarge and iconBoxed all apply, and no inline svg is needed. The shape is a mask, so use a single viewBox, filled paths only, no stroke and no fixed color.

## PGS

- `icon`: draws a glyph on the element, taking its size from the font size and its color from the text color, so it follows whatever surrounds it. Set --icon-size on it, or on anything above it, to size a glyph away from the text around it, and --icon-color to paint it away from the text color; the first is 1.25em on :root, a quarter larger than the text around it, and the second has no value, which is the color of the text, so an icon that is given neither keeps following its surroundings.

## PGS Options (component brackets)

- `iconBoxed`: turns the element into the circular surface a glyph sits inside. It is the container and says nothing about what it holds, so a built-in glyph and an icon from any other set sit in it alike, on the same element, `<i class="fa-duotone fa-solid fa-users" pgs="icon['iconBoxed']"></i>`: the shape of the circle outweighs the display and width an icon font sets with its own class, while its colors keep the weight of an option, for a project to set them. Its variables are --icon-boxed-background, --icon-boxed-padding and --icon-boxed-size, the diameter, which is twice --icon-size and has no value until you set one.
- `iconBoxedInverted`: the surface of iconBoxed with its colors swapped, written on its own, `icon['iconBoxedInverted' 'icon-check']`, with no iconBoxed next to it: the surface is filled with the text color and the glyph takes the page background (--color-background), so the box reads as a solid mark rather than a tint. Set color on it to change the fill, --icon-boxedInverted-background to fill it with a color that is not the one of the text, and --icon-boxedInverted-color to paint the glyph another color; a font glyph takes it as its color.
- `iconMedium`: sets --icon-size to --icon-medium-size (1.5em), a preset for a glyph that needs to stand out a little more than the size it inherits from the surrounding text.
- `iconLarge`: sets --icon-size to --icon-large-size (2.25em), the next preset up from iconMedium (the same step of one and a half), for a glyph that has to stand out clearly from the text around it.
- `iconSolid`: draws the solid shape of the glyph instead of its outline, which is the default (the FILL axis of the font, --icon-fill: 1). Its weight is still --icon-weight, `icon['icon-star' 'iconSolid']`.
- `iconWeight100`: sets --icon-weight to 100, the thinnest stroke.
- `iconWeight200`: sets --icon-weight to 200, a very thin stroke.
- `iconWeight300`: sets --icon-weight to 300, a thin stroke.
- `iconWeight400`: sets --icon-weight to 400, the 2px stroke of Lucide.
- `iconWeight500`: sets --icon-weight to 500, the default stroke, written only to restore it inside a container that set another.
- `iconWeight600`: sets --icon-weight to 600, a heavier stroke.
- `iconWeight700`: sets --icon-weight to 700, a bold stroke.
- `iconWeight800`: sets --icon-weight to 800, a very bold stroke.
- `iconWeight900`: sets --icon-weight to 900, the heaviest stroke.
- `iconDuotone`: draws the outline over the solid shape in a second color, the same character twice on ::before and ::after: --icon-duotone-color (the icon color by default) at --icon-duotone-opacity (0.32), `icon['icon-star' 'iconDuotone']`. In the active state of its control (--icon-fill: 1) it is drawn solid, in the icon color.
- `icon-chevronDown`: chevron pointing down, for anything that expands in place.
- `icon-check`: tick, for a confirmed or checked state.
- `icon-close`: cross, for dismissing a surface.
- `icon-magnifyingGlass`: magnifying glass, for a search affordance.
- `icon-moon`: crescent moon, the dark half of a theme switch.
- `icon-sun`: sun, the light half of a theme switch.
- `icon-circle`: plain disc, for a step that is only a position in a sequence.
- `icon-circleXmark`: cross inside a disc, the error mark.
- `icon-circleCheck`: tick inside a disc, the success mark.
- `icon-circleInfo`: letter i inside a disc, the information mark.
- `icon-triangleExclamation`: exclamation mark inside a triangle, the warning mark.
- `icon-hamburger`: three horizontal bars, the classic static hamburger menu glyph.
- `icon-hamburgerTwo`: two horizontal bars, a lighter static hamburger menu glyph.
- `icon-star`: five-pointed star, the glyph rating draws its score with.

## Related elements

### PGS

- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `textColor`: provides the text-color utility used here, to show that a glyph follows the text color.

### PGS Options (component brackets)

- `column`: stacks the groups of examples.
- `row`: lays each group out in a row.
- `gapParagraphs`: spaces the icons inside a group.
- `wrap`: lets the full set flow onto more rows.
- `txtPrimary`: inside textColor's own bracket, recolors one example.
- `txtError`: inside textColor's own bracket, recolors another the same way.

## CSS Variables

- `--icon-boxed-background`
- `--icon-boxed-padding`
- `--icon-boxed-size`
- `--icon-boxedInverted-background`
- `--icon-boxedInverted-color`
- `--icon-color`
- `--icon-duotone-color`
- `--icon-duotone-opacity`
- `--icon-fill`
- `--icon-font`
- `--icon-glyph-check`
- `--icon-glyph-chevronDown`
- `--icon-glyph-circle`
- `--icon-glyph-circleCheck`
- `--icon-glyph-circleInfo`
- `--icon-glyph-circleXmark`
- `--icon-glyph-close`
- `--icon-glyph-hamburger`
- `--icon-glyph-hamburgerTwo`
- `--icon-glyph-magnifyingGlass`
- `--icon-glyph-moon`
- `--icon-glyph-star`
- `--icon-glyph-sun`
- `--icon-glyph-triangleExclamation`
- `--icon-large-size`
- `--icon-medium-size`
- `--icon-size`
- `--icon-weight`

## Output

One example per glyph, the sizing and color behavior, and the surface a glyph sits inside.
## Examples

### The set

The glyphs the library carries because its own components draw them. The token marks the element, the option names the glyph. The rest of the set is in the myIcons pack, written the same way.

```html
<i pgs="icon['icon-chevronDown']"></i>
<i pgs="icon['icon-check']"></i>
<i pgs="icon['icon-close']"></i>
<i pgs="icon['icon-magnifyingGlass']"></i>
<i pgs="icon['icon-moon']"></i>
<i pgs="icon['icon-sun']"></i>
<i pgs="icon['icon-circle']"></i>
<i pgs="icon['icon-circleXmark']"></i>
<i pgs="icon['icon-circleCheck']"></i>
<i pgs="icon['icon-circleInfo']"></i>
<i pgs="icon['icon-triangleExclamation']"></i>
<i pgs="icon['icon-hamburger']"></i>
<i pgs="icon['icon-hamburgerTwo']"></i>
<i pgs="icon['icon-star']"></i>
```

### Weight, solid and duotone

A glyph is drawn as its outline at --icon-weight (500), whatever the text around it; iconWeight100 to iconWeight900 change it, or the --icon-weight property. iconSolid draws the solid shape, iconDuotone the outline over a tint of the solid shape.

```html
<i pgs="icon['iconLarge' 'icon-star' 'iconWeight200']"></i>
<i pgs="icon['iconLarge' 'icon-star']"></i>
<i pgs="icon['iconLarge' 'icon-star' 'iconWeight700']"></i>
<i pgs="icon['iconLarge' 'icon-star' 'iconSolid']"></i>
<i pgs="icon['iconLarge' 'icon-star' 'iconDuotone']"></i>
```

### Size and color

A glyph is drawn at the font size of its element and painted in the text color, so it needs no settings of its own: size it and color it the way you would the text around it. iconMedium and iconLarge are presets for a bigger glyph.

```html
<p><i pgs="icon['icon-circleInfo']"></i> Inside a paragraph, matching the text.</p>

<i pgs="icon['iconLarge' 'icon-circleCheck']"></i>
<i pgs="icon['iconMedium' 'icon-circleCheck']"></i>
<i pgs="icon['icon-circleCheck']"></i>

<i pgs="icon['icon-triangleExclamation'] textColor['txtPrimary']"></i>
<i pgs="icon['icon-triangleExclamation'] textColor['txtError']"></i>
<i pgs="icon['icon-triangleExclamation']"></i>
```

### Inside a surface

A glyph placed in iconBoxed, the circular surface that holds one icon.

```html
<i pgs="icon['iconBoxed' 'icon-check']"></i>
<i pgs="icon['iconBoxed' 'icon-close']"></i>
```

### Inverted surface

iconBoxedInverted: the surface filled with the text color and the glyph in the page background.

```html
<i pgs="icon['iconBoxedInverted' 'icon-check']"></i>
<i pgs="icon['iconBoxedInverted' 'icon-close']"></i>
```
