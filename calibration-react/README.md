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

```tsx
<Button onClick={save}>Save changes</Button>
```

```tsx
// The default state.
<Button variant="primary">Continue</Button>
```

```tsx
// The disabled state.
<Button disabled>Continue</Button>
```

```tsx
// The loading state, which also blocks activation.
<Button loading>Saving…</Button>
```

```tsx
// With an icon before the label.
<Button icon={<SaveIcon />}>Save</Button>
```

## Accessibility

The button renders a real `<button>`, so it is focusable and operable with both
Enter and Space without any extra handling.

`aria-busy` reflects the loading state, and `aria-pressed` reflects activation.
When the button has no visible text — an icon-only button — pass `label` to give
it an accessible name.

Keyboard: Tab moves focus to the button; Enter and Space activate it.
