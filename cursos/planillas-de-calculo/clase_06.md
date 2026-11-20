# Clase 06 — Funciones Condicionales para Resumir: SUMAR.SI
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 2: Datos, fórmulas y funciones

---

## 📘 TEORÍA

### 1. De los datos a las respuestas
Un registro de setenta y siete ventas tiene toda la información del mes, pero así como está no responde ninguna pregunta. El dueño quiere saber cosas concretas: cuánto vendió de **lácteos**, qué producto le dejó **más plata**, cuánto entró **el sábado** o cuánto cobró **en efectivo**. Todas tienen la misma forma: **sumar solo lo que cumple una condición**.

> 📊 **Datos e información no son lo mismo.** Los datos son los tickets sueltos de la caja; la información es la respuesta a "¿cuánto vendí de lácteos?". Las funciones de esta clase son el puente entre una cosa y la otra.

---

### 2. SUMAR.SI: sumar con condición
`=SUMAR.SI(rango_criterio ; criterio ; rango_suma)`

| Argumento | La pregunta | Ejemplo |
|---|---|---|
| **rango_criterio** | ¿Dónde está la condición? | Las categorías: `REGISTRO_VENTAS!G:G` |
| **criterio** | ¿Qué tiene que cumplir? | `"Lácteos"` |
| **rango_suma** | ¿Qué números sumo de esas filas? | Los totales: `REGISTRO_VENTAS!E:E` |

`=SUMAR.SI(REGISTRO_VENTAS!G:G;"Lácteos";REGISTRO_VENTAS!E:E)`

> 💵 **Es separar la recaudación por cajero:** de los tickets mezclados, solo se suman los que dicen "Laura".

Igual que en BUSCARX, los dos rangos tienen que **empezar en la misma fila y tener el mismo tamaño**; con columnas completas, como `G:G` y `E:E`, siempre lo cumplen.

#### Cuántas veces, cuántas unidades, cuánta plata
| Pregunta | Fórmula |
|---|---|
| ¿**Cuántas ventas** de Yerba hubo? | `=CONTAR.SI(REGISTRO_VENTAS!B:B;"Yerba Mate 1 KG")` |
| ¿**Cuántas unidades** se vendieron? | `=SUMAR.SI(REGISTRO_VENTAS!B:B;"Yerba Mate 1 KG";REGISTRO_VENTAS!C:C)` |
| ¿**Cuánta plata** dejó? | `=SUMAR.SI(REGISTRO_VENTAS!B:B;"Yerba Mate 1 KG";REGISTRO_VENTAS!E:E)` |

> 🧩 **Ejemplo:** en abril, la Yerba tuvo **6 ventas**, **28 unidades** y **$ 618.800**. Antes de elegir la función, conviene tener claro cuál de las tres preguntas se está haciendo.

---

### 3. El criterio en una celda
Escribir el criterio entre comillas sirve para una consulta suelta. Para una tabla con las cuatro categorías, el criterio se pone **en una celda** y se usa su dirección:

`=SUMAR.SI(REGISTRO_VENTAS!G:G;A21;REGISTRO_VENTAS!E:E)`

Se escribe **una vez** y se copia hacia abajo. `A21` es relativa y pasa a `A22`, `A23`, `A24`: cada fila suma su categoría. Las columnas completas como `G:G` no tienen número de fila, así que no se corren al copiar.

> ⚠️ **Situación problemática: "Lácteos me da cero."** En la tabla resumen quedó escrito "Lacteos" sin tilde, o con un espacio al final, y SUMAR.SI devuelve 0 sin avisar. Conviene copiar el nombre desde los datos.

---

### 4. Criterios con operadores y con fechas
| Criterio | Qué suma |
|---|---|
| `"Efectivo"` | Solo lo que dice exactamente eso |
| `"<>Efectivo"` | Todo **menos** eso: `<>` significa *distinto de* |
| `">=5"` | Valores mayores o iguales a 5 |
| Una celda con una **fecha** | Las filas de ese día |

> 🧩 **Ejemplo: el buscador de caja.** Con una fecha en E2, `=SUMAR.SI(REGISTRO_VENTAS!A:A;E2;REGISTRO_VENTAS!E:E)` suma las ventas de ese día. Se cambia la fecha y cambia el resultado.

