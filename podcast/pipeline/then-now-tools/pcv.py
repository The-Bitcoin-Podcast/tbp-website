import sys, yaml
c = yaml.safe_load(open(sys.argv[1]))
print(" ".join(k for k, v in c["broll"].items() if (v or {}).get("kind") in ("page", "code", "video")))
