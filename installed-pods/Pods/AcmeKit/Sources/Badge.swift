import UIKit

/// A badge labels a thing with a short, high-contrast word.
///
/// Installed rather than written, and scored exactly as a written component is.
public final class Badge: UIView {
    private let label = UILabel()

    /// The text the badge shows.
    public var text: String = "" {
        didSet { render() }
    }

    public override init(frame: CGRect) {
        super.init(frame: frame)
        setUpViews()
    }

    public required init?(coder: NSCoder) {
        super.init(coder: coder)
        setUpViews()
    }

    private func setUpViews() {
        addSubview(label)
        label.font = Tokens.caption
        label.textColor = Tokens.textInverse
        backgroundColor = Tokens.accent
        layer.cornerRadius = 4
        isAccessibilityElement = true
        render()
    }

    private func render() {
        label.text = text
        accessibilityLabel = text
    }
}
