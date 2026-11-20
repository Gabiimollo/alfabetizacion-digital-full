# Clase 05 — Buscar Datos entre Hojas: BUSCARX
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 2: Datos, fórmulas y funciones

---

## 📘 TEORÍA

### 1. El problema de cargar una venta
Si en cada venta el precio se escribe a mano, el registro es **lento** (hay que buscarlo en la lista), **propenso a errores** (un número mal copiado) y **se desactualiza** (cuando cambia la lista, el que carga tiene que enterarse). La solución es que la planilla de cálculo **busque el precio sola** en el inventario.

> 🏪 **Es el almacenero que se sabe la lista de precios:** le decís "una yerba" y no mira ningún papel. Esa memoria se la da a la planilla la función **BUSCARX**.

---

### 2. Cómo funciona BUSCARX
**BUSCARX** busca un valor en **una columna** y devuelve el dato que está en **la misma fila de otra columna**. Pide responder tres preguntas:

`=BUSCARX(clave_búsqueda ; intervalo_búsqueda ; intervalo_resultado)`

| Argumento | La pregunta | En el almacén |
|---|---|---|
| **clave_búsqueda** | ¿Qué busco? | El producto vendido: `B2` |
| **intervalo_búsqueda** | ¿En qué columna lo busco? | Las descripciones: `BD_PRODUCTOS!B:B` |
| **intervalo_resultado** | ¿De qué columna traigo el dato? | Los precios de venta: `BD_PRODUCTOS!F:F` |

`=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F)`

> 📖 **Es buscar en la guía telefónica:** recorrés los apellidos hasta encontrar "Pérez, Juan" y, en esa misma línea, leés el teléfono.

> 🧩 **Ejemplo:** cambiando solo el tercer argumento, la misma búsqueda trae cualquier dato del producto: `BD_PRODUCTOS!C:C` trae la categoría, `D:D` el stock y `A:A` el código SKU, que está **a la izquierda** del nombre.

#### BUSCARX y BUSCARV
En planillas viejas vas a encontrar **BUSCARV**, la función clásica de búsqueda. En lugar de la columna del resultado pide un **número de columna**, contado desde el comienzo del rango: en `=BUSCARV(B2;BD_PRODUCTOS!B:F;5;FALSO)`, el 5 es la quinta columna de B:F, es decir, F.

| | **BUSCARV** | **BUSCARX** |
|---|---|---|
| El dato a traer | Un número que hay que contar | La columna misma |
| Si se inserta una columna | El número queda mal | Se ajusta sola |
| Datos a la izquierda | No puede | Sí puede |
| Si no encuentra | Hace falta otra función | Tiene su propio argumento |

> 🧭 **Es contar cuadras o dar la dirección.** Si abren una calle nueva en el medio, el que contaba cuadras llega a la casa equivocada; el que tenía la dirección, no. Para todo lo nuevo, BUSCARX.

---

### 3. La regla de los intervalos parejos
BUSCARX recorre las dos columnas **en paralelo**: si encuentra el valor en la fila 9 de una, trae la fila 9 de la otra. Por eso los dos intervalos tienen que **empezar en la misma fila y tener el mismo tamaño**. Usar columnas completas, como `B:B` y `F:F`, lo garantiza y además incluye los productos que se agreguen después.

> ⚠️ **Situación problemática: "Elegí la manteca y me trajo el precio de otro producto."** No aparece ningún mensaje de error, y por eso es el más peligroso. En la barra de fórmulas se ve que un intervalo empieza en la fila 2 y el otro en la 3.

---

### 4. Cuando no encuentra: #N/A y el cuarto argumento
Si el valor no está en el intervalo de búsqueda, BUSCARX devuelve **#N/A** (*no disponible*). Casi siempre es una diferencia de escritura: "Yerba Mate 1kg" en lugar de "Yerba Mate 1 KG", o un espacio invisible al final. El **cuarto argumento** define qué mostrar en ese caso:

`=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F;"No encontrado")`

> 🔔 **Es el timbre que avisa:** un #N/A asusta y no explica nada. Y si el producto se elige de un **menú desplegable** que sale del propio inventario, la escritura es idéntica y BUSCARX lo encuentra siempre.

