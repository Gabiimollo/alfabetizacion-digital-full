# Clase 04 — El Explorador de Archivos
**Prof. Juan Gabriel Mollo** · Bloque 1: Fundamentos de Informática y Windows

---

## 📘 TEORÍA

### 1. El problema que resuelve el Explorador
En la Clase 3 guardaste un archivo en el escritorio y ahí quedó, a la vista. Pero una computadora que se usa a diario acumula cientos y después miles de archivos: fotos, facturas escaneadas, documentos, descargas, comprobantes. Si todos van al escritorio, en un mes es imposible encontrar nada.

El **Explorador de archivos** es el programa de Windows que sirve para **ver, organizar y encontrar** todo lo que hay guardado en la computadora. Es, probablemente, el programa más importante de todos: no crea contenido, pero sin él el contenido se pierde.

> 🗄️ **Es el archivero de la oficina.** Los **archivos** son los papeles. Las **carpetas** son las carpetas de cartón donde se agrupan. Las **unidades** son los muebles archivadores. Y el Explorador es la persona que abre los cajones, saca una carpeta, la lleva a otro mueble y encuentra el papel que hace falta.

**Tres formas de abrirlo:**
1. El ícono de la **carpeta amarilla** en la barra de tareas.
2. El atajo **⊞ + E** (de *Explorer*). Es el más rápido.
3. **⊞** → escribir `explorador` → **Enter**.

---

### 2. Archivos, carpetas y el árbol de Windows

#### a) ¿Qué es un archivo?
Un **archivo** es una unidad de información guardada con un nombre. Una foto, una carta, una canción, un PDF: todos son archivos. Tiene dos partes:

**`presupuesto_marzo.docx`**
- **Nombre:** `presupuesto_marzo`, lo elegís vos.
- **Extensión:** `.docx`, después del punto. **La elige el programa** y le dice a Windows con qué aplicación abrirlo.

| Extensión | Qué es | Se abre con |
|---|---|---|
| `.docx` | Documento de texto | Word |
| `.xlsx` | Planilla de cálculo | Excel |
| `.pdf` | Documento para leer e imprimir | Navegador o Acrobat |
| `.jpg` / `.png` | Imagen o foto | Visor de fotos |
| `.mp4` | Video | Reproductor |
| `.mp3` | Audio | Reproductor |
| `.zip` | Varios archivos comprimidos | Explorador |

> ⚠️ **Situación problemática: "Le cambié el nombre y ahora no abre."** Al renombrar un archivo, si se borra o modifica la **extensión** (por ejemplo, escribir `factura` en lugar de `factura.pdf`), Windows ya no sabe con qué programa abrirlo y aparece un ícono blanco en blanco. **La regla:** al renombrar, cambiar **solo la parte de antes del punto**. Si pasó, se arregla volviendo a agregar la extensión correcta.

> 💡 **Consejo:** por defecto Windows esconde las extensiones. Conviene mostrarlas para saber siempre con qué tipo de archivo estás tratando: en el Explorador, pestaña **Vista** → **Mostrar** → **Extensiones de nombre de archivo**.

#### b) ¿Qué es una carpeta?
Una **carpeta** (o directorio) es un contenedor. No guarda información propia: guarda archivos y **otras carpetas dentro**. Esa capacidad de contener carpetas dentro de carpetas es lo que permite organizar de verdad.

> 🪆 **Son muñecas rusas.** Una carpeta `Documentos` puede contener `Banco`, que a su vez contiene `2026`, que contiene `resumenes`. Cada nivel encierra al siguiente, y así la información queda clasificada de lo general a lo particular.

#### c) La ruta: la dirección postal del archivo
La **ruta** es el camino completo hasta un archivo. Windows la muestra arriba, en la **barra de direcciones**:

`Este equipo > Disco local (C:) > Usuarios > Juan > Documentos > Banco > resumen.pdf`

> 📮 **Es una dirección postal.** Provincia, ciudad, calle, número, departamento. Cada nivel acota más, hasta llegar a la puerta exacta. Leer la ruta de arriba del Explorador es saber siempre **dónde estás parado**.

#### d) Las unidades
Son los "muebles" donde se guarda todo:
- **Disco local (C:):** el disco principal, donde está Windows y todos tus archivos.
- **(D:), (E:)…:** un segundo disco, un pendrive o un disco externo.
- **OneDrive:** la carpeta que se sincroniza con la nube de Microsoft.

> 💡 **Consejo:** cuando conectás un **pendrive**, aparece como una unidad nueva con su propia letra. Antes de desenchufarlo, conviene usar **"Expulsar"** (clic derecho sobre la unidad) para que Windows termine de escribir todo y no se corrompan los archivos.

