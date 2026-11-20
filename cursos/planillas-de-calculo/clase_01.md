# Clase 01 — Introducción a la Planilla de Cálculo
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 1: La planilla y su formato

---

## 📘 TEORÍA

### 1. ¿Qué es una planilla de cálculo?
Una **planilla de cálculo** es un programa para **organizar, analizar, calcular y presentar datos**. A simple vista es una gran tabla, pero cada casillero puede hacer cuentas, leer lo que hay en otros, cambiar de color solo y avisar cuando algo anda mal.

En un comercio sirve para:
- **Llevar el inventario:** qué productos hay, cuántos quedan y cuánto valen.
- **Registrar las ventas:** qué se vendió, cuándo, a qué precio y cómo se cobró.
- **Calcular precios:** a partir del costo, sumando la ganancia y los impuestos.
- **Ver la situación del negocio de un vistazo,** con totales y gráficos.

> 📒 **Del cuaderno a la planilla.** En el cuaderno del almacén, si cambia el precio de la yerba, hay que tachar y recalcular cada venta. En la planilla, se cambia en un solo lugar y todo lo que dependía de ese número se actualiza al instante: es la diferencia entre anotar y gestionar.

En este curso trabajamos con la planilla de cálculo de **Google Sheets**: es gratuita, funciona en el navegador desde cualquier equipo y **guarda cada cambio sola** en Google Drive.

---

### 2. La anatomía de la planilla
| Elemento | Qué es |
|---|---|
| **Libro** | El archivo completo; su nombre aparece arriba a la izquierda |
| **Hoja** | Cada pestaña de abajo: "Hoja 1", "Hoja 2"… |
| **Columna** | Cada división vertical, nombrada con letras: A, B, C… |
| **Fila** | Cada división horizontal, numerada: 1, 2, 3… |
| **Celda** | El casillero donde se cruzan una columna y una fila |
| **Dirección** | La letra de la columna y el número de la fila: **B5**, nunca 5B |
| **Rango** | Las celdas seguidas entre una y otra, con dos puntos: **A1:D10** |

> 🏙️ **Es el plano de una ciudad:** así como el cartero encuentra cualquier casa por su dirección, una fórmula encuentra cualquier dato por la suya.

#### Las zonas de la pantalla
- **Celda activa:** la del recuadro azul grueso. Lo que escribas va ahí.
- **Cuadro de nombre:** arriba a la izquierda, muestra la dirección de la celda activa.
- **Barra de fórmulas:** a la derecha del símbolo **fx**, muestra el contenido **real** de la celda.
- **Encabezados:** un clic en una letra selecciona toda la columna; un clic en un número, toda la fila.

> 🧩 **Ejemplo:** la celda muestra `$ 7.800,00` y la barra de fórmulas, `=E2*(1+$M$1)`. Ese precio no se escribió a mano: lo calcula una fórmula.

---

### 3. Gestionar las hojas
Las hojas sirven para **separar información distinta** dentro del mismo libro. Todas las acciones están en el **clic derecho sobre la pestaña**: cambiar nombre, duplicar, eliminar, copiar en otro libro, cambiar color y ocultar. Para agregar una hoja se usa el botón **+** de abajo a la izquierda, y para cambiar el orden se arrastra la pestaña.

> 🗂️ **Son las solapas de un bibliorato:** nadie mezclaría las facturas con el inventario en la misma solapa.

> 📏 **Regla para nombrar hojas:** cortos, en mayúsculas y sin espacios, como **BD_PRODUCTOS**. Las fórmulas van a mencionar las hojas por su nombre, y sin espacios se evitan errores.

> ⚠️ **Situación problemática: "Borré una hoja entera sin querer."** *Eliminar* está muy cerca de *Cambiar nombre* en el menú. Si acaba de pasar, **Ctrl + Z**. Si pasó un rato, **Archivo → Historial de versiones** guarda todos los estados anteriores del archivo y permite volver a uno de ellos.

---