Para **dos o más condiciones** a la vez, como "lácteos **cobrados con Amex**", se usa **SUMAR.SI.CONJUNTO**, que pide primero el rango a sumar y después cada par de rango y criterio.

---

### 5. Las tablas resumen y el cuadre
Una **tabla resumen** agrupa los datos por una característica: la lista de grupos (categorías, productos o medios de pago), una columna de **cuántos** (CONTAR.SI o SUMAR.SI sobre la cantidad), una de **cuánto** (SUMAR.SI sobre el importe) y una fila final con el **total**.

> 🧾 **Es el arqueo de caja:** la plata contada y los tickets sumados tienen que coincidir. **Regla del cuadre:** el total de cada tabla resumen tiene que coincidir con el del registro. Si no coincide, hay una categoría mal escrita, una fila afuera o un producto que no figura en la lista.

---

### 6. Traer datos de afuera
Muchas veces los datos no se escriben: se **copian** de una página web, un correo o un archivo del proveedor. Una tabla copiada de una página web respeta las columnas: cada celda cae en una celda de la planilla.

Con **Ctrl + Shift + V** se pegan **solo los valores**, sin los colores ni las fuentes del origen, y los datos toman el formato de tu planilla.

> ⚠️ **Situación problemática: "Pegué las ventas y se borraron mis fórmulas."** Pegar encima de una columna calculada reemplaza las fórmulas. Se pega **solo en las columnas de entrada**, y si en tu planilla no están juntas, en **dos tandas**, una por cada grupo de columnas.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Datos e información** | Tickets sueltos vs. respuestas | 📊 Las funciones son el puente |
| **SUMAR.SI** | Suma solo lo que cumple un criterio | 💵 Separar la recaudación por cajero |
| **Sus argumentos** | Dónde está la condición · cuál · qué sumo | Rangos parejos, mejor columnas completas |
| **CONTAR.SI y SUMAR.SI** | Cuántas veces · cuánto | Ventas, unidades y plata |
| **Criterio en una celda** | Una fórmula para toda la tabla | 📋 La planilla de pedidos |
| **`"<>Efectivo"`** | Todo menos efectivo | `<>` es *distinto de* |
| **Buscador de caja** | SUMAR.SI con una fecha en una celda | Cambia la fecha, cambia el total |
| **SUMAR.SI.CONJUNTO** | Varias condiciones a la vez | Primero el rango a sumar |
| **Tabla resumen** | Grupo · cuántos · cuánto · total | 🧾 El arqueo de caja |
| **Pegar valores** | **Ctrl + Shift + V** | ⚠️ Solo en columnas de entrada |

---

## 🛠️ PRÁCTICA — "El cierre de abril"
**Objetivo:** completar el registro con todas las ventas de abril y construir en REPORTE los resúmenes que responden las preguntas del negocio.
**Duración estimada:** 60 minutos.

### Parte A — Cargar el resto del mes (15')
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **REGISTRO_VENTAS**. Las ventas del 1 de abril ocupan las filas 2 a 7.
2. Vas a pegar las 71 ventas restantes en **dos tandas**, porque las columnas de entrada no están juntas: A, B y C por un lado y F por el otro. *(Si tu profesor te comparte el archivo con los datos, copialos desde ahí siguiendo los mismos pasos.)*
3. **Primera tanda.** En la página de la clase, seleccioná con el mouse la **Tabla 1**, desde la primera fecha (`2/4/2026`) hasta la última cantidad (`5`), **sin los títulos**.
4. Presioná **Ctrl + C**.
5. En la planilla, hacé clic en **A8** y presioná **Ctrl + Shift + V** para pegar solo los valores.
6. Comprobá que las fechas quedaron en la columna A, los productos en la B y las cantidades en la C. Observá que el precio, el total y la categoría **ya aparecieron solos**.
7. **Segunda tanda.** Seleccioná la **Tabla 2**, desde el primer medio de pago hasta el último, sin el título, y presioná **Ctrl + C**.
8. En la planilla, hacé clic en **F8** y presioná **Ctrl + Shift + V**.
9. Presioná **Ctrl + flecha abajo** desde **A1**: la última venta debe estar en la fila **78**.
10. Seleccioná **E2:E78** y mirá la **Suma** abajo a la derecha: **$ 1.820.353,60**, el total vendido en abril.
11. Revisá que no haya celdas con el borde rojo de la validación. Si una celda quedó marcada, el nombre se pegó distinto: elegilo de nuevo del desplegable.

