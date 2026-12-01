# Field

A field pairs a label with a single-line text input and the message that
explains why an answer was rejected.

## When to use

Use Field wherever a form asks for one short answer — a name, an email address,
a search term.

## When not to use

Do not use Field for a longer answer; use Textarea. Do not use it for a choice
between fixed options; use Select, so the control matches the shape of the
answer.

## Examples

```html
<acme-field label="Email"></acme-field>
```

```html
<!-- With help text under the input. -->
<acme-field label="Email"> We only use this to send receipts. </acme-field>
```

```html
<!-- The invalid state, which is what the validation message drives. -->
<acme-field label="Email" validation-message="That is not an email address"></acme-field>
```

```html
<!-- The disabled state, which also blocks input. -->
<acme-field label="Email" disabled></acme-field>
```

## Accessibility

The label is associated with the input by `for`, so clicking it moves focus and
assistive technology reads the two together. The validation message is
referenced by `aria-describedby` and announced with the input rather than after
it, and `aria-invalid` reflects whether there is a message at all.

Keyboard: Tab moves focus to the input; the field does nothing else with the
keyboard, because a text input already does everything a text input should.
