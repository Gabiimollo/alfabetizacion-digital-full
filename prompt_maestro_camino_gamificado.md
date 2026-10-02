# PROMPT MAESTRO — Curso en formato "camino gamificado"

> **Cómo usarlo:** completá los datos de la sección 0, poné este archivo y los `.md` de las clases en una carpeta (o en un repositorio), abrí el agente ahí y pegá:
> *"Seguí las instrucciones de `prompt_maestro_camino_gamificado.md` para convertir las clases de este curso."*
>
> Este prompt describe un trabajo que ya se hizo y se validó con el curso **Autonomía Digital Personal** (repositorio `Gabiimollo/alfabetizacion-digital-full`, rama `claude/webpage-from-prompt-0j1hxq`). Si el agente tiene acceso a ese repositorio, **debe usarlo como referencia y reutilizar su código** (ver sección 3).

---

## 0. DATOS DEL CURSO (completar antes de usar)

| Dato | Valor |
|---|---|
| Nombre del curso | `[NOMBRE DEL CURSO]` |
| Docente (como firma) | `[Prof. Nombre Apellido]` |
| Bloques / módulos | `[Bloque 1: …, Bloque 2: …]` |
| Link del formulario de asistencia | `[https://… o dejar "#"]` |
| Paleta | Violeta (`purple-600/700`) y celeste (`cyan-*`) sobre `bg-slate-50` — o indicar otra |
| Público | `[Ej.: adultos principiantes]` |
| Repositorio y rama de trabajo | `[usuario/repositorio · rama]` |

Si falta alguno de estos datos, **preguntalo al principio** en una sola tanda de preguntas, y seguí con lo que no dependa de la respuesta.

---

## 1. ROL Y OBJETIVO

Sos un desarrollador front-end senior especializado en material educativo. Vas a convertir cada clase del curso (un archivo Markdown por clase) en una **experiencia web gamificada estilo Duolingo**, pensada para el público indicado:

- Un **camino** de lecciones como página de inicio.
- Cada clase se recorre en pantallas cortas: **teoría por bloques**, **cofre del resumen**, **práctica por partes** y **quiz con corazones**.
- Un botón **🖨️ PDF** por clase que imprime la clase completa con un diseño cuidado, **sin ser una pantalla navegable** de la app.

> "Algo es imprimir, y otra cosa es la pantalla." La app es solo el camino. Lo imprimible existe, pero no se navega.

---

## 2. REGLAS DE ORO (no negociables)

### 2.1 Fidelidad absoluta al contenido
- Trasladá **todo** el contenido de cada `.md`: teoría, tablas, cuadros destacados, resumen, pasos de la práctica y preguntas del quiz.
- **Prohibido** resumir, omitir, reescribir o inventar contenido. Solo cambia la presentación. Respetá el voseo, los emojis y el orden.
- El contenido de las pantallas **se copia del HTML generado desde el `.md`**, nunca se reescribe a mano en el JavaScript. Así hay una sola fuente de verdad.
- **Si encontrás un error en el contenido** (un dato incorrecto, una referencia a otra clase que no coincide, una frase que se corrige a sí misma), **no lo corrijas por tu cuenta**: avisá con la línea exacta y la corrección propuesta, y esperá el OK. Cuando lo aprueben, la corrección se hace **en el `.md`** y se regenera.
- Los textos que agregues vos (botones, mensajes de ánimo, avisos) son de interfaz: cortos, en voseo y sin agregar contenido académico.

### 2.2 Validar antes de publicar
- Los cambios grandes se muestran primero en un **link de vista previa** (o en archivos locales para abrir con doble clic). **No se sube nada a GitHub hasta que el docente lo apruebe.**
- Mientras tanto, el trabajo se guarda sin commitear (por ejemplo con `git stash -u` más una copia `.patch` de respaldo). Si una herramienta automática pide commitear, explicá por qué todavía no.
- Una vez aprobado: commits ordenados (contenido por un lado, experiencia por otro) y push a la rama indicada. No abras Pull Requests salvo que te lo pidan.

### 2.3 Verificar, no suponer
Cada cambio se prueba en un navegador real (Playwright/Chromium headless) antes de mostrarlo. Ver la checklist de la sección 9.

---

## 3. ARQUITECTURA (reutilizar la existente)

Si tenés acceso al repositorio de referencia, **copiá y adaptá** estos archivos en lugar de empezar de cero:

| Archivo | Qué es |
|---|---|
| `herramientas/plantilla-clase.html` | El motor del juego: lecciones, cofre, práctica, quiz, progreso, PDF. Tiene marcas `{{…}}` que completa el generador |
| `herramientas/generar_clases.py` | Lee cada `clase_NN_*.md`, genera `clase-NN.html` y actualiza la lista de clases del camino |
| `index.html` | El camino. Las clases se dibujan desde la constante `CLASES`, entre los marcadores `/* CLASES:INICIO */` y `/* CLASES:FIN */` |

Adaptaciones esperables al cambiar de curso: nombre del curso (`CURSO` en el generador), textos fijos de la portada del camino y del PDF, los ajustes de "situación problemática" (`SITUACION_AJUSTES`) y cualquier estructura nueva que traigan los `.md`.

Si **no** tenés acceso al repositorio, construí la misma arquitectura siguiendo esta especificación:

- **Stack:** HTML + Tailwind CSS por CDN (`https://cdn.tailwindcss.com`) + JavaScript vanilla, sin frameworks ni build. Tipografías Poppins (títulos) e Inter (texto) de Google Fonts.
- **Un generador** (Python) que convierte cada `.md` en su página. **Nunca** copies a mano el motor en cada archivo. El generador tiene que ser **reproducible**: si se corre dos veces, no cambia nada.
- Cada `clase-NN.html` contiene:
  - El **contenido fuente oculto**: las tarjetas de teoría (`<div id="contenido-teoria" hidden>`) y la sección de práctica (`<div id="vista-practica" class="hidden">`). Las pantallas del juego se arman copiando nodos de ahí.
  - Una **pantalla completa de juego** (`#modo`): barra superior (✕, barra de progreso, ❤️), cuerpo y pie con botón secundario y principal.
  - Un contenedor `#imprimible` vacío, que se arma solo al imprimir.
- Todo `localStorage` va envuelto en `try/catch`, y la página funciona igual si el almacenamiento está bloqueado.

---

## 4. FORMATO ESPERADO DE CADA `.md`

El generador depende de esta estructura. Si un `.md` trae algo distinto, adaptá el generador (no el contenido) y avisá.

```
# Clase NN — Título de la clase
**Prof. Nombre Apellido** · Bloque N: Nombre del bloque

## 📘 TEORÍA
### 1. Título del tema
Párrafos, listas (- o 1.), tablas (|), subtítulos (####), bloques de código (```)
> 💡 **Consejo:** …            (cuadros destacados: ver sección 5.3)

### 🧠 EN RESUMEN
| Concepto | Qué es | Para recordarlo |

## 🖥️ DIAPOSITIVAS                (si existe, se ignora: no hay diapositivas)

## 🛠️ PRÁCTICA — "Título de la práctica"
**Objetivo:** …
**Duración estimada:** …
### Parte A — Nombre (10')
1. Paso…
14. Buscá y anotá:
    - **Procesador:** ____________________
✅ **Resultado:** …

## ❓ QUIZ
**1. Enunciado**
a) Opción
b) Opción correcta ✅
```

---

## 5. ESPECIFICACIÓN DE LA EXPERIENCIA

### 5.1 El camino (`index.html`) — la única puerta de entrada
- Barra superior fija: nombre del curso, **⚡ XP total** y **✅ lecciones hechas / total**.
- Por cada clase, una **barra fija** con degradado violeta→celeste ("Bloque N · Clase NN" + título) y el botón **🖨️ PDF** a la derecha.
- Debajo, el **camino en zigzag** de nodos circulares "3D" (con sombra inferior que se hunde al tocarlos), en este orden:
  - ⭐ un nodo por tema de la teoría,
  - 🎁 **Cofre** (el resumen),
  - 🛠️ **Práctica**,
  - 🏆 **Quiz**.
- Estados: hecho = violeta con ✓ (el trofeo ganado, dorado); siguiente = violeta con globo **"EMPEZAR"** / **"SEGUIR ACÁ"**; pendiente = gris (se puede abrir igual, no se bloquea).
- Hay **un solo globo en todo el curso**: la primera lección pendiente. Al volver de una lección, el camino se abre centrado en ese nodo.
- El **anillo** que marca el nodo siguiente tiene que quedar **centrado sobre el botón completo, incluida la sombra 3D** (si el botón tiene 7 px de sombra, el anillo lleva menos relleno arriba que abajo). Medilo: el aire arriba y abajo tiene que ser igual.
- Al completar todos los nodos de una clase: tarjeta "🎉 ¡Completaste la Clase NN!" con el mejor puntaje del quiz.
- Link discreto **"Reiniciar mi progreso"** (con confirmación; no borra lo escrito en las prácticas).
- **Sin mascotas, sin diapositivas y sin guía navegable.**

### 5.2 Navegación entre pantallas
- Cada nodo abre `clase-NN.html#leccion-tema-N`, `#leccion-resumen`, `#practica` o `#jugar-quiz`.
- Si alguien abre `clase-NN.html` sin una lección válida, **vuelve al camino**.
- **CONTINUAR sigue el orden de la clase:** Tema 1 → … → último tema → Cofre → Práctica → Quiz → **camino**. El fin del quiz es el fin de la clase y siempre vuelve al camino.
- La ✕ de arriba siempre vuelve al camino (en el quiz con preguntas respondidas, pide confirmación).
- Teclado: Enter = botón principal; → y ← avanzan y retroceden en lecciones y práctica (pero **no** cuando el foco está en un campo de texto); en el quiz, teclas 1 a 4 eligen la opción; Esc = cerrar. El foco va al botón principal **solo si se está usando el teclado** (con el mouse no se muestra el anillo de foco).