**Tabla 1 — Fechas, productos y cantidades**

| FECHA_VENTA | DESC_PRODUCTO | CANTIDAD |
|---|---|---|
| 2/4/2026 | Agua Mineral Sin Gas 2L | 5 |
| 2/4/2026 | Leche Entera Larga Vida 1L | 4 |
| 2/4/2026 | Manteca 200g | 3 |
| 2/4/2026 | Papel Higiénico 4u Hoja Doble | 6 |
| 3/4/2026 | Arroz Largo Fino 1 KG | 3 |
| 3/4/2026 | Jabón Líquido para Ropa 3L | 3 |
| 3/4/2026 | Aceite de Girasol 1.5L | 5 |
| 3/4/2026 | Mermelada de Durazno 454g | 5 |
| 4/4/2026 | Galletitas de Agua 300g | 3 |
| 4/4/2026 | Queso Crema 290g | 5 |
| 4/4/2026 | Yogur Bebible Frutilla 1L | 1 |
| 4/4/2026 | Lavandina Concentrada 1L | 4 |
| 4/4/2026 | Detergente Lavavajillas 750ml | 2 |
| 4/4/2026 | Yerba Mate 1 KG | 4 |
| 4/4/2026 | Fideos Tirabuzón 500g | 3 |
| 4/4/2026 | Agua Mineral Sin Gas 2L | 1 |
| 5/4/2026 | Leche Entera Larga Vida 1L | 2 |
| 6/4/2026 | Manteca 200g | 1 |
| 6/4/2026 | Papel Higiénico 4u Hoja Doble | 3 |
| 7/4/2026 | Arroz Largo Fino 1 KG | 6 |
| 7/4/2026 | Jabón Líquido para Ropa 3L | 6 |
| 8/4/2026 | Aceite de Girasol 1.5L | 3 |
| 9/4/2026 | Mermelada de Durazno 454g | 6 |
| 10/4/2026 | Galletitas de Agua 300g | 1 |
| 10/4/2026 | Queso Crema 290g | 2 |
| 10/4/2026 | Yogur Bebible Frutilla 1L | 1 |
| 10/4/2026 | Lavandina Concentrada 1L | 4 |
| 12/4/2026 | Detergente Lavavajillas 750ml | 4 |
| 12/4/2026 | Yerba Mate 1 KG | 6 |
| 12/4/2026 | Fideos Tirabuzón 500g | 1 |
| 13/4/2026 | Agua Mineral Sin Gas 2L | 3 |
| 13/4/2026 | Leche Entera Larga Vida 1L | 2 |
| 13/4/2026 | Manteca 200g | 1 |
| 13/4/2026 | Yerba Mate 1 KG | 3 |
| 13/4/2026 | Galletitas de Agua 300g | 5 |
| 15/4/2026 | Fideos Tirabuzón 500g | 2 |
| 15/4/2026 | Arroz Largo Fino 1 KG | 6 |
| 15/4/2026 | Aceite de Girasol 1.5L | 1 |
| 16/4/2026 | Mermelada de Durazno 454g | 4 |
| 16/4/2026 | Agua Mineral Sin Gas 2L | 3 |
| 18/4/2026 | Queso Crema 290g | 5 |
| 19/4/2026 | Yogur Bebible Frutilla 1L | 2 |
| 19/4/2026 | Lavandina Concentrada 1L | 6 |
| 19/4/2026 | Manteca 200g | 1 |
| 19/4/2026 | Leche Entera Larga Vida 1L | 4 |
| 19/4/2026 | Detergente Lavavajillas 750ml | 3 |
| 20/4/2026 | Jabón Líquido para Ropa 3L | 5 |
| 20/4/2026 | Papel Higiénico 4u Hoja Doble | 2 |
| 21/4/2026 | Yerba Mate 1 KG | 6 |
| 21/4/2026 | Galletitas de Agua 300g | 1 |
| 22/4/2026 | Fideos Tirabuzón 500g | 4 |
| 22/4/2026 | Arroz Largo Fino 1 KG | 3 |
| 22/4/2026 | Aceite de Girasol 1.5L | 5 |
| 23/4/2026 | Mermelada de Durazno 454g | 2 |
| 23/4/2026 | Agua Mineral Sin Gas 2L | 6 |
| 23/4/2026 | Queso Crema 290g | 1 |
| 24/4/2026 | Yogur Bebible Frutilla 1L | 4 |
| 24/4/2026 | Lavandina Concentrada 1L | 3 |
| 24/4/2026 | Manteca 200g | 5 |
| 25/4/2026 | Leche Entera Larga Vida 1L | 2 |
| 25/4/2026 | Detergente Lavavajillas 750ml | 6 |
| 26/4/2026 | Jabón Líquido para Ropa 3L | 1 |
| 26/4/2026 | Papel Higiénico 4u Hoja Doble | 4 |
| 26/4/2026 | Yerba Mate 1 KG | 3 |
| 27/4/2026 | Galletitas de Agua 300g | 5 |
| 27/4/2026 | Fideos Tirabuzón 500g | 2 |
| 28/4/2026 | Arroz Largo Fino 1 KG | 6 |
| 29/4/2026 | Aceite de Girasol 1.5L | 1 |
| 30/4/2026 | Mermelada de Durazno 454g | 4 |
| 30/4/2026 | Agua Mineral Sin Gas 2L | 3 |
| 30/4/2026 | Queso Crema 290g | 5 |

