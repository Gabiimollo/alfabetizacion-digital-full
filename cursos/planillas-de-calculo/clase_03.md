# Clase 03 — Organizar y Gestionar los Datos
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 2: Datos, fórmulas y funciones

---

## 📘 TEORÍA

### 1. Antes de calcular, hay que ordenar
Las computadoras son **literales**: no interpretan intenciones, procesan exactamente lo que reciben.

> 🍝 **Es cocinar con ingredientes en mal estado.** Con la mejor receta, si los tomates están podridos, la salsa sale mal. Con las mejores fórmulas, si los datos están mal escritos o duplicados, el resultado sale mal. En informática se dice *"basura entra, basura sale"*.

Estos son los "ingredientes en mal estado" más comunes en un comercio:

| Problema | Ejemplo | Consecuencia |
|---|---|---|
| **Escritura inconsistente** | "Coca Cola" y "Coca-Cola" | Dos productos distintos que dividen sus ventas |
| **Tildes y mayúsculas** | "Almacén", "almacen", "ALMACEN" | Tres categorías donde debería haber una |
| **Espacios invisibles** | "Harina " con un espacio al final | "Harina " y "Harina" no son lo mismo |
| **Dato mal clasificado** | Un producto de limpieza en Lácteos | Los totales por categoría dan cualquier cosa |

Esta clase reúne las herramientas para ordenar, revisar y **blindar** los datos.

---

### 2. Ordenar sin romper los registros
Ordenar es la primera forma de análisis: se ve de un golpe qué es lo más caro, qué tiene menos stock o qué ingresó primero. Se puede ordenar texto **alfabéticamente** (A → Z) o números y fechas **de menor a mayor** y al revés.

> 🪪 **Cada fila es un documento de identidad.** Nombre, foto y fecha de nacimiento solo tienen sentido juntos. Si se ordena una sola columna, como los precios, los precios se mueven y los productos no: cada uno queda con la foto de otro.

> ⚠️ **Situación problemática: "La harina quedó con el precio del televisor."** Si acaba de pasar, **Ctrl + Z** de inmediato: después de cerrar el archivo, deshacerlo es mucho más difícil. Para que no pase, se ordena siempre con el procedimiento seguro:

1. Seleccionar **toda la tabla**, encabezados incluidos.
2. **Datos → Ordenar intervalo → Opciones avanzadas de ordenación de intervalos**.
3. Marcar **"Los datos tienen una fila de encabezado"**: si no, los títulos se mezclan con los productos.
4. Elegir la columna y el sentido, y hacer clic en **Ordenar**.

El botón **Añadir otra columna de ordenación** ordena por un segundo criterio **dentro** del primero.

> 🧩 **Ejemplo:** por **CATEGORIA** de A a Z y después por **PRECIO_COSTO** de mayor a menor. En Almacén, el primero es el producto de costo más alto de la familia; después viene Bebidas, con el suyo.

---

### 3. Filtrar: ver solo lo que importa
Un **filtro** oculta temporalmente las filas que no cumplen una condición, sin borrar ni modificar nada. Se activa con **Datos → Crear un filtro**, que agrega un ícono en cada encabezado, y se quita con **Datos → Quitar filtro**. Dos filtros en columnas distintas se combinan: "Limpieza **y** stock mayor que 10".

| Forma | Cómo funciona | Ejemplo |
|---|---|---|
| **Filtrar por valores** | Se marcan los valores que se quieren ver | Solo "Lácteos" |
| **Filtrar por condición** | Se define una regla | Stock **mayor que** 10 · Descripción **contiene** "Agua" |

> 🔦 **Es una linterna en un depósito oscuro**, y por eso también es un **detector de errores**: si al alumbrar el estante de lácteos aparece una lavandina, el error salta a la vista.

> ⚠️ **Situación problemática: "Me desaparecieron productos."** Quedó un filtro activo. Se reconoce porque los números de fila **saltan** (de la 4 a la 9) y el ícono del encabezado cambia de aspecto.

---

### 4. Validación de datos: que el error no entre
La **validación** es un conjunto de reglas sobre **qué se puede escribir en una celda**. En lugar de corregir los errores después, impide que entren. Se configura en **Datos → Validación de datos → Añadir regla**.