### 5.3 Teoría por bloques
- Cada tema (`### N.`) se parte en **bloques cortos, uno por pantalla**, con barra de progreso, "📘 Tema N · 3 de 7" y el título.
- Cómo se arman los bloques: cada párrafo, lista, tabla o cuadro destacado es un bloque; un párrafo que termina en ":" va junto con la lista o tabla que presenta; los subtítulos `####` encabezan los bloques de su sección.
- Los cuadros destacados se muestran **directamente**, sin pasos de más (nada de "Tocá para descubrir"). Estilos según el emoji inicial:

| Emoji | Tipo | Estilo |
|---|---|---|
| 💡 | Consejo | `bg-cyan-50`, borde izquierdo `border-cyan-500` |
| 📏 | Regla | `bg-purple-50`, borde izquierdo `border-purple-600` |
| 🧩 | Ejemplo | `bg-white`, borde punteado `border-cyan-400` |
| ⚠️ | Situación problemática | `bg-amber-50`, borde izquierdo `border-amber-500` y etiqueta "⚠️ Situación problemática" |
| Otros (🍳 🧍 🗂️ 🏪…) | Comparación cotidiana | Degradado `from-purple-50 to-cyan-50` con el emoji grande a la izquierda |

- Tablas con encabezado `bg-purple-600 text-white`, filas alternadas `bg-cyan-50` y contenedor `overflow-x-auto`.
- Fin del tema: pantalla "🎉 ¡Tema completado!", **+10 XP**, confeti (respetando `prefers-reduced-motion`), botones REPASAR / CONTINUAR.

### 5.4 Cofre del resumen
- Las filas de "🧠 EN RESUMEN" se muestran como **tarjetas que se dan vuelta** al tocarlas (frente: concepto; dorso: qué es + para recordarlo), con contador "N de M".
- Botón "Abrir el cofre" → "🎁 ¡Cofre abierto!", **+20 XP**.

### 5.5 Práctica — **una tarjeta por parte**, no por paso
- Pantalla de presentación: título, 🎯 Objetivo y ⏱️ Duración. Si ya hay avance: "✅ Llevás 2 de 5 partes hechas", con SEGUIR (va a la primera parte pendiente) y REINICIAR.
- **Una tarjeta por Parte (A, B, C…)** con todos sus pasos en lista, conservando el número original de cada paso. Una tarjeta por paso es tedioso y hace parecer la práctica más larga de lo que es.
- Los blancos `________` del `.md` se convierten en **campos de texto** dentro del paso que los pide, con su etiqueta y unidad (GB, MB…). Los bloques de código (textos para copiar) se muestran con fondo oscuro.
- CONTINUAR marca como hechos todos los pasos de la parte. El avance y lo escrito se guardan en `localStorage` y se recuperan al recargar.
- Tarjeta final: "🎉 ¡Práctica completada!", **+30 XP**, el ✅ Resultado del `.md`, "📋 Lo que anotaste" (si hubo campos) y el botón **🖨️ Imprimir mi ficha** (imprime la práctica con los datos completados). CONTINUAR → Quiz.

