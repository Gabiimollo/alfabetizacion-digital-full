"""Pone un número de versión a los .js y .css que cargan las páginas del Campus,
para que el navegador baje los archivos nuevos apenas se publican.

Cada archivo lleva ?v= y los primeros 8 caracteres del SHA-256 de su contenido:
si el archivo cambia, cambia su número y el navegador lo baja de nuevo; si no,
lo sigue usando desde la caché.

Correr después de cambiar cualquier .js o .css (empaquetar.py ya lo corre):
    python3 versionar.py
Con --revisar no cambia nada y avisa si alguna página tiene un número viejo."""
import hashlib, os, re, sys

base = os.path.dirname(os.path.abspath(__file__))
PAGINAS = ["index.html", "clase.html", "leccion.html"]
# src="x.js", href="x.css" y sc.src = "x.js", con o sin ?v= anterior. Solo archivos del propio Campus.
PATRON = re.compile(r'((?:src|href)\s*=\s*")([\w./-]+\.(?:js|css))(?:\?v=[0-9a-f]*)?(")')


def huella(ruta):
    with open(os.path.join(base, ruta), "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()[:8]


def versionar(texto):
    def poner(m):
        ruta = m.group(2)
        if not os.path.isfile(os.path.join(base, ruta)):
            return m.group(0)
        return f"{m.group(1)}{ruta}?v={huella(ruta)}{m.group(3)}"
    return PATRON.sub(poner, texto)


def main():
    revisar = "--revisar" in sys.argv
    viejas = []
    for pagina in PAGINAS:
        ruta = os.path.join(base, pagina)
        with open(ruta, encoding="utf-8") as f:
            antes = f.read()
        despues = versionar(antes)
        if despues != antes:
            viejas.append(pagina)
            if not revisar:
                with open(ruta, "w", encoding="utf-8") as f:
                    f.write(despues)
    if revisar:
        if viejas:
            print("Números de versión viejos en: " + ", ".join(viejas) + ". Corré: python3 versionar.py")
            sys.exit(1)
        print("Números de versión al día.")
    else:
        print("Versiones actualizadas en: " + ", ".join(viejas) if viejas else "Nada que actualizar.")


if __name__ == "__main__":
    main()
