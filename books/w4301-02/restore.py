"""Reassemble and verify the source for offline review."""
from pathlib import Path
import base64
import hashlib
import json

root = Path(__file__).parent
parts = (root / "original" / f"{n}.js" for n in range(65))
data = b"".join(base64.b64decode(json.loads(p.read_text()[15:-1]), validate=True) for p in parts)
if hashlib.sha256(data).hexdigest() != "9a540d6dc6950a6060c8e84c51976a6ed8c7931fe2a776a7518b41392e2aaaae":
    raise ValueError("Source checksum mismatch")
(root / "source.pdf").write_bytes(data)
