// swift-tools-version: 5.9

import PackageDescription

let package = Package(
    name: "AcmeButtonSwiftUI",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [
        .library(name: "AcmeButton", targets: ["AcmeButton"])
    ],
    targets: [
        .target(name: "AcmeButton"),
        .testTarget(name: "AcmeButtonTests", dependencies: ["AcmeButton"])
    ]
)
