import SwiftUI
import WebKit
import AVFoundation

/// Shows the lessons in Web/index.html and gives them two iPhone features:
/// saving progress and speaking Russian.
struct WebView: UIViewRepresentable {
    func makeCoordinator() -> Bridge { Bridge() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        let content = config.userContentController
        content.add(context.coordinator, name: "save")
        content.add(context.coordinator, name: "say")
        content.add(context.coordinator, name: "ready")

        // Hand the saved progress to the page before it starts.
        let saved = UserDefaults.standard.string(forKey: Bridge.key) ?? "{}"
        if let data = try? JSONEncoder().encode(saved),
           let literal = String(data: data, encoding: .utf8) {
            content.addUserScript(WKUserScript(source: "window.__saved = \(literal);",
                                               injectionTime: .atDocumentStart,
                                               forMainFrameOnly: true))
        }

        let view = WKWebView(frame: .zero, configuration: config)
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.isScrollEnabled = false
        view.isOpaque = false
        view.backgroundColor = UIColor(red: 0.914, green: 0.906, blue: 0.965, alpha: 1)

        if let page = Updater.shared.page() {
            view.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
        }
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    final class Bridge: NSObject, WKScriptMessageHandler {
        static let key = "listai-progress"
        private let voice = AVSpeechSynthesizer()

        func userContentController(_ controller: WKUserContentController,
                                   didReceive message: WKScriptMessage) {
            if message.name == "ready" { Updater.shared.started(); return }
            guard let text = message.body as? String else { return }
            if message.name == "save" {
                UserDefaults.standard.set(text, forKey: Self.key)
            } else {
                // Play even when the ring switch is on silent.
                try? AVAudioSession.sharedInstance().setCategory(.playback)
                voice.stopSpeaking(at: .immediate)
                let line = AVSpeechUtterance(string: text)
                line.voice = AVSpeechSynthesisVoice(language: "ru-RU")
                line.rate = 0.42
                voice.speak(line)
            }
        }
    }
}
