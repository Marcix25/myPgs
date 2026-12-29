<!-- Automatically generated from reference/html/components/form.html. Edit reference/html/components/form.html and run npm run docs:generate again. -->

# Form

Form structure with labels, inputs, a textarea, a checkbox, and a radio group compatible with HTML constraints and custom PGS_formValidate rules. The form lays its children out in a column. Each control takes its own token (the range, file, color and select ones are in Form Controls); field, which wraps a label and its control in one box, is in Form Add-ons. Every variable is on :root, at the top of the component file, so a project sets it in its own :root, or in a class for one element or for all the ones inside it; an option reads the variables that carry its name (--input-mini-*, --input-buttonGroup-*, --label-box-*, --label-tab-*), not the plain ones.

## PGS

- `form`: identifies the form container: a column, spaced by --form-gap (the paragraph gap by default). It styles no control of its own: each label, input, select, textarea, checkbox, radio, legend and fieldset takes its token. It also draws the asterisk on the label or legend of a required control.
- `label`: the label of a control. Outside a field it is plain text above the control, in --label-color, --label-fontSize (1.1em) and --label-weight (bold) (labelBox gives it a box), on the label itself or on a span inside the label that wraps the control. Every element with the token takes this look; what reads the control (the gap given back, the dimming, the hiding and the asterisk below) only sees the control right after the label or inside it, so a label with a for that names a control further away keeps the look but none of those. A label right after a checkbox or a radio is the text of that control instead, and it stays on its line. In a field it is the floating label: no box, one line, partly transparent, over the control. --label-gap is the room between the label and its control (the detail gap by default), the same wherever the two are written: inside a wrapper, in a div, in a grid, or next to each other in a column. A label written right before its control as a direct child of a form, a fieldset or a flex['column'] gives the gap of that column back, so the column does not add its own gap to it. It also dims when its control is disabled, is hidden together with a hidden control and gets the asterisk when the control after it is required.
- `input`: applies shared styling to an input. A password input uses the browser's own font; a search, number, date, time, datetime-local, month or week input is a row with the picker icon first. The look reads two settings for its size, as a button: --input-minHeight (--control-height, as tall as a button whatever the size of its text) and --input-padding (the sides); --input-paddingBlock, half of --input-padding as on a button, is only the least room round the text (the height decides, the browser centres the text), and the whole --input-padding on a textarea and a select with multiple, which have no line to centre; in a button group it loses the inset of the group, as the height does; then --input-border, --input-borderRadius and --input-background. --input-paddingBlock is worked out and has no value to read: set one to fix it. A textarea and a select with multiple keep --input-padding above and below. In a field the input takes the padding of the field and room above for the label, and the label floats while the input is empty; the field adds the background and the radius around both, and no border.
- `textarea`: applies shared styling to a <textarea>. Its height is counted in lines of its own text, plus its padding and border: --textarea-lines (5) to start, --textarea-lines-min (3) at least when it is resized; the rows attribute does not decide it. In a field it also takes the token input, so that the label floats over it.
- `radio`: styles a group of native radio inputs while preserving their shared name and selection behavior. The box has --radio-background and --radio-borderColor, the dot of a checked radio is --radio-color, each with a -hover and a -checked one; --radio-size is the box and --radio-dot-size the dot (worked out from the size, set one to fix it); a disabled radio is dimmed. --radio-gap is the space between the box and the text (half the paragraph gap). The label is a flex row: write its text in a <span>, and any link or <strong> inside that span, so the spaces around them are kept.
- `checkbox`: styles a group of native checkbox inputs, sharing the presentation of the radio group. The box has --checkbox-background and --checkbox-borderColor and the check mark is --checkbox-color, each with a -hover and a -checked one; --checkbox-size is the box, and --checkbox-icon-size and --checkbox-borderRadius follow it (worked out, set one to fix it); a disabled checkbox is dimmed. --checkbox-gap is the space between the box and the text (half the paragraph gap). The label is a flex row: write its text in a <span>, and any link or <strong> inside that span, so the spaces around them are kept.
- `legend`: the heading of a fieldset: the same as label under its own token, with the same custom properties and options (`legend['labelBox']` gives it the box). It names the whole group: it gets the asterisk when any control after it is required, and keeps the default cursor.
- `fieldset`: takes the browser's border off a fieldset and lays its options out in a column, spaced by --form-gap (the paragraph gap by default). It is for a group of radios or checkboxes that has no frame of its own, with the legend as its heading.
- `form-requiredHere`: written inside a required label or legend, it puts the asterisk where the element sits instead of at the end of the label. Without it the asterisk is drawn on the label itself, which is what a label with plain text wants; a label ending in a link or a long sentence usually wants to say where the mark goes.