---

### 5. Las filas vacías: la función SI
Las fórmulas del registro se preparan en filas que todavía no tienen ventas, y ahí muestran resultados que ensucian la hoja. La función **SI** decide qué mostrar según una condición:

`=SI(condición ; si_se_cumple ; si_no_se_cumple)`

`=SI(B2="";"";BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F;"No encontrado"))`

Se lee: *"si B2 está vacía, no mostrés nada; si no, buscá el precio"*. Las dos comillas seguidas, `""`, significan **vacío**.

> 🚪 **Es el portero que pregunta antes de abrir.** Como solo pregunta si hay alguien, un producto inexistente igual pasa y muestra "No encontrado": el error real **sigue a la vista**.

---

### 6. Columnas de entrada y columnas calculadas
El registro de ventas queda dividido en dos:

| **Entrada** (las carga el vendedor) | **Calculadas** (las completa la planilla) |
|---|---|
| FECHA_VENTA, DESC_PRODUCTO, CANTIDAD, MEDIO_PAGO | PRECIO_UNITARIO y CATEGORIA con BUSCARX, PRECIO_FINAL con cantidad × precio |

> 📏 **Regla de las columnas calculadas:** nunca se escribe encima de una fórmula. Si alguien "corrige" un precio tipeándolo, esa fila deja de actualizarse. Conviene pintar esos encabezados de otro color, para que se sepa dónde no escribir.

---

### 7. El precio que cambia en el pasado
BUSCARX lee siempre el precio **actual** del inventario. Si el margen sube, el precio nuevo aparece **también en las ventas que ya se cobraron**, y la caja del mes pasado deja de coincidir con la plata que entró.

La solución, al cerrar cada mes, es **pegar como valores**: seleccionar PRECIO_UNITARIO de las ventas cerradas, copiar con **Ctrl + C** y pegar encima con **Ctrl + Shift + V**. Las fórmulas se convierten en números fijos.

> 📸 **La fórmula es un espejo; pegar valores es sacar una foto.** El espejo muestra lo que tiene enfrente hoy; la foto, cómo era el día que se cerró la caja.

---

### 8. Buscar en otra tabla: la comisión del medio de pago
BUSCARX sirve con cualquier tabla de referencia. `=BUSCARX(F2;MEDIOS_PAGO!B:B;MEDIOS_PAGO!C:C)` busca el medio de pago de la venta en MEDIOS_PAGO y trae su comisión.

> 🧩 **Ejemplo:** una venta de $ 42.728,40 con Amex paga un 13% de comisión, **$ 5.554,69**, y al negocio le quedan **$ 37.173,71**. En efectivo queda el total completo. Saberlo ayuda a decidir qué medios de pago promover.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **BUSCARX** | Busca en una columna y trae otra de la misma fila | 📖 La guía telefónica |
| **Sus argumentos** | Qué busco · dónde lo busco · qué traigo | `=BUSCARX(B2;B:B;F:F)` |
| **BUSCARV** | La clásica, con número de columna | 🧭 Contar cuadras vs. dar la dirección |
| **Intervalos parejos** | Misma fila de inicio y mismo tamaño | ⚠️ Corridos, traen el dato de otro |
| **#N/A** | No encontró el valor | Casi siempre, escritura distinta |
| **Cuarto argumento** | Qué mostrar si no encuentra | 🔔 "No encontrado" |
| **SI** | Decide según una condición | 🚪 El portero · `""` es vacío |
| **Columnas calculadas** | Las completa la planilla | 📏 Nunca escribir encima |
| **Pegar valores** | **Ctrl + Shift + V** | 📸 Sacarle una foto al precio |
| **Otras tablas** | La comisión desde MEDIOS_PAGO | Cuánto se lleva la tarjeta |

---

## 🛠️ PRÁCTICA — "La caja registradora"
**Objetivo:** que el registro de ventas complete solo el precio, el total y la categoría de cada venta, y cargar las primeras ventas del mes.
**Duración estimada:** 55 minutos.