> 🚪 **Es el guardia de la puerta:** si alguien intenta escribir "Almacen" sin tilde, no figura en la lista y no entra.

| Criterio | Qué permite | Ejemplo |
|---|---|---|
| **Menú desplegable** | Elegir de una lista escrita en la regla | Las cuatro categorías |
| **Menú desplegable (de un intervalo)** | Elegir de una lista que está en la planilla | Los productos de BD_PRODUCTOS |
| **Casilla de verificación** | Marcar sí o no | Medio de pago habilitado |
| **Mayor que** | Solo números por encima de un valor | Cantidad mayor que 0 |
| **Es una fecha válida** | Solo fechas reales | Rechaza "30/2/2026" |

En **Opciones avanzadas** se elige qué pasa ante un dato inválido: **Mostrar una advertencia** (lo guarda con un aviso) o **Rechazar la entrada** (no lo deja guardar).

> 📏 **Regla del escudo:** en las columnas que se usan para calcular y resumir, siempre **Rechazar la entrada**. Una advertencia se puede ignorar; un rechazo, no.

> 💡 **Consejo:** con el estilo de visualización **Chip** se le puede dar un color a cada opción del menú. La columna de categorías se convierte en un semáforo que se lee de un vistazo.

---

### 5. Normalización: la limpieza de los datos
**Normalizar** es lograr que un mismo concepto se escriba **siempre igual**: unificar "Coca-Cola", "CocaCola" y "Coke" bajo un solo nombre. La validación evita los errores nuevos; la normalización corrige los que ya están.

**Buscar y reemplazar** (**Ctrl + H**) cambia un texto por otro de una sola vez. Sus opciones clave:
- **Buscar en:** todas las hojas, **esta hoja** o un intervalo.
- **Coincidir mayúsculas y minúsculas:** distingue "agua" de "Agua".
- **Coincidir con todo el contenido de la celda:** solo reemplaza las celdas que dicen **exactamente** eso.

> ⚠️ **Situación problemática: el falso positivo.** Reemplazar "Agua" por "Agua Mineral" en toda la hoja produce "Galletitas de Agua Mineral" y "Agua Mineral Mineral Sin Gas": encontró la palabra **dentro** de otras celdas. Se evita marcando **Coincidir con todo el contenido de la celda** y limitando la búsqueda a **Esta hoja**.

En **Datos → Limpieza de datos** hay dos herramientas más: **Recortar espacios en blanco**, que borra los espacios invisibles al principio y al final de los textos, y **Quitar duplicados**, que elimina las filas repetidas.

> 🧹 **Es pasar el trapo antes de cocinar.** Las migas no se ven, pero arruinan la masa. Los espacios invisibles aparecen sobre todo al **copiar datos de internet o de otro sistema**: conviene recortarlos siempre después de pegar.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Basura entra, basura sale** | Datos malos dan resultados malos | 🍝 Los ingredientes en mal estado |
| **Ordenar intervalo** | Toda la tabla, con fila de encabezado | 🪪 Nunca separar los datos de una fila |
| **Multinivel** | Un criterio dentro de otro | Categoría y, dentro, precio |
| **Filtro** | Oculta sin borrar | 🔦 La linterna que también detecta errores |
| **Filtro olvidado** | Los números de fila saltan | ⚠️ Datos → Quitar filtro |
| **Validación** | Reglas sobre qué se puede escribir | 🚪 El guardia de la puerta |
| **Rechazar la entrada** | No deja guardar lo inválido | 📏 En columnas que se calculan |
| **Normalizar** | Escribir siempre igual un mismo concepto | Buscar y reemplazar: **Ctrl + H** |
| **Falso positivo** | Reemplazar texto dentro de otras palabras | ⚠️ Coincidir con todo el contenido |
| **Recortar espacios** | Borra espacios invisibles | 🧹 Pasar el trapo después de pegar |

---

