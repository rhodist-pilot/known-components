# Alert

An alert tells the reader that something happened they did not ask about — a
payment failed, a draft saved, a session is about to end. Use it for a message
the reader needs now, in the place they are already looking.

## When to use

Use Alert for something that happened and that the reader should know about
before carrying on.

## When not to use

Do not use Alert for a persistent status that never changes; use Badge. Do not
use it to ask a question the reader must answer; use Dialog, which takes focus.

## Examples

```jsx
<Alert text="Draft saved" />
```

```jsx
// The danger tone, which announces assertively rather than politely.
<Alert text="Payment failed" tone="danger" closable onClose={retry} />
```

```jsx
// A set of alerts with one accessible name, and its loading state.
<AlertList label="Notifications" loading={pending}>
  <Alert text="Draft saved" />
</AlertList>
```

## Accessibility

Alert carries `role="alert"`, and its `aria-live` follows its tone: a danger or
warning alert announces assertively, and everything else politely, because
interrupting the reader for a saved draft is worse than telling them late.

A closable alert's close control is a real `button` with an `aria-label` naming
what it dismisses, since "Dismiss" on its own says nothing about which alert it
belongs to when several are on screen.

`AlertList` carries `role="list"` and the set's `label`, and marks itself
`aria-busy` while it is loading.

Keyboard: Tab reaches each close control; Enter and Space activate it.
