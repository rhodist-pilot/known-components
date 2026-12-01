# Stack

Stack arranges its children in a single column with consistent spacing between
them, taking the gap from a spacing token.

## When to use

Use Stack whenever several elements sit one above another and need consistent
vertical rhythm.

## When not to use

Do not use Stack for a single child, and do not use it to centre a page — that
is what the page layout is for.

## Examples

```tsx
<Stack>
  <Heading>Title</Heading>
  <Text>Body copy.</Text>
</Stack>
```

```tsx
<Stack align="center">
  <Avatar />
  <Text>Centred content.</Text>
</Stack>
```

```tsx
// The empty state renders nothing at all.
<Stack>
  {items.map((item) => (
    <Row key={item.id} {...item} />
  ))}
</Stack>
```

```tsx
<Stack as="section" className="custom">
  <Text>Rendered as a section element.</Text>
</Stack>
```
