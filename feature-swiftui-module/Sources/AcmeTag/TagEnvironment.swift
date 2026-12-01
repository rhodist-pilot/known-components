import SwiftUI

/// What a tag means.
public enum TagIntent {
    case neutral, success, danger
}

/// How large a tag is.
public enum TagSize {
    case medium
    case large
}

extension EnvironmentValues {
    @Entry var tagIntent: TagIntent = .neutral
    @Entry var tagSize: TagSize = .medium
}

public extension View {
    /// Sets what every tag inside this view means.
    func tagIntent(_ intent: TagIntent) -> some View {
        self.environment(\.tagIntent, intent)
    }

    /// Sets how large every tag inside this view is.
    func tagSize(_ size: TagSize) -> some View {
        self.environment(\.tagSize, size)
    }
}
