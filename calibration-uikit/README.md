# Acme Design System — UIKit

The Acme button, written an eighth time. Its React, Vue, Angular, Svelte, Lit,
SwiftUI, Compose and Android View translations are the same component, and the
calibration test compares what the adapters make of them.

This one shares a platform with the SwiftUI translation and is read completely
differently: a class that assembles its subviews, against a struct that computes
a `body`.

Source: <https://github.com/acme/design-system>

## Usage

```swift
let button = Button(frame: .zero)
button.title = "Save changes"
button.onTap = { submit() }
```

The component is a view, so a consumer holds it, constrains it and taps it. That
is why it exposes no `modifier` equivalent: there is nothing to forward, because
the caller already has the object.

```swift
// The secondary variant.
let cancel = Button(frame: .zero)
cancel.variant = .secondary
cancel.title = "Cancel"
```

```swift
// The disabled state.
let button = Button(frame: .zero)
button.disabled = true
```

```swift
// The loading state, which also blocks activation.
let button = Button(frame: .zero)
button.loading = true
```

```swift
// With an icon before the label.
let button = Button(frame: .zero)
button.icon = UIImage(systemName: "square.and.arrow.down")
button.title = "Save"
```

```swift
// An icon-only button, which needs a label to be announced.
let button = Button(frame: .zero)
button.icon = UIImage(systemName: "xmark")
button.label = "Close"
```

## Guidance

Do use a button for an action taken in place: submitting, confirming, opening a
sheet. Do not use one for navigation between screens — a navigation link keeps
the system's own affordances working, and a button does not.

Prefer setting `title` over relying on `label` alone. `label` exists for the case
where the button has no visible text of its own, such as an icon-only button, and
it becomes the `accessibilityLabel` VoiceOver announces.

## Accessibility

The button declares `accessibilityTraits = .button`, so VoiceOver announces it as
a button and Full Keyboard Access reaches it. `isAccessibilityElement` is set on
the component itself, which is what stops the label and the spinner being
announced as three separate elements.

`label` becomes the accessibility label; when the button is loading, its
accessibility value announces "Busy" so a VoiceOver user learns that activation
is blocked rather than silently failing. The pending indicator sets
`accessibilityElementsHidden`, because announcing a spinner adds nothing a user
can act on.

The layout is constrained against the leading and trailing anchors rather than
left and right, so the button mirrors itself in a right-to-left locale without
the consumer doing anything.

Colours come from the asset catalog, which resolves them against the trait
collection in force — so they follow light and dark mode. Contrast is not
checked here: the foreground and the background are set several statements
apart, and whether the two are ever drawn on one another depends on the
hierarchy resolving the way the constraints intend.
