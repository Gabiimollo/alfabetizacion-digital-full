#!/usr/bin/env python3
"""
Genera las páginas del curso a partir de los .md de cada clase.

  - clase-NN.html : la clase como experiencia de camino (lecciones por bloques,
                    práctica por partes, quiz con corazones y versión para PDF).
  - index.html    : se actualiza la lista de clases que dibuja el camino.

Uso (desde la raíz del repositorio):
    python3 herramientas/generar_clases.py

El contenido sale tal cual del .md: este script solo cambia la presentación.
El motor del juego vive en herramientas/plantilla-clase.html.
"""
import html
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PLANTILLA = RAIZ / 'herramientas' / 'plantilla-clase.html'
CURSO = 'Autonomía Digital Personal'

# Situación problemática en el quiz: se detecta sola cuando el enunciado narra un
# caso antes de la pregunta. Estos ajustes corrigen las que solo piden reconocer
# algo (no plantean un problema a resolver). Clave: número de clase → {pregunta: bool}
SITUACION_AJUSTES = {
    '04': {11: False},   # "Presionás Supr sobre un archivo. ¿Dónde queda?"
    '08': {8: False},    # "Pedís una carta y después escribís 'hacela más corta'. ¿Por qué funciona?"
}

# Marcado de la barra de progreso de la práctica (es de pantalla, no se imprime)
BARRA_PRACTICA = "    <!-- Barra de progreso de la práctica -->\n    <div class=\"bg-white rounded-2xl shadow-sm p-5 sm:p-6 mb-8 sticky top-16 z-30 no-print\">\n      <div class=\"flex items-center justify-between gap-3 mb-3\">\n        <p class=\"font-display font-bold text-purple-700 text-lg\"><span id=\"pasos-hechos\">0</span> de {{TOTAL_PASOS}} pasos</p>\n        <div class=\"flex flex-wrap gap-2\">\n          <button id=\"btn-imprimir\" class=\"bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base font-semibold rounded-full px-4 py-2 transition hover:-translate-y-1\">🖨️ Imprimir mi ficha</button>\n          <button id=\"btn-reiniciar\" class=\"bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 text-sm sm:text-base font-semibold rounded-full px-4 py-2 transition hover:-translate-y-1\">↺ Reiniciar práctica</button>\n        </div>\n      </div>\n      <div class=\"h-3 w-full bg-slate-200 rounded-full overflow-hidden\">\n        <div id=\"barra-practica\" class=\"h-full w-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full transition-[width] duration-300\"></div>\n      </div>\n    </div>\n\n"


# ---------------------------------------------------------------------------
# Texto en línea: **negrita**, *cursiva*, `código`, <u>subrayado</u>
# ---------------------------------------------------------------------------
CODIGO = 'font-mono text-[0.92em] bg-slate-100 text-purple-700 rounded px-1.5 py-0.5'


def en_linea(texto):
    codigos = []

    def guardar(m):
        codigos.append(m.group(1))
        return '\x01%d\x02' % (len(codigos) - 1)

    t = re.sub(r'`([^`]+)`', guardar, texto)
    t = t.replace('\\*', '\x03')                      # asterisco literal (\*)
    t = html.escape(t, quote=False)
    t = t.replace('&lt;u&gt;', '<u>').replace('&lt;/u&gt;', '</u>')
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\w*])\*(?=\S)(.+?)(?<=\S)\*(?![\w*])', r'<em>\1</em>', t)
    t = t.replace('\x03', '*')
    return re.sub(r'\x01(\d+)\x02',
                  lambda m: '<code class="%s">%s</code>' % (CODIGO, html.escape(codigos[int(m.group(1))], quote=False)), t)


def texto_plano(texto):
    """Sin marcas de markdown: para etiquetas, preguntas y opciones del quiz."""
    t = texto.replace('\\*', '\x03')
    t = re.sub(r'\*\*(.+?)\*\*', r'\1', t)
    t = re.sub(r'(?<![\w*])\*(?=\S)(.+?)(?<=\S)\*(?![\w*])', r'\1', t)
    t = t.replace('`', '').replace('\x03', '*')
    return re.sub(r'<\/?u>', '', t).strip()


