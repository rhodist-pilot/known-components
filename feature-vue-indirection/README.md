# Chip

A chip labels something with a short tag the reader can dismiss. Use it for
filters a reader has applied, for recipients on a message, and for anything else
where a small removable label stands for a choice.

## When to use

Use Chip for a value the reader chose and can take back — an applied filter, a
selected tag, a recipient.

## When not to use

Do not use Chip for a status the reader cannot change; use Badge, which is not
dismissible. Do not use it as a button; use Button.

## Examples

```js
h(Chip, { label: "Unread" });
```

```js
// The dismissible state, which adds the close control.
h(Chip, { label: "Unread", dismissible: true, onDismiss: clearFilter });
```

```js
// Grouped, so the set has one accessible name.
h(ChipGroup, { label: "Active filters" }, () => [
  h(Chip, { label: "Unread" }),
  h(Chip, { label: "Starred" }),
]);
```

## Accessibility

`ChipGroup` carries `role="group"` and the group's `label`, so assistive
technology announces the set rather than a run of unrelated labels.

A dismissible chip's close control is a real `button` with an `aria-label`
naming what it dismisses, because "×" on its own says nothing about which chip
it belongs to.

Keyboard: Tab reaches each dismiss control; Enter and Space activate it.
