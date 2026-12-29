<!-- Automatically generated from reference/html/components/breadcrumb.html. Edit reference/html/components/breadcrumb.html and run npm run docs:generate again. -->

# Breadcrumb

Hierarchical navigation that shows the current page path with links, separators, and a semantic indication of the active item: the item with aria-current="page" takes --breadcrumb-color-current and bold, and an icon in it turns solid (--icon-fill: 1). The links read --breadcrumb-color and --breadcrumb-color-hover, the separator --breadcrumb-separator-type, --breadcrumb-separator-color and --breadcrumb-separator-gap, the text --breadcrumb-fontSize. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it.

## PGS

- `breadcrumb`: identifies the main navigation path list.
- `breadcrumb-item`: identifies each level in the path. The separator between items is drawn by the component itself, through ::after, so it never needs its own markup.

## CSS Variables

- `--breadcrumb-color`
- `--breadcrumb-color-current`
- `--breadcrumb-color-hover`
- `--breadcrumb-fontSize`
- `--breadcrumb-separator-color`
- `--breadcrumb-separator-gap`
- `--breadcrumb-separator-type`

## Output

Semantic breadcrumb HTML structure wrapped in a nav element.

## Example

```html
<nav aria-label="Breadcrumb">
    <ul pgs="breadcrumb">
        <li pgs="breadcrumb-item">
            <a href="/">Home</a>
        </li>

        <li pgs="breadcrumb-item">
            <a href="/blog">Blog</a>
        </li>

        <li pgs="breadcrumb-item">
            <span aria-current="page">
                Sample article
            </span>
        </li>
    </ul>
</nav>
```
