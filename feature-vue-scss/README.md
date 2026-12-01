# Callout

A callout draws attention to something that sits beside the main flow — a
prerequisite, a caveat, a consequence — without taking the page over the way a
dialog does.

## When to use

Use Callout for information the reader needs while reading the surrounding
page, and can act on later or not at all.

## When not to use

Do not use Callout for anything that must be acknowledged before continuing;
that is a dialog. Do not use it for the result of an action the reader just
took — a toast says that and then gets out of the way.

## Examples

```vue
<Callout title="Before you start">You will need an API key.</Callout>
```

```vue
<!-- The warning tone. -->
<Callout tone="warning" title="This cannot be undone">
  Deleting a workspace removes every project in it.
</Callout>
```

```vue
<!-- Collapsible, for a long aside. -->
<Callout title="How rates are calculated" collapsible>
  <RateExplanation />
</Callout>
```

## Styling

The stylesheet is SCSS and takes every spacing, colour and type value from
`src/styles/_variables.scss`. The accent stripe is the one runtime value:
`var(--callout-accent)` is a custom property, so a theme can move it after the
stylesheet has shipped, while the Sass variables are substituted by the build
and cannot.

## Accessibility

The callout is a `role="note"` region labelled by its own title, so a screen
reader can reach it and say what it is about. The collapse control has an
accessible name, because a minus sign is not one.

A callout is not an alert. It does not announce itself, and nothing in it
should be the only place a reader can learn something they need.
