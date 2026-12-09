#!/usr/bin/env python3
"""Serve only this static training package on the local machine."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import URLError
from urllib.request import urlopen
import json
import webbrowser

DIRECTORY = Path(__file__).resolve().parent
PORT = 8769
URL = f"http://127.0.0.1:{PORT}"

def main():
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(SimpleHTTPRequestHandler, directory=str(DIRECTORY)))
    except OSError as error:
        try:
            with urlopen(URL + "/manifest.json", timeout=2) as response:
                existing = json.load(response)
            if existing.get("id") == "agenticos-las-12-llaves":
                webbrowser.open(URL + "/index.html")
                print("El laboratorio ya está abierto en", URL)
                return
        except (URLError, ValueError, OSError):
            pass
        raise SystemExit(f"No se pudo usar el puerto {PORT}. Cierra el proceso que lo ocupa y vuelve a intentar. Detalle: {error}")
    print(f"AgenticOS abierto en {URL}/index.html\nDeja esta ventana abierta. Ctrl+C detiene el servidor.")
    webbrowser.open(URL + "/index.html")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nLaboratorio detenido. Tu progreso permanece en el navegador.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