## PGS Options (component brackets)

- `inputForButtonGroup`: inside input's own bracket, `input['inputForButtonGroup']`: an input as an item of a buttonGroup, as btnForButtonGroup is for a button: no box of its own (a transparent border, which shows on hover), the radius of the buttons of the group (--buttonGroup-borderRadius-inner), and its height and its least block padding less the padding and the border of the group, so the group is as tall as a control outside it. Its border and background are --input-buttonGroup-border and --input-buttonGroup-background. Outside a group only the transparent box is left. The line before it is drawn by the item before it (an input has no pseudo-elements), so the input needs no wrapper; see Button group.
- `inputMini`: inside input's own bracket, `input['inputMini']`: a small input, as tall as a btnMini (--control-height-details, three quarters of --control-height) (--input-mini-minHeight) with the sides of a btnMini (--input-mini-padding, .9rem), to sit next to small buttons.
- `labelBox`: inside label's (or legend's) own bracket, `label['labelBox']`: the label in a white box with a border and rounded corners on every side, on one line, a text too long for it ending with an ellipsis (--label-box-background, --label-box-border, --label-box-borderWidth, --label-box-paddingInline, --label-box-paddingBlock, and --label-borderRadius as every label). In a failing form the box turns to the error colors.
- `labelTab`: inside label's own bracket, `label['labelTab']`: the box of labelBox as a tab, which it does not need next to it, rounded on the top corners only and with no border at the bottom. Its gap is --label-tab-gap, 0, and it stands --label-tab-offsetInline from the edges of the control (the radius of the label, set one to fix it), so it touches the control and opens into it wherever the two are written: in a `<label>` wrapper, in a div, or next to each other in the column of a form.

## PGS Data

- `formMessage`: defines a field-specific message with the syntax formMessage[Message text].
- `formMessageTitle`: defines a field-specific alert title with the syntax formMessageTitle[Title text].
- `formFieldErrorTitle`: defines the fallback title for validation errors on the form.
- `formFieldError`: defines the fallback description for one invalid field.
- `formFieldsError`: defines the summary shown when multiple fields are invalid.
- `formSuccessTitle`: defines the validation success title.
- `formSuccess`: defines the validation success description.

## PGS States

- `errorForm`: is applied at runtime to a form that fails validation.
- `errorField`: is applied at runtime to each field that fails validation.
- `errorFieldset`: is applied at runtime to a fieldset that fails validation (a group of radios or checkboxes), in place of errorField: neither the controls it groups, nor their labels, nor its legend are marked.
- `errorLabel`: is applied at runtime to the labels of each field that fails validation: the label that names the control with a for, the one that wraps it, a label written right before it. A fieldset that fails has none: it is marked errorFieldset and nothing inside it is.
- `success`: is applied at runtime to the form after successful validation.

## JavaScript API

- `new pgs.helper.formValidate(form, options)`: the JavaScript side of this component, which validates the form and drives the pgs-state and the pgs-data messages above. Its constructor and instance methods are documented in Form validate, not repeated here.

## Related elements

### PGS