# ---------------------------------------------------------------------------
# Bloques de markdown
# ---------------------------------------------------------------------------
INICIO_BLOQUE = re.compile(r'^(#### |```|\||>|\d+\.\s|- )')


def bloques(lineas):
    res, i = [], 0
    while i < len(lineas):
        l = lineas[i]
        if not l.strip() or l.strip() == '---':
            i += 1
        elif l.startswith('#### '):
            res.append(('h4', l[5:].strip()))
            i += 1
        elif l.startswith('```'):
            j = i + 1
            while not lineas[j].startswith('```'):
                j += 1
            res.append(('codigo', lineas[i + 1:j]))
            i = j + 1
        elif l.startswith('|'):
            filas = []
            while i < len(lineas) and lineas[i].startswith('|'):
                filas.append(lineas[i])
                i += 1
            res.append(('tabla', filas))
        elif l.startswith('>'):
            cita = []
            while i < len(lineas) and lineas[i].startswith('>'):
                cita.append(re.sub(r'^>\s?', '', lineas[i]))
                i += 1
            res.append(('cita', cita))
        elif re.match(r'^\d+\.\s', l):
            items = []
            while i < len(lineas) and re.match(r'^\d+\.\s', lineas[i]):
                m = re.match(r'^(\d+)\.\s+(.*)', lineas[i])
                items.append((m.group(1), m.group(2)))
                i += 1
            res.append(('ol', items))
        elif l.startswith('- '):
            items = []
            while i < len(lineas) and lineas[i].startswith('- '):
                items.append(lineas[i][2:])
                i += 1
            res.append(('ul', items))
        else:
            par = []
            while i < len(lineas) and lineas[i].strip() and not INICIO_BLOQUE.match(lineas[i]):
                par.append(lineas[i])
                i += 1
            res.append(('p', par))
    return res


def celdas(fila):
    return [c.strip() for c in fila.strip().strip('|').split('|')]


def html_tabla(filas):
    cab = celdas(filas[0])
    cuerpo = [celdas(f) for f in filas[2:]]
    ths = ''.join('<th class="px-4 py-3">%s</th>' % en_linea(texto_plano(c)) for c in cab)
    trs = []
    for k, fila in enumerate(cuerpo):
        tds = ''.join('<td class="px-4 py-3%s">%s</td>' % (' font-semibold' if n == 0 else '', en_linea(texto_plano(c) if n == 0 else c))
                      for n, c in enumerate(fila))
        trs.append('          <tr class="%s">%s</tr>' % ('bg-white' if k % 2 == 0 else 'bg-cyan-50', tds))
    return ('    <div class="overflow-x-auto my-6 rounded-xl ring-1 ring-slate-200">\n'
            '      <table class="min-w-full text-left">\n'
            '        <thead class="bg-purple-600 text-white font-display">\n          <tr>%s</tr>\n        </thead>\n'
            '        <tbody class="divide-y divide-slate-200 text-base sm:text-lg">\n%s\n        </tbody>\n'
            '      </table>\n    </div>\n') % (ths, '\n'.join(trs))


def html_ol(items, color='cyan', caja=''):
    circulo = ('bg-amber-200 text-amber-800' if color == 'amber' else 'bg-cyan-100 text-cyan-700')
    lis = ''.join('      <li class="flex gap-3 text-lg leading-relaxed"><span class="shrink-0 w-7 h-7 rounded-full %s font-bold text-sm flex items-center justify-center mt-1">%s</span><span>%s</span></li>\n'
                  % (circulo, n, en_linea(t)) for n, t in items)
    return '    <ol class="mt-4 space-y-3 max-w-3xl%s">\n%s    </ol>\n' % (caja, lis)


def html_ul(items, color='cyan', caja=''):
    vineta = 'text-amber-600' if color == 'amber' else 'text-cyan-500'
    lis = ''.join('      <li class="flex gap-3 text-lg leading-relaxed"><span class="%s font-bold">•</span><span>%s</span></li>\n'
                  % (vineta, en_linea(t)) for t in items)
    return '    <ul class="mt-4 space-y-2 max-w-3xl%s">\n%s    </ul>\n' % (caja, lis)


