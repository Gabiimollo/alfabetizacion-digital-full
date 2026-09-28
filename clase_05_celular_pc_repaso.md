# Clase 05 — Del Celular a la PC: Repaso del Explorador
**Prof. Juan Gabriel Mollo** · Bloque 1: Fundamentos de Informática y Windows

---

## 📘 TEORÍA

### 1. Por qué esta clase es un repaso
El Explorador de archivos es la herramienta que más se usa y la que más cuesta incorporar. Por eso esta clase no trae temas nuevos: **pone a prueba lo de la Clase 4 con archivos reales y propios**, que es la única forma de que el conocimiento se fije.

El caso que vamos a resolver es el más frecuente de todos: **las fotos que están en el celular y tienen que terminar ordenadas en la computadora**. Es un tema que ya vimos en el encuentro inicial; ahora lo vamos a hacer con criterio, aplicando la estructura de carpetas que armaste.

> 🏋️ **Es como volver al gimnasio con más peso.** Los movimientos son los mismos: crear, seleccionar, copiar, mover, renombrar. Lo que cambia es que ahora los archivos importan de verdad. Si te equivocás con un `prueba1.txt` no pasa nada; con las fotos de un cumpleaños, sí. Practicar con material propio es lo que convierte un paso aprendido en un hábito.

---

### 2. Las tres formas de pasar archivos del celular a la PC
Hay varios caminos, y conviene conocerlos para elegir según la situación.

| Método | Cuándo conviene | Necesita |
|---|---|---|
| **Cable USB** | Muchos archivos o videos pesados | El cable del cargador |
| **WhatsApp Web** | Uno o dos archivos, rápido | Internet en ambos equipos |
| **La nube (Google Fotos / OneDrive)** | Copia de seguridad automática | Internet y una cuenta |

En esta clase trabajamos con el **cable USB**, porque es el más rápido, no consume datos y no depende de internet. Los otros dos los vamos a ver más adelante: WhatsApp Web en la Clase 18 y la nube en la Clase 19.

> 🚚 **Elegir el transporte según la carga.** Para llevar una caja hasta la casa del vecino alcanza con la mano (WhatsApp). Para mudar todo un departamento hace falta un camión (el cable USB). Y para que las cosas estén guardadas en un depósito sin que te ocupes, se contrata un servicio (la nube).

---

### 3. Conectar el celular por cable: paso a paso conceptual
Esta es la parte que suele fallar, y casi siempre por el mismo motivo.

Al enchufar el celular a un puerto USB de la computadora, el celular **por defecto solo se carga**. No muestra sus archivos hasta que se le da permiso. Ese permiso se otorga desde el **propio celular**:

1. Se conecta el cable al celular y al puerto USB de la PC.
2. En la pantalla del celular aparece una notificación que dice **"Cargando este dispositivo por USB"** o similar.
3. Hay que **tocar esa notificación** (a veces hay que bajar la barra de notificaciones para verla).
4. Se abre una lista de opciones y hay que elegir **"Transferencia de archivos"** o **"Transferir archivos / MTP"**.
5. Recién entonces la computadora ve el contenido del celular, y aparece como una **unidad nueva** en el Explorador.

> 🔐 **Es el portero eléctrico.** La computadora toca el timbre, pero la puerta se abre desde adentro. Mientras el celular no autorice la transferencia, la PC solo le pasa electricidad. Es una medida de seguridad: evita que cualquier computadora ajena lea tu celular con solo enchufarlo.

> ⚠️ **Situación problemática: "Conecté el celular y la PC no lo detecta."** Antes de pensar que algo está roto, revisar en este orden:
> 1. **El modo USB del celular:** es la causa en nueve de cada diez casos. Hay que elegir "Transferencia de archivos" en la notificación.
> 2. **El celular bloqueado:** si tiene PIN o huella, hay que desbloquearlo. Con la pantalla bloqueada no muestra nada.
> 3. **El cable:** muchos cables baratos son solo de carga y no transmiten datos. Conviene probar con el original.
> 4. **El puerto USB:** probar otro puerto de la computadora.

> 💡 **Consejo para iPhone:** un iPhone conectado por cable muestra solo la carpeta de fotos (**DCIM**), y a veces pide autorizar "¿Confiar en esta computadora?" en la pantalla del teléfono. Para el resto de los archivos hace falta el programa iTunes o la nube de iCloud.

#### Dónde están las fotos dentro del celular
Una vez abierto en el Explorador, el celular muestra sus carpetas. Las que importan:

| Carpeta | Qué contiene |
|---|---|
| **DCIM → Camera** | Las fotos y videos que sacaste con la cámara |
| **Pictures** | Imágenes descargadas o editadas |
| **Download** | Lo que bajaste de internet en el celular |
| **WhatsApp → Media** | Las fotos, videos y audios recibidos por WhatsApp |
| **Documents** | Los PDF y documentos del celular |

> 📏 **Regla de oro al traer archivos del celular: siempre COPIAR, nunca CORTAR.** Con **Ctrl + C** las fotos quedan en el celular y llegan a la computadora: si algo falla en la transferencia, el original sigue a salvo. Con **Ctrl + X** se levantan del celular, y si la transferencia se corta a mitad de camino, las fotos pueden perderse para siempre. Una vez que confirmaste que llegaron bien, se borran del celular desde la galería del teléfono.

> 💡 **Consejo:** una transferencia de muchas fotos puede tardar varios minutos. Mientras la barra de progreso avanza, **no hay que desenchufar el cable ni apagar la pantalla del celular**.

---

### 4. Repaso: las operaciones que vamos a usar
Todo lo que hace falta ya lo viste en la Clase 4. Este es el recordatorio antes de la práctica:

| Acción | Cómo se hace |
|---|---|
| Abrir el Explorador | **⊞ + E** |
| Crear carpeta | Clic derecho → Nuevo → Carpeta · o **Ctrl + Shift + N** |
| Seleccionar salteados | Mantener **Ctrl** + clic |
| Seleccionar un rango | Clic en el primero + **Shift** + clic en el último |
| Seleccionar todo | **Ctrl + A** |
| Copiar | **Ctrl + C** |
| Pegar | **Ctrl + V** |
| Cambiar nombre | **F2** |
| Eliminar | **Supr** (va a la Papelera) |
| Deshacer | **Ctrl + Z** |
| Ver detalles y ordenar | Botón **Ver** → Detalles → clic en el encabezado |

> 💡 **Consejo para nombrar carpetas de fotos:** poner el **año y el mes adelante** hace que se ordenen solas y cronológicamente. `2026-03 Cumpleaños` y `2026-07 Vacaciones` quedan en orden perfecto; `Cumpleaños` y `Vacaciones` quedan mezcladas alfabéticamente y con los años revueltos.

---

### 5. Cerrar bien: expulsar el dispositivo
Cuando termina la transferencia, no hay que desenchufar el cable sin más. Windows puede estar todavía terminando de escribir los archivos, y desconectar en ese momento los deja incompletos o dañados.

El procedimiento correcto:
1. **Cerrar** todas las ventanas del Explorador que muestren el celular.
2. Hacer **clic derecho** sobre el nombre del celular en el panel izquierdo → **Expulsar**.
3. Esperar el aviso de que ya se puede desconectar.
4. Recién ahí, **desenchufar el cable**.

> 🍽️ **Es levantar la mesa antes de irse.** Desenchufar de golpe es irse dejando los platos a medio camino: algo se rompe. Expulsar es avisar que terminaste, para que el otro pueda guardar todo tranquilo. **El mismo procedimiento vale para los pendrives y los discos externos.**

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Cable USB** | El método más rápido, sin internet ni datos | 🚚 El camión de la mudanza |
| **Modo de transferencia** | El celular debe autorizar desde su pantalla | 🔐 El portero: la puerta se abre desde adentro |
| **Celular no detectado** | Revisar: modo USB, desbloqueo, cable, puerto | El modo USB es la causa en 9 de 10 casos |
| **DCIM → Camera** | Donde están las fotos de la cámara | WhatsApp → Media para lo recibido |
| **Copiar, nunca cortar** | El original queda a salvo en el celular | 📏 Borrar recién después de confirmar |
| **Nombres con fecha** | `2026-03 Cumpleaños` se ordena solo | Año y mes adelante |
| **Expulsar** | Avisar a Windows antes de desenchufar | 🍽️ Levantar la mesa antes de irse |
| **Vale para pendrives** | El mismo cuidado con discos externos | Expulsar siempre |

---

## 🛠️ PRÁCTICA — "Rescatando y ordenando mis fotos"
**Objetivo:** transferir fotos reales del celular y organizarlas con la estructura de la Clase 4.
**Duración estimada:** 35 minutos.

