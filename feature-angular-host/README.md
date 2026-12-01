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
<acme-toggle [(checked)]="notifications">Notifications</acme-toggle>
```

```html
<!-- The on state. -->
<acme-toggle [checked]="true">Notifications</acme-toggle>
```

```html
<!-- The disabled state, which also blocks activation. -->
<acme-toggle [disabled]="true">Notifications</acme-toggle>
```

```html
<!-- Labelled from outside, with nothing projected. -->
<acme-toggle label="Notifications" [(checked)]="on"></acme-toggle>
```

## Accessibility

The toggle is its own host element, and everything assistive technology needs is
declared on it: `role="switch"`, `aria-checked` reflecting the state,
`aria-disabled` when it is off-limits, and a `tabindex` that removes it from the
tab order while disabled.

When nothing beside the toggle labels it — an icon-only row, for instance — pass
`label` to give it an accessible name.

Keyboard: Tab moves focus to the toggle; Enter and Space switch it.