def html_consigna(texto):
    """Una consigna para escribir tal cual (por ejemplo, un pedido a la IA)."""
    return ('<div class="consigna my-4 rounded-xl bg-slate-800 text-slate-100 p-4 sm:p-5">'
            '<span class="block font-display text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">💬 Consigna</span>'
            '<span class="block font-mono text-base leading-relaxed whitespace-pre-wrap">%s</span></div>') % html.escape(texto, quote=False)


def es_consigna(linea):
    t = linea.strip()
    return len(t) > 2 and t.startswith('`') and t.endswith('`') and t.count('`') == 2


def html_cita(lineas):
    # Cita que es solo una consigna entre comillas invertidas: recuadro de consigna
    if all(es_consigna(l) for l in lineas if l.strip()):
        return '    ' + ''.join(html_consigna(l.strip()[1:-1]) for l in lineas if l.strip()) + '\n'
    m = re.match(r'^(\S+)\s+(.*)$', lineas[0])
    emoji, resto = m.group(1), m.group(2)
    tipo = {'💡': 'consejo', '📏': 'regla', '🧩': 'ejemplo'}.get(emoji, 'alerta' if emoji.startswith('⚠') else 'cotidiano')
    situacion = False
    if tipo == 'alerta':
        n = re.match(r'^\*\*Situación problemática:\s*(.*?)\*\*\s*(.*)$', resto)
        if n:
            situacion = True
            resto = ('**%s** %s' % (n.group(1), n.group(2))) if n.group(1) else n.group(2)
    color = 'amber' if tipo == 'alerta' else 'cyan'
    interior = []
    for k, (clase, datos) in enumerate(bloques([resto] + lineas[1:])):
        if clase == 'p':
            interior.append('<p class="text-lg leading-relaxed%s">%s</p>' % ('' if k == 0 else ' mt-3', en_linea('<br>'.join(datos)).replace('&lt;br&gt;', '<br>')))
        elif clase == 'ol':
            interior.append(html_ol(datos, color).replace('mt-4', 'mt-3').strip())
        elif clase == 'ul':
            interior.append(html_ul(datos, color).replace('mt-4', 'mt-3').strip())
    cuerpo = '\n      '.join(interior)
    if tipo == 'cotidiano':
        return ('    <div class="my-7 flex items-start gap-4 rounded-2xl bg-gradient-to-r from-purple-50 to-cyan-50 ring-1 ring-purple-100 p-5">\n'
                '      <span class="text-4xl sm:text-5xl leading-none shrink-0" aria-hidden="true">%s</span>\n'
                '      <div class="min-w-0">%s</div>\n    </div>\n') % (emoji, cuerpo)
    if situacion:
        return ('    <div class="my-6 rounded-xl bg-amber-50 border-l-4 border-amber-500 p-4 sm:p-5">\n'
                '      <p class="inline-flex items-center gap-2 bg-amber-500 text-white text-sm font-display font-semibold rounded-full px-3 py-1 mb-3">⚠️ Situación problemática</p>\n'
                '      %s\n    </div>\n') % cuerpo
    caja = {'consejo': 'bg-cyan-50 border-l-4 border-cyan-500',
            'regla': 'bg-purple-50 border-l-4 border-purple-600',
            'ejemplo': 'bg-white border-2 border-dashed border-cyan-400',
            'alerta': 'bg-amber-50 border-l-4 border-amber-500'}[tipo]
    return ('    <div class="my-6 flex items-start gap-3 rounded-xl %s p-4 sm:p-5">\n'
            '      <span class="text-2xl shrink-0" aria-hidden="true">%s</span>\n'
            '      <div class="min-w-0">%s</div>\n    </div>\n') % (caja, emoji, cuerpo)