**Tabla 2 — Medios de pago**

| MEDIO_PAGO |
|---|
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |
| Visa Crédito |
| Master Cred. |
| Amex |
| Pos MP |
| QR MP |
| Link MP |
| Mercado Pago |
| Efectivo |
| Visa Débito |

### Parte B — Stock por categoría (10')
12. Pasá a la hoja **REPORTE**. Hacé clic en **A10** y escribí `Stock por Categoría`.
13. En **A11** escribí `Categorías` y en **B11** escribí `Cantidad`.
14. Desde **A12** hacia abajo, escribí las cuatro categorías exactamente como están en la validación: `Almacén`, `Bebidas`, `Lácteos`, `Limpieza`.
15. Hacé clic en **B12** y escribí `=SUMAR.SI(BD_PRODUCTOS!C:C;A12;BD_PRODUCTOS!D:D)`. Presioná **Enter**: **65** unidades de Almacén.
16. Copiá **B12** hasta **B15** arrastrando el cuadradito azul.
17. Comprobá: Almacén **65**, Bebidas **4**, Lácteos **14**, Limpieza **71**.
18. El cuadre: sumá mentalmente o seleccioná **B12:B15** y mirá la **Suma**: **154**, igual que las **Unidades en Stock** de **B3**. La tabla cuadra.

### Parte C — Venta por categoría (12')
19. Hacé clic en **A19** y escribí `Venta por Categoría`.
20. En **A20**, **B20** y **C20** escribí `Categorías`, `Cantidad` y `Total Ventas ($)`.
21. Desde **A21**, escribí las cuatro categorías: `Almacén`, `Bebidas`, `Lácteos`, `Limpieza`.
22. Hacé clic en **B21** y escribí `=SUMAR.SI(REGISTRO_VENTAS!G:G;A21;REGISTRO_VENTAS!C:C)`. Son las **unidades** vendidas.
23. Hacé clic en **C21** y escribí `=SUMAR.SI(REGISTRO_VENTAS!G:G;A21;REGISTRO_VENTAS!E:E)`. Es la **plata** vendida.
24. Seleccioná **B21:C21** y arrastrá el cuadradito azul hasta la fila **24**.
25. En **A25** escribí `Total`. En **B25** escribí `=SUMA(B21:B24)` y en **C25** escribí `=SUMA(C21:C24)`.
26. Dale formato **Moneda** a **C21:C25** y **negrita** a la fila 25.
27. Comprobá tus resultados:

