package com.acme.design

import android.content.Context
import android.util.AttributeSet
import android.view.LayoutInflater
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.ProgressBar
import com.google.android.material.button.MaterialButton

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
 */
public class Button
    @JvmOverloads
    constructor(
        context: Context,
        attrs: AttributeSet? = null,
        defStyleAttr: Int = 0,
    ) : FrameLayout(context, attrs, defStyleAttr) {
        private val root: View = LayoutInflater.from(context).inflate(R.layout.acme_button, this, true)
        private val button: MaterialButton = root.findViewById(R.id.acme_button_control)
        private val spinner: ProgressBar = root.findViewById(R.id.acme_button_spinner)
        private val icon: ImageView = root.findViewById(R.id.acme_button_icon)

        private var pressed: Boolean = false

        /** Visual emphasis of the button. */
        public var variant: Variant = Variant.Primary
            set(value) {
                field = value
                render()
            }

        /** Prevents interaction and dims the button. */
        public var disabled: Boolean = false
            set(value) {
                field = value
                render()
            }

        /** Shows a pending indicator and blocks further activation. */
        public var loading: Boolean = false
            set(value) {
                field = value
                render()
            }

        /** Accessible name, when the button has no visible text of its own. */
        public var label: String = ""
            set(value) {
                field = value
                render()
            }

        /** Fires when the button is activated by pointer or keyboard. */
        public var onTap: (() -> Unit)? = null

        init {
            context.obtainStyledAttributes(attrs, R.styleable.Button).apply {
                variant = Variant.entries[getInt(R.styleable.Button_variant, 0)]
                disabled = getBoolean(R.styleable.Button_disabled, false)
                loading = getBoolean(R.styleable.Button_loading, false)
                label = getString(R.styleable.Button_label).orEmpty()
                recycle()
            }

            // One listener on the control rather than on each rendered child: a
            // touch inside the button reaches the control, and a listener on the
            // view itself needs no removing because the two are collected
            // together.
            button.setOnClickListener {
                if (disabled || loading) return@setOnClickListener
                pressed = true
                render()
                onTap?.invoke()
            }
        }

        private fun render() {
            button.isEnabled = !disabled && !loading
            button.contentDescription = label.ifEmpty { null }
            button.isActivated = pressed
            spinner.visibility = if (loading) View.VISIBLE else View.GONE
            icon.visibility = if (icon.drawable == null) View.GONE else View.VISIBLE
        }
    }
