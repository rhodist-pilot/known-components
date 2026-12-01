import UIKit

/// A price tag shows what something costs.
///
/// Written by this project, and compiled by the same adapter that compiles the
/// pod beside it — which is the comparison the audit exists to make.
public final class PriceTag: UIView {
    private let amountLabel = UILabel()

    /// The amount to show, already formatted.
    public var amount: String = "" {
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
        addSubview(amountLabel)
        amountLabel.font = UIFont.systemFont(ofSize: 16)
        amountLabel.textColor = .label
        isAccessibilityElement = true
        render()
    }

    private func render() {
        amountLabel.text = amount
        accessibilityLabel = amount
    }
}