def html_tema(numero, titulo, lineas):
    partes = []
    anterior, h4_alerta = None, False
    for clase, datos in bloques(lineas):
        if clase == 'p':
            margen = ' mt-4' if anterior in ('p', 'ol', 'ul') else ''
            partes.append('    <p class="text-lg leading-relaxed max-w-3xl%s">%s</p>\n' % (margen, '<br>'.join(en_linea(l) for l in datos)))
        elif clase == 'h4':
            h4_alerta = datos.startswith('⚠')
            color = 'text-amber-600 border-amber-400' if h4_alerta else 'text-cyan-600 border-cyan-300'
            partes.append('    <h4 class="font-display text-xl sm:text-2xl font-semibold %s border-l-4 pl-3 mt-8 mb-3">%s</h4>\n' % (color, en_linea(datos)))
        elif clase == 'ol':
            partes.append(html_ol(datos))
        elif clase == 'ul':
            # La lista que sigue a un subtítulo con ⚠️ ("Nunca hacer") va en caja de alerta
            caja = ' rounded-xl bg-amber-50 border-l-4 border-amber-500 p-4 sm:p-5' if h4_alerta and anterior == 'h4' else ''
            partes.append(html_ul(datos, 'amber' if caja else 'cyan', caja))
        elif clase == 'tabla':
            partes.append(html_tabla(datos))
        elif clase == 'cita':
            partes.append(html_cita(datos))
        elif clase == 'codigo':
            partes.append('    <pre class="my-6 bg-slate-800 text-slate-100 rounded-xl p-4 text-base leading-relaxed whitespace-pre-wrap font-mono">%s</pre>\n'
                          % html.escape('\n'.join(datos), quote=False))
        anterior = clase
    return ('  <!-- ---------- %s ---------- -->\n'
            '  <article id="tema-%s" class="scroll-mt-20 bg-white rounded-2xl shadow-sm border border-slate-200 border-t-4 border-t-purple-600 p-6 sm:p-8 mb-8 transition hover:shadow-md rompe-pagina">\n'
            '    <h3 class="flex items-start gap-4 mb-5">\n'
            '      <span class="shrink-0 w-11 h-11 rounded-full bg-purple-600 text-white font-display font-bold text-xl flex items-center justify-center shadow">%s</span>\n'
            '      <span class="font-display text-2xl sm:text-3xl font-bold text-purple-700 leading-tight self-center">%s</span>\n'
            '    </h3>\n\n%s  </article>\n\n') % (numero, numero, numero, en_linea(titulo), '\n'.join(partes))


# ---------------------------------------------------------------------------
# Práctica
# ---------------------------------------------------------------------------
CAMPO = ('campo %s bg-cyan-50 border-b-2 border-cyan-400 rounded-t-md px-3 py-2 text-slate-800 '
         'focus:bg-white focus:border-purple-600 transition')
UNIDAD = re.compile(r'^\s*(KB|MB|GB|TB)\b\s*(.*)$')


def html_campo(id_campo, etiqueta, despues, etiqueta_visible):
    unidad, resto = '', despues.strip()
    m = UNIDAD.match(resto)
    if m:
        unidad, resto = m.group(1), m.group(2).strip()
    ancho = 'w-28' if unidad else 'flex-1 min-w-[12rem]'
    marca_etiqueta = ('<label for="%s" class="font-semibold text-slate-600">%s</label>' % (id_campo, html.escape(etiqueta_visible))
                      if etiqueta_visible else '<label for="%s" class="sr-only">%s</label>' % (id_campo, html.escape(etiqueta)))
    return ('<p class="flex flex-wrap items-center gap-2 text-lg">%s'
            '<input id="%s" type="text" data-etiqueta="%s" data-unidad="%s" class="%s" placeholder="%s">%s%s</p>') % (
        marca_etiqueta, id_campo, html.escape(etiqueta), unidad, CAMPO % ancho,
        '…' if unidad else 'Escribí acá…',
        ' <span class="font-semibold">%s</span>' % unidad if unidad else '',
        ' <span class="text-slate-600">%s</span>' % en_linea(resto) if resto else '')


