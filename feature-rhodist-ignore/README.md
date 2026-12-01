# Banner

A banner carries one message about the page as a whole, and sits at the top of
it so a reader meets it before the content it applies to.

## When to use

Use Banner for something true of the whole page — a degraded service, a trial
about to end, a change to terms. Use it once per page.

## When not to use

Do not use Banner for feedback about one action; use Toast, which appears where
the action happened and leaves on its own. Do not use it for a question that
blocks the reader; use Dialog.

## Examples

```html
<acme-banner message="Payments are running slowly this morning."></acme-banner>
```

```html
<!-- The warning tone, for something the reader may need to act on. -->
<acme-banner tone="warning" message="Your trial ends on Friday."></acme-banner>
```

```html
<!-- Dismissible, for a message the reader can reasonably put away. -->
<acme-banner message="We have refreshed the dashboard." dismissible></acme-banner>
```

## States

- `info` — the default, for something the reader should know.
- `warning` — for something the reader may need to act on.
- `dismissible` — the banner can be put away by the reader.

## Accessibility

The banner is a `status` region, so a screen reader announces it without taking
focus. The dismiss control is a real button with an accessible name.

## Files that are not components

Two files in this package carry a `rhodist-ignore` marker and are deliberately
absent from the audit:

- `src/BaseCard/BaseCard.vue` — the shared shell every card builds on. It is
  never rendered on its own, so the contract's questions have no answers for
  it.
- `src/Retired/Retired.vue` — kept so an older page still builds, and not part
  of the system.

Both are found by detection. They are withheld because the file says so.
