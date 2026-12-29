<!-- Automatically generated from reference/html/components/table.html. Edit reference/html/components/table.html and run npm run docs:generate again. -->

# Table

A semantic table with headers and data rows in the design system styles: the header on its own background and a line under each row, with stripes, a row hover and a grid as options. The table takes the width of its container and does not scroll by itself: a table wider than the page needs a wrapper of the page's own with overflow-x: auto. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it.

## PGS

- `table`: on the wrapper of the native table, or on the table itself; the styles reach the table either way. The base is the header on its own background (--table-title-background, --table-title-color) and a line under each row; the text of the rows is --table-row-color.

## PGS Options (component brackets)

- `tableStriped`: the rows on two alternating backgrounds, --table-striped-row-background-even and --table-striped-row-background-odd.
- `tableHover`: the row under the pointer takes --table-hover-row-background and --table-hover-row-color.
- `tableBordered`: a line round every cell and round the table, with rounded corners (--table-bordered-borderRadius, default --borderRadius-paragraphs; the corner cells take it minus the line, so their background stays inside the curve). To round them the table keeps its borders separate (border-collapse: separate, with no spacing), each line still one line thick.

## CSS Variables

- `--table-bordered-borderRadius`
- `--table-hover-row-background`
- `--table-hover-row-color`
- `--table-row-color`
- `--table-striped-row-background-even`
- `--table-striped-row-background-odd`
- `--table-title-background`
- `--table-title-color`

## Output

The same HTML table four times, wrapped in the dedicated PGS container: plain, then with tableStriped, tableHover and tableBordered.
## Examples

### Table

The header on its own background and a line under each row.

```html
<div pgs="table">
    <table>
        <caption>Items and their status</caption>
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>First item</td>
                <td>Active</td>
                <td>2026-01-01</td>
            </tr>
            <tr>
                <td>Second item</td>
                <td>Draft</td>
                <td>2026-02-01</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Striped rows (tableStriped)

tableStriped puts the rows on two alternating backgrounds.

```html
<div pgs="table['tableStriped']">
    <table>
        <caption>Items and their status</caption>
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>First item</td>
                <td>Active</td>
                <td>2026-01-01</td>
            </tr>
            <tr>
                <td>Second item</td>
                <td>Draft</td>
                <td>2026-02-01</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Row hover (tableHover)

tableHover gives the row under the pointer the hover colors.

```html
<div pgs="table['tableHover']">
    <table>
        <caption>Items and their status</caption>
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>First item</td>
                <td>Active</td>
                <td>2026-01-01</td>
            </tr>
            <tr>
                <td>Second item</td>
                <td>Draft</td>
                <td>2026-02-01</td>
            </tr>
        </tbody>
    </table>
</div>
```

### Bordered (tableBordered)

tableBordered draws a line round every cell and round the table, with rounded corners.

```html
<div pgs="table['tableBordered']">
    <table>
        <caption>Items and their status</caption>
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>First item</td>
                <td>Active</td>
                <td>2026-01-01</td>
            </tr>
            <tr>
                <td>Second item</td>
                <td>Draft</td>
                <td>2026-02-01</td>
            </tr>
        </tbody>
    </table>
</div>
```
