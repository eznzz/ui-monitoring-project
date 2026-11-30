from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
tokens = (root / "tokens/tokens.css").read_text()
aliases = (root / "tokens/legacy-vms.css").read_text()
defs = set(re.findall(r"(--(?:vms|umds)-[\w-]+)\s*:", tokens + aliases))
for file in root.rglob("*.css"):
    missing = set(re.findall(r"var\((--(?:vms|umds)-[\w-]+)", file.read_text())) - defs
    assert not missing, (str(file), missing)
for key in ("--vms-type-body-size","--vms-control-md","--vms-color-on-primary","--vms-touch-target"):
    assert key in defs, key
assert "--umds-color-primary: #24518F;" in tokens and "--umds-color-primary: #81B4F1;" in tokens
print("Monitoring VMS token compatibility passed")
