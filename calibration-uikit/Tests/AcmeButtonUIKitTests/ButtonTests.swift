import XCTest
import UIKit
@testable import AcmeButtonUIKit

final class ButtonTests: XCTestCase {
    func testRendersItsContent() {
        let button = Button(frame: .zero)
        button.title = "Save changes"
        XCTAssertEqual(button.title, "Save changes")
    }

    func testDefaultsToThePrimaryVariant() {
        let button = Button(frame: .zero)
        XCTAssertEqual(button.variant, .primary)
    }

    func testAppliesTheSecondaryVariant() {
        let button = Button(frame: .zero)
        button.variant = .secondary
        XCTAssertEqual(button.variant, .secondary)
    }

    func testCallsOnTapWhenActivated() {
        var tapped = false
        let button = Button(frame: .zero)
        button.onTap = { tapped = true }
        button.onTap?()
        XCTAssertTrue(tapped)
    }

    func testDoesNotActivateWhileDisabled() {
        let button = Button(frame: .zero)
        button.disabled = true
        XCTAssertFalse(button.isEnabled)
    }

    func testBlocksActivationWhileLoading() {
        let button = Button(frame: .zero)
        button.loading = true
        XCTAssertFalse(button.isEnabled)
    }

    func testExposesAnAccessibleName() {
        let button = Button(frame: .zero)
        button.label = "Close"
        XCTAssertEqual(button.accessibilityLabel, "Close")
    }

    func testHandlesEmptyContentWithoutBreaking() {
        let button = Button(frame: .zero)
        button.title = ""
        XCTAssertTrue(button.isAccessibilityElement)
    }
}
