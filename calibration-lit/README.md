# Button

A button triggers an action or event. Use it for operations the user performs in
place, such as submitting a form, opening a dialog, or confirming a destructive
action.

## When to use

Use Button for an action that happens on the current page — submitting, saving,
opening an overlay, confirming.

## When not to use

Do not use Button for navigation between pages. Use Link instead, so the
browser's own affordances — open in new tab, copy address, middle click —
continue to work.

## Examples

```html
<acme-button>Save changes</acme-button>
```

```html
<!-- The default state. -->
<acme-button variant="primary">Continue</acme-button>
```

```html
<!-- The disabled state. -->
<acme-button disabled>Continue</acme-button>
```

```html
<!-- The loading state, which also blocks activation. -->
<acme-button loading>Saving…</acme-button>
```

```html
<!-- With an icon in the named slot. -->
<acme-button>
  <acme-save-icon slot="icon"></acme-save-icon>
  Save
</acme-button>
```

## Accessibility

The button renders a real `<button>` inside its shadow root, so it is focusable
and operable with both Enter and Space without any extra handling.

`aria-busy` reflects the loading state, and `aria-pressed` reflects activation.
When the button has no visible text — an icon-only button — set `label` to give
it an accessible name.

Keyboard: Tab moves focus to the button; Enter and Space activate it.