### Parte A — Preparar el destino (5')
1. Encendé la computadora y presioná **⊞ + E** para abrir el **Explorador**.
2. En el panel izquierdo, hacé clic en **Imágenes**.
3. Creá una carpeta con **Ctrl + Shift + N**, escribí `Fotos del celular` y presioná **Enter**.
4. Entrá en ella con **doble clic**.
5. Pensá un momento en las fotos que tenés en el celular y creá dos carpetas con nombres reales tuyos, respetando el formato de fecha adelante. Por ejemplo:
    - `2026-01 Familia`
    - `2026-03 Documentos`
6. Dejá esta ventana abierta: es el **destino**.

### Parte B — Conectar el celular (6')
7. Tomá el cable del cargador y conectá el celular a un **puerto USB** de la computadora.
8. Mirá la pantalla del celular: bajá la barra de notificaciones con el dedo, desde arriba hacia abajo.
9. Buscá la notificación que dice **"Cargando este dispositivo por USB"** y **tocala**.
10. En la lista que aparece, tocá **"Transferencia de archivos"** (o "Transferir archivos", o "MTP").
11. Si el celular está bloqueado, **desbloquealo** con tu PIN o huella.
12. Volvé a la computadora: en el panel izquierdo del Explorador, buscá el **nombre de tu celular** y hacé clic en él.
13. Si no aparece, revisá los cuatro puntos de la teoría antes de pensar que algo está roto.

### Parte C — Encontrar y seleccionar las fotos (8')
14. Hacé **doble clic** en el almacenamiento interno del celular (suele llamarse **Almacenamiento interno** o **Phone**).
15. Buscá la carpeta **DCIM** y entrá con doble clic.
16. Entrá en la carpeta **Camera**. Ahí están todas tus fotos.
17. Hacé clic en el botón **Ver** → **Iconos grandes** para ver las miniaturas y reconocer las fotos.
18. Hacé clic en **Ver** → **Detalles** y después clic en el encabezado **Fecha de modificación** para ordenarlas de la más reciente a la más antigua.
19. Seleccioná **cinco fotos salteadas**: clic en la primera, y manteniendo **Ctrl**, clic en las otras cuatro.
20. Presioná **Ctrl + C** para **copiar**. Recordá: copiar, nunca cortar.

### Parte D — Traer y organizar (10')
21. En el panel izquierdo, volvé a **Imágenes** → `Fotos del celular` → la carpeta que creaste (por ejemplo `2026-01 Familia`).
22. Presioná **Ctrl + V** para pegar. Esperá a que la barra de progreso termine, **sin desenchufar el cable**.
23. Comprobá que las cinco fotos están ahí. Cambiá a vista **Iconos grandes** para verlas.
24. Volvé a la carpeta **Camera** del celular usando el botón **←**.
25. Ahora seleccioná un **rango seguido**: clic en una foto, mantené **Shift** y hacé clic en otra que esté cinco posiciones más abajo. Se seleccionan todas las del medio.
26. Presioná **Ctrl + C** y pegalas en tu otra carpeta (`2026-03 Documentos`) con **Ctrl + V**.
27. Elegí una de las fotos que trajiste, seleccionala y presioná **F2**. Escribí un nombre descriptivo, como `cumpleaños mamá`, y presioná **Enter**. Fijate que la extensión `.jpg` **no se toca**.
28. Renombrá dos fotos más de la misma forma.
29. Seleccioná una foto que no te interese y presioná **Supr**. Después presioná **Ctrl + Z** para recuperarla.
30. Hacé **clic derecho** sobre una foto → **Abrir con** → elegí el visor de fotos, para confirmar que la imagen se abre bien. Cerrá el visor.

### Parte E — Expulsar y verificar (6')
31. Cerrá todas las ventanas del Explorador que estén mostrando el celular.
32. Abrí el Explorador de nuevo con **⊞ + E** y hacé **clic derecho** sobre el nombre del celular en el panel izquierdo.
33. Hacé clic en **Expulsar** y esperá el aviso de Windows.
34. **Recién ahora** desenchufá el cable del celular.
35. Volvé a entrar en **Imágenes** → `Fotos del celular` y recorré tus dos carpetas: verificá que todas las fotos estén completas y se abran.
36. Ahora que confirmaste que llegaron bien, ya podrías borrarlas del celular desde la galería del teléfono, si querés liberar espacio.
37. Con la carpeta `Fotos del celular` abierta, hacé clic en **Ver** → **Detalles** y mirá el **tamaño** de las fotos. Anotá cuánto pesa una foto: ______ MB *(¿coincide con lo que vimos en la Clase 1?)*
38. Cerrá el Explorador y apagá la computadora correctamente.