| Categoría | Cantidad | Total Ventas ($) |
|---|---|---|
| Almacén | 116 | $ 855.530,00 |
| Bebidas | 21 | $ 81.900,00 |
| Lácteos | 58 | $ 418.953,60 |
| Limpieza | 65 | $ 463.970,00 |
| **Total** | **260** | **$ 1.820.353,60** |

28. El arqueo: el total de **C25** tiene que ser igual a la suma de **E2:E78** que viste en el paso 10.

### Parte D — Ventas por producto (15')
29. Hacé clic en **H1** y escribí `Ventas por Producto`. En **H2**, **I2** y **J2** escribí `Producto`, `Cantidad` y `Total Venta ($)`.
30. Pasá a **BD_PRODUCTOS**, seleccioná **B2:B16** (las 15 descripciones) y presioná **Ctrl + C**.
31. Volvé a **REPORTE**, hacé clic en **H3** y presioná **Ctrl + Shift + V**. Los nombres quedan copiados exactamente iguales.
32. Hacé clic en **I3** y escribí `=SUMAR.SI(REGISTRO_VENTAS!B:B;H3;REGISTRO_VENTAS!C:C)`.
33. Hacé clic en **J3** y escribí `=SUMAR.SI(REGISTRO_VENTAS!B:B;H3;REGISTRO_VENTAS!E:E)`.
34. Seleccioná **I3:J3** y hacé **doble clic** en el cuadradito azul: se copian hasta la fila 17.
35. En **H18** escribí `Total`. En **I18** escribí `=SUMA(I3:I17)` y en **J18** escribí `=SUMA(J3:J17)`.
36. Dale formato **Moneda** a **J3:J18** y **negrita** a la fila 18.
37. El arqueo: **I18** debe dar **260** y **J18**, **$ 1.820.353,60**, igual que el total por categoría. Si no coinciden, buscá el producto con 0 y revisá cómo está escrito.
38. Ahora el ranking: seleccioná **H2:J17**, sin la fila de total.
39. Hacé clic en **Datos** → **Ordenar intervalo** → **Opciones avanzadas de ordenación de intervalos**, marcá **Los datos tienen una fila de encabezado**, ordená por **Total Venta ($)** **Z → A** y hacé clic en **Ordenar**.
40. Comprobá el podio de abril: 1.º **Yerba Mate 1 KG** con **$ 618.800,00**; 2.º **Lavandina Concentrada 1L** con **$ 207.480,00**; 3.º **Queso Crema 290g** con **$ 170.913,60**.

### Parte E — El buscador de caja (8')
41. Hacé clic en **D2** y escribí `Consultar fecha:`. En **D3** escribí `Total cobrado:` y en **D4** escribí `Cantidad de ventas:`.
42. Hacé clic en **E2** y escribí `4/4/2026`.
43. Hacé clic en **E3** y escribí `=SUMAR.SI(REGISTRO_VENTAS!A:A;E2;REGISTRO_VENTAS!E:E)`. Dale formato **Moneda**.
44. Hacé clic en **E4** y escribí `=CONTAR.SI(REGISTRO_VENTAS!A:A;E2)`.
45. Comprobá: el 4 de abril se hicieron **8 ventas** por **$ 188.357,00**.
46. Cambiá la fecha de **E2** por `1/4/2026`: **6 ventas** por **$ 205.878,40**, la misma caja que calculaste en la Clase 5.
47. Pintá **E2** de **amarillo claro**: es la celda donde se escribe. Las demás son de lectura.

✅ **Resultado:** el registro tiene las **77 ventas de abril** y la hoja REPORTE responde las preguntas del negocio: el stock y las ventas por categoría, el ranking de productos encabezado por la **Yerba Mate** y un buscador de caja por día. Todos los resúmenes cuadran en **$ 1.820.353,60**. En la Clase 7 vamos a convertir estos números en gráficos.

---

## ❓ QUIZ

**1. ¿Qué hace SUMAR.SI?**
a) Suma todos los valores de una columna
b) Suma solo los valores de las filas que cumplen un criterio ✅
c) Cuenta las celdas no vacías
d) Busca un valor en otra hoja

