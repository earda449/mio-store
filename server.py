# -*- coding: utf-8 -*-
import http.server
import socketserver
import sys

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Force browser to clear cache and reload fresh files
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

# Force standard MIME types to prevent browser blocking unstyled elements
MyHTTPRequestHandler.extensions_map.update({
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.glb': 'model/gltf-binary',
    '.gltf': 'model/gltf+json',
    '.html': 'text/html'
})

# Prevent address already in use error by allowing port reuse
socketserver.TCPServer.allow_reuse_address = True

try:
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"Mio Store Sunucusu port {PORT} üzerinde calisiyor...")
        sys.stdout.flush()
        httpd.serve_forever()
except Exception as e:
    print(f"Sunucu baslatilamadi: {str(e)}", file=sys.stderr)
    sys.stderr.flush()
    sys.exit(1)