### 4. Moverse y escribir
| Tecla | Qué hace |
|---|---|
| **Enter** | Confirma y baja a la celda de abajo |
| **Tab** / **Shift + Tab** | Confirma y pasa a la celda de la derecha / izquierda |
| **Ctrl + flecha** | Salta hasta el último dato de esa dirección |
| **Ctrl + Inicio** | Vuelve a la celda A1 |
| **Doble clic** o **F2** | Entra a la celda para corregir una parte |
| **Supr** | Borra el contenido de la celda |
| **Esc** | Cancela lo que se estaba escribiendo |

> 💡 **Consejo:** si una fila se carga con **Tab**, el **Enter** del final vuelve solo a la primera columna de la fila siguiente, como el retorno de una máquina de escribir.

> ⚠️ **Situación problemática: "Quise corregir una letra y se borró todo."** Un clic seguido de escritura **reemplaza** el contenido completo. Si todavía no confirmaste, **Esc** lo cancela; si ya confirmaste, **Ctrl + Z**.

> ⚠️ **Situación problemática: "La celda muestra #####."** El número no entra en el ancho de la columna. Se soluciona con **doble clic en el borde derecho** de la letra de la columna, que la ajusta al contenido más largo.

---

### 5. Los tipos de dato
La planilla clasifica cada cosa que escribís, y esa clasificación decide qué se puede hacer con el dato. La pista está en la alineación:

| Tipo | Ejemplo | Se alinea a la | ¿Se puede calcular? |
|---|---|---|---|
| **Texto** | `Yerba Mate 1 KG` | Izquierda | No |
| **Número** | `17000` | Derecha | Sí |
| **Fecha** | `2/3/2026` | Derecha | Sí: por dentro es un número |

> 📏 **Regla de la alineación delatora:** un número a la izquierda es texto y no se va a sumar. Pasa al escribir a mano el signo **$**, el **punto de miles** (`17.000`) o un espacio. Se escriben **solo los dígitos** (`17000`); el signo y los puntos los pone el formato.

> 🧩 **Ejemplo:** el 2 de marzo de 2026 es, por dentro, el número 46.083. Por eso se pueden restar dos fechas y obtener los días que pasaron entre ellas.

---

### 6. La configuración regional
Cada país escribe números y fechas a su manera, y la planilla necesita saber cuál usar. Se define una vez por archivo, en **Archivo → Configuración → Configuración regional**:

| Con **Argentina** | Con **Estados Unidos** |
|---|---|
| `2/3/2026` es el 2 de marzo | `2/3/2026` es el 3 de febrero |
| Decimales con coma: `8,22` | Decimales con punto: `8.22` |
| Funciones separadas con **punto y coma**: `=CONTAR.SI(D2:D16;"<6")` | Funciones separadas con coma |

> ⚠️ **Situación problemática: "Las fechas quedaron al revés y los decimales no funcionan."** El archivo quedó con la configuración de Estados Unidos. Conviene elegir **Argentina** apenas se crea el libro: los datos cargados antes pueden haber quedado mal y hay que revisarlos.

---

### 7. Guardar, descargar y compartir
- **Guardado:** es automático. Arriba aparece el aviso *"Guardado en Drive"*.
- **Descargar:** **Archivo → Descargar → Documento PDF** genera una copia para imprimir o enviar que nadie puede modificar.
- **Compartir:** el botón **Compartir** invita a otras personas con uno de tres permisos: **Lector** (solo mira), **Comentador** (mira y opina) o **Editor** (modifica todo).

> 🔑 **Es dar llaves del local:** la de la caja no se le da a cualquiera. Casi siempre alcanza con **Lector**.

---

### 8. La planilla como base de datos
Una planilla de un negocio no es una hoja donde se anota en cualquier lugar: es una **base de datos**, y funciona solo si respeta cuatro reglas.

1. **Una fila, un registro:** un producto o una venta completa.
2. **Una columna, un campo:** siempre el mismo tipo de dato.
3. **Encabezados en la fila 1**, una sola vez.
4. **Un dato por celda:** el producto y su precio, nunca juntos.

> 🗃️ **Es el fichero de una biblioteca:** si cada bibliotecario anotara a su manera, no se podría buscar, ordenar ni contar nada.

> 📏 **Regla de la tabla limpia:** sin filas vacías en el medio, sin celdas combinadas y sin totales mezclados con los datos. Los resúmenes van **en otra hoja**.

