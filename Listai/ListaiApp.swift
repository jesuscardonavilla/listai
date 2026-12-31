import SwiftUI

@main
struct ListaiApp: App {
    var body: some Scene {
        WindowGroup { RootView() }
    }
}

struct RootView: View {
    @StateObject private var updater = Updater.shared
    @Environment(\.scenePhase) private var phase
    @State private var reload = 0

    var body: some View {
        WebView()
            .id(reload)
            .ignoresSafeArea()
            .overlay(alignment: .top) {
                if updater.ready {
                    Button("New version. Tap to update") {
                        updater.ready = false
                        reload += 1
                    }
                    .buttonStyle(.borderedProminent)
                    .padding(.top, 8)
                }
            }
            .preferredColorScheme(.light)
            .task { await updater.check() }
            .onChange(of: phase) {
                if phase == .active { Task { await updater.check() } }
            }
    }
}
