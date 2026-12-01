import UIKit

/// A button triggers an action or event. Use it for operations the user performs
/// in place, such as submitting a form, opening a dialog, or confirming a
/// destructive action. For navigation between screens, use a Link instead so the
/// system's own affordances continue to work.
public final class Button: UIControl {
    /// Visual emphasis of the button.
    public enum Variant {
        case primary
        case secondary
        case ghost
    }

    private let stack = UIStackView()
    private let titleLabel = UILabel()
    private let iconView = UIImageView()
    private let spinner = UIActivityIndicatorView()

    private var pressed = false

    /// Visual emphasis of the button.
    public var variant: Variant = .primary {
        didSet { render() }
    }

    /// Prevents interaction and dims the button.
    public var disabled: Bool = false {
        didSet { render() }
    }

    /// Shows a pending indicator and blocks further activation.
    public var loading: Bool = false {
        didSet { render() }
    }

    /// Accessible name, when the button has no visible text of its own.
    public var label: String = "" {
        didSet { render() }
    }

    /// Rendered before the label.
    public var icon: UIImage? {
        didSet { render() }
    }

    /// Button content.
    public var title: String = "" {
        didSet { render() }
    }

    /// Fires when the button is activated by pointer or keyboard.
    public var onTap: (() -> Void)?

    public override init(frame: CGRect) {
        super.init(frame: frame)
        setUpViews()
    }

    public required init?(coder: NSCoder) {
        super.init(coder: coder)
        setUpViews()
    }

    private func setUpViews() {
        stack.addArrangedSubview(spinner)
        stack.addArrangedSubview(iconView)
        stack.addArrangedSubview(titleLabel)
        addSubview(stack)

        stack.axis = .horizontal
        stack.spacing = Spacing.small
        stack.isUserInteractionEnabled = false

        titleLabel.font = Typography.body
        titleLabel.textColor = Palette.textInverse
        titleLabel.lineBreakMode = .byTruncatingTail
        titleLabel.numberOfLines = 1

        iconView.tintColor = Palette.textInverse
        spinner.accessibilityElementsHidden = true

        backgroundColor = Palette.actionPrimary
        layer.cornerRadius = Radius.medium
        layer.borderWidth = 0
        directionalLayoutMargins = NSDirectionalEdgeInsets(
            top: Spacing.small,
            leading: Spacing.medium,
            bottom: Spacing.small,
            trailing: Spacing.medium
        )

        // Laid out against the directional anchors rather than left and right,
        // so the button mirrors itself in a right-to-left locale without the
        // consumer doing anything.
        stack.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: layoutMarginsGuide.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: layoutMarginsGuide.trailingAnchor),
            stack.topAnchor.constraint(equalTo: layoutMarginsGuide.topAnchor),
            stack.bottomAnchor.constraint(equalTo: layoutMarginsGuide.bottomAnchor),
        ])

        accessibilityTraits = .button
        isAccessibilityElement = true
        addTarget(self, action: #selector(handleTap), for: .touchUpInside)
        render()
    }

    @objc private func handleTap() {
        guard !disabled, !loading else { return }
        pressed = true
        render()
        onTap?()
    }

    private func render() {
        isEnabled = !disabled && !loading
        alpha = disabled ? 0.5 : 1
        titleLabel.text = title
        iconView.image = icon
        iconView.isHidden = icon == nil
        spinner.isHidden = !loading

        switch variant {
        case .primary:
            backgroundColor = Palette.actionPrimary
            titleLabel.textColor = Palette.textInverse
        case .secondary:
            backgroundColor = Palette.surfaceRaised
            titleLabel.textColor = Palette.textPrimary
        case .ghost:
            backgroundColor = Palette.surfaceTransparent
            titleLabel.textColor = Palette.textPrimary
        }

        accessibilityLabel = label.isEmpty ? title : label
        accessibilityValue = loading ? NSLocalizedString("Busy", comment: "Loading state") : nil
    }
}