---

### 3. Recorriendo el Explorador
La ventana del Explorador tiene cuatro zonas, y cada una cumple un papel.

#### a) El panel de navegación (izquierda)
La lista de accesos rápidos. Lo importante:
- **Acceso rápido** o **Favoritos:** carpetas que usás seguido.
- **OneDrive:** la nube de Microsoft.
- **Este equipo:** contiene las carpetas del sistema y las unidades.

#### b) Las carpetas del sistema
Windows crea de fábrica unas carpetas con un propósito definido. Usarlas como corresponde es la mitad del orden:

| Carpeta | Para qué está pensada |
|---|---|
| **Documentos** | Cartas, planillas, PDF, trabajos |
| **Descargas** | Todo lo que bajás de internet |
| **Imágenes** | Fotos y capturas |
| **Videos** | Películas y grabaciones |
| **Música** | Audios y canciones |
| **Escritorio** | Lo de uso inmediato, nada permanente |

> ⚠️ **Situación problemática: "La carpeta Descargas tiene 800 archivos."** Es el caso más común de desorden. **Descargas es un lugar de paso, no de guardado**: todo lo que se baja de internet cae ahí. La costumbre correcta es, al bajar algo que querés conservar, **moverlo enseguida** a su carpeta definitiva en Documentos o Imágenes. Lo que queda en Descargas se puede borrar sin miedo cada tanto.

> 📏 **Regla del escritorio limpio:** el escritorio es la mesa de trabajo, no el archivero. Solo lo que estás usando esta semana. Todo lo demás, a Documentos.

#### c) La barra de herramientas (arriba)
En **Windows 11** es una fila de íconos: Nuevo, Cortar (✂️), Copiar (🗐), Pegar (📋), Cambiar nombre, Compartir, Eliminar (🗑️), Ordenar y Ver.
En **Windows 10** son pestañas: **Inicio**, **Compartir** y **Vista**.

#### d) Los botones de navegación
- **←** volver a la carpeta anterior · **→** ir adelante · **↑** subir un nivel.
- La **barra de direcciones** muestra la ruta y permite volver a cualquier nivel con un clic.
- El **buscador**, arriba a la derecha, busca dentro de la carpeta actual y sus subcarpetas.

#### e) Las vistas
El botón **Ver** cambia la forma de mostrar el contenido:
- **Iconos grandes** o **muy grandes:** ideal para carpetas de fotos, porque muestra una miniatura de cada imagen.
- **Lista:** muchos nombres en poco espacio.
- **Detalles:** la más útil para trabajar. Muestra en columnas el nombre, la fecha de modificación, el tipo y el tamaño. **Haciendo clic en el encabezado de una columna se ordena por ese criterio**: por fecha para ver lo más reciente, por tamaño para encontrar lo que ocupa más lugar.

> 💡 **Consejo:** cuando no encuentres un archivo que guardaste hace un rato, pasá a vista **Detalles** y hacé clic en la columna **Fecha de modificación**. Lo último que trabajaste queda arriba de todo.

---

### 4. Las operaciones básicas
Estas cinco acciones son el corazón de la clase. Cada una se puede hacer de varias formas, y conviene conocer al menos dos: el **clic derecho** (más visual) y el **atajo de teclado** (más rápido).

#### a) Crear una carpeta
- **Clic derecho** en un espacio vacío → **Nuevo** → **Carpeta** → escribir el nombre → **Enter**.
- Atajo: **Ctrl + Shift + N**.

> 💡 **Consejo para nombrar bien:** nombres cortos y descriptivos, sin caracteres raros. Para que el orden alfabético sirva, conviene poner el **año primero**: `2026-03 Marzo` se ordena solo, mientras que `Marzo 2026` se mezcla con los demás meses.

#### b) Seleccionar
Antes de copiar, mover o eliminar, hay que **seleccionar**:
- **Un archivo:** un clic.
- **Varios salteados:** mantener **Ctrl** y hacer clic en cada uno.
- **Un rango seguido:** clic en el primero, mantener **Shift**, clic en el último.
- **Todos:** **Ctrl + A**.

> 🛒 **Es cargar el changuito del supermercado.** Con **Ctrl** vas eligiendo productos de distintas góndolas, uno por uno. Con **Shift** agarrás toda la fila de una vez, del primero al último. Después decidís qué hacer con todo el changuito junto.

#### c) Copiar y mover
Acá aparece la distinción más importante de la clase:

