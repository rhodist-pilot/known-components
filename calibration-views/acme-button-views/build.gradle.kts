plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
}

group = "com.acme.design"
version = "1.2.0"

android {
    namespace = "com.acme.design"
    compileSdk = 34

    defaultConfig {
        minSdk = 24
        consumerProguardFiles("consumer-rules.pro")
    }

    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    // `compileOnly` is Gradle's peer dependency: the consumer supplies AppCompat and Material,
    // and this library must not ship a second copy of the runtime.
    compileOnly(libs.androidx.appcompat)
    compileOnly(libs.google.android.material)

    implementation(libs.androidx.core.ktx)

    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.test.espresso)
}