#### El proyecto del curso: "Gestión de Negocio"
Durante el curso vamos a construir el sistema de gestión de un almacén, con cuatro hojas:

| Hoja | Qué guarda |
|---|---|
| **BD_PRODUCTOS** | El inventario: código (**SKU**), categoría, stock y precios de cada producto |
| **REGISTRO_VENTAS** | Cada venta: fecha, producto, cantidad, precio y medio de pago |
| **MEDIOS_PAGO** | Los medios de cobro y la comisión de cada uno |
| **REPORTE** | El tablero de control con totales y gráficos |

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Planilla de cálculo** | Programa para organizar, calcular y presentar datos | 📒 El cuaderno que hace las cuentas solo |
| **Anatomía** | Libro → hoja → celda · **B5** · **A1:D10** | 🏙️ El plano de una ciudad |
| **Barra de fórmulas** | El contenido real de la celda | Resultado en la celda, fórmula en la barra |
| **Hojas** | Separan información distinta | 🗂️ Las solapas del bibliorato |
| **Tab, Enter, F2** | Avanzar, bajar, corregir | 💡 Tab entre celdas, Enter al final |
| **#####** | El número no entra en la columna | Doble clic en el borde |
| **Tipos de dato** | Texto, número y fecha | 📏 Un número a la izquierda es texto |
| **Configuración regional** | Cómo se leen fechas y decimales | ⚠️ Argentina, antes de cargar datos |
| **Compartir** | Lector, comentador o editor | 🔑 Las llaves del local |
| **Base de datos** | Cuatro reglas para que la planilla funcione | 🗃️ El fichero de la biblioteca |

---

## 🛠️ PRÁCTICA — "Abrimos el negocio"
**Objetivo:** crear el archivo del proyecto, preparar sus cuatro hojas y cargar los productos y los medios de pago del almacén.
**Duración estimada:** 60 minutos.

### Parte A — Crear el libro y configurarlo (8')
1. Abrí el navegador y entrá a `sheets.google.com` con tu cuenta de Google.
2. Hacé clic en **Hoja de cálculo en blanco** (el recuadro con el signo **+** de colores).
3. Arriba a la izquierda, hacé clic sobre el texto **Hoja de cálculo sin título**.
4. Escribí `Gestión de Negocio` y presioná **Enter**. El libro ya tiene nombre y se guarda solo.
5. Hacé clic en el menú **Archivo** → **Configuración**.
6. En la pestaña **General**, abrí el desplegable **Configuración regional** y elegí **Argentina**.
7. Hacé clic en **Guardar configuración**.
8. Observá arriba el aviso **Guardado en Drive**: no hace falta guardar a mano.

### Parte B — Preparar las cuatro hojas (8')
9. Abajo a la izquierda, hacé **clic derecho** sobre la pestaña **Hoja 1** → **Cambiar nombre**.
10. Escribí `BD_PRODUCTOS` y presioná **Enter**.
11. Hacé clic en el botón **+** de abajo a la izquierda para agregar una hoja nueva.
12. Hacé **doble clic** sobre su pestaña, escribí `REGISTRO_VENTAS` y presioná **Enter**.
13. Repetí los pasos 11 y 12 para crear la hoja `MEDIOS_PAGO`.
14. Repetí los pasos 11 y 12 para crear la hoja `REPORTE`.
15. Hacé **clic derecho** sobre la pestaña **REPORTE** → **Cambiar color** → elegí un **violeta**. Así se distingue del resto.
16. Comprobá que las pestañas estén en este orden: BD_PRODUCTOS, REGISTRO_VENTAS, MEDIOS_PAGO, REPORTE. Si alguna quedó fuera de lugar, **arrastrala** con el mouse.

### Parte C — Encabezados de cada hoja (10')
17. Hacé clic en la pestaña **BD_PRODUCTOS** y después en la celda **A1**.
18. Escribí los encabezados usando **Tab** para pasar de una celda a la siguiente:
    `SKU` → `DESCRIPCION` → `CATEGORIA` → `STOCK` → `PRECIO_COSTO` → `PRECIO_VENTA` → `GANANCIA` → `FECHA_INGRESO` → `PRECIO_C/IVA` → `VALOR_STOCK`
