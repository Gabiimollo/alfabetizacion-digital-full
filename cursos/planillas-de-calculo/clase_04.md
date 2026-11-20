# Clase 04 — Fórmulas y Funciones Básicas
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 2: Datos, fórmulas y funciones

---

## 📘 TEORÍA

### 1. Fórmulas: la planilla hace las cuentas
Todo cálculo empieza con el signo **igual (=)**, que le avisa a la planilla de cálculo que lo que sigue es una cuenta y no un texto. La cuenta se escribe con **direcciones de celdas**: `=E2*1,3`.

> 🧮 **Es anotar la cuenta en lugar del resultado.** Un "780" escrito en un papel, o un `=600*1,3`, es un número muerto: si cambia el costo, hay que volver a calcular. Con `=E2*1,3`, cambia el costo en E2 y el resultado se actualiza solo.

> 📏 **Regla de oro:** al escribir una fórmula, las celdas no se tipean: se hace **clic** sobre ellas. Es más rápido y evita errores de dirección.

---

### 2. Operadores y orden de las operaciones
| Operador | Operación | Ejemplo |
|---|---|---|
| **+** **-** | Suma y resta | `=F2-E2` |
| **\*** | Multiplicación (nunca con x) | `=D2*F2` |
| **/** | División | `=B4/B3` |
| **^** | Potencia | `=2^3` da 8 |
| **%** | Porcentaje | `=E2*30%` |

La planilla no resuelve de izquierda a derecha: primero los **paréntesis**, después las **potencias**, después **multiplicaciones y divisiones**, y al final **sumas y restas**. Por eso `=5+2*3` da **11** (primero 2×3) y `=(5+2)*3` da **21**. Ante la duda, paréntesis: nunca sobran.

#### Los porcentajes en un comercio
| Quiero calcular… | Fórmula | Con costo 600 y margen 30% |
|---|---|---|
| Cuánto es el 30% | `=E2*30%` | 180 |
| El precio con el 30% agregado | `=E2*(1+30%)` | 780 |
| Un 10% de descuento sobre 780 | `=F2*(1-10%)` | 702 |

> 🏷️ **El "uno más" del porcentaje:** en `1+30%`, el 1 es el costo completo y el 30% es lo que se agrega. Por eso multiplicar por 1,30 ahorra calcular el porcentaje aparte y sumarlo.

---

### 3. Las funciones
Una **función** es un cálculo prearmado, con nombre propio. Se usa cuando hay que operar sobre muchas celdas: nadie escribe `=D2+D3+D4+…`, se escribe `=SUMA(D2:D16)`.

> 👨‍🍳 **Receta casera o premezcla:** la fórmula la armás vos, ingrediente por ingrediente; con la función, solo agregás lo que indica la caja.

Toda función tiene la misma forma: `=NOMBRE(argumentos)`. Los **dos puntos** indican un rango (`D2:D16`) y el **punto y coma** separa argumentos (`=SUMA(D2;D5;D9)`). Al escribir el nombre, aparece una caja de ayuda con los argumentos que pide.

| Función | Qué hace | En el almacén |
|---|---|---|
| **SUMA** | Suma los números del rango | Unidades en stock |
| **PROMEDIO** | Calcula la media | Precio promedio |
| **MAX** / **MIN** | El valor más alto / más bajo | El precio más alto |
| **CONTAR** | Cuenta celdas con **números** | — |
| **CONTARA** | Cuenta celdas **no vacías**, también con texto | Cantidad de productos |
| **CONTAR.SI** | Cuenta las celdas que cumplen un **criterio** | Productos con stock bajo |

`=CONTAR.SI(rango;criterio)` pide dónde buscar y qué contar. El criterio va **entre comillas** cuando es un texto o lleva un operador: `"Almacén"`, `"<6"`, `">=10"`.

> ⚠️ **Situación problemática: "CONTAR me da cero productos."** Se aplicó a la columna de descripciones, que es texto. Ahí va **CONTARA**.

> ⚠️ **Situación problemática: "El promedio da más bajo de lo esperado."** PROMEDIO ignora las celdas vacías pero **cuenta los ceros**. Un precio en 0 "provisorio" baja el promedio de todos: mejor dejar la celda vacía hasta tener el dato.

---

### 4. Copiar fórmulas y referencias relativas
Una fórmula se escribe una vez y se copia con el **controlador de relleno**, el cuadradito azul de la esquina de la celda: arrastrándolo, o con **doble clic** para copiarla hasta la última fila con datos.

Al copiar `=D2*F2` una fila más abajo, la planilla escribe `=D3*F3`: entiende que la cuenta es "las celdas de **mi** fila". Eso es una **referencia relativa**.

> 🧭 **Es una indicación como "dos cuadras a la derecha":** sirve desde cualquier esquina, pero lleva a un lugar distinto según dónde empieces.

---

### 5. Referencias absolutas: el ancla
Algunas fórmulas tienen que usar **siempre la misma celda**, como el porcentaje de margen o el IVA. El signo **$** la ancla: `$M$1` no cambia al copiar la fórmula. La tecla **F4**, presionada al escribir la referencia, agrega los signos y alterna entre las cuatro variantes:

| Referencia | Al copiar la fórmula… |
|---|---|
| `M1` (relativa) | cambian la columna y la fila |
| `$M$1` (absoluta) | no cambia nada |
| `$M1` / `M$1` (mixtas) | queda fija solo la columna / solo la fila |

> ⚠️ **Situación problemática: "La primera fila da bien y las demás dan cualquier cosa."** El margen está en M1 y la fórmula `=E2*(1+M1)` se copió hacia abajo: en F3 quedó `=E3*(1+M2)`, que apunta a otra celda. Con el ancla, `=E2*(1+$M$1)`, el costo cambia de fila y el margen queda fijo.

> 🎛️ **La celda de control es la perilla del volumen.** Con el margen en una sola celda anclada, si pasa del 30% al 35% se cambia un número y se recalculan todos los precios del negocio.

---

### 6. Fórmulas entre hojas
Una fórmula puede usar datos de otra hoja del libro: nombre de la hoja, signo de exclamación y rango, como `=SUMA(BD_PRODUCTOS!D2:D16)`. No hace falta escribirlo: con la fórmula empezada, se hace clic en la otra pestaña y se selecciona el rango.

> 🔭 **REPORTE mira por la ventana:** no guarda datos propios, así que si cambia el inventario, lo ve al instante.

> 💡 **Consejo: rangos abiertos.** `BD_PRODUCTOS!D2:D` significa "desde D2 hasta el final de la columna". Con rangos abiertos, los productos que se agreguen el mes que viene entran solos en los totales.

> 🧩 **Ejemplo de error:** una fórmula con un triángulo rojo en la esquina tiene un problema; al pasar el mouse aparece la explicación. Los más comunes al empezar: un nombre de función mal escrito, un paréntesis sin cerrar o una división por una celda vacía, que da **#DIV/0!**.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Fórmula** | Una cuenta que empieza con = | 🧮 Guardás la cuenta, no el resultado |
| **Direcciones** | `=E2*1,3`, nunca `=600*1,3` | 📏 Cada dato vive en un solo lugar |
| **Orden de operaciones** | Paréntesis → potencias → × ÷ → + − | `=5+2*3` da 11 |
| **Precio con margen** | `costo × (1 + margen)` | 🏷️ El "uno más" del porcentaje |
| **Función** | Cálculo prearmado: `=NOMBRE(argumentos)` | 👨‍🍳 La premezcla |
| **CONTAR / CONTARA** | Números / cualquier dato | ⚠️ Para nombres, CONTARA |
| **CONTAR.SI** | Cuenta con un criterio | Criterio entre comillas: `"<6"` |
| **Relativa** | Se adapta al copiar | 🧭 "Dos cuadras a la derecha" |
| **Absoluta** | `$M$1`, no cambia | ⚓ El ancla · **F4** |
| **Celda de control** | Un parámetro en un solo lugar | 🎛️ La perilla del volumen |
| **Entre hojas** | `HOJA!rango` · rangos abiertos `D2:D` | 🔭 Mirar por la ventana |

---

## 🛠️ PRÁCTICA — "La planilla hace las cuentas"
**Objetivo:** calcular los precios de venta, la ganancia, el precio con IVA y el valor del stock de cada producto, y armar los indicadores generales del negocio en REPORTE.
**Duración estimada:** 60 minutos.

### Parte A — Las celdas de control (5')
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **BD_PRODUCTOS**.
2. Hacé clic en **L1** y escribí `MARGEN`. Presioná **Tab** y en **M1** escribí `30%`. Presioná **Enter**.
3. En **L2** escribí `IVA`. Presioná **Tab** y en **M2** escribí `21%`. Presioná **Enter**.
4. Seleccioná **L1:M2**, aplicale **negrita** y **Todos los bordes**, y un relleno **amarillo claro**. Son las perillas del negocio.

### Parte B — El precio de venta y el error del ancla (14')
5. Primero, el error a propósito. Hacé clic en **F2** y escribí `=E2*(1+M1)`. Presioná **Enter**.
6. F2 muestra `$ 780,00`: el arroz cuesta 600 y con el 30% se vende a 780. Hasta acá, bien.
7. Hacé clic en **F2** y hacé **doble clic** en el **cuadradito azul** de su esquina inferior derecha. La fórmula se copia hasta la fila 16.
8. Mirá **F3**: muestra `$ 1.089,00`, y no 1.170 como corresponde. Hacé clic en F3 y leé la barra de fórmulas: dice `=E3*(1+M2)`. **El margen se corrió a la celda del IVA.**
9. Mirá **F4**: muestra el costo sin ningún aumento, porque apunta a **M3**, que está vacía.
10. Ahora la solución. Hacé clic en **F2** y presioná **Supr**.
11. Escribí `=` y hacé clic en **E2**.
12. Escribí `*(1+` y hacé clic en **M1**.
13. **¡Alto!** Antes de seguir, presioná **F4**. En la fórmula, `M1` se convierte en `$M$1`.
14. Escribí `)` y presioná **Enter**. La fórmula final es `=E2*(1+$M$1)`.
15. Hacé clic en **F2** y hacé doble clic en el cuadradito azul para copiarla hacia abajo.
16. Comprobá: **F3** muestra `$ 1.170,00` y su barra de fórmulas dice `=E3*(1+$M$1)`. El costo cambió de fila; el margen quedó anclado.
17. Comprobá **F9**: la Yerba Mate se vende a `$ 22.100,00`.

### Parte C — Ganancia, precio con IVA y valor del stock (12')
18. Hacé clic en **G2** y escribí `=F2-E2`. Presioná **Enter**: el arroz deja `$ 180,00` de ganancia por unidad.
19. Copiá la fórmula hacia abajo con doble clic en el cuadradito azul.
20. Hacé clic en **I2** y escribí `=` → clic en **F2** → `*(1+` → clic en **M2** → **F4** → `)` → **Enter**. La fórmula queda `=F2*(1+$M$2)`.
21. I2 muestra `$ 943,80`. Copiala hacia abajo.
22. Hacé clic en **J2** y escribí `=D2*F2`. Presioná **Enter**: las 10 unidades de arroz valen `$ 7.800,00`.
23. Copiala hacia abajo.
24. Comprobá la fila de la Yerba Mate (fila 9): ganancia `$ 5.100,00`, precio con IVA `$ 26.741,00` y valor del stock `$ 154.700,00`.

### Parte D — La prueba de la perilla (4')
25. Hacé clic en **M1** y escribí `40%`. Presioná **Enter**.
26. Mirá cómo cambian **solas** las columnas de precio de venta, ganancia, precio con IVA y valor del stock. La Yerba Mate pasa a `$ 23.800,00`.
27. Volvé a escribir `30%` en **M1**. Todo regresa a los valores anteriores.

### Parte E — La jerarquía, a prueba (5')
28. Pasá a la hoja **REPORTE** y hacé clic en **E2**. Escribí `=5+2*3` y presioná **Enter**: da **11**.
29. En **E3** escribí `=(5+2)*3` y presioná **Enter**: da **21**.
30. En **E4** escribí `=CONTAR(BD_PRODUCTOS!B2:B)` y presioná **Enter**: da **0**, porque las descripciones son texto.
31. En **E5** escribí `=CONTARA(BD_PRODUCTOS!B2:B)` y presioná **Enter**: da **15**.
32. Seleccioná **E2:E5** y presioná **Supr**. Eran pruebas.

### Parte F — Los indicadores generales del negocio (20')
33. En **REPORTE**, hacé clic en **A2** y escribí los títulos de cada indicador, uno por fila, presionando **Enter**:
    `Cantidad de Productos` → `Unidades en Stock` → `Valor de Inventario ($)` → `Producto más Caro ($)` → `Precio Promedio` → `Alertas de Stock (<6)`
34. Ensanchá la columna **A** con doble clic en su borde derecho.
35. Hacé clic en **B2** y escribí `=CONTARA(`. Hacé clic en la pestaña **BD_PRODUCTOS**, hacé clic en **B2** y completá a mano `:B` para que el rango quede abierto. Escribí `)` y presioná **Enter**. La fórmula queda `=CONTARA(BD_PRODUCTOS!B2:B)` y da **15**.
36. En **B3** escribí `=SUMA(BD_PRODUCTOS!D2:D)` y presioná **Enter**: **154** unidades.
37. En **B4** escribí `=SUMA(BD_PRODUCTOS!J2:J)` y presioná **Enter**.
38. En **B5** escribí `=MAX(BD_PRODUCTOS!F2:F)` y presioná **Enter**.
39. En **B6** escribí `=PROMEDIO(BD_PRODUCTOS!F2:F)` y presioná **Enter**.
40. En **B7** escribí `=CONTAR.SI(BD_PRODUCTOS!D2:D;"<6")` y presioná **Enter**: **5** alertas.
41. Seleccioná **B4:B6** y aplicales **Formato** → **Número** → **Moneda**.
42. Comprobá tus resultados con esta tabla:

| Indicador | Resultado esperado |
|---|---|
| Cantidad de Productos | 15 |
| Unidades en Stock | 154 |
| Valor de Inventario ($) | $ 1.128.589,80 |
| Producto más Caro ($) | $ 22.100,00 |
| Precio Promedio | $ 6.446,09 |
| Alertas de Stock (<6) | 5 |

43. Si alguno no coincide, hacé clic en la celda y revisá la fórmula en la barra de fórmulas.
44. Dale formato a la tabla: **negrita** en **A2:A7**, **Todos los bordes** en **A2:B7** y ensanchá la columna **B**.
45. La prueba final: volvé a **BD_PRODUCTOS** y cambiá el stock del arroz (**D2**) de `10` a `20`. Volvé a **REPORTE**: las unidades en stock pasaron a **164** y el valor del inventario subió **$ 7.800**. Volvé a dejar `10` en **D2**.

✅ **Resultado:** cada producto tiene su **precio de venta** con un 30% de margen, su **ganancia**, su **precio con IVA** y el **valor de su stock**, todo calculado a partir de dos celdas de control. La hoja **REPORTE** muestra seis indicadores que se actualizan solos: el inventario completo del almacén vale **$ 1.128.589,80**. En la Clase 5 vamos a hacer que el registro de ventas busque los precios por su cuenta.

---

## ❓ QUIZ

**1. ¿Con qué signo empieza toda fórmula?**
a) +
b) = ✅
c) $
d) #

**2. ¿Por qué conviene escribir `=E2*1,3` y no `=600*1,3`?**
a) Porque es más corto
b) Porque si cambia el costo en E2, el resultado se actualiza solo ✅
c) Porque la planilla no acepta números en las fórmulas
d) Porque da un resultado distinto

**3. ¿Cuánto da `=5+2*3`?**
a) 21
b) 11 ✅
c) 10
d) 30

**4. ¿Cuál es la fórmula correcta para un precio de venta con un 30% de margen sobre el costo de E2?**
a) `=E2+30`
b) `=E2*30%`
c) `=E2*(1+30%)` ✅
d) `=E2/30%`

**5. ¿Qué diferencia hay entre CONTAR y CONTARA?**
a) Son iguales
b) CONTAR cuenta solo números; CONTARA cuenta todas las celdas no vacías ✅
c) CONTARA cuenta solo textos
d) CONTAR suma los valores

**6. ¿Qué devuelve `=CONTAR.SI(D2:D16;"<6")`?**
a) La suma de los valores menores a 6
b) La cantidad de celdas con valores menores a 6 ✅
c) El valor más bajo
d) Un error, porque falta un argumento

**7. ¿Qué hace el doble clic en el cuadradito azul de una celda con fórmula?**
a) Borra la fórmula
b) Copia la fórmula hacia abajo hasta la última fila con datos ✅
c) Cambia el formato a moneda
d) Ancla la referencia

**8. ¿Qué significa el signo $ en `$M$1`?**
a) Que la celda tiene formato de moneda
b) Que la referencia queda fija y no cambia al copiar la fórmula ✅
c) Que el valor está en dólares
d) Que la celda está protegida

**9. ¿Qué tecla agrega los signos $ automáticamente al escribir una fórmula?**
a) F2
b) F4 ✅
c) F5
d) Tab

**10. ¿Cómo se escribe una referencia al rango D2:D16 de la hoja BD_PRODUCTOS?**
a) `BD_PRODUCTOS-D2:D16`
b) `BD_PRODUCTOS!D2:D16` ✅
c) `D2:D16@BD_PRODUCTOS`
d) `(BD_PRODUCTOS)D2:D16`

**11. ¿Qué ventaja tiene usar el rango `D2:D` en lugar de `D2:D16`?**
a) Es más rápido de calcular
b) Incluye solos los productos que se agreguen más adelante ✅
c) Ignora los números
d) Evita tener que usar el signo $

**12. Escribiste `=E2*(1+M1)` en F2, la copiaste hacia abajo y solo la primera fila da bien. ¿Qué pasó?**
a) Los costos están mal cargados
b) La referencia al margen se corrió al copiar; había que anclarla como `$M$1` ✅
c) Falta aplicar formato de moneda
d) La fórmula necesita más paréntesis

**13. El precio promedio da más bajo de lo esperado y descubrís que un producto nuevo tiene precio 0 porque todavía no se definió. ¿Qué conviene hacer?**
a) Dejar el 0, porque PROMEDIO lo ignora
b) Dejar la celda vacía hasta tener el precio, porque PROMEDIO cuenta los ceros pero ignora las vacías ✅
c) Usar SUMA en lugar de PROMEDIO
d) Poner un precio inventado

**14. El margen del negocio pasa del 30% al 35% para todos los productos. Con la planilla de la clase, ¿qué hay que hacer?**
a) Reescribir la fórmula de cada producto
b) Cambiar solo el valor de la celda de control M1 ✅
c) Crear una columna nueva
d) Borrar los precios y cargarlos de nuevo

**15. Un compañero escribe `=D2xF2` para calcular el valor del stock y la planilla marca un error. ¿Qué le decís?**
a) Que use paréntesis
b) Que la multiplicación se escribe con asterisco: `=D2*F2` ✅
c) Que la columna está mal formateada
d) Que tiene que usar la función SUMA

---

## 🏠 TAREA — "Precios de promoción y en cuotas"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** sumar indicadores al reporte y crear una hoja de promociones que calcule precios con descuento y en cuotas, practicando las referencias absolutas y entre hojas.
**Tiempo estimado:** 40 minutos.

### Dos indicadores más
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **REPORTE**.
2. En **A8** escribí `Precio más bajo ($)` y en **B8** escribí `=MIN(BD_PRODUCTOS!F2:F)`. Dale formato **Moneda**. Resultado: **$ 780,00**.
3. En **A9** escribí `Productos con stock alto (>=15)` y en **B9** escribí `=CONTAR.SI(BD_PRODUCTOS!D2:D;">=15")`. Resultado: **4**.
4. Aplicá **Todos los bordes** a **A2:B9**.

### La hoja de promociones
5. Agregá una hoja nueva con el botón **+**, llamala `PROMOCIONES` y ubicala antes de **REPORTE**.
6. En **A1:D1** escribí los encabezados: `PRODUCTO`, `PRECIO_LISTA`, `PRECIO_PROMO`, `VALOR_CUOTA`. Copiales el formato de encabezado con el rodillo.
7. Armá las celdas de control: en **F1** escribí `DESCUENTO` y en **G1**, `10%`. En **F2** escribí `RECARGO 3 CUOTAS` y en **G2**, `15%`. Pintalas de **amarillo claro**.
8. Hacé clic en **A2** y escribí `=BD_PRODUCTOS!B2`. Presioná **Enter**: aparece **Arroz Largo Fino 1 KG**. No copiaste el nombre: lo **vinculaste**, así que si cambia en el inventario, cambia acá.
9. En **B2** escribí `=BD_PRODUCTOS!F2`. Aparece el precio de lista: **$ 780,00**.
10. En **C2** escribí `=B2*(1-$G$1)`. Usá **F4** para anclar G1. Resultado: **$ 702,00**.
11. En **D2** escribí `=B2*(1+$G$2)/3`. Usá **F4** para anclar G2. Es el valor de cada una de las tres cuotas con recargo: **$ 299,00**.
12. Seleccioná **A2:D2** y arrastrá el cuadradito azul hasta la fila **16**.
13. Dale formato **Moneda** a **B2:D16** y ensanchá las columnas.
14. Comprobá la fila de la Yerba Mate (fila 9): lista **$ 22.100,00**, promoción **$ 19.890,00** y cuota **$ 8.471,67**.
15. Probá las perillas: cambiá **G1** a `15%` y mirá cómo cambian todos los precios de promoción. Volvé a dejar `10%`.
16. Asigná un nombre a la versión: **Archivo** → **Historial de versiones** → **Asignar un nombre a la versión actual** → `Clase 4 terminada`.

✅ **Resultado:** el reporte tiene ocho indicadores y el negocio tiene una hoja de **PROMOCIONES** con precios de descuento y en cuotas que se recalculan solos si cambia el inventario, el descuento o el recargo.
