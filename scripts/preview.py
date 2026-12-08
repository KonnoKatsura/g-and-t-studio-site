"""Serve the public site at its Pages base URL without exposing repository files."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
BASE = "/g-and-t-studio-site/"
PUBLIC_DIRS = {"assets", "audio", "forest-room", "images", "public", "suno", "world-tree-forest-cafe"}
PUBLIC_EXT = set(".html .css .js .mjs .json .svg .png .jpg .jpeg .gif .webp .avif .ico .mp3 .m4a .ogg .wav .mp4 .webm .glb .gltf .bin .woff .woff2 .ttf".split())


class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        if self.headers.get("Host") not in {f"127.0.0.1:{self.server.server_port}", f"localhost:{self.server.server_port}"}:
            return self.send_error(403)
        url = unquote(urlsplit(self.path).path)
        if url == "/":
            self.send_response(302)
            self.send_header("Location", BASE)
            self.end_headers()
            return None
        name = url[len(BASE):] if url.startswith(BASE) else ""
        parts = Path(name or "index.html").parts
        if not url.startswith(BASE) or any(p.startswith(".") or p == "/" for p in parts):
            return self.send_error(404)
        if len(parts) > 1 and parts[0] not in PUBLIC_DIRS:
            return self.send_error(404)
        path = ROOT.joinpath(*parts)
        if url.endswith("/"):
            path = ROOT / name / "index.html"
        if path.resolve() != path or not path.is_relative_to(ROOT) or path.suffix.lower() not in PUBLIC_EXT or not path.is_file():
            return self.send_error(404)
        if path.parent == ROOT and path.suffix == ".json" and path.name != "site-review-manifest.json":
            return self.send_error(404)
        self.file_path = path
        return super().send_head()

    def translate_path(self, path):
        return str(self.file_path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=4173)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print(f"http://127.0.0.1:{server.server_port}{BASE}", flush=True)
        server.serve_forever()