### Parte A — La primera venta y la primera búsqueda (12')
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **REGISTRO_VENTAS**.
2. Cargá la primera venta del mes. Hacé clic en **A2** y escribí `1/4/2026`. Presioná **Tab**.
3. En **B2**, abrí la flecha del menú desplegable y elegí **Queso Crema 290g**. Presioná **Tab**.
4. En **C2** escribí `6`. Presioná **Tab** tres veces para llegar a **F2**.
5. En **F2**, abrí el desplegable y elegí **Amex**. Presioná **Enter**.
6. Ahora el precio. Hacé clic en **D2** y escribí `=BUSCARX(`.
7. Hacé clic en **B2**: es la **clave de búsqueda**, lo que estamos buscando. Escribí `;`.
8. Hacé clic en la pestaña **BD_PRODUCTOS** y hacé clic en la letra de la columna **B**, la de las descripciones. Es el **intervalo de búsqueda**. Escribí `;`.
9. Sin salir de BD_PRODUCTOS, hacé clic en la letra de la columna **F**, la de los precios de venta. Es el **intervalo de resultado**. Escribí `)` y presioná **Enter**.
10. Volvés a REGISTRO_VENTAS. **D2** muestra `$ 7.121,40`: el precio del queso crema, que la planilla fue a buscar sola.
11. Hacé clic en **D2** y leé la fórmula en la barra: `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F)`. Leela en voz alta: *"buscá B2 en las descripciones y traeme el precio"*.
12. Probá una búsqueda hacia la izquierda: en **J2** escribí `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!A:A)` y presioná **Enter**. Aparece **SKU007**, el código del queso crema, que está a la izquierda del nombre. Borrá **J2** con **Supr**.

### Parte B — Total y categoría (10')
13. Hacé clic en **E2** y escribí `=C2*D2`. Presioná **Enter**: `$ 42.728,40`.
14. Hacé clic en **G2** y escribí `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!C:C)`. Presioná **Enter**: **Lácteos**.
15. Probá la búsqueda: en **B2** elegí del desplegable **Yerba Mate 1 KG**. El precio cambia a `$ 22.100,00`, el total a `$ 132.600,00` y la categoría a **Almacén**, sin tocar ninguna fórmula.
16. Volvé a elegir **Queso Crema 290g** en **B2**.
17. Probá la ventaja de BUSCARX: pasá a **BD_PRODUCTOS**, hacé clic derecho en la letra **D** → **Insertar 1 columna a la izquierda**.
18. Volvé a **REGISTRO_VENTAS**: el precio sigue siendo `$ 7.121,40`. La fórmula se ajustó sola a la nueva posición de la columna de precios.
19. Volvé a **BD_PRODUCTOS** y presioná **Ctrl + Z** para quitar la columna que agregaste.

### Parte C — Preparar las filas siguientes (12')
20. En **REGISTRO_VENTAS**, seleccioná **D2:E2** y copialas con **Ctrl + C**.
21. Hacé clic en el **Cuadro de nombre** (arriba a la izquierda, donde dice D2), escribí `D3:E100` y presioná **Enter**. Queda seleccionado ese rango.
22. Presioná **Ctrl + V**. Las fórmulas se copian hasta la fila 100.
23. Observá las filas vacías: muestran errores o importes en cero, porque no hay producto que buscar. Ensucian la hoja.
24. Vamos a ponerle un portero a cada fórmula. Hacé clic en **D2** y reemplazá la fórmula por:
    `=SI(B2="";"";BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F;"No encontrado"))`
25. Hacé clic en **E2** y reemplazala por `=SI(B2="";"";C2*D2)`.
26. Hacé clic en **G2** y reemplazala por `=SI(B2="";"";BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!C:C;"No encontrado"))`.
27. Volvé a copiar: seleccioná **D2:E2** → **Ctrl + C** → Cuadro de nombre `D3:E100` → **Enter** → **Ctrl + V**.
28. Copiá **G2** con **Ctrl + C** → Cuadro de nombre `G3:G100` → **Enter** → **Ctrl + V**.
29. Las filas vacías ahora se ven en blanco. Las fórmulas están ahí, esperando las ventas.
30. Probá el cuarto argumento en una celda de prueba: en **J2** escribí `=BUSCARX("Harina";BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F;"No encontrado")`. Aparece **No encontrado**, porque el almacén no tiene harina. Borrá **J2**.
31. Seleccioná los encabezados **D1**, **E1** y **G1** (clic en D1 y **Ctrl** + clic en E1 y G1) y cambiales el relleno a **gris**: son las columnas calculadas, donde no se escribe.