19. Presioná **Enter** al terminar. Comprobá en el **Cuadro de nombre** que el último encabezado quedó en la columna **J**.
20. Pasá a la hoja **REGISTRO_VENTAS** y, desde **A1**, escribí con **Tab**:
    `FECHA_VENTA` → `DESC_PRODUCTO` → `CANTIDAD` → `PRECIO_UNITARIO` → `PRECIO_FINAL` → `MEDIO_PAGO` → `CATEGORIA`
21. Pasá a la hoja **MEDIOS_PAGO** y, desde **A1**, escribí:
    `CODIGO` → `DESCRIPCION` → `PORCEN_COMISION` → `VISIBILIDAD`
22. Pasá a la hoja **REPORTE**, hacé clic en **A1** y escribí `REPORTE GENERAL`.

### Parte D — Cargar el inventario (22')
23. Volvé a la hoja **BD_PRODUCTOS** y hacé clic en la celda **A2**.
24. Cargá los 15 productos de la tabla. Completá **solo las columnas A, B, C, D, E y H**; las demás las va a calcular la planilla en la Clase 4. Usá **Tab** para avanzar entre celdas y, en la columna E, pasá a la H con **Tab** tres veces. Al final de cada fila presioná **Enter**.

| SKU | DESCRIPCION | CATEGORIA | STOCK | PRECIO_COSTO | FECHA_INGRESO |
|---|---|---|---|---|---|
| SKU001 | Arroz Largo Fino 1 KG | Almacén | 10 | 600 | 2/3/2026 |
| SKU002 | Fideos Tirabuzón 500g | Almacén | 3 | 900 | 2/3/2026 |
| SKU003 | Aceite de Girasol 1.5L | Almacén | 24 | 5000 | 2/3/2026 |
| SKU004 | Leche Entera Larga Vida 1L | Lácteos | 2 | 5700 | 2/3/2026 |
| SKU005 | Manteca 200g | Lácteos | 1 | 6000 | 2/3/2026 |
| SKU006 | Yogur Bebible Frutilla 1L | Lácteos | 4 | 5000 | 9/3/2026 |
| SKU007 | Queso Crema 290g | Lácteos | 7 | 5478 | 9/3/2026 |
| SKU008 | Yerba Mate 1 KG | Almacén | 7 | 17000 | 9/3/2026 |
| SKU009 | Galletitas de Agua 300g | Almacén | 6 | 1200 | 9/3/2026 |
| SKU010 | Mermelada de Durazno 454g | Almacén | 15 | 3000 | 9/3/2026 |
| SKU011 | Papel Higiénico 4u Hoja Doble | Limpieza | 19 | 5800 | 16/3/2026 |
| SKU012 | Detergente Lavavajillas 750ml | Limpieza | 6 | 800 | 16/3/2026 |
| SKU013 | Lavandina Concentrada 1L | Lácteos | 35 | 8400 | 16/3/2026 |
| SKU014 | Jabón Líquido para Ropa 3L | Limpieza | 11 | 6500 | 16/3/2026 |
| SKU015 | Agua Mineral Sin Gas 2L | Bebidas | 4 | 3000 | 16/3/2026 |

25. Cargá los datos **tal cual aparecen en la tabla**, aunque algo te llame la atención. Es la lista como la entregó el proveedor, y en la Clase 3 la vamos a revisar.
26. En la columna **PRECIO_COSTO** escribí **solo los dígitos**: `17000`, nunca `$17.000`.
27. Observá la **alineación**: los textos quedaron a la izquierda y los números y fechas a la derecha. Si algún número quedó a la izquierda, entrá con **F2**, borrá el carácter de más y presioná **Enter**.
28. Hacé clic en una fecha, por ejemplo **H2**, y mirá la **barra de fórmulas**: debe mostrar `2/3/2026`. Eso confirma que la configuración regional quedó bien.
29. Hacé **doble clic en el borde derecho** de la letra **B** para que la columna se ajuste a la descripción más larga.
30. Repetí el ajuste en las columnas que lo necesiten.

### Parte E — Cargar los medios de pago (7')
31. Pasá a la hoja **MEDIOS_PAGO** y hacé clic en **A2**.
32. Cargá los 9 medios de pago. En la columna C escribí el porcentaje con el signo **%** y con coma decimal: `8,22%`. La columna D queda vacía por ahora.

