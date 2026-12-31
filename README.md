# Listai

An iPhone app for learning Russian.

## Run it
Open `Listai.xcodeproj` in Xcode 16 or newer, pick an iPhone, press Run.

## Change it
| What | File |
|---|---|
| Exercises and word lists | `Listai/Web/data.js` |
| Spanish meanings | `Listai/Web/es.js` |
| Screens, colors, explanations | `Listai/Web/index.html` |
| Saving and voice | `Listai/WebView.swift` |

## Updates without Xcode
The app checks `Listai/Web/version.json` on the `main` branch when you open it. If the number is higher, it downloads `index.html`, `data.js` and `es.js` and shows **Tap to update**.

So every content change must also raise the number in `version.json`. Changes to Swift files, fonts or the icon still need a run from Xcode.
