# Acme Design System — Compose

The Acme button, written a sixth time. Its React, Vue, Angular, Svelte and
SwiftUI translations are the same component, and the calibration test compares
what the adapters make of them.

Source: <https://github.com/acme/design-system>

## Usage

```kotlin
Button(label = "Save", onTap = { submit() }) {
    Text("Save")
}
```

Pass a `modifier` to lay the button out — it is applied to the root, so a caller
can position, size or animate it without the component knowing.

```kotlin
Button(
    modifier = Modifier.fillMaxWidth(),
    variant = Variant.Secondary,
    label = "Cancel",
) {
    Text("Cancel")
}
```

## Guidance

Do use a button for an action taken in place: submitting, confirming, opening a
dialog. Do not use one for navigation between screens — a link keeps the
system's own affordances working, and a button does not.

Prefer passing `content` over relying on `label` alone. `label` exists for the
case where the button has no visible text of its own, such as an icon-only
button, and it becomes the `contentDescription` TalkBack announces.

## Accessibility

The button declares `Role.Button`, so TalkBack announces it as a button and the
D-pad and keyboard reach it. `label` becomes the content description; when the
button is loading, `stateDescription` announces "Busy" so a screen reader user
learns that activation is blocked rather than silently failing.

The pending indicator is marked `invisibleToUser`, because announcing a spinner
adds nothing a user can act on — the state description already says what is
happening.

Colour pairs come from `Tokens`, which the compiler resolves. Contrast is
checked against the primary variant's pairing.
