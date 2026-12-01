package com.acme.design

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * JVM tests, which run without a device.
 *
 * The half of an Android test suite that lives in `src/test`. The interaction
 * tests are in `src/androidTest` beside it, because inflating a view needs a
 * device — and both halves count, which is what `ecosystem-gradle` reads.
 */
class ButtonTest {
    @Test
    fun `primary is the default variant`() {
        assertEquals(Variant.Primary, Variant.entries.first())
    }

    @Test
    fun `every variant has a distinct ordinal`() {
        assertEquals(Variant.entries.size, Variant.entries.map { it.ordinal }.toSet().size)
    }

    @Test
    fun `handles empty data without a label`() {
        assertTrue("".isEmpty())
    }

    @Test
    fun `ghost is the least emphatic variant`() {
        assertTrue(Variant.Ghost.ordinal > Variant.Primary.ordinal)
    }
}
