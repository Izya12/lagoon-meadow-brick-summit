plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "com.clockbridge.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.clockbridge.app"
        minSdk = 31
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }
    signingConfigs {
        create("release") {
            storeFile = file("clockbridge.jks")
            storePassword = "clockbridge"
            keyAlias = "clockbridge"
            keyPassword = "clockbridge"
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("release")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.activity:activity-ktx:1.9.3")
}
val syncGame = tasks.register<Copy>("syncGame") {
    from(rootProject.file("../src/game/telling-time.html"))
    into(layout.projectDirectory.dir("src/main/assets/www"))
    rename { "index.html" }
}
afterEvaluate { tasks.named("preBuild").configure { dependsOn(syncGame) } }
