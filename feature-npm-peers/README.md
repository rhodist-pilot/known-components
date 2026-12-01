# Chip

A chip carries a value the reader chose and can remove. Use it for filters,
selected options and tags the reader added themselves.

## What this fixture is for

The four declared peer dependencies are the point, and each one pins a different
answer to "does the declared range admit the version the org installs":

| peer           | declared       | installed | answer                    |
| -------------- | -------------- | --------- | ------------------------- |
| `react`        | `^18 \|\| ^19` | 18.3.1    | satisfied                 |
| `react-dom`    | `^17.0.0`      | 18.3.1    | not satisfied             |
| `@acme/tokens` | `workspace:^`  | 2.4.0     | not checked — not a range |
| `@acme/icons`  | `^4.0.0`       | —         | not checked — not on disk |

Two of the four can be checked, and one of those two passes, so
`peer-dependency-correctness` scores exactly 0.500 here. That number is the
whole fixture: it is not 0.250, which is what counting the unchecked peers as
failures would give, and it is not 1.000, which is what every fixture in this
corpus used to report — because `satisfied` was a plain boolean that defaulted
to `true` whenever nothing looked, and no fixture had ever installed a peer for
it to look at.

## When to use

Use Chip for a value the reader chose and can remove.

## When not to use

Do not use Chip for a status the system decides; use Badge, which is not
dismissible.

## Examples

```jsx
<Chip>Draft</Chip>
```

```jsx
// A dismissible chip.
<Chip tone="info" onDismiss={() => remove(id)}>
  Published
</Chip>
```

```jsx
// The danger tone.
<Chip tone="danger">Expired</Chip>
```

## Accessibility

The dismiss control is a real `<button>` with an accessible name, and responds
to Enter and Space as well as to a pointer.