def html_paso(numero, texto, subitems, codigo, consignas=()):
    extra, campos = [], 0
    blanco = re.search(r'_{4,}', texto)
    if blanco:
        antes, despues = texto[:blanco.start()].rstrip(), texto[blanco.end():]
        campos += 1
        extra.append(html_campo('c-%s-%d' % (numero, campos), texto_plano(antes), despues, None))
        texto = antes
    lista = []
    for item in subitems:
        m = re.match(r'^\*\*(.+?):\*\*\s*_{4,}(.*)$', item)
        if m:
            campos += 1
            extra.append(html_campo('c-%s-%d' % (numero, campos), texto_plano(m.group(1)), m.group(2), texto_plano(m.group(1)) + ':'))
        else:
            lista.append(item)
    if lista:
        extra.insert(0, '<ul class="space-y-1">%s</ul>' % ''.join(
            '<li class="flex gap-3 text-lg leading-relaxed"><span class="text-cyan-500 font-bold">•</span><span>%s</span></li>' % en_linea(t) for t in lista))
    for consigna in consignas:
        extra.append(html_consigna(consigna).replace('consigna my-4', 'consigna'))
    if codigo:
        extra.append('<pre class="bg-slate-800 text-slate-100 rounded-xl p-4 text-base leading-relaxed whitespace-pre-wrap font-mono">%s</pre>'
                     % html.escape('\n'.join(codigo), quote=False))
    casilla = ('<input type="checkbox" id="p%s" class="chk mt-1.5 w-5 h-5 shrink-0 accent-purple-600 cursor-pointer">'
               '<label for="p%s" class="cursor-pointer text-lg leading-relaxed"><span class="font-bold text-purple-600 mr-1">%s.</span>'
               '<span class="paso-texto">%s</span></label>') % (numero, numero, numero, en_linea(texto))
    if not extra:
        return '        <li class="paso flex gap-3 items-start p-3 rounded-xl hover:bg-slate-50 transition">%s</li>\n' % casilla
    return ('        <li class="paso p-3 rounded-xl hover:bg-slate-50 transition">\n'
            '          <div class="flex gap-3 items-start">%s</div>\n'
            '          <div class="mt-3 ml-8 space-y-3 max-w-xl">\n            %s\n          </div>\n'
            '        </li>\n') % (casilla, '\n            '.join(extra))


FLECHA = ('<svg class="flecha-acordeon shrink-0 text-purple-600 transition-transform" width="26" height="26" viewBox="0 0 24 24" '
          'fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>')


def html_practica(lineas):
    titulo = re.match(r'^## 🛠️ PRÁCTICA — (.*)$', lineas[0]).group(1).strip()
    objetivo = duracion = resultado = ''
    partes, actual, paso = [], None, None
    i = 1
    while i < len(lineas):
        l = lineas[i]
        if l.startswith('**Objetivo:**'):
            objetivo = l[len('**Objetivo:**'):].strip()
        elif l.startswith('**Duración estimada:**'):
            duracion = l[len('**Duración estimada:**'):].strip()
        elif l.startswith('### Parte'):
            m = re.match(r'^### (Parte ([A-Z]) — .*?)\s*(\(\d+.*\))\s*$', l)
            actual = {'titulo': m.group(1), 'letra': m.group(2), 'tiempo': m.group(3), 'pasos': []}
            partes.append(actual)
            paso = None
        elif re.match(r'^\d+\.\s', l):
            m = re.match(r'^(\d+)\.\s+(.*)$', l)
            paso = {'n': m.group(1), 'texto': m.group(2), 'sub': [], 'codigo': [], 'consignas': []}
            actual['pasos'].append(paso)
        elif re.match(r'^\s{2,}- ', l) and paso:
            paso['sub'].append(re.sub(r'^\s+- ', '', l))
        elif re.match(r'^\s{2,}\S', l) and paso:
            # Línea indentada que acompaña al paso: una consigna para escribir, o texto
            if es_consigna(l):
                paso['consignas'].append(l.strip()[1:-1])
            else:
                paso['texto'] += ' ' + l.strip()
        elif l.startswith('```') and paso:
            j = i + 1
            while not lineas[j].startswith('```'):
                j += 1
            paso['codigo'] = lineas[i + 1:j]
            i = j
        elif l.startswith('✅ **Resultado:**'):
            resultado = l[len('✅ **Resultado:**'):].strip()
        i += 1

    total = sum(len(p['pasos']) for p in partes)
    detalles = []
    for k, parte in enumerate(partes):
        pasos = ''.join(html_paso(p['n'], p['texto'], p['sub'], p['codigo'], p['consignas']) for p in parte['pasos'])
        detalles.append(
            '    <!-- ---------- %s ---------- -->\n'
            '    <details%s id="parte-%s" class="bg-white rounded-2xl shadow-sm mb-5 overflow-hidden rompe-pagina">\n'
            '      <summary class="flex items-center justify-between gap-4 p-5 sm:p-6 bg-white hover:bg-purple-50 transition">\n'
            '        <span class="font-display text-xl sm:text-2xl font-bold text-purple-700">%s <span class="text-cyan-600 font-semibold text-base">%s</span></span>\n'
            '        %s\n'
            '      </summary>\n'
            '      <ol class="px-5 sm:px-6 pb-6 space-y-1">\n%s      </ol>\n'
            '    </details>\n' % (parte['titulo'].split(' — ')[0], ' open' if k == 0 else '', parte['letra'].lower(),
                                 html.escape(parte['titulo']), html.escape(parte['tiempo']), FLECHA, pasos))
    seccion = (
        '<!-- ============================ PRÁCTICA ============================ -->\n'
        '<section id="practica" class="bg-cyan-100 scroll-mt-16">\n'
        '  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">\n'
        '    <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-purple-700 flex items-center gap-3 mb-3">\n'
        '      <span class="text-4xl sm:text-5xl" aria-hidden="true">🛠️</span> Práctica\n'
        '    </h2>\n'
        '    <p class="font-display text-xl sm:text-2xl font-semibold text-cyan-700 mb-8">%s</p>\n\n'
        '    <!-- Tarjeta resumen -->\n'
        '    <div id="practica-objetivo" class="bg-white rounded-2xl shadow-sm border-l-4 border-purple-600 p-6 sm:p-8 mb-8">\n'
        '      <p class="text-lg leading-relaxed"><strong class="text-purple-700">🎯 Objetivo:</strong> %s</p>\n'
        '      <p class="text-lg leading-relaxed mt-2"><strong class="text-purple-700">⏱️ Duración estimada:</strong> %s</p>\n'
        '    </div>\n\n%s\n%s\n'
        '    <!-- Resultado -->\n'
        '    <div class="bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-2xl shadow-lg p-6 sm:p-8 rompe-pagina">\n'
        '      <p id="practica-resultado" class="text-lg sm:text-xl leading-relaxed"><span class="text-3xl align-middle mr-2" aria-hidden="true">✅</span><strong class="font-display">Resultado:</strong> %s</p>\n'
        '    </div>\n'
        '  </div>\n'
        '</section>') % (en_linea(titulo), en_linea(objetivo), en_linea(duracion),
                         BARRA_PRACTICA.replace('{{TOTAL_PASOS}}', str(total)), '\n'.join(detalles), en_linea(resultado))
    return seccion, titulo, total


