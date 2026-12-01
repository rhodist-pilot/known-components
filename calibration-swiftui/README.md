# Button

A button triggers an action or event. Use it for operations the user performs in
place, such as submitting a form, opening a dialog, or confirming a destructive
action.

Part of the Acme design system: <https://github.com/acme/design-system>.

## When to use

Use Button for an action that happens on the current screen — submitting,
saving, opening a sheet, confirming.

## When not to use

Do not use Button for navigation between screens. Use Link instead, so the
system's own affordances — long press to preview, drag out, open in a new window
— continue to work.

## Examples

```swift
Button(onTap: save) { Text("Save changes") }
```

```swift
// The default state.
Button(variant: .primary) { Text("Continue") }
```

```swift
// The disabled state.
Button(disabled: true) { Text("Continue") }
```

```swift
// The loading state, which also blocks activation.
Button(loading: true) { Text("Saving…") }
```

```swift
// With an icon before the content.
Button(icon: { Image(systemName: "square.and.arrow.down") }) { Text("Save") }
```

## Accessibility

The button renders a real `SwiftUI.Button`, so it is focusable and operable with
VoiceOver, Switch Control and Full Keyboard Access without any extra handling.

`accessibilityValue` reflects the loading state, and the `isSelected` trait
reflects activation. When the button has no visible text — an icon-only button —
pass `label` to give it an accessible name.

Keyboard: Tab moves focus to the button; Return and Space activate it.