### Parte D — Cargar las ventas del 1 de abril (13')
32. Desde la fila 3, cargá las otras cinco ventas del 1 de abril. Completá **solo** las columnas A, B, C y F, eligiendo producto y medio de pago de los desplegables:

| FECHA_VENTA | DESC_PRODUCTO | CANTIDAD | MEDIO_PAGO |
|---|---|---|---|
| 1/4/2026 | Yogur Bebible Frutilla 1L | 1 | Pos MP |
| 1/4/2026 | Lavandina Concentrada 1L | 2 | QR MP |
| 1/4/2026 | Detergente Lavavajillas 750ml | 1 | Link MP |
| 1/4/2026 | Yerba Mate 1 KG | 6 | Mercado Pago |
| 1/4/2026 | Fideos Tirabuzón 500g | 1 | Efectivo |

33. A medida que elegís cada producto, observá cómo aparecen solos el precio, el total y la categoría.
34. Comprobá la fila de la lavandina: categoría **Limpieza**. Es la corrección que hiciste en la Clase 3, que BUSCARX ya lee del inventario.
35. Seleccioná **E2:E7** y mirá abajo a la derecha de la pantalla: la planilla muestra la **Suma** de la selección. Debe ser **$ 205.878,40**, la caja del 1 de abril.
36. Comprobá también estos totales por fila:

| Producto | PRECIO_UNITARIO | PRECIO_FINAL | CATEGORIA |
|---|---|---|---|
| Queso Crema 290g | $ 7.121,40 | $ 42.728,40 | Lácteos |
| Yogur Bebible Frutilla 1L | $ 6.500,00 | $ 6.500,00 | Lácteos |
| Lavandina Concentrada 1L | $ 10.920,00 | $ 21.840,00 | Limpieza |
| Detergente Lavavajillas 750ml | $ 1.040,00 | $ 1.040,00 | Limpieza |
| Yerba Mate 1 KG | $ 22.100,00 | $ 132.600,00 | Almacén |
| Fideos Tirabuzón 500g | $ 1.170,00 | $ 1.170,00 | Almacén |

### Parte E — El precio que cambia en el pasado (8')
37. Pasá a **BD_PRODUCTOS** y cambiá el margen de **M1** a `40%`.
38. Volvé a **REGISTRO_VENTAS**: los precios de las ventas del 1 de abril **cambiaron**, aunque ya estaban cobradas. La yerba ahora figura a `$ 23.800,00`.
39. Volvé a **BD_PRODUCTOS** y dejá **M1** en `30%`.
40. Así se congelan las ventas cerradas: en **REGISTRO_VENTAS**, seleccioná **D2:D7** y presioná **Ctrl + C**.
41. Sin cambiar la selección, presioná **Ctrl + Shift + V**. Se pegan solo los valores.
42. Hacé clic en **D2** y mirá la barra de fórmulas: ya no dice BUSCARX, sino `7121,4`. Ese precio quedó fijo.
43. Repetí la prueba: cambiá **M1** a `40%`. Los precios de las filas 2 a 7 **ya no cambian**. Volvé a dejar `30%`.
44. Para seguir trabajando, devolvele la fórmula a esas filas: copiá **D8** con **Ctrl + C**, seleccioná **D2:D7** y pegá con **Ctrl + V**. En el día a día, este congelado se hace recién al cerrar cada mes.

✅ **Resultado:** el registro de ventas funciona como una caja registradora: el vendedor elige el producto, escribe la cantidad y elige el medio de pago, y la planilla completa sola el **precio**, el **total** y la **categoría**. Están cargadas las **6 ventas del 1 de abril**, que suman **$ 205.878,40**. En la Clase 6 vamos a cargar el resto del mes y a resumir todas las ventas en el reporte.

---

## ❓ QUIZ

