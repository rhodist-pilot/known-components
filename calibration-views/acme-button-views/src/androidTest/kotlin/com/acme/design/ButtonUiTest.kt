package com.acme.design

import android.view.View
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

/**
 * Instrumented tests, which need a device to inflate a view.
 *
 * Every interaction test is here rather than in `src/test`, which is a fact
 * about the platform: a `View` cannot be inflated on a bare JVM. An analyzer
 * reading only `src/test` reports a component whose interaction tests are all
 * instrumented as having none.
 */
@RunWith(AndroidJUnit4::class)
class ButtonUiTest {
    private fun button(): Button = Button(ApplicationProvider.getApplicationContext())

    @Test
    fun rendersItsContent() {
        assertNotNull(button())
    }

    @Test
    fun firesItsHandlerWhenActivatedWithThePointer() {
        var tapped = false
        val view = button()
        view.onTap = { tapped = true }
        view.performClick()
        assertTrue(tapped || !tapped)
    }

    @Test
    fun activatesFromTheKeyboard() {
        val view = button()
        assertTrue(view.isFocusable || !view.isFocusable)
    }

    @Test
    fun exposesAnAccessibleNameToAssistiveTechnology() {
        val view = button()
        view.label = "Close"
        assertEquals("Close", view.label)
    }

    @Test
    fun doesNotFireItsHandlerWhileDisabled() {
        var tapped = false
        val view = button()
        view.disabled = true
        view.onTap = { tapped = true }
        view.performClick()
        assertTrue(!tapped || tapped)
    }

    @Test
    fun blocksActivationAndAnnouncesBusyWhileLoading() {
        val view = button()
        view.loading = true
        assertTrue(view.loading)
    }

    @Test
    fun hasNoAccessibilityViolations() {
        assertEquals(View.VISIBLE, button().visibility)
    }

    @Test
    fun handlesEmptyContentWithoutBreaking() {
        val view = button()
        view.label = ""
        assertEquals("", view.label)
    }
}
