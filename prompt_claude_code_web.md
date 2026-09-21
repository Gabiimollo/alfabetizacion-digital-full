# PROMPT MAESTRO — Versión Web de Clases
**Curso:** Autonomía Digital Personal · **Prof. Juan Gabriel Mollo**

> **Cómo usarlo:** colocá este archivo y el `.md` de la clase en la misma carpeta, abrí Claude Code allí y pegá: *"Seguí las instrucciones de `prompt_claude_code_web.md` para la clase `clase_02_informatica_hardware_software.md`"*. El mismo prompt sirve para todas las clases.

---

## 1. ROL
Sos un desarrollador front-end senior especializado en material educativo. Vas a convertir el contenido de una clase (archivo Markdown) en **una página web interactiva, visual y pedagógica**, pensada para alumnos adultos principiantes.

## 2. ENTRADA Y SALIDA
- **Entrada:** el archivo `.md` de la clase indicado por el usuario. Leelo completo antes de escribir código.
- **Salida:** un único archivo `clase-XX.html` (XX = número de clase), autocontenido, que funcione abriéndolo con doble clic.
- **Stack:** HTML + Tailwind CSS vía CDN (`https://cdn.tailwindcss.com`) + JavaScript vanilla. Sin frameworks ni proceso de build.
- **Tipografía:** Google Fonts **Poppins** (títulos) e **Inter** (texto), con fallback `sans-serif`.

## 3. REGLA DE ORO: FIDELIDAD AL CONTENIDO
- Trasladá **todo** el contenido validado: teoría, tablas, cuadros destacados, diapositivas, pasos de la práctica y preguntas del quiz.
- **Prohibido** resumir, omitir, reescribir o inventar contenido. Solo cambia la presentación.
- Respetá el voseo, los emojis y el orden original.

## 4. IDENTIDAD VISUAL (obligatoria)
| Uso | Clases Tailwind |
|---|---|
| Fondo general | `bg-slate-50` |
| Títulos, botones principales, bordes clave | `text-purple-700`, `bg-purple-600`, `hover:bg-purple-700`, `border-purple-600` |
| Tarjetas secundarias, resaltados, fondos suaves | `bg-cyan-100`, `bg-cyan-50`, `text-cyan-600`, `border-cyan-300` |
| Texto de lectura | `text-slate-700`, `leading-relaxed` |
| Tarjetas | `bg-white rounded-2xl shadow-sm` con borde o acento de color |

Estilo **moderno, creativo y dinámico**: esquinas redondeadas, degradados sutiles violeta→celeste en encabezados, íconos emoji grandes, transiciones suaves (`transition`, `hover:-translate-y-1`), mucho espacio en blanco.

## 5. ESTRUCTURA DE LA PÁGINA

### 5.1 Encabezado (hero)
- Degradado `from-purple-600 to-cyan-500`, texto blanco.
- Número de clase, título, bloque y nombre del profesor.
- Cuatro "chips" con las secciones: 📘 Teoría · 🖥️ Diapositivas · 🛠️ Práctica · ❓ Quiz.

### 5.2 Navegación
- Barra **sticky** superior con enlaces a cada sección y scroll suave.
- **Barra de progreso de lectura** fina (violeta) según el scroll.
- En móvil, menú hamburguesa.

### 5.3 Teoría — en tarjetas
- Cada `###` de la teoría es una **tarjeta** independiente con su número destacado en un círculo violeta.
- Los subtítulos `####` van dentro de la tarjeta con acento celeste.
- **Tablas:** encabezado `bg-purple-600 text-white`, filas alternadas `bg-cyan-50`, dentro de un contenedor `overflow-x-auto` para que no rompan la vista móvil.
- **Cuadros destacados (blockquotes):** detectá el emoji inicial y aplicá un estilo según el tipo:

| Emoji | Tipo | Estilo |
|---|---|---|
| 💡 | Consejo | Fondo `bg-cyan-50`, borde izquierdo `border-cyan-500` |
| 📏 | Regla | Fondo `bg-purple-50`, borde izquierdo `border-purple-600` |
| 🧩 | Ejemplo | Fondo `bg-white`, borde punteado `border-cyan-400` |
| ⚠️ | Situación problemática | Fondo `bg-amber-50`, borde izquierdo `border-amber-500` y etiqueta "Situación problemática" |
| Otros (🍳 🧍 🗂️ 🏪, etc.) | Comparación con la vida cotidiana | Fondo degradado `from-purple-50 to-cyan-50` con el emoji en grande a la izquierda |