**1. ¿Qué hace BUSCARX?**
a) Ordena una tabla de arriba hacia abajo
b) Busca un valor en una columna y devuelve el dato de otra columna en la misma fila ✅
c) Suma los valores de una columna
d) Valida los datos de una celda

**2. En `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F)`, ¿qué representa `BD_PRODUCTOS!F:F`?**
a) La columna donde se busca el producto
b) La columna de donde se trae el dato: el precio de venta ✅
c) La fila número F
d) El valor que se busca

**3. ¿Qué fórmula trae la categoría del producto elegido en B2?**
a) `=BUSCARX(B2;BD_PRODUCTOS!C:C;BD_PRODUCTOS!B:B)`
b) `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!C:C)` ✅
c) `=BUSCARX(C2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F)`
d) `=BUSCARX(B2;BD_PRODUCTOS!B:F;2)`

**4. ¿Cuál es una ventaja de BUSCARX frente a BUSCARV?**
a) Es más corta de escribir
b) No se rompe si se inserta una columna en la tabla y puede traer datos de columnas a la izquierda ✅
c) Solo funciona en Google Sheets
d) No necesita saber qué se busca

**5. ¿Qué condición tienen que cumplir el intervalo de búsqueda y el intervalo de resultado?**
a) Estar en hojas distintas
b) Tener el mismo tamaño y empezar en la misma fila ✅
c) Tener formato de moneda
d) Estar ordenados alfabéticamente

**6. ¿Qué significa el error #N/A en una búsqueda?**
a) Que la fórmula está mal escrita
b) Que no encontró el valor buscado ✅
c) Que se dividió por cero
d) Que el archivo está dañado

**7. ¿Para qué sirve el cuarto argumento en `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F;"No encontrado")`?**
a) Para buscar en otra hoja
b) Para mostrar ese texto si no encuentra el producto ✅
c) Para borrar la fila
d) Para ordenar el resultado

**8. ¿Qué hace `=SI(B2="";"";C2*D2)`?**
a) Multiplica siempre C2 por D2
b) Si B2 está vacía deja la celda en blanco; si no, calcula C2 por D2 ✅
c) Borra B2 si está vacía
d) Da error si B2 tiene un producto

**9. ¿Cuáles son las columnas de entrada del registro de ventas?**
a) PRECIO_UNITARIO y PRECIO_FINAL
b) FECHA_VENTA, DESC_PRODUCTO, CANTIDAD y MEDIO_PAGO ✅
c) CATEGORIA y PRECIO_FINAL
d) Todas

**10. ¿Por qué la validación con menú desplegable ayuda a que la búsqueda no falle?**
a) Porque acelera la planilla
b) Porque el producto se elige de la misma lista del inventario y queda escrito exactamente igual ✅
c) Porque ordena los productos
d) Porque cambia el formato a moneda

**11. ¿Qué atajo pega solo los valores, sin las fórmulas?**
a) Ctrl + V
b) Ctrl + Shift + V ✅
c) Ctrl + Alt + V
d) Ctrl + Z

**12. Elegís "Manteca 200g" en el registro y aparece el precio de otro producto, sin ningún error. ¿Qué es lo más probable?**
a) La manteca cambió de precio
b) Los intervalos de búsqueda y de resultado empiezan en filas distintas y están corridos ✅
c) Falta el cuarto argumento
d) La configuración regional está mal

**13. Subiste los precios a principio de mes y la caja del mes anterior ya no coincide con la plata que entró. ¿Cómo se evita?**
a) No subiendo nunca los precios
b) Al cerrar cada mes, congelando los precios de esas ventas con Ctrl + Shift + V para pegar solo los valores ✅
c) Borrando las ventas del mes anterior
d) Escribiendo los precios a mano desde el principio

**14. Te comparten una planilla vieja con `=BUSCARV(B2;BD_PRODUCTOS!B:F;5;FALSO)`. ¿Qué indica el 5?**
a) La fila 5
b) La quinta columna contando desde la primera del rango, que en este caso es la F ✅
c) La cantidad de productos
d) Un error de la fórmula

