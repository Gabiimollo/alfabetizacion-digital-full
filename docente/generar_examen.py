"""SOLO PARA EL DOCENTE (no publicar): contiene las respuestas del examen en texto plano.
Genera cursos/examenes.js con las preguntas de control y las respuestas cifradas.
Correr:  python3 docente/generar_examen.py"""
import json, os, re, unicodedata

base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAL = "JGM-2026"


def fnv(s):
    h = 0x811C9DC5
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, "08x")


def texto(v):
    v = unicodedata.normalize("NFD", v)
    v = "".join(c for c in v if unicodedata.category(c) != "Mn").lower()
    v = re.sub(r"[^a-z0-9 ]", "", v)
    return re.sub(r"\s+", " ", v).strip()


def clave(tipo, v):
    if tipo == "numero":
        return "n:%.2f" % float(v)
    if tipo == "fecha":
        d, m, a = v.split("/")
        return "f:%d/%d/%d" % (int(d), int(m), int(a))
    return "o:" + texto(v)


def control(clase, tipo, pregunta, respuesta, puntos, opciones=None, ayuda=""):
    c = {"tipo": tipo, "pregunta": pregunta, "puntos": puntos, "h": fnv(SAL + "|" + clase + "|" + clave(tipo, respuesta))}
    if opciones: c["opciones"] = opciones
    if ayuda: c["ayuda"] = ayuda
    return c


C = "planillas-de-calculo-08"
EXAMENES = {
    C: {
        "titulo": "Examen final integrador",
        "minutos": {"quiz": 20, "practica": 90, "entrega": 10},
        "pesos": {"practica": 0.7, "quiz": 0.3},
        "aprueba": 6,
        "partes": [
            {"controles": [
                control(C, "numero", "¿Cuántos productos cargaste en BD_PRODUCTOS?", "10", 5),
                control(C, "fecha", "Escribí la FECHA_INGRESO de las Témperas x6 tal como la muestra tu planilla.", "27/4/2026", 5, ayuda="Ejemplo de formato: 1/2/2026"),
            ], "lista": []},
            {"controles": [
                control(C, "numero", "¿Cuántas celdas de STOCK quedaron pintadas de rojo por la alerta?", "3", 7),
            ], "lista": [
                {"texto": "Encabezados de las cuatro hojas con el mismo estilo", "puntos": 2},
                {"texto": "Cada columna con su formato (número, moneda, fecha, porcentaje)", "puntos": 2},
                {"texto": "Bordes en la tabla de productos", "puntos": 2},
                {"texto": "Fila de encabezados inmovilizada en BD_PRODUCTOS y REGISTRO_VENTAS", "puntos": 2},
            ]},
            {"controles": [
                control(C, "opcion", "¿Qué producto tenía la categoría mal cargada?", "Sobres Manila A4 x10", 5,
                        ["Resma A4 500 Hojas", "Témperas x6", "Sobres Manila A4 x10", "Corrector Líquido"]),
                control(C, "opcion", "Después de ordenar, ¿qué producto quedó en la fila 2 de BD_PRODUCTOS?", "Témperas x6", 5,
                        ["Block de Dibujo N°5", "Cuaderno Tapa Dura 48h", "Marcadores x12 Colores", "Témperas x6"]),
                control(C, "opcion", "¿Y en la última fila con datos (fila 11)?", "Sobres Manila A4 x10", 5,
                        ["Lápiz Negro HB", "Sobres Manila A4 x10", "Resma A4 500 Hojas", "Corrector Líquido"]),
            ], "lista": []},
            {"controles": [
                control(C, "numero", "En REPORTE, ¿cuánto da el Valor de Inventario ($)?", "411740", 5),
                control(C, "numero", "¿Cuánto da el Producto más Caro ($)?", "9800", 5),
                control(C, "numero", "¿Cuánto da el Precio Promedio?", "3703", 5),
                control(C, "numero", "¿Cuál es el PRECIO_C/IVA de la Resma A4 500 Hojas?", "11858", 5),
            ], "lista": []},
            {"controles": [
                control(C, "numero", "En REGISTRO_VENTAS, ¿qué PRECIO_UNITARIO muestra la venta de Témperas x6?", "5320", 5),
                control(C, "numero", "¿Cuánto da la suma de toda la columna PRECIO_FINAL?", "106820", 10),
            ], "lista": []},
            {"controles": [
                control(C, "numero", "En Venta por Categoría, ¿cuánto vendió en pesos la categoría Escritura?", "22680", 5),
                control(C, "numero", "En Stock por Categoría, ¿cuántas unidades tiene Papelería?", "11", 5),
                control(C, "numero", "En el buscador de caja, ¿cuánto se cobró el 6/5/2026?", "29960", 5),
            ], "lista": []},
            {"controles": [], "lista": [
                {"texto": "Gráfico que compara las ventas por categoría, con título", "puntos": 2},
                {"texto": "Gráfico de la proporción del stock por categoría, con título", "puntos": 2},
                {"texto": "Columnas calculadas del registro protegidas", "puntos": 2},
                {"texto": "REPORTE descargado como PDF", "puntos": 2},
                {"texto": "Archivo compartido con el profesor como Lector", "puntos": 2},
            ]},
        ],
    }
}

with open(os.path.join(base, "cursos", "examenes.js"), "w", encoding="utf-8") as f:
    f.write("/* Exámenes con autocorrección. Se genera con docente/generar_examen.py: no editar a mano. */\n")
    f.write("window.EXAMENES = " + json.dumps(EXAMENES, ensure_ascii=False, indent=1) + ";\n")
for k, e in EXAMENES.items():
    tot = sum(c["puntos"] for p in e["partes"] for c in p["controles"]) + sum(l["puntos"] for p in e["partes"] for l in p["lista"])
    print(k, "puntos totales:", tot)