# ---------------------------------------------------------------------------
# Quiz y resumen
# ---------------------------------------------------------------------------
def preguntas_quiz(lineas, numero_clase):
    preguntas = []
    for l in lineas:
        m = re.match(r'^\*\*(\d+)\.\s+(.*)\*\*\s*$', l)
        if m:
            enunciado = texto_plano(m.group(2))
            antes = enunciado.split('¿')[0]
            # Situación problemática: un caso narrado (una oración) antes de la pregunta
            # Un caso narrado (una oración) antes de la pregunta; "¿Qué significa?" solo pide reconocer algo
            situacion = ('¿' in enunciado and re.search(r'[.!?"]\s', antes) is not None
                         and not enunciado.endswith('¿Qué significa?'))
            situacion = SITUACION_AJUSTES.get(numero_clase, {}).get(int(m.group(1)), situacion)
            preguntas.append({'enunciado': enunciado, 'opciones': [], 'correcta': None, 'situacion': situacion})
            continue
        m = re.match(r'^([a-d])\)\s+(.*)$', l)
        if m and preguntas:
            texto = m.group(2)
            if '✅' in texto:
                preguntas[-1]['correcta'] = len(preguntas[-1]['opciones'])
            preguntas[-1]['opciones'].append(texto_plano(texto.replace('✅', '')))
    for p in preguntas:
        assert p['correcta'] is not None and len(p['opciones']) == 4, p['enunciado']
        if not p['situacion']:
            del p['situacion']
    return preguntas


def filas_resumen(lineas):
    filas = [celdas(l) for l in lineas if l.startswith('|')][2:]
    return [[en_linea(texto_plano(a)), en_linea(b), en_linea(c)] for a, b, c in filas]


