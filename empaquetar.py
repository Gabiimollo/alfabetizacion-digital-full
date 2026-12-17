"""Genera, a partir de los .md de las clases:
  - cursos/contenido.js : una copia de todas las clases (respaldo si el navegador no deja leer los .md)
  - cursos/indice.js    : los nodos del camino de cada clase (temas, cofre, práctica, quiz y tarea)
y después actualiza los números de versión de los archivos en las páginas (versionar.py).
Correr después de modificar cualquier clase:  python3 empaquetar.py"""
import json, glob, os, re

base = os.path.dirname(os.path.abspath(__file__))


def secciones(texto):
    actual, secs = None, []
    for l in texto.replace("\r", "").split("\n"):
        if l.startswith("## "):
            actual = {"titulo": l[3:].strip(), "lineas": []}
            secs.append(actual)
        elif actual:
            actual["lineas"].append(l)
    return secs


def subtitulos(lineas):
    return [l[4:].strip() for l in lineas if l.startswith("### ")]


def titulo_de(t):
    partes = t.split("—", 1)
    return partes[1].strip().strip('"') if len(partes) > 1 else ""


def indice_de(texto):
    datos = {"temas": [], "practicas": [], "resumen": False, "practica": None, "quiz": 0, "tarea": None}
    for s in secciones(texto):
        u = s["titulo"].upper()
        if "TEOR" in u:
            tema = None
            for l in s["lineas"]:
                if l.startswith("### "):
                    t = l[4:].strip()
                    if "EN RESUMEN" in t:
                        datos["resumen"] = True
                        tema = None
                    else:
                        datos["temas"].append(re.sub(r"^\d+\.\s+", "", t))
                        datos["practicas"].append(0)
                        tema = len(datos["temas"]) - 1
                elif tema is not None and l.startswith("#### 🛠"):
                    # Prácticas dentro del tema: cada "#### 🛠️ Práctica" cuenta una
                    datos["practicas"][tema] += 1
        elif "PRÁCTICA" in u or "PRACTICA" in u:
            datos["practica"] = titulo_de(s["titulo"]) or "Práctica"
        elif "QUIZ" in u:
            datos["quiz"] = sum(1 for l in s["lineas"] if re.match(r"^\*\*\d+\.\s", l))
        elif "TAREA" in u:
            datos["tarea"] = titulo_de(s["titulo"]) or "Tarea"
    return datos


contenido, indice = {}, {}
for ruta in sorted(glob.glob(os.path.join(base, "cursos", "*", "clase_*.md"))):
    curso = os.path.basename(os.path.dirname(ruta))
    n = re.search(r"clase_(\d+)\.md$", ruta).group(1)
    texto = open(ruta, encoding="utf-8").read()
    contenido[f"{curso}-{n}"] = texto
    indice[f"{curso}-{n}"] = indice_de(texto)

with open(os.path.join(base, "cursos", "contenido.js"), "w", encoding="utf-8") as f:
    f.write("/* Copia empaquetada de las clases. Se genera con empaquetar.py: no editar a mano. */\n")
    f.write("window.CONTENIDO = " + json.dumps(contenido, ensure_ascii=False) + ";\n")
with open(os.path.join(base, "cursos", "indice.js"), "w", encoding="utf-8") as f:
    f.write("/* Nodos del camino de cada clase. Se genera con empaquetar.py: no editar a mano. */\n")
    f.write("window.INDICE = " + json.dumps(indice, ensure_ascii=False, indent=1) + ";\n")
print(len(contenido), "clases empaquetadas")

import versionar
versionar.main()