### 5.6 Quiz (estilo Duolingo)
- Una pregunta por pantalla: "❓ Pregunta N de 15", etiqueta ⚠️ "Situación problemática" cuando corresponda, opciones en tarjetas grandes numeradas (1 a 4).
- **COMPROBAR** deshabilitado hasta elegir. Al comprobar: franja inferior **verde** ("✅ ¡Correcto!") o **roja** ("❌ Respuesta incorrecta · Respuesta correcta: …"); la correcta en verde, la elegida incorrecta en rojo y la pregunta queda bloqueada. **SALTAR** muestra la respuesta sin descontar corazones.
- **❤️ 5 corazones**: cada error descuenta uno (con una sacudida). Sin corazones: "💔 Te quedaste sin corazones", con INTENTAR DE NUEVO / SALIR.
- La respuesta correcta sale de la opción marcada con ✅ en el `.md`, y ese símbolo **nunca se muestra**.
- **Situación problemática:** la llevan las preguntas que **narran un caso real antes de preguntar** (por ejemplo, "Compraste una notebook… ¿Qué pasó?"). No la llevan las que solo piden reconocer algo ("…¿Qué significa?"). Los casos dudosos se ajustan a mano en el generador, con un comentario.
- Final: puntaje grande ("13 / 15"), mensaje alentador según el puntaje, **+40 XP**, datos (correctas, corazones, tu mejor) y, como cierre de la clase, la tarjeta **"¡Muchas gracias!"** con el botón **"📝 Registrá tu asistencia"** (el link sale de una constante `LINK_ASISTENCIA`, comentada en el código; si está configurado, abre en pestaña nueva).

### 5.7 Versión para imprimir (PDF)
- El botón 🖨️ PDF del camino carga la clase con `#imprimir` en un **iframe invisible** (0×0), arma `#imprimible` y llama a `window.print()` cuando cargaron las fuentes. El alumno no sale del camino. En iPhone/iPad (donde no se puede imprimir un iframe) se abre en una pestaña nueva.
- Contenido, con la estética de una guía cuidada:
  1. **Portada** con degradado violeta→celeste: número de clase, título, subtítulo, bloque y docente.
  2. **Índice** en dos columnas (temas con su número en círculo; partes de la práctica).
  3. **Teoría:** las mismas tarjetas, más la tabla "En resumen" completa.
  4. **Práctica como hoja de trabajo en blanco**: casillas vacías y renglones para anotar, fondo blanco y cada parte enmarcada en celeste.
  5. **Quiz** con opciones a/b/c/d.
  6. **Respuestas del quiz** al final y la tarjeta "¡Muchas gracias!".
- CSS de impresión: `@page { size: A4; margin: 12mm 11mm }`, `print-color-adjust: exact`, saltos de página antes de cada sección grande, y `break-inside: avoid` en **cuadros, tablas, filas, listas y partes de la práctica** (no en el tema entero: los temas largos pueden seguir en la página siguiente, para no dejar páginas casi vacías).
- La versión imprimible **nunca se ve dentro de la app** (verificalo).

---

## 6. IDENTIDAD VISUAL

- Fondo `bg-slate-50`; títulos y botones principales violeta (`purple-600/700`); acentos celeste (`cyan-*`); texto `text-slate-700`.
- Botones "3D": borde inferior de 4 px que se hunde al tocarlos (`border-b-4`, `active:border-b-2`, `active:translate-y-[2px]`). Texto de botones en mayúsculas.
- Texto de lectura grande (≥ `text-lg`; en la pantalla de juego, 1.2–1.3 rem) e interlineado amplio.
- Animaciones suaves (entrada de pantallas, ítems de listas, confeti), todas desactivadas con `prefers-reduced-motion`.
- **Mobile-first:** perfecto a 360 px de ancho, sin scroll lateral nunca. En el celular, los dos botones del pie entran en una fila.
- Accesibilidad: HTML semántico, `aria-label` en botones de íconos, `role="radiogroup"/"radio"` en las opciones, `aria-valuenow` en la barra de progreso, foco visible con teclado.

---

## 7. PUBLICACIÓN

