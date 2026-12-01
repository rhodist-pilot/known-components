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
<Button disabled>Unavailable</Button>
```

```tsx
// The loading state, which also blocks further activation.
<Button loading>Saving…</Button>
```

```tsx
// The error state, paired with a message the consumer renders.
<Button variant="secondary" onClick={retry}>
  Retry
</Button>
```

```tsx
// An empty label falls back to the accessible name from aria-label.
<Button aria-label="Close" onClick={close} />
```

```tsx
// Polymorphic rendering, for a control that must be an anchor.
<Button as="a" href="/docs">
  Read the docs
</Button>
```

## Accessibility

The button renders a native `button` element by default, so it is focusable and
keyboard-operable without additional handlers. Enter and Space activate it.
While `loading` is true, `aria-busy` is set and activation is blocked.
Motion respects `prefers-reduced-motion`.
