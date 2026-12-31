import Combine
import Foundation

/// Fetches newer lessons from GitHub, so content changes don't need Xcode.
/// Progress lives in UserDefaults, so updating never touches it.
@MainActor
final class Updater: ObservableObject {
    static let shared = Updater()

    /// True when a newer version is downloaded and waiting to be opened.
    @Published var ready = false

    private let remote = "https://raw.githubusercontent.com/jesuscardonavilla/listai/main/Listai/Web/"
    private let pages = ["index.html", "data.js", "es.js"]
    private let files = FileManager.default
    private let defaults = UserDefaults.standard
    private var checking = false

    private var folder: URL {
        files.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("web", isDirectory: true)
    }

    private func version(at url: URL?) -> Int {
        guard let url, let data = try? Data(contentsOf: url),
              let json = try? JSONDecoder().decode([String: Int].self, from: data)
        else { return 0 }
        return json["version"] ?? 0
    }

    private var bundled: Int { version(at: Bundle.main.url(forResource: "version", withExtension: "json")) }
    private var downloaded: Int { version(at: folder.appendingPathComponent("version.json")) }

    /// The page to open: the download if it is newer than the installed app, else the built-in one.
    func page() -> URL? {
        // A download that never finished starting last time is broken. Drop it.
        let trying = defaults.integer(forKey: "listai-trying")
        if trying != 0 {
            defaults.set(trying, forKey: "listai-bad")
            defaults.removeObject(forKey: "listai-trying")
            try? files.removeItem(at: folder)
        }
        if downloaded > bundled {
            defaults.set(downloaded, forKey: "listai-trying")
            return folder.appendingPathComponent("index.html")
        }
        return Bundle.main.url(forResource: "index", withExtension: "html")
    }

    /// Called by the page once it has started properly.
    func started() { defaults.removeObject(forKey: "listai-trying") }

    func check() async {
        if checking { return }
        checking = true
        defer { checking = false }

        let temp = files.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        defer { try? files.removeItem(at: temp) }
        do {
            let info = try await fetch("version.json")
            let latest = try JSONDecoder().decode([String: Int].self, from: info)["version"] ?? 0
            guard latest > max(bundled, downloaded), latest != defaults.integer(forKey: "listai-bad") else { return }

            try files.createDirectory(at: temp, withIntermediateDirectories: true)
            // Fonts and their stylesheet come from the installed app.
            let fonts = Bundle.main.urls(forResourcesWithExtension: "woff2", subdirectory: nil) ?? []
            let css = Bundle.main.url(forResource: "fonts", withExtension: "css")
            for file in fonts + [css].compactMap({ $0 }) {
                try files.copyItem(at: file, to: temp.appendingPathComponent(file.lastPathComponent))
            }
            for name in pages {
                try await fetch(name).write(to: temp.appendingPathComponent(name))
            }
            try info.write(to: temp.appendingPathComponent("version.json"))

            try files.createDirectory(at: folder.deletingLastPathComponent(), withIntermediateDirectories: true)
            try? files.removeItem(at: folder)
            try files.moveItem(at: temp, to: folder)
            ready = true
        } catch {
            // Offline or GitHub unavailable: keep the current version and try again later.
        }
    }

    private func fetch(_ name: String) async throws -> Data {
        guard let url = URL(string: remote + name) else { throw URLError(.badURL) }
        let request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        let (data, response) = try await URLSession.shared.data(for: request)
        guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
        return data
    }
}