| Acción | Atajo | Qué pasa con el original |
|---|---|---|
| **Copiar** | **Ctrl + C** → **Ctrl + V** | **Queda donde estaba.** Ahora hay dos |
| **Mover (cortar)** | **Ctrl + X** → **Ctrl + V** | **Se va.** Sigue habiendo uno solo |

> 📄 **La fotocopiadora y la mudanza.** **Copiar** es sacar una fotocopia: el original queda en su lugar y aparece un duplicado en el destino. **Cortar** es una mudanza: el original se levanta de donde estaba y aparece en el nuevo lugar. Cuando cortás, el archivo se ve pálido hasta que pegás; recién ahí se completa el movimiento.

> 📏 **Regla para elegir:** ¿querés que quede en los dos lugares? **Copiar**. ¿Querés que esté solo en el lugar nuevo? **Cortar**. En la duda, copiá: siempre se puede borrar el duplicado después.

También se puede mover **arrastrando** con el mouse, como practicamos en la Clase 2. Pero atención: arrastrar dentro del mismo disco **mueve**, y arrastrar a un pendrive **copia**. Por eso los atajos son más predecibles.

#### d) Cambiar el nombre
- **Clic derecho** → **Cambiar nombre** (en Windows 11 es el ícono del cuadrito con lápiz).
- Atajo: seleccionar y presionar **F2**.

Escribir el nombre nuevo y presionar **Enter**. Recordá: **no tocar la extensión**.

#### e) Eliminar y recuperar
- Seleccionar y presionar **Supr**, o clic derecho → **Eliminar**.
- El archivo va a la **Papelera de reciclaje**: no se borró todavía.
- Para **recuperarlo**: abrir la Papelera, clic derecho sobre el archivo → **Restaurar**. Vuelve exactamente a la carpeta de donde salió.
- Para borrar de verdad: **Vaciar papelera**.

> ⚠️ **Situación problemática: "Borré algo importante."** Tres niveles de rescate, en este orden:
> 1. Si acabás de hacerlo, **Ctrl + Z** lo devuelve al instante.
> 2. Si pasó un rato, abrí la **Papelera** y usá **Restaurar**.
> 3. Si ya vaciaste la Papelera, la única salida es una **copia de seguridad**. Por eso conviene tener los archivos importantes en la nube (lo vemos en la Clase 19).

> 📏 **Regla del Shift + Supr:** el atajo **Shift + Supr** borra **sin pasar por la Papelera**, de forma definitiva. Mejor no usarlo.

---

### 5. Buscar: cuando no sabés dónde quedó
Windows tiene dos buscadores, y usar el correcto ahorra mucho tiempo:

1. **El buscador del Explorador** (arriba a la derecha): busca dentro de la carpeta en la que estás y en todas sus subcarpetas. Si no estás seguro de la carpeta, conviene pararse primero en **Este equipo** y buscar desde ahí.
2. **El buscador del menú Inicio** (⊞ y escribir): busca en toda la computadora, incluyendo programas y configuraciones.

> 🔍 **Trucos de búsqueda:**
> - Escribir solo una parte del nombre alcanza: `presu` encuentra `presupuesto_marzo.docx`.
> - Buscar por extensión encuentra todo un tipo: `.pdf` lista todos los PDF.
> - El asterisco reemplaza cualquier texto: `factura*.pdf` encuentra todas las facturas en PDF.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Explorador de archivos** | El programa para ver y organizar todo | 🗄️ El archivero de la oficina · **⊞ + E** |
| **Archivo** | Información guardada con un nombre | Nombre + **extensión** (`.docx`, `.pdf`) |
| **Extensión** | Le dice a Windows con qué programa abrirlo | ⚠️ Al renombrar, **no tocarla** |
| **Carpeta** | Contenedor de archivos y otras carpetas | 🪆 Muñecas rusas |
| **Ruta** | El camino completo hasta el archivo | 📮 Una dirección postal |
| **Unidades** | C:, D:, pendrive, OneDrive | Los muebles archivadores |
| **Descargas** | Lugar de **paso**, no de guardado | Mover enseguida lo que se quiere conservar |
| **Vista Detalles** | Nombre, fecha, tipo y tamaño en columnas | 💡 Clic en "Fecha" para ver lo más reciente |
| **Seleccionar varios** | **Ctrl** = salteados · **Shift** = rango | 🛒 Cargar el changuito |
| **Copiar (Ctrl+C)** | El original **queda** | 📄 Una fotocopia |
| **Cortar (Ctrl+X)** | El original **se va** | 🚚 Una mudanza |
| **F2** | Cambiar el nombre | Sin tocar la extensión |
| **Supr** | Manda a la Papelera, **recuperable** | Ctrl + Z → Papelera → Restaurar |
| **Shift + Supr** | Borra definitivo, sin Papelera | 📏 Mejor no usarlo |
| **Buscar** | Explorador = esta carpeta · ⊞ = todo | `.pdf` lista todos los PDF |