- `select`: the select of the example, which keeps its own token; see Form Controls.
- `alertContainer`: written inside the form, it is where the errors and the success of the validation are shown, as an alert; a form without one gets a toast.
- `button`: provides the base styling for the primary submit action.
- `flex`: provides the flex layout; direction and spacing are flags in its bracket.
- `grid`: the two fields side by side in the last example, grid['column-2']; each field keeps --label-gap inside its own div. See Grid.

### PGS Options (component brackets)

- `btnMini`: a button flag: the small button next to the inputMini example.
- `row`: lays the inputMini example and its button on one row.
- `nowrap`: keeps them on that row.
- `btnStrong`: presents form submission as the primary action.
- `column-2`: inside grid's own bracket, two columns; see Grid.

### Other

- `formValidate`: belongs to Form validate, which lists it as generated: the PGS_formValidate constructor adds it to the form, and it enables the validation-state styles.

## CSS Variables

- `--form-gap`

## Output

Complete HTML form with required fields and plain labels, an example script for a custom rule, validation, and a success message, then the labelBox box on a label and on a legend, the labelTab labels on their own, and the same distance between label and control in a wrapper, next to each other and in a grid of two columns.

## JavaScript Usage

```js
import { pgs } from "mypgs";

const form = pgs(document).querySelector("form");

const password = form.querySelector('input[name="password"]');
const confirmPassword = form.querySelector('input[name="confirmPassword"]');

if (password && confirmPassword) {
    const formValidate = new pgs.helper.formValidate(form);

    //== new rules
    formValidate.addNewRule(() => {
        if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
            pgs(confirmPassword).data.setValueBrackets("formMessage", "Passwords do not match");
            return [confirmPassword, password];
        }
    });

    //== validate
    formValidate.validator(event => {
        const values = Object.fromEntries(new FormData(form));

        // Replace this log with a request to your backend.
        console.log(values);
    }, "submit");
}
```

## Examples

### Form

A form with required fields, validated by formValidate: each control under a plain label, a custom rule that compares the two passwords, and the alerts in the alertContainer.

```html
<form pgs="form" pgs-data="formFieldErrorTitle[Check the form] formFieldError[Complete this field] formFieldsError[Complete all required fields] formSuccessTitle[Submitted] formSuccess[Submitted successfully]" action="#" method="post">

    <label>
        <span pgs="label">Name</span>
        <input pgs="input" pgs-data="formMessageTitle[Name required] formMessage[Enter your name]" type="text" name="name" placeholder=" " required>
    </label>

    <label>
        <span pgs="label">Email</span>
        <input pgs="input" pgs-data="formMessage[Enter a valid email address]" type="email" name="email" placeholder=" " required>
    </label>

    <label>
        <span pgs="label">Password</span>
        <input pgs="input" pgs-data="formMessage[Enter a password]" type="password" name="password" autocomplete="new-password" placeholder=" " required>
    </label>

    <label>
        <span pgs="label">Confirm password</span>
        <input pgs="input" pgs-data="formMessage[Confirm your password]" type="password" name="confirmPassword" autocomplete="new-password" placeholder=" " required>
    </label>

    <label>
        <span pgs="label">Age</span>
        <input pgs="input" type="number" name="age" placeholder=" ">
    </label>

    <label>
        <span pgs="label">Disabled</span>
        <input pgs="input" disabled type="text" name="Disabled" placeholder=" ">
    </label>

    <label>
        <span pgs="label">Message</span>
        <textarea pgs="textarea" name="message" rows="5" placeholder=" " required></textarea>
    </label>

    <label pgs="label" for="formNotes">Notes</label>
    <textarea pgs="textarea" id="formNotes" name="notes" rows="3" placeholder=" "></textarea>

    <label>
        <span pgs="label">Country</span>
        <select pgs="select" name="country" required>
            <option value="" selected disabled>Choose a country</option>
            <option value="it">Italy</option>
            <option value="fr">France</option>
        </select>
    </label>

    <fieldset pgs="fieldset radio" pgs-data="formMessage[Choose a contact method]">
        <legend pgs="legend">Preferred contact method</legend>
        <label pgs="radio"><input type="radio" name="contactMethod" value="email" required> <span>Email</span></label>
        <label pgs="radio"><input type="radio" name="contactMethod" value="phone" required> <span>Phone</span></label>
        <label pgs="radio"><input type="radio" name="contactMethod" value="message" required> <span>Direct message</span></label>
    </fieldset>

    <fieldset pgs="fieldset checkbox" pgs-data="formMessage[Choose at least one topic]">
        <legend pgs="legend">Topics</legend>
        <label pgs="checkbox"><input type="checkbox" name="topics" value="news" required> <span>News</span></label>
        <label pgs="checkbox"><input type="checkbox" name="topics" value="offers" required> <span>Offers</span></label>
    </fieldset>

    <label pgs="checkbox">
        <input type="checkbox" name="privacy" required>
        <span>I accept the privacy policy</span>
    </label>

    <label pgs="checkbox">
        <input type="checkbox" name="terms" required>
        <span>I accept the <a href="#">terms of service</a><span pgs="form-requiredHere"></span></span>
    </label>

    <div pgs="alertContainer"></div>

    <button pgs="button['btnStrong']" type="submit">
        Submit
    </button>

</form>
```