# ---------------------------------------------------------------------------
# Una clase completa
# ---------------------------------------------------------------------------
def generar_clase(ruta_md, plantilla):
    lineas = ruta_md.read_text(encoding='utf-8').split('\n')
    m = re.match(r'^# Clase (\d+) — (.*)$', lineas[0])
    numero, titulo_completo = m.group(1), m.group(2).strip()
    # "¿Qué es la Informática? Hardware, ..." → título y subtítulo
    partido = re.match(r'^(.*?\?)\s+(.+)$', titulo_completo)
    titulo, subtitulo = (partido.group(1), partido.group(2)) if partido else (titulo_completo, '')
    bloque = lineas[1].split('·', 1)[1].strip()
    profesor = re.match(r'^\*\*(.+?)\*\*', lineas[1]).group(1)

    def seccion(inicio, fin=None):
        i = next(k for k, l in enumerate(lineas) if l.startswith(inicio))
        j = next((k for k, l in enumerate(lineas) if fin and k > i and l.startswith(fin)), len(lineas))
        return lineas[i:j]

    teoria = seccion('## 📘 TEORÍA', '### 🧠 EN RESUMEN')
    resumen = seccion('### 🧠 EN RESUMEN', '## ')
    practica = seccion('## 🛠️ PRÁCTICA', '## ❓ QUIZ')
    quiz = seccion('## ❓ QUIZ')

    # Temas de la teoría: cada "### N. Título"
    temas, actual = [], None
    for l in teoria[1:]:
        m = re.match(r'^### (\d+)\.\s+(.*)$', l)
        if m:
            actual = [m.group(1), m.group(2).strip(), []]
            temas.append(actual)
        elif actual:
            actual[2].append(l)
    html_teoria = ''.join(html_tema(n, t, ls) for n, t, ls in temas)
    html_prac, titulo_practica, total_pasos = html_practica(practica)
    preguntas = preguntas_quiz(quiz, numero)
    id_clase = 'clase' + numero
    datos = {'curso': CURSO, 'numero': 'Clase ' + numero, 'titulo': titulo, 'subtitulo': subtitulo,
             'bloque': bloque, 'profesor': profesor}

    js = lambda v: json.dumps(v, ensure_ascii=False, indent=2)
    pagina = (plantilla
              .replace('{{TITULO_PAGINA}}', html.escape('Clase %s — %s' % (numero, titulo_completo)))
              .replace('{{DESCRIPCION}}', html.escape('Clase %s del curso %s — %s. Teoría, práctica y quiz.' % (numero, CURSO, profesor)))
              .replace('{{TEORIA}}', html_teoria)
              .replace('{{PRACTICA}}', html_prac)
              .replace('{{NUMERO_MAYUS}}', 'CLASE ' + numero)
              .replace('{{ID_CLASE}}', id_clase)
              .replace('{{RESUMEN}}', js(filas_resumen(resumen)))
              .replace('{{PREGUNTAS}}', js(preguntas))
              .replace('{{DATOS_CLASE}}', js(datos)))
    assert '{{' not in pagina, re.findall(r'\{\{[A-Z_]+\}\}', pagina)
    archivo = 'clase-%s.html' % numero
    (RAIZ / archivo).write_text(pagina, encoding='utf-8')

    return {'id': id_clase, 'archivo': archivo, 'numero': 'Clase ' + numero,
            'bloque': bloque.split(':')[0], 'bloque_nombre': bloque, 'titulo': titulo, 'subtitulo': subtitulo,
            'temas': [texto_plano(t) for _, t, _ in temas], 'practica': texto_plano(titulo_practica),
            'pasos': total_pasos}


def main():
    plantilla = PLANTILLA.read_text(encoding='utf-8')
    clases = [generar_clase(md, plantilla) for md in sorted(RAIZ.glob('clase_[0-9][0-9]_*.md'))]

    # El camino (index.html) dibuja estas clases
    indice = RAIZ / 'index.html'
    texto = indice.read_text(encoding='utf-8')
    nuevo = re.sub(r'(/\* CLASES:INICIO \*/).*?(/\* CLASES:FIN \*/)',
                   lambda m: m.group(1) + '\nconst CLASES = ' + json.dumps(clases, ensure_ascii=False, indent=2) + ';\n' + m.group(2),
                   texto, flags=re.S)
    indice.write_text(nuevo, encoding='utf-8')
    for c in clases:
        print('%-13s %-26s %d temas · %d pasos · %s' % (c['archivo'], c['titulo'][:26], len(c['temas']), c['pasos'], c['practica']))


if __name__ == '__main__':
    main()
