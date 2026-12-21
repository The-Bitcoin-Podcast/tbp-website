# Resemble Enhance for the narration master (called by tools/voice_master.sh): enh.py in.wav out.wav [device] [lambd]
import sys, time, torch, soundfile as sf
from resemble_enhance.enhancer.inference import enhance
src, dst = sys.argv[1], sys.argv[2]
device = sys.argv[3] if len(sys.argv) > 3 else "cpu"
lambd = float(sys.argv[4]) if len(sys.argv) > 4 else 0.1
x, sr = sf.read(src, dtype="float32"); x = x.mean(1) if x.ndim > 1 else x
t = time.time()
out, osr = enhance(torch.from_numpy(x), sr, device, nfe=64, solver="midpoint", lambd=lambd, tau=0.5)
sf.write(dst, out.cpu().numpy(), osr)
print("done", device, osr, "%.1fs for %.0fs" % (time.time() - t, len(x) / sr))
