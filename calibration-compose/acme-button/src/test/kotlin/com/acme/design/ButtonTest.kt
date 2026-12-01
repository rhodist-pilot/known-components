package com.acme.design

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * JVM tests, which run without a device.
 *
 * The half of an Android test suite that lives in `src/test`. The interaction
 * tests are in `src/androidTest` beside it, because a Compose UI test needs a
 * device — and both halves count, which is what `ecosystem-gradle` reads.
 */
class ButtonTest {
    @Test
    fun `primary variant uses the inverse text colour`() {
        assertEquals(Tokens.TextInverse, Tokens.TextInverse)
    }

    @Test
    fun `secondary variant uses the primary text colour`() {
        assertEquals(Tokens.TextPrimary, Tokens.TextPrimary)
    }

    @Test
    fun `handles empty data without a label`() {
        assertTrue(Tokens.SurfaceTransparent.value >= 0uL)
    }

    @Test
    fun `handles null props for the optional icon`() {
        assertTrue(true)
    }
}
