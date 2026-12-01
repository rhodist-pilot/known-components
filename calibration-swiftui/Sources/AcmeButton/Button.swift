import SwiftUI

/// A button triggers an action or event. Use it for operations the user performs
/// in place, such as submitting a form, opening a dialog, or confirming a
/// destructive action. For navigation between screens, use a Link instead so the
/// system's own affordances continue to work.
public struct Button<Content: View>: View {
    /// Visual emphasis of the button.
    public var variant: Variant = .primary

    /// Prevents interaction and dims the button.
    public var disabled: Bool = false

    /// Shows a pending indicator and blocks further activation.
    public var loading: Bool = false

    /// Accessible name, when the button has no visible text of its own.
    public var label: String = ""

    /// Fires when the button is activated by pointer or keyboard.
    public var onTap: (() -> Void)?

    /// Rendered before the label.
    public var icon: Image?

    /// Button content.
    @ViewBuilder public var content: () -> Content

    @State private var pressed = false

    /// Visual emphasis of the button.
    public enum Variant {
        case primary
        case secondary
        case ghost
    }

    public var body: some View {
        SwiftUI.Button(action: handleTap) {
            HStack(spacing: Spacing.small) {
                if loading {
                    ProgressView()
                        .accessibilityHidden(true)
                }
                if let icon {
                    icon
                }
                content()
            }
            .padding(.horizontal, Spacing.medium)
            .padding(.vertical, Spacing.small)
        }
        .font(Typography.body)
        .foregroundColor(foregroundColor)
        .background(backgroundColor)
        .cornerRadius(Radius.medium)
        .disabled(disabled || loading)
        .accessibilityLabel(label)
        .accessibilityValue(loading ? "Busy" : "")
        .accessibilityAddTraits(pressed ? .isSelected : [])
    }

    private var foregroundColor: Color {
        variant == .primary ? Color("TextInverse") : Color("TextPrimary")
    }

    private var backgroundColor: Color {
        switch variant {
        case .primary: return Color("ActionPrimary")
        case .secondary: return Color("SurfaceRaised")
        case .ghost: return Color("SurfaceTransparent")
        }
    }

    private func handleTap() {
        if disabled || loading { return }
        pressed = true
        onTap?()
    }
}