**2. En `=SUMAR.SI(REGISTRO_VENTAS!G:G;"Lácteos";REGISTRO_VENTAS!E:E)`, ¿qué es `REGISTRO_VENTAS!E:E`?**
a) Dónde está la condición
b) El criterio
c) El rango con los números que se suman ✅
d) La hoja donde aparece el resultado

**3. ¿Qué diferencia hay entre CONTAR.SI y SUMAR.SI?**
a) Ninguna
b) CONTAR.SI cuenta cuántas filas cumplen el criterio; SUMAR.SI suma los valores de esas filas ✅
c) SUMAR.SI solo funciona con fechas
d) CONTAR.SI suma los textos

**4. ¿Por qué conviene escribir el criterio en una celda, como A21, y no entre comillas?**
a) Porque es obligatorio
b) Porque se escribe una sola fórmula y se copia a toda la tabla, y cada fila usa su propio criterio ✅
c) Porque las comillas dan error
d) Porque la planilla calcula más rápido

**5. ¿Qué significa el criterio `"<>Efectivo"`?**
a) Igual a Efectivo
b) Distinto de Efectivo ✅
c) Mayor que Efectivo
d) Que contenga Efectivo

**6. ¿Qué condición tienen que cumplir el rango del criterio y el rango de la suma?**
a) Estar en hojas distintas
b) Tener el mismo tamaño y empezar en la misma fila ✅
c) Tener formato de moneda
d) Estar ordenados

**7. ¿Por qué una referencia como `REGISTRO_VENTAS!G:G` no cambia al copiar la fórmula hacia abajo?**
a) Porque tiene un signo $ oculto
b) Porque no tiene número de fila que pueda correrse ✅
c) Porque está en otra hoja
d) Porque está protegida

**8. ¿Qué permite la fórmula `=SUMAR.SI(REGISTRO_VENTAS!A:A;E2;REGISTRO_VENTAS!E:E)`, con una fecha en E2?**
a) Contar los días del mes
b) Sumar lo vendido en la fecha escrita en E2 ✅
c) Ordenar las ventas por fecha
d) Buscar el precio de un producto

**9. ¿Qué función conviene para sumar con dos condiciones a la vez, como "Lácteos" y "Amex"?**
a) SUMA
b) SUMAR.SI.CONJUNTO ✅
c) BUSCARX
d) CONTARA

**10. ¿Qué hace Ctrl + Shift + V al pegar datos copiados de una página web?**
a) Pega con todos los colores y fuentes de la página
b) Pega solo los valores, que adoptan el formato de la planilla ✅
c) Borra el portapapeles
d) Pega solo las fórmulas

**11. ¿Qué es la regla del cuadre?**
a) Que todas las columnas tengan el mismo ancho
b) Que los totales de distintos resúmenes coincidan con el total del registro; si no, hay un error ✅
c) Que la tabla tenga bordes
d) Que las categorías estén ordenadas alfabéticamente

**12. En la tabla de ventas por categoría, Lácteos da 0 aunque sabés que hubo ventas. ¿Qué es lo más probable?**
a) La función SUMAR.SI no funciona con tildes
b) El criterio está escrito distinto que en los datos, por ejemplo "Lacteos" sin tilde ✅
c) Las ventas de lácteos se borraron
d) Falta aplicar formato de moneda

**13. La suma de ventas por producto da $ 1.795.000 y la suma por categoría da $ 1.820.353,60. ¿Qué indica?**
a) Que la diferencia es normal
b) Que hay un error: algún producto quedó fuera de la lista o está escrito distinto ✅
c) Que hay que redondear los decimales
d) Que una de las dos tablas tiene más categorías

**14. Pegaste un bloque de cuatro columnas de ventas sobre las columnas A a D del registro y ahora los precios no se actualizan. ¿Qué pasó?**
a) El archivo se dañó
b) Se pegó encima de la columna calculada D y se borraron sus fórmulas; hay que pegar solo en las columnas de entrada ✅
c) La validación bloqueó los precios
d) Hay que cambiar el formato a moneda

