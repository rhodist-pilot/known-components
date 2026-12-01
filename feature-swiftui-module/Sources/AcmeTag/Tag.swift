import SwiftUI

/// A tag labels content with a short category.
///
/// Its storage is private and its interface is elsewhere in the module: the
/// initializers a consumer calls are in `Tag+Init.swift`, and its intent and
/// size are environment values set by the modifiers in
/// `TagEnvironment.swift`. That is how a SwiftUI design system of any size is
/// written, and reading this file alone finds no input at all.
public struct Tag: View {
    private let title: String
    private let icon: Image?

    @Environment(\.tagIntent) private var intent
    @Environment(\.tagSize) private var size
    // A system value: no modifier in this module sets it, so it is not an input.
    @Environment(\.isEnabled) private var isEnabled

    init(title: String, icon: Image?) {
        self.title = title
        self.icon = icon
    }

    public var body: some View {
        HStack(spacing: 4) {
            if let icon {
                icon
                    .accessibilityHidden(true)
            }
            Text(title)
        }
        .padding(.horizontal, size == .large ? 12 : 8)
        .foregroundColor(intent == .danger ? Color("TextDanger") : Color("TextPrimary"))
        .opacity(isEnabled ? 1 : 0.5)
    }
}
