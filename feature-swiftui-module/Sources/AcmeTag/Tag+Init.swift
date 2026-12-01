import SwiftUI

public extension Tag {
    /// Creates a tag.
    ///
    /// - Parameters:
    ///   - title: The tag's text.
    init(_ title: String) {
        self.init(title: title, icon: nil)
    }

    /// Creates a tag with an icon before its text.
    ///
    /// - Parameters:
    ///   - title: The tag's text.
    ///   - icon: Shown before the text, and hidden from assistive technology.
    init(_ title: String, icon: Image) {
        self.init(title: title, icon: icon)
    }
}