✅ **Resultado:** tus fotos reales están en la computadora, ordenadas en carpetas con nombres que se ordenan solos, y sabés hacer el proceso completo sin ayuda: conectar, autorizar, copiar, organizar y expulsar.

---

## ❓ QUIZ

**1. ¿Cuál es el método más conveniente para pasar muchas fotos y videos del celular a la PC?**
a) WhatsApp Web
b) El cable USB ✅
c) Mandarlas por correo una por una
d) Sacarle fotos a la pantalla del celular

**2. Conectás el celular con el cable y la PC no muestra sus archivos. ¿Cuál es la causa más probable?**
a) La computadora no tiene suficiente memoria RAM
b) Falta elegir "Transferencia de archivos" en la notificación del celular ✅
c) El celular está descargado
d) Hay que reinstalar Windows

**3. ¿Por qué el celular no muestra sus archivos con solo enchufarlo?**
a) Porque es una falla del sistema
b) Por seguridad: hay que autorizar la transferencia desde el celular ✅
c) Porque el cable es muy corto
d) Porque falta instalar un programa

**4. ¿En qué carpeta del celular están las fotos que sacaste con la cámara?**
a) Download
b) Documents
c) DCIM → Camera ✅
d) Pictures

**5. ¿Dónde están las fotos que te llegaron por WhatsApp?**
a) En DCIM → Camera
b) En WhatsApp → Media ✅
c) En Documents
d) En la Papelera

**6. Al traer fotos del celular a la PC, ¿qué conviene usar?**
a) Ctrl + X (cortar), para que no queden duplicadas
b) Ctrl + C (copiar), para que el original quede a salvo ✅
c) Supr
d) F2

**7. ¿Por qué es riesgoso usar Ctrl + X para traer fotos del celular?**
a) Porque tarda más
b) Porque si la transferencia se corta, las fotos pueden perderse ✅
c) Porque Windows no lo permite
d) Porque cambia la extensión de los archivos

**8. ¿Cuándo conviene borrar las fotos del celular?**
a) Antes de copiarlas, para liberar espacio
b) Recién después de confirmar que llegaron completas a la PC ✅
c) Durante la transferencia
d) Nunca hay que borrarlas

**9. ¿Cuál de estos nombres de carpeta hace que las fotos se ordenen cronológicamente solas?**
a) `Cumpleaños`
b) `Fotos viejas`
c) `2026-03 Cumpleaños` ✅
d) `Marzo`

**10. Estás copiando 300 fotos y la barra de progreso va por la mitad. ¿Qué NO hay que hacer?**
a) Esperar a que termine
b) Desenchufar el cable o apagar la pantalla del celular ✅
c) Dejar el celular desbloqueado
d) Mirar el avance de la barra

**11. ¿Para qué sirve "Expulsar" antes de desenchufar el celular o un pendrive?**
a) Para apagar la computadora
b) Para que Windows termine de escribir todo y los archivos no se dañen ✅
c) Para borrar el contenido del dispositivo
d) Para cargar el celular más rápido

**12. Le cambiaste el nombre a una foto y quedó `vacaciones` en lugar de `vacaciones.jpg`. ¿Qué pasó?**
a) Nada, se abre igual
b) Se borró la extensión y Windows no sabe con qué programa abrirla ✅
c) La foto se convirtió en un documento de Word
d) Se movió a la Papelera

**13. Probaste el cable del celular y la PC lo carga pero no lo detecta, incluso con el modo de transferencia activado. ¿Qué conviene revisar?**
a) La versión de Windows
b) Si el cable es solo de carga y no transmite datos, y probar otro puerto USB ✅
c) El tamaño del disco
d) La velocidad de internet

**14. Copiaste diez fotos a la PC pero seleccionaste una de más sin querer. ¿Cuál es la forma más simple de solucionarlo?**
a) Volver a empezar toda la transferencia
b) Seleccionar esa foto en la carpeta destino y presionar Supr ✅
c) Formatear el celular
d) Vaciar la Papelera de reciclaje

**15. Querés seleccionar veinte fotos que están una al lado de la otra. ¿Cuál es la forma más rápida?**
a) Hacer clic en cada una manteniendo Ctrl
b) Clic en la primera, mantener Shift y clic en la última ✅
c) Presionar Ctrl + A y después deseleccionar el resto
d) Copiarlas de una en una