## 🛠️ PRÁCTICA — "Guardianes de los datos"
**Objetivo:** ordenar y filtrar el inventario, descubrir y corregir un error de carga, y blindar el archivo con listas desplegables para que los errores no vuelvan a entrar.
**Duración estimada:** 65 minutos.

### Parte A — Ordenar sin romper nada (12')
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **BD_PRODUCTOS**.
2. Primero, el error a propósito: hacé clic en la letra **E** para seleccionar solo la columna PRECIO_COSTO.
3. Hacé clic en **Datos** → **Ordenar intervalo** → **Ordenar intervalo de A a Z**.
4. Observá el desastre: los costos se ordenaron, pero los productos no. La Yerba Mate quedó con el costo de otro producto.
5. Presioná **Ctrl + Z** de inmediato. Comprobá que **E9** (Yerba Mate) vuelva a mostrar `$ 17.000,00`.
6. Ahora la forma correcta: seleccioná toda la tabla, desde **A1** hasta **J16**.
7. Hacé clic en **Datos** → **Ordenar intervalo** → **Opciones avanzadas de ordenación de intervalos**.
8. Marcá la casilla **Los datos tienen una fila de encabezado**.
9. En **Ordenar por**, elegí **CATEGORIA** y dejá **A → Z**.
10. Hacé clic en **Añadir otra columna de ordenación**.
11. En la nueva fila, elegí **PRECIO_COSTO** y marcá **Z → A**.
12. Hacé clic en **Ordenar**.
13. Comprobá el resultado: la fila 2 debe ser **Yerba Mate 1 KG**, el producto más caro de Almacén, y los productos quedaron agrupados por categoría.
14. Volvé a dejar la lista en su orden original: con **A1:J16** seleccionado, repetí los pasos 7 y 8, ordená por **SKU** **A → Z** y hacé clic en **Ordenar**. La fila 2 vuelve a ser **SKU001**.

### Parte B — Filtrar y descubrir el error (12')
15. Hacé clic en cualquier celda de la tabla, por ejemplo **B2**.
16. Hacé clic en **Datos** → **Crear un filtro**. Aparece un ícono de filtro en cada encabezado.
17. Hacé clic en el ícono de filtro de **CATEGORIA**.
18. En **Filtrar por valores**, hacé clic en **Borrar** para desmarcar todo, marcá solo **Lácteos** y hacé clic en **Aceptar**.
19. Contá los productos visibles. Deberían ser **5**. Mirá la lista con atención: ¿hay alguno que no sea un lácteo? Anotalo: ____________________
20. Observá los números de fila de la izquierda: **saltan**. Así se reconoce un filtro activo.
21. Volvé al ícono de **CATEGORIA**, hacé clic en **Seleccionar todo** y en **Aceptar**.
22. Ahora filtrá por condición: hacé clic en el ícono de filtro de **STOCK**.
23. Hacé clic en **Filtrar por condición**, abrí el desplegable y elegí **Mayor que**.
24. Escribí `10` y hacé clic en **Aceptar**. Quedan visibles **5 productos** con buen stock.
25. Hacé clic en **Datos** → **Quitar filtro**. Vuelven a verse los 15 productos.

### Parte C — El escudo en las categorías (12')
26. Seleccioná el rango **C2:C16**.
27. Hacé clic en **Datos** → **Validación de datos**. Se abre un panel a la derecha.
28. Hacé clic en **Añadir regla**.
29. En **Aplicar al intervalo**, cambiá el texto por `BD_PRODUCTOS!C2:C` para que la regla cubra también los productos que se agreguen en el futuro.
30. En **Criterios**, elegí **Menú desplegable**.
31. Escribí las cuatro opciones, una en cada casilla: `Almacén`, `Bebidas`, `Lácteos`, `Limpieza`. Usá **Añadir otro elemento** para sumar casillas.
32. Al lado de cada opción, hacé clic en el círculo de color y asignale uno distinto: por ejemplo, amarillo para Almacén, celeste para Bebidas, blanco para Lácteos y verde para Limpieza.
33. Hacé clic en **Opciones avanzadas**.
34. En **Si los datos no son válidos**, elegí **Rechazar la entrada**.
35. En **Estilo de visualización**, elegí **Chip**.
36. Hacé clic en **Hecho**. Las categorías ahora se ven como píldoras de colores.
37. La prueba de fuego: hacé clic en **C2**, escribí `Almacen` sin tilde y presioná **Enter**. La planilla lo rechaza. Presioná **Esc**.
38. Corregí el error que encontraste en la Parte B: hacé clic en la celda de categoría de **Lavandina Concentrada 1L** (**C14**), abrí el chip y elegí **Limpieza**.
39. Comprobá la corrección con un filtro: **Datos** → **Crear un filtro**, filtrá **CATEGORIA** solo por **Limpieza** y **STOCK** con la condición **Mayor que** `10`. Deben quedar **3 productos**: Papel Higiénico, Lavandina y Jabón Líquido.
40. Hacé clic en **Datos** → **Quitar filtro**.