| CODIGO | DESCRIPCION | PORCEN_COMISION |
|---|---|---|
| 1 | Efectivo | 0% |
| 2 | Visa Débito | 3% |
| 3 | Visa Crédito | 7% |
| 4 | Master Cred. | 10% |
| 5 | Amex | 13% |
| 6 | Pos MP | 8,22% |
| 7 | QR MP | 6,79% |
| 8 | Link MP | 1,99% |
| 9 | Mercado Pago | 7% |

33. Hacé clic en **C7** y mirá la barra de fórmulas: debe decir `8,22%`. Si dice `822%`, la configuración regional no es Argentina: revisá los pasos 5 a 7.

### Parte F — Comprobar y descargar (5')
34. Volvé a **BD_PRODUCTOS** y hacé clic en **A1**. Presioná **Ctrl + flecha abajo**: la celda activa salta a **A16**, el último producto.
35. Presioná **Ctrl + Inicio** para volver a **A1**.
36. Hacé clic en **Archivo** → **Historial de versiones** → **Ver historial de versiones**. Observá las versiones que se fueron guardando solas. Cerrá el panel con la flecha **←** de arriba a la izquierda.
37. Hacé clic en **Archivo** → **Descargar** → **Documento PDF (.pdf)**. Revisá la vista previa y hacé clic en **Exportar**: se descarga una copia en la carpeta **Descargas** de tu computadora.

✅ **Resultado:** el libro **Gestión de Negocio** ya existe, con configuración regional Argentina, cuatro hojas con sus encabezados, **15 productos** y **9 medios de pago** cargados. En la Clase 2 le vamos a dar formato profesional y una alerta automática de stock bajo.

---

## ❓ QUIZ

**1. ¿Para qué sirve una planilla de cálculo?**
a) Solo para escribir textos largos
b) Para organizar, analizar, calcular y presentar datos ✅
c) Para editar fotos
d) Para navegar por internet

**2. ¿Qué ventaja tiene trabajar la planilla de cálculo en Google Sheets?**
a) Sheets no permite hacer cuentas
b) Sheets funciona en el navegador y guarda los cambios automáticamente en la nube ✅
c) Sheets solo funciona en el celular
d) Sheets usa funciones con nombres distintos

**3. ¿Qué es una celda?**
a) El archivo completo
b) Una pestaña de abajo
c) La intersección de una columna y una fila, donde se escribe un dato ✅
d) Un grupo de hojas

**4. ¿Cuál es la forma correcta de escribir la dirección de la celda de la columna C, fila 8?**
a) 8C
b) C8 ✅
c) C:8
d) 8:C

**5. ¿Qué indica el rango A1:D10?**
a) Solo las celdas A1 y D10
b) Todas las celdas desde A1 hasta D10 ✅
c) Las columnas A y D completas
d) Las filas 1 y 10 completas

**6. En una celda ves `$ 7.800,00`. ¿Dónde podés ver si es un número escrito a mano o el resultado de una fórmula?**
a) En el nombre de la pestaña
b) En la barra de fórmulas ✅
c) En el menú Archivo
d) No se puede saber

**7. Querés corregir una letra dentro de una celda sin borrar el resto. ¿Qué hacés?**
a) Un clic y escribir de nuevo
b) Doble clic sobre la celda o presionar F2 ✅
c) Presionar Supr
d) Eliminar la fila

**8. Una celda muestra `#####`. ¿Qué significa?**
a) Que la fórmula tiene un error
b) Que el número no entra en el ancho de la columna ✅
c) Que el dato se borró
d) Que el archivo está dañado

**9. Un número de la columna de precios quedó alineado a la izquierda. ¿Qué indica?**
a) Que es el precio más alto
b) Que la planilla lo tomó como texto y no lo va a sumar ✅
c) Que tiene formato de moneda
d) Que es una fecha

**10. ¿Cuál es la forma correcta de cargar un precio de diecisiete mil pesos?**
a) `$17.000`
b) `17.000`
c) `17000` ✅
d) `17 mil`