**15. El dueño del almacén quiere saber cuánto cobró con medios electrónicos para calcular las comisiones del mes. ¿Qué fórmula le sirve?**
a) `=SUMA(REGISTRO_VENTAS!E:E)`
b) `=SUMAR.SI(REGISTRO_VENTAS!F:F;"<>Efectivo";REGISTRO_VENTAS!E:E)` ✅
c) `=CONTAR.SI(REGISTRO_VENTAS!F:F;"Efectivo")`
d) `=BUSCARX("Efectivo";REGISTRO_VENTAS!F:F;REGISTRO_VENTAS!E:E)`

---

## 🏠 TAREA — "¿Cómo cobra el negocio?"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** armar un análisis de las ventas por medio de pago, con las comisiones que cobra cada uno, y probar una suma con dos condiciones.
**Tiempo estimado:** 40 minutos.

> 💡 **Consejo:** esta tarea calcula las comisiones por su cuenta, a partir del total cobrado con cada medio. Si hiciste la tarea anterior, vas a poder comparar el resultado con la columna COMISION del registro.

1. Abrí **Gestión de Negocio** y agregá una hoja nueva llamada `ANALISIS`, ubicada antes de **REPORTE**.
2. En **A1** escribí `Ventas por medio de pago - abril` con negrita.
3. En **A2:F2** escribí los encabezados: `MEDIO`, `VENTAS`, `TOTAL ($)`, `COMISION_%`, `COMISION ($)`, `NETO ($)`.
4. Pasá a **MEDIOS_PAGO**, copiá **B2:B10** y pegalo en **ANALISIS** desde **A3** con **Ctrl + Shift + V**.
5. En **B3** escribí `=CONTAR.SI(REGISTRO_VENTAS!F:F;A3)`. Es la cantidad de cobros con ese medio.
6. En **C3** escribí `=SUMAR.SI(REGISTRO_VENTAS!F:F;A3;REGISTRO_VENTAS!E:E)`.
7. En **D3** escribí `=BUSCARX(A3;MEDIOS_PAGO!B:B;MEDIOS_PAGO!C:C)` y dale formato **Porcentaje**.
8. En **E3** escribí `=C3*D3` y en **F3** escribí `=C3-E3`.
9. Seleccioná **B3:F3** y hacé doble clic en el cuadradito azul para copiar hasta la fila 11.
10. En **A12** escribí `Total` y, en **B12**, **C12**, **E12** y **F12**, la **SUMA** de cada columna.
11. Dale formato **Moneda** a **C3:C12**, **E3:F12**.
12. Comprobá el cuadre: **B12** = **77** ventas, **C12** = **$ 1.820.353,60**, **E12** = **$ 118.525,53** y **F12** = **$ 1.701.828,07**. Si hiciste la tarea anterior, el total de comisiones coincide con la suma de la columna COMISION del registro.
13. Ordená **A2:F11** (sin la fila de total) por **COMISION ($)** de **Z → A**, marcando la fila de encabezado. Arriba de todo queda **Amex**, con **$ 24.039,57**, aunque **no** es el medio con más ventas.
14. En **H2** escribí `Cobrado con otros medios:` y en **H3** escribí `=SUMAR.SI(REGISTRO_VENTAS!F:F;"<>Efectivo";REGISTRO_VENTAS!E:E)`. Resultado: **$ 1.610.923,60**.

### Desafío extra: dos condiciones a la vez
15. En **H5** escribí `Almacén cobrado en efectivo:`.
16. En **H6** escribí:
    `=SUMAR.SI.CONJUNTO(REGISTRO_VENTAS!E:E;REGISTRO_VENTAS!G:G;"Almacén";REGISTRO_VENTAS!F:F;"Efectivo")`
17. Atención al orden: en **SUMAR.SI.CONJUNTO** el rango que se suma va **primero**, y después vienen los pares de rango y criterio. Es al revés que en SUMAR.SI.
18. Resultado: **$ 74.490,00**.
19. Asigná un nombre a la versión: `Clase 6 terminada`.

✅ **Resultado:** la hoja **ANALISIS** muestra cuánto se cobró con cada medio de pago y cuánto se llevó cada uno en comisiones: en abril, **$ 118.525,53**. El dato que sale a la luz: Amex es el medio que más cuesta, aunque no sea el que más vende.