### Parte D — Los controles del registro de ventas (14')
41. Pasá a la hoja **REGISTRO_VENTAS** y seleccioná la columna de productos haciendo clic en **B2**.
42. Hacé clic en **Datos** → **Validación de datos** → **Añadir regla**.
43. En **Aplicar al intervalo**, escribí `REGISTRO_VENTAS!B2:B`.
44. En **Criterios**, elegí **Menú desplegable (de un intervalo)**.
45. En el campo del intervalo, escribí `=BD_PRODUCTOS!B2:B`. Así la lista de productos sale directamente del inventario.
46. En **Opciones avanzadas**, elegí **Rechazar la entrada** y el estilo **Flecha**. Hacé clic en **Hecho**.
47. Repetí el procedimiento para los medios de pago: intervalo `REGISTRO_VENTAS!F2:F`, criterio **Menú desplegable (de un intervalo)**, lista `=MEDIOS_PAGO!B2:B`, **Rechazar la entrada**, **Hecho**.
48. Ahora las cantidades: **Añadir regla**, intervalo `REGISTRO_VENTAS!C2:C`, criterio **Mayor que**, valor `0`, **Rechazar la entrada**, **Hecho**.
49. Por último, las fechas: **Añadir regla**, intervalo `REGISTRO_VENTAS!A2:A`, criterio **Es una fecha válida**, **Rechazar la entrada**, **Hecho**.
50. Probá los controles: hacé clic en **B2**, abrí la flecha y comprobá que aparecen los 15 productos. Elegí cualquiera.
51. Hacé clic en **C2** y escribí `-3`. La planilla lo rechaza.
52. Hacé clic en **A2** y escribí `30/2/2026`. También lo rechaza: el 30 de febrero no existe.
53. Borrá la prueba: seleccioná **A2:F2** y presioná **Supr**. Los controles quedan listos para la Clase 5.

### Parte E — Casillas en los medios de pago (5')
54. Pasá a la hoja **MEDIOS_PAGO** y seleccioná el rango **D2:D10**.
55. Hacé clic en **Insertar** → **Casilla de verificación**.
56. Marcá con un clic las casillas de los medios de pago que el negocio tiene habilitados. Cada casilla marcada guarda el valor VERDADERO; cada una vacía, FALSO.

### Parte F — Higiene: el falso positivo (10')
57. Hacé **clic derecho** sobre la pestaña **BD_PRODUCTOS** → **Duplicar**. Se crea la hoja **Copia de BD_PRODUCTOS**: vamos a practicar sobre la copia, sin riesgo.
58. En la copia, presioná **Ctrl + H** para abrir **Buscar y reemplazar**.
59. En **Buscar**, escribí `Agua`. En **Reemplazar por**, escribí `Agua Mineral`. En **Buscar en**, elegí **Esta hoja**.
60. Hacé clic en **Reemplazar todo** y después en **Listo**.
61. Mirá la columna B: aparecieron "Galletitas de Agua Mineral 300g" y "Agua Mineral Mineral Sin Gas 2L". Ese es el **falso positivo**.
62. Presioná **Ctrl + Z** para deshacer.
63. Abrí de nuevo **Ctrl + H**, con los mismos datos, pero esta vez marcá **Coincidir con todo el contenido de la celda**. Hacé clic en **Reemplazar todo**.
64. Ahora no se reemplaza nada, porque ninguna celda dice exactamente "Agua". Hacé clic en **Listo**.
65. Hacé **clic derecho** sobre la pestaña **Copia de BD_PRODUCTOS** → **Eliminar** → **Aceptar**.
66. En la hoja original **BD_PRODUCTOS**, seleccioná la columna **B** y hacé clic en **Datos** → **Limpieza de datos** → **Recortar espacios en blanco**. Un aviso indica cuántas celdas se corrigieron.

