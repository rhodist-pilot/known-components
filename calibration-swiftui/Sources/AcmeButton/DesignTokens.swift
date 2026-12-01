import SwiftUI

/// Spacing steps, matching the `--space-*` custom properties the web packages use.
public enum Spacing {
    public static let small: CGFloat = 8
    public static let medium: CGFloat = 12
}

/// Corner radii, matching the `--radius-*` custom properties.
public enum Radius {
    public static let medium: CGFloat = 6
}

/// Type steps, matching the `--font-*` custom properties.
public enum Typography {
    public static let body = Font.system(size: 14, weight: .medium)
}
