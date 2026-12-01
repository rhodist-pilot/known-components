import UIKit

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
    public static let body = UIFont.systemFont(ofSize: 14, weight: .medium)
}

/// Colours, read from the asset catalog so they follow the system appearance.
public enum Palette {
    public static let actionPrimary = UIColor(named: "ActionPrimary")!
    public static let textInverse = UIColor(named: "TextInverse")!
    public static let surfaceRaised = UIColor(named: "SurfaceRaised")!
    public static let textPrimary = UIColor(named: "TextPrimary")!
    public static let surfaceTransparent = UIColor(named: "SurfaceTransparent")!
}
