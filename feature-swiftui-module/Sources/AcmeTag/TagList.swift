import SwiftUI

/// A row of tags.
///
/// `ForEach(tags, id: \.self)` is here on purpose: the backslash of a key path
/// used to end the argument list it sat in, so the call lost every argument.
public struct TagList: View {
    /// The tags to show, in order.
    public var tags: [String]

    public var body: some View {
        HStack(spacing: 4) {
            ForEach(tags, id: \.self) { tag in
                Tag(tag)
            }
        }
    }
}