---

## 🛠️ PRÁCTICA — "Armando mi archivero personal"
**Objetivo:** construir la estructura de carpetas propia y dominar las cinco operaciones básicas.
**Duración estimada:** 35 minutos.

### Parte A — Recorrer el Explorador (7')
1. Presioná **⊞ + E** para abrir el **Explorador de archivos**.
2. Identificá y nombrá en voz alta: el **panel de navegación** (izquierda), la **barra de direcciones** (arriba), la **barra de herramientas** y el **buscador**.
3. En el panel izquierdo, hacé clic en **Este equipo**. Observá las carpetas del sistema y las unidades.
4. Anotá cuántas unidades tenés y con qué letra: ____________________
5. Hacé **doble clic** en **Documentos** para entrar.
6. Mirá la **barra de direcciones** y leé en voz alta la ruta completa donde estás parado.
7. Hacé clic en el botón **↑** para subir un nivel. Volvé a bajar con el botón **←**.
8. Hacé clic en el botón **Ver** y probá las vistas **Iconos grandes**, **Lista** y **Detalles**. Dejá seleccionada **Detalles**.
9. Hacé clic en el encabezado de la columna **Fecha de modificación**: los archivos se reordenan. Hacé clic otra vez para invertir el orden.
10. Entrá en la carpeta **Descargas** y observá cuántos archivos acumula. Anotá la cantidad: ______

### Parte B — Crear la estructura de carpetas (8')
11. Volvé a **Documentos** con un clic en el panel izquierdo.
12. Hacé **clic derecho** en un espacio vacío → **Nuevo** → **Carpeta**. Escribí `Personal` y presioná **Enter**.
13. Hacé **doble clic** en `Personal` para entrar.
14. Creá dentro, una por una, estas cuatro carpetas (usá el atajo **Ctrl + Shift + N** para las últimas):
    - `Banco`
    - `Salud`
    - `Servicios`
    - `Documentos escaneados`
15. Entrá en `Banco` con doble clic y creá dentro una carpeta llamada `2026`.
16. Mirá la **barra de direcciones**: ahora la ruta muestra los tres niveles. Leela en voz alta.
17. Hacé clic en **Personal** dentro de la barra de direcciones para volver dos niveles de una sola vez.

### Parte C — Crear, renombrar y seleccionar (7')
18. Dentro de `Personal`, hacé **clic derecho** → **Nuevo** → **Documento de texto**. Nombralo `prueba1` y presioná **Enter**.
19. Repetilo dos veces más: creá `prueba2` y `prueba3`.
20. Seleccioná `prueba1` con un clic y presioná **F2**. Escribí `nota importante` y presioná **Enter**.
21. Hacé clic en `prueba2`, mantené presionada **Ctrl** y hacé clic en `prueba3`: quedan **dos** seleccionados, salteados.
22. Hacé clic en un espacio vacío para deseleccionar.
23. Hacé clic en el primer archivo, mantené **Shift** y hacé clic en el último: se selecciona **todo el rango**.
24. Presioná **Ctrl + A** para seleccionar todo el contenido de la carpeta.

### Parte D — Copiar y mover (8')
25. Seleccioná `nota importante` con un clic y presioná **Ctrl + C** (copiar).
26. Entrá en la carpeta `Salud` con doble clic y presioná **Ctrl + V** (pegar).
27. Comprobá que el archivo está ahí. Volvé a `Personal` con el botón **←**: **el original también sigue**. Copiar deja dos.
28. Ahora seleccioná `prueba2` y presioná **Ctrl + X** (cortar). Observá que el ícono queda **pálido**.
29. Entrá en `Servicios` y presioná **Ctrl + V**. El archivo aparece acá.
30. Volvé a `Personal` con **←**: `prueba2` **ya no está**. Cortar mueve, no duplica.
31. Ahora probá arrastrando: seleccioná `prueba3`, mantené presionado el botón izquierdo y **arrastralo** encima de la carpeta `Banco`. Soltá cuando la carpeta se pinte.
32. Entrá en `Banco` para confirmar que llegó, y volvé con **←**.