**15. Un empleado "corrige" un precio en el registro escribiendo el número encima de la fórmula. ¿Cuál es el problema?**
a) Ninguno, el número queda bien
b) La fórmula se borra y esa fila deja de actualizarse; las columnas calculadas no se escriben a mano ✅
c) El formato de moneda se pierde para siempre
d) Se borra toda la columna

---

## 🏠 TAREA — "La comisión y el verificador de precios"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** calcular cuánto se lleva cada medio de pago en cada venta y armar una hoja de consulta rápida de precios y stock, aplicando BUSCARX en otras tablas.
**Tiempo estimado:** 40 minutos.

### La comisión de cada cobro
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **REGISTRO_VENTAS**.
2. En **H1** escribí `COMISION` y en **I1** escribí `NETO`. Aplicales el formato de encabezado con el rodillo **Copiar formato** desde **G1**.
3. Hacé clic en **H2** y escribí:
   `=SI(F2="";"";E2*BUSCARX(F2;MEDIOS_PAGO!B:B;MEDIOS_PAGO!C:C))`
4. Hacé clic en **I2** y escribí `=SI(F2="";"";E2-H2)`.
5. Dale formato **Moneda** a las columnas **H** e **I**.
6. Copiá **H2:I2** al rango `H3:I100`: copialas con **Ctrl + C**, escribí `H3:I100` en el **Cuadro de nombre**, presioná **Enter** y pegá con **Ctrl + V**.
7. Comprobá la primera venta: el queso crema cobrado con Amex paga **$ 5.554,69** de comisión y deja un neto de **$ 37.173,71**.
8. Seleccioná **H2:H7** y mirá la **Suma** abajo a la derecha: el 1 de abril se pagaron **$ 16.874,62** en comisiones.
9. Seleccioná **I2:I7**: el neto del día es **$ 189.003,78**.

### El verificador de precios
10. Agregá una hoja nueva llamada `CONSULTA` y ubicala antes de **REPORTE**.
11. En **A1** escribí `Verificador de precios` con negrita y tamaño 16.
12. Desde **A3** hacia abajo, escribí: `Producto:`, `Precio:`, `Stock disponible:`, `Categoría:`, `Precio con IVA:`, `Código SKU:`.
13. Hacé clic en **B3** → **Datos** → **Validación de datos** → **Añadir regla** → **Menú desplegable (de un intervalo)** → `=BD_PRODUCTOS!B2:B` → **Hecho**. Pintá B3 de **amarillo claro**: es la única celda donde se escribe.
14. En **B4** escribí `=SI(B3="";"";BUSCARX(B3;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F))`.
15. En **B5** escribí `=SI(B3="";"";BUSCARX(B3;BD_PRODUCTOS!B:B;BD_PRODUCTOS!D:D))`.
16. En **B6** escribí `=SI(B3="";"";BUSCARX(B3;BD_PRODUCTOS!B:B;BD_PRODUCTOS!C:C))`.
17. En **B7** escribí `=SI(B3="";"";BUSCARX(B3;BD_PRODUCTOS!B:B;BD_PRODUCTOS!I:I))`.
18. En **B8** escribí `=SI(B3="";"";BUSCARX(B3;BD_PRODUCTOS!B:B;BD_PRODUCTOS!A:A))`. Es una búsqueda hacia la izquierda, algo que BUSCARV no puede hacer.
19. Dale formato **Moneda** a **B4** y **B7**.
20. Elegí **Yerba Mate 1 KG** en **B3** y comprobá: precio **$ 22.100,00**, stock **7**, categoría **Almacén**, precio con IVA **$ 26.741,00** y código **SKU008**.
21. Sumale una alerta: seleccioná **B5** → **Formato** → **Formato condicional** → **Menor que** `6` → relleno rojo claro → **Listo**. Elegí **Manteca 200g** en B3: el stock se pinta de rojo.
22. Asigná un nombre a la versión: **Archivo** → **Historial de versiones** → **Asignar un nombre a la versión actual** → `Clase 5 terminada`.

✅ **Resultado:** cada venta muestra cuánto se lleva el medio de pago y cuánto le queda al negocio, y la hoja **CONSULTA** responde en un segundo cuánto sale un producto, cuánto queda, a qué categoría pertenece y cuál es su código.