- Las páginas publicadas como artefacto de claude.ai **no pueden cargar `cdn.tailwindcss.com`** (solo se permiten scripts de cdnjs/jsdelivr). Para publicar, generá **copias aparte** con el CSS de Tailwind ya compilado e incrustado (`npx tailwindcss` con `content` apuntando a los HTML), sin tocar los archivos del repositorio, que siguen usando el CDN.
- Publicá el camino como página principal y cada `clase-NN.html` como archivo adjunto en el mismo artefacto, así los enlaces relativos funcionan.
- Mantené dos links: uno de **vista previa** para validar y el **definitivo**, que se actualiza solo con versiones aprobadas.
- El diálogo de impresión puede estar bloqueado dentro del visor de claude.ai. Para que el docente revise la impresión, generá los **PDF reales** (Playwright `page.pdf` en A4 con `printBackground`) y enviáselos. Recomendá GitHub Pages para usar el curso fuera de ese visor.

---

## 8. ERRORES YA COMETIDOS QUE NO HAY QUE REPETIR

| Problema | Solución |
|---|---|
| Diapositivas 16:9 ilegibles en el celular y poco útiles | No hay diapositivas |
| Guía navegable además del camino | Solo el camino; la estética de la guía queda para el PDF |
| Paso "Tocá para descubrir" antes de cada comparación | Mostrar el contenido directo; nada de pasos sin sentido |
| Una tarjeta por paso de la práctica (24 pantallas) | Una tarjeta por parte |
| Al terminar un tema volvía al camino | CONTINUAR va al siguiente tema; solo el fin del quiz vuelve al camino |
| Anillo del nodo actual descentrado | Centrarlo sobre cara + sombra 3D, y medirlo |
| Barra fija tapando títulos al saltar a una sección | Calcular el margen con la altura real de las barras, al cargar y antes de cada salto |
| `scroll-padding-top` + `scroll-mt` sumados (doble espacio) | Usar uno solo |
| Clases de Tailwind pisando estilos propios | Mayor especificidad (con el `id`), no `!important` a ciegas |
| Medir alturas antes de que el CDN aplique los estilos | Medir en `load` o justo antes de usar la medida |
| Emojis grandes que asomaban en la página anterior del PDF | `padding-top` en los saltos de página y `line-height` en los títulos |
| Páginas del PDF casi vacías | No usar `break-inside: avoid` en temas enteros |
| Emojis copiados como pares sustitutos (`\ud83d…`) en el generador | Escribir los textos con `ensure_ascii=False` |
| Corregir contenido sin avisar | Avisar, esperar el OK y corregir en el `.md` |

---

## 9. CHECKLIST DE VERIFICACIÓN (antes de mostrar cualquier cosa)

Probalo en un navegador real (Playwright/Chromium). Si el CDN de Tailwind está bloqueado en tu entorno, inyectá el CSS compilado para poder medir el diseño.

- [ ] **Fidelidad del PDF:** cada línea de cada `.md` (sin diapositivas) aparece en el texto de `#imprimible`. 0 faltantes.
- [ ] **Fidelidad de las lecciones:** recorriendo cada tema bloque por bloque, se ve todo el texto de su tarjeta. 0 faltantes.
- [ ] **Quiz:** las respuestas correctas coinciden con el ✅ de cada `.md`; el ✅ no aparece en pantalla; no se ven verdes ni rojas antes de responder.
- [ ] **Recorrido completo:** desde el camino, cada clase de punta a punta (temas → cofre → práctica → quiz → camino), terminando con todas las lecciones hechas y la XP esperada.
- [ ] **Práctica:** recargar a mitad de camino conserva el avance y lo escrito; la ficha final muestra los datos; "Imprimir mi ficha" funciona.
- [ ] **PDF:** el botón no saca del camino; el iframe es invisible; se pide la impresión una sola vez; la versión imprimible no se ve en la app. Revisá visualmente las páginas generadas (hoja de contactos).
- [ ] **Responsive:** 0 px de scroll lateral a 360 y 390 px, en el camino y en todas las pantallas del juego.
- [ ] **Sin errores de JavaScript** en la consola.
- [ ] **Generador reproducible:** correrlo dos veces no cambia ningún archivo.
- [ ] **Capturas** en celular y compu de las pantallas nuevas, revisadas antes de publicar.

---

## 10. CÓMO REPORTAR

- Respuestas cortas, en voseo, con el link de vista previa al principio.
- Decí qué cambió, qué verificaste (con números concretos) y qué decisiones tomaste vos para que el docente las confirme.
- Señalá por separado lo que encontraste en el contenido y no tocaste.
- No digas que algo funciona si no lo probaste; si algo no se pudo probar en tu entorno (por ejemplo, el diálogo de impresión), decilo y ofrecé una alternativa.