### Parte E — Eliminar, recuperar y buscar (5')
33. Entrá en `Salud`, seleccioná la copia de `nota importante` y presioná **Supr**. Desaparece de la carpeta.
34. Presioná **Ctrl + Z**: el archivo **vuelve al instante**.
35. Presioná **Supr** otra vez para eliminarlo.
36. Minimizá el Explorador y abrí la **Papelera de reciclaje** desde el escritorio con doble clic.
37. Encontrá el archivo, hacé **clic derecho** sobre él → **Restaurar**. Vuelve solo a la carpeta `Salud`.
38. Cerrá la Papelera y volvé al Explorador. Comprobá que el archivo está de nuevo en `Salud`.
39. Hacé clic en **Este equipo** en el panel izquierdo, escribí `nota` en el **buscador** de arriba a la derecha y presioná **Enter**. Windows encuentra los archivos en todas las carpetas.
40. Cerrá el Explorador con la **✕** y apagá la computadora correctamente.

✅ **Resultado:** ya tenés tu archivero personal armado en Documentos, con las carpetas donde van a vivir tus papeles reales. En la Clase 5 lo vamos a poner a prueba trayendo las fotos del celular.

---

## ❓ QUIZ

**1. ¿Para qué sirve el Explorador de archivos?**
a) Para navegar por internet
b) Para ver, organizar y encontrar los archivos de la computadora ✅
c) Para escribir documentos
d) Para instalar programas

**2. ¿Cuál es el atajo para abrir el Explorador de archivos?**
a) Ctrl + E
b) ⊞ + E ✅
c) Alt + Tab
d) Ctrl + A

**3. En el archivo `factura_luz.pdf`, ¿qué es `.pdf`?**
a) El nombre del archivo
b) La extensión, que indica con qué programa se abre ✅
c) La carpeta donde está guardado
d) El tamaño del archivo

**4. Renombrás `recibo.pdf` y lo dejás como `recibo`. ¿Qué pasa?**
a) Nada, funciona igual
b) Windows ya no sabe con qué programa abrirlo ✅
c) El archivo se borra
d) Se convierte en una carpeta

**5. ¿Qué es una ruta?**
a) El nombre del archivo
b) El camino completo hasta el archivo ✅
c) El tamaño en GB
d) La velocidad del disco

**6. ¿Cuál es la carpeta pensada como "lugar de paso"?**
a) Documentos
b) Imágenes
c) Descargas ✅
d) Escritorio

**7. Para seleccionar varios archivos salteados, ¿qué tecla se mantiene presionada?**
a) Shift
b) Alt
c) Ctrl ✅
d) Tab

**8. ¿Cuál es la diferencia entre Ctrl + C y Ctrl + X?**
a) Ninguna
b) Con Ctrl + C el original queda; con Ctrl + X el original se va ✅
c) Ctrl + C sirve solo para carpetas
d) Ctrl + X duplica el archivo

**9. Querés que un documento esté en dos carpetas distintas al mismo tiempo. ¿Qué usás?**
a) Ctrl + X y después Ctrl + V
b) Ctrl + C y después Ctrl + V ✅
c) Supr
d) F2

**10. ¿Qué atajo permite cambiar el nombre de un archivo seleccionado?**
a) F5
b) F2 ✅
c) Ctrl + N
d) Supr

**11. Presionás Supr sobre un archivo. ¿Dónde queda?**
a) Se borra definitivamente
b) En la Papelera de reciclaje, desde donde se puede restaurar ✅
c) En la carpeta Descargas
d) En OneDrive

**12. Borraste una carpeta con documentos importantes hace un par de horas. ¿Cuál es el camino correcto?**
a) Reinstalar Windows
b) Abrir la Papelera de reciclaje, clic derecho sobre la carpeta y Restaurar ✅
c) Presionar Ctrl + Z, que funciona siempre aunque pasen días
d) No hay nada que hacer

**13. ¿Qué hace el atajo Shift + Supr?**
a) Borra el archivo sin pasar por la Papelera, de forma definitiva ✅
b) Restaura el archivo
c) Crea una copia de seguridad
d) Cambia el nombre

**14. Guardaste un documento hace veinte minutos y no recordás en qué carpeta. ¿Cuál es la forma más rápida de encontrarlo?**
a) Revisar una por una todas las carpetas del disco
b) Ir a Este equipo, poner vista Detalles y ordenar por Fecha de modificación, o buscar parte del nombre ✅
c) Reiniciar la computadora
d) Volver a escribir el documento

**15. Tu carpeta Descargas tiene cientos de archivos acumulados de meses. ¿Cuál es la mejor práctica de aquí en adelante?**
a) Dejarlos ahí, total no molestan
b) Mover a su carpeta definitiva lo que se quiere conservar y borrar el resto periódicamente ✅
c) Mover todo al escritorio para tenerlo a la vista
d) Guardar todo en la Papelera de reciclaje
