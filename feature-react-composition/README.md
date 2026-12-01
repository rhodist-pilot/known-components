# Dialog

A modal dialog: a window that takes over the page until the reader deals with
it. Use it for a decision the reader must make before anything else continues.

## When to use

Use Dialog for a confirmation, a short form, or anything that must be answered
before the underlying page is usable again.

## When not to use

Do not use Dialog for information the reader can ignore; use an inline message.
Do not stack dialogs — a dialog opened from a dialog is a sign the first one is
asking too much.

## Examples

```jsx
<Dialog title="Delete this project?" open onDismiss={close}>
  This cannot be undone.
</Dialog>
```

```jsx
// Rendered as a form, so the browser handles submission.
<Dialog title="Rename" as="form" open onDismiss={close}>
  <input name="name" aria-label="Project name" />
</Dialog>
```

## Accessibility

The dialog carries `role="dialog"` and `aria-modal="true"`, and its `title` is
rendered as the heading so the accessible name and the visible name are the same
string.

Dismissal is a real button rather than a decorated `div`, so it is reachable by
keyboard and announced as a button.
