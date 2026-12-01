# Tag

A tag labels an item with a short word or two. A removable tag carries a button
that takes it away.

## When to use

Use Tag for labels the reader applied or can remove, such as filters.

## When not to use

Do not use Tag for a status the system decides; use Badge.

## Examples

```tsx
<Tag>Beta</Tag>
```

```tsx
<Tag onRemove={() => remove("draft")}>Draft</Tag>
```
