# Menu

A menu shows a short list of actions, anchored to the control that opened it.

## When to use

Use Menu for a handful of actions that would crowd the surface if each had its
own control — a row's overflow actions, an account menu.

## When not to use

Do not use Menu to choose a value; use Select, so the control says what is
currently chosen. Do not use it for navigation between pages.

## Examples

```jsx
<MenuTrigger onToggle={toggle}>Actions</MenuTrigger>
```

```jsx
<Menu label="Row actions" open={open}>
  <MenuItem onSelect={rename}>Rename</MenuItem>
  <MenuItem onSelect={remove}>Delete</MenuItem>
</Menu>
```

```jsx
<!-- A disabled action stays visible and is not reachable by keyboard. -->
<MenuItem disabled>Archive</MenuItem>
```

## States

- `open` — the list of actions is showing.
- `disabled` — an item is visible and cannot be chosen.

## Accessibility

The list is a `menu` with an accessible name, each action is a `menuitem`, and a
disabled item is removed from the tab order rather than hidden.

## Why this fixture exists

Each part is in its **own file**, and they meet only in `src/Menu/public-api.ts`
— a barrel that declares no component itself. The prefixed-sibling rule needs
two prefixed exports in one module, so reading only local exports finds nothing
here and `Menu` reports no parts at all.

`MenuItemDescriptor` is exported beside `MenuItem` through `export *`, and is
there to be **left out**: a re-exported type is still not a component.
