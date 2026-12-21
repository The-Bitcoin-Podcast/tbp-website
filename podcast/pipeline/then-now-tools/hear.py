import sys, subprocess, mlx_whisper
src, *ranges = sys.argv[1:]
for r in ranges:
    a, d = r.split("+")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", a, "-t", d, "-i", src, "-vn", "-ar", "16000", "-ac", "1", "/tmp/hear.wav"], check=True)
    out = mlx_whisper.transcribe("/tmp/hear.wav", path_or_hf_repo="mlx-community/whisper-large-v3-turbo", word_timestamps=True)
    print(r, "|", out["text"].strip())
    print("   ", " ".join(f"{w['word'].strip()}@{w['start']:.1f}" for s in out["segments"] for w in s["words"]))
