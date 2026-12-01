# Banner

A banner announces something about the page it sits at the top of — a migration
in progress, a trial running out, a region that is degraded.

Every code block below is written in a shape the regex that used to read this
file could not match, and the two components documented here share one document
on purpose.

<!--
  Kept out of the published documentation while this API settles.

  A scan of the raw file reads the block inside this comment as a usage example
  and credits the component for documentation nobody can see.

  ```jsx
  <Banner tone="ghost">Not shipped yet.</Banner>
  ```
-->

## Installing

```sh
# Usage
npm install @fixture/feature-markdown-outliers
```

## Examples

A fence whose info string carries more than a language, which is how a
documentation site marks up the file a sample belongs to:

```jsx title="App.jsx"
<Banner tone="info">Scheduled maintenance begins at 02:00 UTC.</Banner>
```

A fence with a space between the backticks and the language:

``` jsx
<Banner tone="warning" dismissible onDismiss={close}>
  Your trial ends in three days.
</Banner>
```

A tilde fence, which is ordinary markdown:

~~~jsx
<Banner tone="info" loading>
  Applying your changes.
</Banner>
~~~

A fence carrying no language at all:

```
<Banner tone="success">Everything is up to date.</Banner>
```

A fence indented under a list item, which is how a numbered set-up guide is
written:

1. Put the banner above the page's own heading:

   ```jsx
   <Banner tone="info">Read-only while we migrate.</Banner>
   ```

2. Nothing else is needed.

A fence opened with four backticks so that it can hold a three-backtick one:

````markdown
Write it like this:

```jsx
<Banner tone="info">A banner in a documentation sample.</Banner>
```
````

And a block that is indented rather than fenced, which is how this document
shows rendered output rather than how the component is used:

    <Banner tone="info">Indented, and therefore not an example.</Banner>

## Toast

```jsx
<Toast duration={2000}>Saved.</Toast>
```

## Accessibility

The banner is a `role="region"` and sets `aria-busy` while it is waiting, so a
screen reader announces that the page is working rather than saying nothing at
all. The dismiss control has an accessible name, because a multiplication sign
is not one.
