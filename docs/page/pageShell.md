<!-- Automatically generated from reference/html/page/pageShell.html. Edit reference/html/page/pageShell.html and run npm run docs:generate again. -->

# Page Shell

Responsive page layout that combines main content with zero, one or two sidebars and adapts their width, position and scrolling behavior. The content is --pageShell-content-width wide (--page-width), a sidebar --pageShell-aside-width, with --pageShell-gap between them and --pageShell-paddingInline on the sides; --pageShell-width, the most the shell can be, is their sum: worked out, set one to fix it. Every variable is on :root, at the top of the file of the part, so a project sets it in its own :root, or in a class for one element or for what holds it.

## PGS

- `pageShell`: identifies the container that calculates the main and aside composition. It has no room above or below of its own: main gives it, written on the same element (`<main pgs="main pageShell">`, where the shell's grid replaces main's column and main keeps its padding) or around the shell; a shell with no main has none. It is a container named pageShell (inline-size), so a component deeper inside can follow the width of the shell: pageNav['pageNavDrillDown'] does, see Page Nav.
- `pageShell-aside`: identifies a sidebar that can be placed before or after the content.
- `pageShell-content`: identifies the main page content.

## PGS Options (component brackets)

- `shellFullPage`: expands the shell to the full available width while keeping its content centered.
- `shellNested`: for a shell inside an element that already has its own room on the sides, as a section: the shell drops its padding on the sides (it does not read --pageShell-paddingInline), and the width it may reach drops it too, so its content lines up with the rest of that element.
- `shellAsideScroll`: makes every sidebar stick beside the content and scroll on its own, clamped to the viewport height, stuck right under the header (on `main pageShell` it reaches up to the header through main's top padding, its content still level with the content); it releases the sticky behavior once the sidebar stacks.
- `shellAsideShadow`: fades the top and bottom edges of a sidebar instead of cutting its content abruptly, over --pageShell-asideShadow-maskSize; independent of shellAsideScroll, but only meaningful alongside it.

## Related elements

### PGS

- `section`: an element with its own room on the sides, around the shell of the shellNested example; see Section.
- `flex`: provides the flex layout; direction and spacing are flags in its bracket.

### PGS Options (component brackets)

- `column`: organizes text contained in the sidebars.
- `gapElements`: applies element spacing in the main sections.

### Other

- `main`: gives the shell its room under the header and at the bottom of the page, on the same element or around it.

## CSS Variables

- `--pageShell-aside-width`
- `--pageShell-asideShadow-maskSize`
- `--pageShell-content-width`
- `--pageShell-gap`
- `--pageShell-paddingInline`
- `--pageShell-width`

## Output

Eight page-shell HTML configurations with one or two sidebars, with shellAsideScroll, its shadow variant, or neither.
## Page Shell

The shell without shellAsideScroll: every sidebar scrolls with the page, like any other column.

### Without scroll - Two sidebars

Shell with a sidebar on both sides of the main content.

```html
<div pgs="pageShell">
    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>

    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>
</div>
```

### Without scroll - Single sidebar

Default-width shell with a single sidebar before the main content.

```html
<div pgs="pageShell">
    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>
</div>
```

### Without scroll - Sidebar after content

Shell with the sidebar placed after the main content instead of before it.

```html
<div pgs="pageShell">

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>

    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>
</div>
```

### Without scroll - Inside a section

shellNested drops the padding of the shell on the sides, for a shell inside an element that already has its own: here a section, so the sidebar and the content line up with its heading.

```html
<section pgs="section">
    <h2>Account</h2>
    <div pgs="pageShell['shellNested']">
        <aside pgs="pageShell-aside">
            <div pgs="flex['column']">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
            </div>
        </aside>

        <div pgs="pageShell-content">
            <div pgs="flex['column' 'gapElements']">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum?</p>
            </div>
        </div>
    </div>
</section>
```

## Page Shell - Scroll

The same shell with shellAsideScroll, so a sidebar sticks beside the content and scrolls on its own, plus its shadow variant.

### Single sidebar

Default-width shell with a single sidebar before the main content, scrolling on its own with shellAsideScroll.

```html
<div pgs="pageShell['shellAsideScroll']">
    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>
</div>
```

### Single sidebar, shadow

Same single sidebar, with shellAsideShadow: its scrolling edges fade out instead of cutting content abruptly.

```html
<div pgs="pageShell['shellAsideScroll' 'shellAsideShadow']">
    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>
</div>
```

### Sidebar after content

Shell with the sidebar placed after the main content instead of before it, scrolling on its own with shellAsideScroll.

```html
<div pgs="pageShell['shellAsideScroll']">

    <main pgs="pageShell-content">
        <section pgs="flex['column' 'gapElements']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolore veniam nulla hic voluptatum harum illo voluptatem quos. Id quibusdam nemo, mollitia iusto quisquam tenetur doloremque corrupti natus nisi est sed consectetur deserunt? Fugiat consectetur iure aut id voluptate unde autem eius facilis dolorum? Eveniet, sit, excepturi iusto porro eos temporibus illum non ut sunt ex aut earum neque. Iure harum similique autem commodi ratione enim quisquam soluta rem, eius dolor officiis necessitatibus voluptatibus obcaecati vel sint iusto. Eligendi reiciendis aut error rem? Hic aliquid tenetur porro itaque quaerat excepturi consequatur veniam, et alias molestiae, eius odio quae maiores suscipit iure voluptatibus sed dolor facere ipsa quod libero necessitatibus, placeat natus. Doloribus esse nobis culpa ab ut dolorem id expedita nesciunt necessitatibus ipsam natus accusantium eius eveniet eum, distinctio quos modi perspiciatis earum sequi nostrum consequatur quibusdam? Blanditiis iusto possimus officia odio animi repudiandae? Repellendus autem ut soluta facere accusamus magni aut architecto cumque cupiditate. Nostrum officiis, tenetur consequuntur quaerat alias animi debitis? Quae quas placeat iure alias totam quaerat fugit recusandae sed, earum ipsa nihil molestiae quam odit itaque, odio asperiores, mollitia porro ratione tempora laboriosam. Incidunt aliquam nobis sunt ut molestiae nam animi placeat neque vero ratione? Eaque?</p>
        </section>
    </main>

    <aside pgs="pageShell-aside">
        <div pgs="flex['column']">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab modi ut sunt est illum accusantium dolores eum aut cum itaque.</p>
        </div>
    </aside>
</div>
```
