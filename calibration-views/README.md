# Acme Design System — Android Views

The Acme button, written a seventh time. Its React, Vue, Angular, Svelte, Lit,
SwiftUI and Compose translations are the same component, and the calibration
test compares what the adapters make of them.

This one shares a platform with the Compose translation and is read completely
differently: a class and an XML layout, against a function and its body.

Source: <https://github.com/acme/design-system>

## Usage

```xml
<com.acme.design.Button
    android:id="@+id/save"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:label="@string/save" />
```

Set the callback from code. There is no XML attribute for a listener, which is
why the interface is declared in two places: the attributes in `attrs.xml` for a
layout author, and the properties on the class for everyone else.

```kotlin
findViewById<Button>(R.id.save).onTap = { submit() }
```

```xml
<!-- The secondary variant. -->
<com.acme.design.Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:variant="secondary"
    app:label="@string/cancel" />
```

```xml
<!-- The disabled state. -->
<com.acme.design.Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:disabled="true"
    app:label="@string/continue_label" />
```

```xml
<!-- The loading state, which also blocks activation. -->
<com.acme.design.Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:loading="true"
    app:label="@string/saving" />
```

```kotlin
// Restyled without touching the component, through the platform's own
// override surface.
<com.acme.design.Button style="@style/Acme.Button.Compact" />
```

```xml
<!-- Wrapping content, which any ViewGroup accepts. -->
<com.acme.design.Button
    android:layout_width="wrap_content"
    android:layout_height="wrap_content">
    <ImageView android:src="@drawable/ic_save" />
</com.acme.design.Button>
```

## Guidance

Do use a button for an action taken in place: submitting, confirming, opening a
dialog. Do not use one for navigation between screens — a link keeps the
system's own affordances working, and a button does not.

Prefer letting the button take its text from the layout over relying on `label`
alone. `label` exists for the case where the button has no visible text of its
own, such as an icon-only button, and it becomes the `contentDescription`
TalkBack announces.

## Accessibility

The button renders a real `MaterialButton`, so TalkBack announces it as a button
and the D-pad and keyboard reach it without the component adding anything.
`label` becomes the content description, set from code because it changes with
the component's state and a layout cannot.

The pending indicator and the icon are marked
`android:importantForAccessibility="no"`, because announcing a spinner adds
nothing a user can act on.

Colours come from `res/values/colors.xml`, which follows the night-mode resource
qualifier. Contrast is not checked here: the pairing depends on the theme the
consuming application inflates the view under, which the component does not
choose.