**11. ¿Qué permiso conviene dar a una persona que solo necesita mirar la planilla?**
a) Editor
b) Comentador
c) Lector ✅
d) Propietario

**12. ¿Cuál de estas es una buena práctica para una base de datos en la planilla?**
a) Dejar filas vacías entre los productos para que se lea mejor
b) Poner el producto y su precio en la misma celda
c) Una fila por registro, una columna por campo y los encabezados en la fila 1 ✅
d) Escribir los totales entre los productos

**13. Escribís `2/3/2026` esperando el 2 de marzo, pero la planilla lo muestra como 3 de febrero y los decimales con coma no funcionan. ¿Qué pasó?**
a) El archivo está dañado
b) La configuración regional no es Argentina; se cambia en Archivo → Configuración ✅
c) Hay que escribir las fechas con letras
d) Falta ensanchar la columna

**14. Eliminaste por error la hoja REGISTRO_VENTAS hace una hora y ya hiciste otros cambios. ¿Cuál es el camino más seguro para recuperarla?**
a) Volver a crearla desde cero
b) Archivo → Historial de versiones y restaurar una versión anterior ✅
c) Presionar Ctrl + Z hasta que vuelva
d) Descargar el archivo como PDF

**15. Un empleado te pide el archivo para ver el stock, pero no tiene que tocar nada. ¿Qué hacés?**
a) Lo compartís como Editor para que no tenga problemas
b) Lo compartís como Lector ✅
c) Le pasás tu contraseña de Google
d) Le mandás una foto de la pantalla todos los días

---

## 🏠 TAREA — "La agenda de proveedores"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** sumar al archivo una hoja nueva con los proveedores del negocio, practicando la carga de datos, la gestión de hojas y el historial de versiones.
**Tiempo estimado:** 30 minutos.

> 💡 **Consejo:** las tareas agregan funciones nuevas a tu planilla **sin modificar los datos de la clase**. Así, los resultados esperados de las próximas prácticas te van a seguir coincidiendo.

1. Abrí **Gestión de Negocio** y hacé clic en el botón **+** de abajo a la izquierda para agregar una hoja.
2. Hacé doble clic en su pestaña, escribí `PROVEEDORES` y presioná **Enter**.
3. Arrastrá la pestaña para ubicarla **entre MEDIOS_PAGO y REPORTE**.
4. Hacé clic derecho sobre la pestaña → **Cambiar color** → elegí un **naranja**.
5. Hacé clic en **A1** y escribí los encabezados con **Tab**:
   `CODIGO_PROV` → `NOMBRE` → `TELEFONO` → `RUBRO` → `DIA_VISITA`
6. Desde **A2**, cargá los cuatro proveedores del almacén. Si tenés un comercio, podés reemplazarlos por los tuyos:

| CODIGO_PROV | NOMBRE | TELEFONO | RUBRO | DIA_VISITA |
|---|---|---|---|---|
| PROV01 | Distribuidora del Centro | 11 5555-0101 | Almacén | Lunes |
| PROV02 | Bebidas del Sur | 11 5555-0102 | Bebidas | Martes |
| PROV03 | Lácteos La Pradera | 11 5555-0103 | Lácteos | Miércoles |
| PROV04 | Química Limpia | 11 5555-0104 | Limpieza | Jueves |

7. Observá la alineación: el teléfono quedó a la **izquierda**, porque al tener un espacio y un guion la planilla lo toma como texto. Para un teléfono está bien: no se hacen cuentas con él.
8. Ensanchá las columnas con doble clic en el borde derecho de cada letra.
9. Hacé clic en **Archivo** → **Historial de versiones** → **Asignar un nombre a la versión actual**.
10. Escribí `Clase 1 terminada` y hacé clic en **Guardar**. Desde ahora podés volver a este punto exacto cuando quieras.
11. Opcional: hacé clic en **Compartir** y compartí el archivo con alguien de confianza con permiso de **Lector**. Pedile que te confirme si puede verlo y que intente escribir en una celda: no va a poder.

✅ **Resultado:** el libro tiene una quinta hoja, **PROVEEDORES**, con cuatro proveedores cargados, y una versión con nombre a la que podés volver. En la próxima tarea le vas a dar formato.
