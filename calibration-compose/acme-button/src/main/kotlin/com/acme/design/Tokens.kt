package com.acme.design

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * The design system's own values.
 *
 * A Kotlin object of constants, which is the idiomatic way an Android design
 * system publishes tokens and the direct counterpart of the Swift enum the iOS
 * fixture uses. Resolved by the compiler, so a renamed token is a build failure
 * rather than a silently missing colour.
 */
public object Tokens {
    public val ActionPrimary: Color = Color(0xFF1D4ED8)
    public val SurfaceRaised: Color = Color(0xFFF1F5F9)
    public val SurfaceTransparent: Color = Color(0x00000000)
    public val TextPrimary: Color = Color(0xFF0F172A)
    public val TextInverse: Color = Color(0xFFFFFFFF)
}

/** Spacing steps, in density-independent pixels. */
public object Spacing {
    public val Small: Dp = 4.dp
    public val Medium: Dp = 8.dp
    public val Large: Dp = 16.dp
}

/** Corner radii. */
public object Radius {
    public val Medium: RoundedCornerShape = RoundedCornerShape(6.dp)
}
