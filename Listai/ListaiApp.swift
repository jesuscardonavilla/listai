import SwiftUI

@main
struct ListaiApp: App {
    var body: some Scene {
        WindowGroup {
            WebView()
                .ignoresSafeArea()
                .preferredColorScheme(.light)
        }
    }
}
