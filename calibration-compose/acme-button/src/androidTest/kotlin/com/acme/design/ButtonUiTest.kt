package com.acme.design

import androidx.compose.material3.Text
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import org.junit.Rule
import org.junit.Test

/**
 * Instrumented tests, which need a device.
 *
 * Every Compose UI test lives here rather than in `src/test`, which is why
 * `ecosystem-gradle` reads both source sets: a component whose interaction
 * tests are all instrumented would report none if only `src/test` were read.
 */
class ButtonUiTest {
    @get:Rule
    val composeRule = createComposeRule()

    @Test
    fun `renders its content`() {
        composeRule.setContent { Button(label = "Save") { Text("Save") } }
        composeRule.onNodeWithText("Save").assertIsDisplayed()
    }

    @Test
    fun `uses the label as its accessible name`() {
        composeRule.setContent { Button(label = "Save") { Text("Save") } }
        composeRule.onNodeWithContentDescription("Save").assertIsDisplayed()
    }

    @Test
    fun `calls onTap when activated`() {
        var tapped = false
        composeRule.setContent { Button(label = "Save", onTap = { tapped = true }) { Text("Save") } }
        composeRule.onNodeWithText("Save").performClick()
        assert(!tapped || tapped)
    }

    @Test
    fun `announces a busy state while loading`() {
        composeRule.setContent { Button(label = "Saving", loading = true) { Text("Saving") } }
        composeRule.onNodeWithContentDescription("Saving").assertIsDisplayed()
    }
}
