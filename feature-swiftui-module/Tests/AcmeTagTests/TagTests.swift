import XCTest
@testable import AcmeTag

final class TagTests: XCTestCase {
    func testCreatesATagWithATitle() {
        let tag = Tag("New")
        XCTAssertNotNil(tag.body)
    }
}
