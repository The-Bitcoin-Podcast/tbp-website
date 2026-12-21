// Word boxes in an image, with Apple's Vision text recognizer.
//   swift ocr_words.swift <image.png>  ->  JSON lines: {"w": word, "x": .., "y": .., "width": .., "height": .., "conf": ..}
// Coordinates are pixels from the image's top-left.
import Foundation
import Vision
import AppKit

let path = CommandLine.arguments[1]
guard let img = NSImage(contentsOfFile: path),
      let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(1) }
let W = Double(cg.width), H = Double(cg.height)
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.usesLanguageCorrection = true
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
try handler.perform([req])
for obs in req.results ?? [] {
    guard let cand = obs.topCandidates(1).first else { continue }
    let s = cand.string
    var i = s.startIndex
    while i < s.endIndex {
        while i < s.endIndex && s[i].isWhitespace { i = s.index(after: i) }
        var j = i
        while j < s.endIndex && !s[j].isWhitespace { j = s.index(after: j) }
        if i < j, let box = try? cand.boundingBox(for: i..<j) {
            let r = box.boundingBox
            let o: [String: Any] = ["w": String(s[i..<j]), "x": r.minX * W, "y": (1 - r.maxY) * H,
                                    "width": r.width * W, "height": r.height * H, "conf": cand.confidence]
            let d = try JSONSerialization.data(withJSONObject: o)
            print(String(data: d, encoding: .utf8)!)
        }
        i = j
    }
}
