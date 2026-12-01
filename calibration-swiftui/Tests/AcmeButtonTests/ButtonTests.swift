import XCTest
import SwiftUI
@testable import AcmeButton

final class ButtonTests: XCTestCase {
    func testRendersItsContent() {
        let button = Button(content: { Text("Save changes") })
        XCTAssertNotNil(button.body)
    }

    func testDefaultsToThePrimaryVariant() {
        let button = Button(content: { Text("Continue") })
        XCTAssertEqual(button.variant, .primary)
    }

    func testAppliesTheSecondaryVariant() {
        let button = Button(variant: .secondary, content: { Text("Continue") })
        XCTAssertEqual(button.variant, .secondary)
    }

    func testCallsOnTapWhenActivated() {
        var tapped = false
        let button = Button(
            onTap: { tapped = true },
            content: { Text("Save") }
        )
        button.onTap?()
        XCTAssertTrue(tapped)
    }

    func testDoesNotCallOnTapWhenDisabled() {
        var tapped = false
        let button = Button(
            disabled: true,
            onTap: { tapped = true },
            content: { Text("Save") }
        )
        button.onTap?()
        XCTAssertFalse(tapped)
    }

    func testDoesNotCallOnTapWhileLoading() {
        var tapped = false
        let button = Button(
            loading: true,
            onTap: { tapped = true },
            content: { Text("Saving…") }
        )
        button.onTap?()
        XCTAssertFalse(tapped)
    }

    func testUsesTheLabelAsItsAccessibleName() {
        let button = Button(label: "Save changes", content: { EmptyView() })
        XCTAssertEqual(button.accessibilityLabel, "Save changes")
    }

    func testRendersWithEmptyContent() {
        let button = Button(content: { EmptyView() })
        XCTAssertNotNil(button.body)
    }
}