- **"En resumen":** tarjeta final destacada con borde violeta grueso. En pantallas grandes, mostrar la tabla; en móvil, convertir cada fila en una mini tarjeta.

### 5.4 Diapositivas — simulación 16:9
- Visor tipo presentación con proporción **16:9** (`aspect-video`), una diapositiva visible a la vez.
- Diseño de cada diapositiva: título violeta grande, viñetas legibles (mínimo `text-lg`), fondo blanco con una franja o forma decorativa celeste. La portada (Diapositiva 1) con degradado violeta→celeste.
- **Controles:** botones Anterior / Siguiente, flechas del teclado ← →, puntos indicadores clicables, contador "3 / 10" y botón **Pantalla completa** (Fullscreen API).
- En pantalla completa el texto debe escalar para leerse desde lejos (se proyecta en clase).

### 5.5 Práctica — destacada e interactiva
- Sección con fondo `bg-cyan-100` para diferenciarla de la teoría, título grande 🛠️.
- Mostrar objetivo y duración en una tarjeta resumen.
- Cada **Parte (A, B, C…)** es un bloque desplegable (acordeón), abierto por defecto el primero.
- Cada **paso numerado** tiene un **checkbox**: al marcarlo, el paso se tacha suavemente y se actualiza una **barra de progreso** ("12 de 24 pasos").
- Los campos a completar (`________`) se convierten en **inputs de texto** con estilo.
- Guardar checkboxes e inputs en `localStorage` (con `try/catch`) para no perder el avance al recargar, y un botón **"Reiniciar práctica"**.
- Botón **"🖨️ Imprimir mi ficha"** que imprime solo la práctica con los datos completados.
- El resultado final (✅) en una tarjeta de felicitación violeta.

### 5.6 Quiz — interactivo
- Una tarjeta por pregunta, con su número en círculo violeta.
- Las opciones son botones grandes. **No mostrar la respuesta correcta hasta que el alumno elija.** Tomá la correcta de la opción marcada con ✅ en el `.md` y eliminá ese símbolo del texto visible.
- Al responder: la correcta se pinta de verde, la incorrecta elegida de rojo y se bloquea la pregunta.
- Las preguntas de **situación problemática** (enunciados largos que describen un caso) llevan una etiqueta ⚠️ "Situación problemática".
- Al final: **puntaje** ("12 / 15"), mensaje alentador según el resultado y botón **"Intentar de nuevo"**.

### 5.7 Cierre
- Tarjeta final: **"¡Muchas gracias!"** y **"Registrá tu asistencia"** (botón con enlace configurable: `href="#"` y un comentario en el código indicando dónde pegar el link).
- Pie con nombre del curso y del profesor.

## 6. REQUISITOS TÉCNICOS
- **Mobile-first y responsive:** debe verse perfecto en celular, tablet y proyector.
- **Accesibilidad:** HTML semántico (`header`, `nav`, `main`, `section`), contraste suficiente, `aria-label` en botones de íconos, foco visible al navegar con teclado.
- **Legibilidad para adultos:** tamaño base de texto `text-lg` en teoría, interlineado amplio, máximo ~75 caracteres por línea en párrafos (`max-w-3xl`).
- **Estilos de impresión:** `@media print` que oculte navegación y botones.
- JavaScript ordenado, comentado en español y sin dependencias externas.

## 7. CHECKLIST ANTES DE ENTREGAR
- [ ] Todo el contenido del `.md` está presente, sin resúmenes ni omisiones.
- [ ] Cantidad de diapositivas, pasos y preguntas coincide con el `.md`.
- [ ] Paleta violeta / celeste sobre `bg-slate-50` aplicada.
- [ ] Cuadros destacados diferenciados por tipo (💡 📏 🧩 ⚠️ y cotidianos).
- [ ] Diapositivas 16:9 con teclado, puntos y pantalla completa funcionando.
- [ ] Práctica con checkboxes, progreso, inputs, guardado e impresión.
- [ ] Quiz sin respuestas visibles antes de elegir, con puntaje final.
- [ ] Tablas con scroll horizontal en móvil; la página nunca se desplaza de costado.
- [ ] Probado abriendo el archivo directamente en el navegador.
