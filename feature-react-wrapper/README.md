# Badge

A badge marks something with a short status the reader cannot change. Use it for
counts, states and labels that describe an item rather than acting on it.

## When to use

Use Badge for a status the system decides — "New", "Beta", an unread count.

## When not to use

Do not use Badge for a value the reader chose and can remove; use Chip, which is
dismissible. Do not use it as a link or a button; it is not interactive.

## Examples

```jsx
<Badge>New</Badge>
```

```jsx
// The success tone.
<Badge tone="success">Published</Badge>
```

```jsx
// The subtle variant, an outline rather than a filled block.
<Badge tone="danger" subtle>
  Failing
</Badge>
```

```jsx
// Grouped, so the set has one accessible name.
<Badge.Group label="Build status">
  <Badge tone="success">Passing</Badge>
  <Badge tone="danger">2 failing</Badge>
</Badge.Group>
```

## Accessibility

`Badge.Group` carries `role="group"` and the group's `label`, so assistive
technology announces the set rather than a run of unrelated words.

A badge is not interactive and takes no focus. Where a badge carries the only
copy of a status, put that status in the surrounding text as well — a badge
reading "3" beside a heading tells a screen reader nothing about what there are
three of.

The tones are distinguished by more than colour: each carries its own text
contrast against its own background, and `subtle` changes the border rather than
only the fill.
