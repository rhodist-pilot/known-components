package com.acme.design

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.invisibleToUser
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription

/** Visual emphasis of the button. */
public enum class Variant {
    Primary,
    Secondary,
    Ghost,
}

/**
 * A button triggers an action or event. Use it for operations the user performs
 * in place, such as submitting a form, opening a dialog, or confirming a
 * destructive action. For navigation between screens, use a Link instead so the
 * system's own affordances continue to work.
 *
 * @param modifier Applied to the button's root, so a caller can lay it out.
 * @param variant Visual emphasis of the button.
 * @param disabled Prevents interaction and dims the button.
 * @param loading Shows a pending indicator and blocks further activation.
 * @param label Accessible name, when the button has no visible text of its own.
 * @param onTap Fires when the button is activated by pointer or keyboard.
 * @param icon Rendered before the label.
 * @param content Button content.
 */
@Composable
public fun Button(
    modifier: Modifier = Modifier,
    variant: Variant = Variant.Primary,
    disabled: Boolean = false,
    loading: Boolean = false,
    label: String = "",
    onTap: (() -> Unit)? = null,
    icon: ImageVector? = null,
    content: @Composable () -> Unit = {},
) {
    var pressed by remember { mutableStateOf(false) }

    val foregroundColor = if (variant == Variant.Primary) Tokens.TextInverse else Tokens.TextPrimary

    val backgroundColor = when (variant) {
        Variant.Primary -> Tokens.ActionPrimary
        Variant.Secondary -> Tokens.SurfaceRaised
        Variant.Ghost -> Tokens.SurfaceTransparent
    }

    // Qualified, because this component is itself called `Button`. The SwiftUI
    // translation writes `SwiftUI.Button` for the same reason.
    androidx.compose.material3.Button(
        onClick = { onTap?.invoke() },
        modifier = modifier
            .semantics {
                role = Role.Button
                contentDescription = label
                stateDescription = if (loading) "Busy" else ""
            },
        enabled = !disabled && !loading,
        shape = Radius.Medium,
        colors = ButtonDefaults.buttonColors(
            containerColor = backgroundColor,
            contentColor = foregroundColor,
        ),
    ) {
        Row(
            modifier = Modifier.padding(horizontal = Spacing.Medium, vertical = Spacing.Small),
            horizontalArrangement = Arrangement.spacedBy(Spacing.Small),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (loading) {
                CircularProgressIndicator(
                    modifier = Modifier.semantics { invisibleToUser() },
                    color = foregroundColor,
                )
            }
            if (icon != null) {
                Icon(imageVector = icon, contentDescription = null, tint = foregroundColor)
            }
            content()
        }
    }

    if (pressed) {
        pressed = false
        onTap?.invoke()
    }
}