✅ **Resultado:** el inventario está ordenado por SKU, la **lavandina mal cargada en Lácteos ya está en Limpieza**, las categorías son chips de colores que rechazan cualquier texto fuera de la lista, y el registro de ventas tiene listas desplegables de productos y medios de pago, cantidades positivas y fechas válidas. Los datos quedaron blindados: en la Clase 4 vamos a empezar a calcular con ellos.

---

## ❓ QUIZ

**1. ¿Qué significa la frase "basura entra, basura sale"?**
a) Que hay que vaciar la Papelera seguido
b) Que si los datos de entrada están mal, el resultado va a estar mal aunque las fórmulas sean correctas ✅
c) Que conviene borrar los datos viejos
d) Que la planilla elimina sola los errores

**2. ¿Qué es un registro en una base de datos?**
a) Una columna completa
b) Una fila que representa una unidad indivisible, como un producto o una venta ✅
c) El nombre de una hoja
d) Un tipo de gráfico

**3. ¿Qué pasa si se ordena solo la columna de precios?**
a) Los precios y los productos se ordenan juntos
b) Los precios cambian de lugar pero los productos no, y cada producto queda con el precio de otro ✅
c) La planilla no lo permite
d) Se borran los precios

**4. ¿Para qué sirve la casilla "Los datos tienen una fila de encabezado" al ordenar?**
a) Para ordenar solo los títulos
b) Para que la fila de títulos quede fija y no se mezcle con los datos ✅
c) Para inmovilizar la fila 1
d) Para borrar el encabezado

**5. ¿Qué logra un orden multinivel por categoría y después por precio?**
a) Ordena solo por precio
b) Agrupa por categoría y, dentro de cada una, ordena por precio ✅
c) Borra las categorías repetidas
d) Crea una hoja nueva por categoría

**6. ¿Qué hace un filtro con las filas que no cumplen la condición?**
a) Las borra
b) Las oculta temporalmente sin modificar nada ✅
c) Las mueve a otra hoja
d) Las pinta de rojo

**7. ¿Cuál es la diferencia entre filtrar por valores y filtrar por condición?**
a) No hay diferencia
b) Por valores se marcan los valores a mostrar; por condición se define una regla, como "Mayor que 10" ✅
c) Por condición solo funciona con textos
d) Por valores borra los datos

**8. ¿Qué es la validación de datos?**
a) Un control que restringe qué información se puede escribir en una celda ✅
b) Una forma de ordenar
c) Un tipo de formato condicional
d) Un respaldo automático del archivo

**9. ¿Qué diferencia hay entre "Mostrar una advertencia" y "Rechazar la entrada"?**
a) Ninguna
b) La advertencia guarda el dato con un aviso; el rechazo no deja guardarlo ✅
c) El rechazo borra toda la columna
d) La advertencia cierra la planilla

**10. ¿Para qué sirve un "Menú desplegable (de un intervalo)"?**
a) Para que la lista de opciones salga de celdas de la planilla, por ejemplo de otra hoja ✅
b) Para ordenar un intervalo
c) Para filtrar por color
d) Para combinar celdas

**11. ¿Qué hace "Recortar espacios en blanco"?**
a) Borra las filas vacías
b) Elimina los espacios invisibles al principio y al final de los textos ✅
c) Achica el ancho de las columnas
d) Quita los bordes

**12. Abrís la planilla y faltan productos, y los números de fila pasan de la 4 a la 9. ¿Qué pasó?**
a) Alguien borró esas filas
b) Hay un filtro activo; se soluciona con Datos → Quitar filtro ✅
c) El archivo está dañado
d) Las filas están inmovilizadas

