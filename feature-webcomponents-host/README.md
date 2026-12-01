# Toggle

A toggle switches a single setting on or off, taking effect immediately. Use it
where a change needs no confirmation.

## When to use

Use Toggle for a setting that applies the moment it changes — notifications on
or off, dark mode, a feature flag.

## When not to use

Do not use Toggle inside a form the user submits; use Checkbox, so the change is
not applied until the form is. Do not use it for a one-off action; use Button.

## Examples

```html
<acme-toggle label="Notifications"></acme-toggle>
```

```html
<!-- The on state. -->
<acme-toggle checked label="Notifications"></acme-toggle>
```

```html
<!-- The disabled state, which also blocks activation. -->
<acme-toggle disabled label="Notifications"></acme-toggle>
```

```html
<!-- Restyled from outside, through the parts it exposes. -->
<style>
  acme-toggle::part(track) {
    background-color: rebeccapurple;
  }
</style>
```

## Accessibility

The toggle is its own host element, and everything assistive technology needs is
declared on it through `ElementInternals`: `role="switch"`, `aria-checked`
reflecting the state, `aria-disabled` when it is off-limits, and a `tabindex`
that puts it in the tab order.

Declaring semantics through `ElementInternals` rather than as attributes means a
consumer can still override any of them from the outside, which an attribute the
component keeps rewriting cannot.

`label` gives the toggle an accessible name, since it projects no content of its
own.

Keyboard: Tab moves focus to the toggle; Enter and Space switch it.
