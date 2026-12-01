package com.acme.design

import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview

/**
 * Previews are this platform's stories.
 *
 * One per state the contract asks about, named so the documentation analyzer
 * can read which state each demonstrates — the same convention a Storybook
 * story and a SwiftUI `#Preview` follow.
 */

@Preview
@Composable
private fun ButtonDefault() {
    Button(label = "Save") { Text("Save") }
}

@Preview
@Composable
private fun ButtonDisabled() {
    Button(label = "Save", disabled = true) { Text("Save") }
}

@Preview
@Composable
private fun ButtonLoading() {
    Button(label = "Saving", loading = true) { Text("Saving") }
}

@Preview
@Composable
private fun ButtonSecondary() {
    Button(label = "Cancel", variant = Variant.Secondary) { Text("Cancel") }
}

@Preview
@Composable
private fun ButtonGhost() {
    Button(label = "Dismiss", variant = Variant.Ghost) { Text("Dismiss") }
}

@Preview
@Composable
private fun ButtonError() {
    Button(label = "Retry", variant = Variant.Secondary) { Text("Retry") }
}

@Preview
@Composable
private fun ButtonEmpty() {
    Button(label = "Empty") {}
}