### Box labels (labelBox)

labelBox puts the label in a box with a border and rounded corners, and on a legend it does the same for the heading of a fieldset.

```html
<form pgs="form" action="#" method="post">
    <label>
        <span pgs="label['labelBox']">Name</span>
        <input pgs="input" type="text" name="boxName" placeholder=" ">
    </label>

    <fieldset pgs="fieldset radio">
        <legend pgs="legend['labelBox']">Preferred contact method</legend>
        <label pgs="radio"><input type="radio" name="boxContact" value="email"> <span>Email</span></label>
        <label pgs="radio"><input type="radio" name="boxContact" value="phone"> <span>Phone</span></label>
    </fieldset>
</form>
```

### Tab labels (labelTab)

labelTab makes the label a tab instead of a box, rounded on the top corners only, touching the control: in a label wrapper or next to its control, joined by for and id.

```html
<form pgs="form" action="#" method="post">
    <label>
        <span pgs="label['labelTab']">Name</span>
        <input pgs="input" type="text" name="tabName" placeholder=" ">
    </label>

    <label pgs="label['labelTab']" for="formTabNotes">Notes</label>
    <textarea pgs="textarea" id="formTabNotes" name="tabNotes" rows="3" placeholder=" "></textarea>
</form>
```

### Small input (inputMini)

inputMini makes the input as tall as a btnMini, so the two sit on one row.

```html
<div pgs="flex['row' 'nowrap']">
    <input pgs="input['inputMini']" type="text" name="mini" placeholder="Code" aria-label="Code">
    <button pgs="button['btnMini']" type="button">Apply</button>
</div>
```

### Label and control in any container

The label keeps --label-gap from its control wherever the two are written: in a label wrapper, next to each other in the column of the form, or in a div of a grid. The gap of the form only separates one field from the next.

```html
<form pgs="form" action="#" method="post">
    <label>
        <span pgs="label">In a wrapper</span>
        <input pgs="input" type="text" name="gapWrapper" placeholder=" ">
    </label>

    <label pgs="label" for="formGapSibling">Next to its control</label>
    <input pgs="input" type="text" id="formGapSibling" name="gapSibling" placeholder=" ">

    <div pgs="grid['column-2']">
        <div>
            <label pgs="label" for="formGapFirst">First name</label>
            <input pgs="input" type="text" id="formGapFirst" name="gapFirst" placeholder=" ">
        </div>
        <div>
            <label pgs="label" for="formGapLast">Last name</label>
            <input pgs="input" type="text" id="formGapLast" name="gapLast" placeholder=" ">
        </div>
    </div>
</form>
```
