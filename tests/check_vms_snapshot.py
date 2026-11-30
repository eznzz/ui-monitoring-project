from pathlib import Path
import hashlib, json
root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/"DESIGN_SYSTEM_VERSION.json").read_text())
for entry in manifest["files"]:
    data=(root/entry["path"]).read_bytes()
    sha=hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()
    assert sha==entry["git_blob_sha"], (entry["path"],sha,entry["git_blob_sha"])
print("Pinned VMS snapshot verified:",len(manifest["files"]),"files")
