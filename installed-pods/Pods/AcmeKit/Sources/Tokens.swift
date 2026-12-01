import UIKit

/// The pod's own design tokens.
public enum Tokens {
    public static let caption = UIFont.systemFont(ofSize: 12, weight: .semibold)
    public static let textInverse = UIColor(named: "TextInverse") ?? .white
    public static let accent = UIColor(named: "Accent") ?? .systemBlue
}