**13. Reemplazaste "Agua" por "Agua Mineral" con Reemplazar todo y apareció "Galletitas de Agua Mineral". ¿Cómo se evita?**
a) Usando Ctrl + F en lugar de Ctrl + H
b) Marcando "Coincidir con todo el contenido de la celda" y buscando solo en esta hoja ✅
c) Escribiendo "Agua" en mayúsculas
d) No se puede evitar

**14. El total de ventas de "Almacén" da menos de lo esperado y descubrís que algunos vendedores escribieron "Almacen" sin tilde. ¿Qué solución evita que vuelva a pasar?**
a) Pedirles que presten más atención
b) Corregir lo cargado con Buscar y reemplazar y crear una validación con menú desplegable que rechace otras entradas ✅
c) Borrar todas las ventas de esa categoría
d) Cambiar la fuente de la columna

**15. Al filtrar la categoría "Lácteos" aparece "Lavandina Concentrada 1L". ¿Qué conviene hacer?**
a) Nada, el filtro está fallando
b) Corregir la categoría del producto a "Limpieza", porque un dato mal clasificado distorsiona los totales por categoría ✅
c) Borrar el producto
d) Crear una categoría nueva llamada "Lácteos y Limpieza"

---

## 🏠 TAREA — "Cada producto con su proveedor"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** blindar la hoja de proveedores con validaciones y vincular cada producto del inventario con su proveedor mediante una lista desplegable.
**Tiempo estimado:** 35 minutos.

1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **PROVEEDORES**.
2. Seleccioná **D2:D5** → **Datos** → **Validación de datos** → **Añadir regla**.
3. En **Aplicar al intervalo**, escribí `PROVEEDORES!D2:D`.
4. En **Criterios**, elegí **Menú desplegable** y escribí las cuatro opciones: `Almacén`, `Bebidas`, `Lácteos`, `Limpieza`. Usá los mismos colores que en las categorías de BD_PRODUCTOS.
5. En **Opciones avanzadas**, elegí **Rechazar la entrada** y el estilo **Chip**. Hacé clic en **Hecho**.
6. Repetí para los días de visita: intervalo `PROVEEDORES!E2:E`, **Menú desplegable** con las opciones `Lunes`, `Martes`, `Miércoles`, `Jueves`, `Viernes`, `Sábado`, **Rechazar la entrada**, **Hecho**.
7. Pasá a **BD_PRODUCTOS**. Hacé clic en **K1** y escribí `PROVEEDOR`. Copiale el formato de encabezado con el rodillo desde **J1**.
8. Seleccioná **K2:K16** → **Datos** → **Validación de datos** → **Añadir regla**.
9. En **Aplicar al intervalo**, escribí `BD_PRODUCTOS!K2:K`. En **Criterios**, elegí **Menú desplegable (de un intervalo)** y escribí `=PROVEEDORES!B2:B`.
10. Elegí **Rechazar la entrada** y el estilo **Flecha**. Hacé clic en **Hecho**.
11. Asigná un proveedor a cada producto según su categoría: los de Almacén a **Distribuidora del Centro**, el de Bebidas a **Bebidas del Sur**, los de Lácteos a **Lácteos La Pradera** y los de Limpieza a **Química Limpia**.
12. Atención con la lavandina: ya la corregiste a **Limpieza** en clase, así que su proveedor es **Química Limpia**.
13. Probá el filtro: **Datos** → **Crear un filtro** → en **PROVEEDOR**, filtrá solo **Lácteos La Pradera**. Deben quedar **4 productos**: Leche, Manteca, Yogur y Queso Crema.
14. Filtrá ahora **Química Limpia**: deben quedar **4 productos**.
15. Hacé clic en **Datos** → **Quitar filtro**.
16. Asigná un nombre a la versión: **Archivo** → **Historial de versiones** → **Asignar un nombre a la versión actual** → `Clase 3 terminada`.

✅ **Resultado:** la hoja PROVEEDORES solo acepta rubros y días válidos, y cada producto del inventario tiene su proveedor elegido de una lista. Con un filtro ya podés armar el pedido de cada proveedor.
