// swift-tools-version: 5.9

import PackageDescription

let package = Package(
    name: "AcmeButtonUIKit",
    platforms: [.iOS(.v16)],
    products: [
        .library(name: "AcmeButtonUIKit", targets: ["AcmeButtonUIKit"])
    ],
    targets: [
        .target(name: "AcmeButtonUIKit"),
        .testTarget(name: "AcmeButtonUIKitTests", dependencies: ["AcmeButtonUIKit"])
    ]
)
