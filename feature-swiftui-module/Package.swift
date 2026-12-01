// swift-tools-version: 5.9

import PackageDescription

let package = Package(
    name: "AcmeTagKit",
    platforms: [.iOS(.v17)],
    products: [
        .library(name: "AcmeTag", targets: ["AcmeTag"])
    ],
    targets: [
        .target(name: "AcmeTag"),
        .testTarget(name: "AcmeTagTests", dependencies: ["AcmeTag"])
    ]
)
