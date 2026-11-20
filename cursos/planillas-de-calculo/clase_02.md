# Clase 02 — Formato y Estilo de Celdas
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 1: La planilla y su formato

---

## 📘 TEORÍA

### 1. Para qué sirve el formato
Una lista de números sin formato no se entiende: no se sabe qué es un precio, qué es una cantidad y qué es una fecha. El **formato** permite **jerarquizar y leer** una tabla de un vistazo, y en un comercio evita que alguien lea `1500` sin saber si son pesos, unidades o una fecha.

> 👔 **Es la ropa del dato.** Una persona es la misma con traje o con ropa de entrecasa. El número `0,5` vestido de porcentaje se ve `50%` y vestido de moneda, `$ 0,50`, pero sigue siendo medio: **el formato cambia cómo se ve el dato, nunca el dato**, y las cuentas usan siempre el valor real.

---

### 2. Formatos de número
Se aplican desde **Formato → Número** o con los botones de la barra de herramientas: **$** (moneda), **%** (porcentaje), **.0←** y **.00→** (quitar o agregar decimales) y **123** (la lista completa).

| Formato | El valor `1500` se ve… | Para qué se usa |
|---|---|---|
| **Número** | `1.500,00` | Cantidades |
| **Moneda** | `$ 1.500,00` | Precios, costos, totales |
| **Porcentaje** | `150000,00%` | Márgenes, comisiones, impuestos |
| **Fecha** | `8/2/1904` | Fechas de ingreso o de venta |

Los dos últimos resultados son absurdos a propósito: el formato tiene que **coincidir con el tipo de dato**.

> ⚠️ **Situación problemática: "Le puse formato de porcentaje y el 30 se convirtió en 3000%."** Para la planilla, el 30% es `0,3`. Si la celda ya tenía un `30`, el porcentaje lo muestra como `3000%`. Hay que escribir `30%` con el signo, o `0,3`.

> 💡 **Consejo: dar formato antes de cargar.** Haciendo clic en la letra de una columna vacía y aplicándole el formato de moneda, todo lo que se cargue después aparece con el signo y los decimales.

---

### 3. Alineación, ajuste de texto y celdas combinadas
La **alineación** ubica el contenido dentro de la celda, en sentido horizontal y vertical. En los datos se respeta la alineación automática, para que los números queden encolumnados; el centrado se reserva para los **encabezados**.

El botón **Ajuste de texto** decide qué pasa con un texto más largo que la celda: **Desbordar** (invade las celdas vacías de al lado), **Ajustar** (ocupa varias líneas en la misma celda) o **Recortar** (se corta en el borde). En la fila de títulos conviene **Ajustar**: un encabezado como `PRECIO_C/IVA` ocupa dos líneas en lugar de ensanchar toda la columna.

**Formato → Combinar celdas** une varias celdas en una, para un título que abarca varias columnas.

> ⚠️ **Situación problemática: "Combiné celdas dentro de la tabla y ahora no puedo ordenar."** Una celda combinada rompe la regla de un dato por celda, y la planilla no puede ordenar ni filtrar esa zona. Se soluciona con **Formato → Combinar celdas → Separar**.

---

### 4. Fuente, relleno y bordes
- **Fuente:** tipo, tamaño, color y estilo de la letra. La negrita, para encabezados y totales.
- **Relleno:** el color de fondo (el balde de pintura).
- **Bordes:** las líneas alrededor de las celdas.
- **Copiar formato** (el rodillo): copia el aspecto de una celda a otra. Con **doble clic** queda activo para varias celdas, hasta presionar **Esc**.
- **Borrar formato** (**Ctrl + \\**): devuelve las celdas a su aspecto original sin tocar los datos.

> 🏪 **Es la vidriera del negocio:** con diez colores, nada se destaca. Funciona con **tres**: uno oscuro para los encabezados, uno suave para lo destacado y el blanco para los datos.

> 💡 **Consejo:** la cuadrícula gris de la pantalla **no se imprime**. Si la tabla va a salir en papel, necesita **bordes**.

---

### 5. Formato condicional
Aplica un formato **solo si la celda cumple una condición**, y lo quita solo cuando deja de cumplirla. Se crea en **Formato → Formato condicional**, con tres decisiones:

| Decisión | Ejemplo |
|---|---|
| **Aplicar al intervalo:** qué celdas vigila | `D2:D16` |
| **Reglas de formato:** la condición | *Menor que* `6` |
| **Estilo de formato:** cómo marca | Relleno rojo claro, texto rojo oscuro |

> 🚦 **Es el testigo de nafta del auto:** nadie lo prende, se enciende solo. Con la regla *stock menor que 6*, el dueño abre la planilla a la mañana y ve en segundos qué tiene que reponer, sin leer fila por fila.

> ⚠️ **Situación problemática: "Se pintó de rojo el título de la columna."** El intervalo incluye el encabezado. Tiene que empezar en la **fila 2**. Y si después se agregan productos al final, hay que **ampliar el intervalo** de la regla, porque vigila exactamente las celdas indicadas.

---

### 6. Tablas largas: colores alternos e inmovilizar
- **Formato → Colores alternos** pinta las filas intercaladas con dos tonos suaves.
- **Ver → Inmovilizar → 1 fila** deja fijos los encabezados mientras se baja por la tabla.

> 📌 **Es el cartel de la góndola**, que sigue arriba por más que recorras el pasillo. Sin él, al llegar al producto 40 ya no sabés si esa columna era el costo o el precio.

> 📏 **Regla de la ergonomía visual:** en una tabla larga, el ojo se pierde de renglón al recorrer una fila hasta la derecha. Las filas alternadas no son un adorno: reducen los errores de lectura.

---

### 7. Imprimir y exportar a PDF
**Archivo → Imprimir** (**Ctrl + P**) y **Archivo → Descargar → Documento PDF** abren la misma configuración, con vista previa:

| Opción | Recomendación |
|---|---|
| **Qué exportar** | Hoja actual, todo el libro o solo las celdas seleccionadas |
| **Tamaño del papel** | A4 |
| **Orientación** | Horizontal para tablas anchas |
| **Escala** | **Ajustar al ancho**, para que no se corten columnas |
| **Encabezados y pies de página** | Números de página y **repetir filas inmovilizadas** |

> ⚠️ **Situación problemática: "La última columna salió sola en otra hoja."** La tabla es más ancha que el papel y la escala quedó en el tamaño normal. La vista previa lo muestra antes de imprimir: por eso conviene mirarla siempre.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Formato** | Cambia cómo se ve el dato, no el dato | 👔 La ropa del dato |
| **Moneda y porcentaje** | `$ 1.500,00` · `30%` | ⚠️ Un 30 con formato % es 3000% |
| **Formato previo** | Aplicarlo a la columna vacía | 💡 Lo que se cargue ya sale con formato |
| **Ajustar texto** | El texto ocupa varias líneas | Ideal para encabezados |
| **Combinar celdas** | Unir celdas para un título | ⚠️ Nunca dentro de los datos |
| **Fuente, relleno, bordes** | Letra, fondo y líneas | 🏪 La vidriera de tres colores |
| **Copiar formato** | El rodillo | Doble clic para usarlo varias veces |
| **Formato condicional** | Formato automático según una condición | 🚦 El testigo de nafta |
| **Colores alternos** | Filas intercaladas | 📏 Menos errores de lectura |
| **Inmovilizar** | Títulos fijos | 📌 El cartel de la góndola |
| **PDF** | A4, horizontal, ajustar al ancho | Revisar siempre la vista previa |

---

## 🛠️ PRÁCTICA — "La vidriera del negocio"
**Objetivo:** dar formato profesional a las hojas del proyecto, crear la alerta automática de stock bajo y exportar la lista de productos a PDF.
**Duración estimada:** 60 minutos.

### Parte A — Formato de los encabezados (8')
1. Abrí el libro **Gestión de Negocio** desde `sheets.google.com` y hacé clic en la pestaña **BD_PRODUCTOS**.
2. Hacé clic en el número **1** a la izquierda para seleccionar toda la fila de encabezados.
3. Hacé clic en el botón **B** de la barra de herramientas para aplicar **negrita**.
4. Hacé clic en el ícono del **balde de pintura** (Color de relleno) y elegí un **violeta oscuro**.
5. Hacé clic en el ícono de la **A** subrayada (Color del texto) y elegí **blanco**.
6. Hacé clic en el ícono de **Alinear** y elegí **Centro**.
7. Hacé clic en el ícono de **Ajuste de texto** y elegí **Ajustar**. Los títulos largos ahora ocupan dos líneas.

### Parte B — Formatos de número (12')
8. Hacé clic en la letra **D** para seleccionar la columna STOCK.
9. Hacé clic en **Formato** → **Número** → **Número**. Los valores aparecen con dos decimales: `10,00`.
10. Hacé clic **dos veces** en el botón **Reducir decimales** (**.0←**) hasta que se vean sin decimales: `10`.
11. Hacé clic en la letra **E** y, manteniendo presionado **Shift**, hacé clic en la letra **G**. Quedan seleccionadas las columnas E, F y G.
12. Hacé clic en **Formato** → **Número** → **Moneda**. Los costos de la columna E aparecen como `$ 600,00`. Las columnas F y G todavía están vacías, pero ya quedaron preparadas.
13. Hacé clic en la letra **H** (FECHA_INGRESO) → **Formato** → **Número** → **Fecha**.
14. Seleccioná las columnas **I** y **J** (clic en I, Shift + clic en J) → **Formato** → **Número** → **Moneda**.
15. Comprobá la **regla de oro**: hacé clic en **E9** (Yerba Mate). La celda muestra `$ 17.000,00`, pero la **barra de fórmulas** muestra `17000`. El valor no cambió.
16. Hacé doble clic en el borde de las columnas que muestren `#####` para ensancharlas.

### Parte C — Alineación, bordes y lectura (10')
17. Hacé clic en el número **1** para seleccionar la fila de encabezados, abrí el ícono de **Alineación vertical** y elegí **Medio**. Los títulos de una línea quedan a la misma altura que los de dos.
18. Hacé clic en algunos datos de la tabla y observá su alineación automática: los textos a la izquierda y los números a la derecha. **No la cambies**: así los importes quedan encolumnados y se comparan de un vistazo.
19. Seleccioná toda la tabla, desde **A1** hasta **J16**.
20. Hacé clic en el ícono de **Bordes** → **Todos los bordes**.
21. Con la tabla todavía seleccionada, hacé clic en **Formato** → **Colores alternos**.
22. En el panel de la derecha, verificá que esté marcada la casilla **Encabezado**, elegí un estilo de los **Estilos predeterminados** y hacé clic en **Listo**.
23. Observá que la fila de títulos mantiene el violeta que le diste a mano: el relleno manual tiene prioridad sobre los colores alternos.
24. Hacé clic en **Ver** → **Inmovilizar** → **1 fila**.
25. Bajá con la rueda del mouse: la fila de títulos queda fija arriba.

### Parte D — La alerta automática de stock (12')
26. Seleccioná el rango **D2:D16**, solo los números del stock, sin el título.
27. Hacé clic en **Formato** → **Formato condicional**. Se abre un panel a la derecha.
28. Verificá que en **Aplicar al intervalo** diga `D2:D16`.
29. En **Reglas de formato**, abrí el desplegable **Dar formato a las celdas si…** y elegí **Menor que**.
30. En el campo de valor, escribí `6`.
31. En **Estilo de formato**, hacé clic en el ícono del **balde** y elegí un **rojo claro**; después, en el ícono de la **A**, elegí un **rojo oscuro**.
32. Hacé clic en **Listo**. Se pintan de rojo **5 productos**: Fideos Tirabuzón, Leche Entera, Manteca, Yogur Bebible y Agua Mineral.
33. Probá la alerta: hacé clic en **D10** (Galletitas de Agua, stock 6) y escribí `2`. Se pinta de rojo sola.
34. Presioná **Ctrl + Z** para devolverle su valor original. El rojo desaparece solo.

### Parte E — El resto de las hojas (10')
35. Volvé a hacer clic en el número **1** de **BD_PRODUCTOS** para seleccionar la fila de encabezados.
36. Hacé **doble clic** en el ícono **Copiar formato** (el rodillo de pintura). Con doble clic, el rodillo queda activo para varios usos.
37. Pasá a la hoja **REGISTRO_VENTAS** y hacé clic en el número **1**. Los encabezados quedan iguales a los de BD_PRODUCTOS.
38. Pasá a la hoja **MEDIOS_PAGO** y hacé clic en el número **1**.
39. Presioná **Esc** para soltar el rodillo.
40. En **MEDIOS_PAGO**, seleccioná la columna **C** → **Formato** → **Número** → **Porcentaje**. Comprobá que **C7** muestre `8,22%`.
41. En **REGISTRO_VENTAS**, preparala para los datos que vendrán: columna **A** → **Fecha**; columnas **D** y **E** → **Moneda**.
42. Inmovilizá la fila 1 en **REGISTRO_VENTAS** y en **MEDIOS_PAGO** con **Ver** → **Inmovilizar** → **1 fila**.
43. Pasá a **REPORTE**, hacé clic en **A1**, aplicale **negrita** y tamaño de letra **18** desde el desplegable de tamaño de la barra de herramientas.

### Parte F — Exportar la lista a PDF (8')
44. Volvé a **BD_PRODUCTOS**.
45. Hacé clic en **Archivo** → **Descargar** → **Documento PDF**. Se abre la pantalla de configuración con la vista previa.
46. En **Exportar**, elegí **Hoja actual**.
47. En **Tamaño del papel**, elegí **A4**.
48. En **Orientación de página**, elegí **Horizontal**.
49. En **Escala**, elegí **Ajustar al ancho**. En la vista previa, las diez columnas entran en la hoja.
50. En **Encabezados y pies de página**, marcá **Números de página** y **Repetir filas inmovilizadas**.
51. Hacé clic en **Exportar**. El PDF se descarga en tu carpeta **Descargas**.
52. Abrí el PDF y comprobá que se vea la tabla completa, con bordes y la alerta roja.

✅ **Resultado:** las cuatro hojas tienen encabezados con el mismo estilo, cada columna tiene el formato que corresponde a su dato, la tabla de productos tiene bordes, filas alternadas, títulos fijos y una **alerta automática** que marca en rojo los **5 productos con menos de 6 unidades**. En la Clase 3 vamos a ordenar, filtrar y blindar estos datos contra errores de carga.

---

## ❓ QUIZ

**1. ¿Qué cambia al aplicar un formato a una celda?**
a) El valor que hay guardado en la celda
b) Solo la forma en que se ve el dato ✅
c) El resultado de las cuentas
d) El nombre de la hoja

**2. ¿Cómo se ve el valor `1500` con formato de moneda en la configuración Argentina?**
a) `1500%`
b) `$ 1.500,00` ✅
c) `1,500.00`
d) `15/00`

**3. ¿Qué valor hay que escribir para obtener un 21% en una celda con formato de porcentaje?**
a) `21` o `0,21`, da lo mismo
b) `21%` o `0,21` ✅
c) `2100`
d) `21 por ciento`

**4. ¿Dónde se encuentra el formato de número en Google Sheets?**
a) Archivo → Configuración
b) Formato → Número ✅
c) Datos → Validación
d) Ver → Inmovilizar

**5. ¿Para qué sirve la opción "Ajustar" del ajuste de texto?**
a) Para borrar el texto que no entra
b) Para que el texto largo ocupe varias líneas dentro de la misma celda ✅
c) Para combinar celdas
d) Para cambiar la fuente

**6. ¿Por qué no conviene combinar celdas dentro de una tabla de datos?**
a) Porque gasta más tinta
b) Porque rompe la regla de un dato por celda y después no se puede ordenar ni filtrar bien ✅
c) Porque cambia el valor de los números
d) Porque borra los encabezados

**7. ¿Qué es el formato condicional?**
a) Un formato que se aplica solo cuando la celda cumple una condición ✅
b) Un formato que se aplica a todas las hojas
c) Una forma de proteger la planilla
d) Un tipo de gráfico

**8. ¿Qué herramienta deja fijos los títulos al bajar por una tabla larga?**
a) Colores alternos
b) Ver → Inmovilizar → 1 fila ✅
c) Combinar celdas
d) Ajuste de texto

**9. ¿Para qué sirven los colores alternos en una tabla larga?**
a) Solo para decorar
b) Para reducir la fatiga visual y no perderse de renglón al leer ✅
c) Para ocultar filas
d) Para calcular totales

**10. ¿Qué hace la herramienta Copiar formato (el rodillo)?**
a) Copia el contenido de una celda
b) Copia el aspecto de una celda y lo aplica a otra ✅
c) Duplica la hoja
d) Descarga el archivo

**11. Le aplicaste formato de porcentaje a una celda que tenía `30` y ahora muestra `3000%`. ¿Qué pasó?**
a) Es un error del programa
b) El porcentaje toma el 30 como treinta enteros; para un 30% hay que escribir `30%` o `0,3` ✅
c) Falta ensanchar la columna
d) La configuración regional está mal

**12. Creaste la alerta de stock bajo y se pintó de rojo también el título de la columna. ¿Qué hay que corregir?**
a) La fuente del título
b) El intervalo de la regla, para que empiece en la fila 2 ✅
c) La configuración regional
d) El color de relleno de toda la hoja

**13. Imprimiste la lista de productos y la última columna salió sola en otra hoja. ¿Qué conviene ajustar?**
a) Borrar la última columna
b) Orientación horizontal y escala "Ajustar al ancho", revisando la vista previa ✅
c) Achicar la letra a tamaño 6
d) Imprimir dos veces

**14. Imprimiste la tabla y en el papel no se ven las líneas entre las celdas. ¿Por qué?**
a) Porque la impresora no tiene tinta
b) Porque la cuadrícula gris de la pantalla no se imprime; hay que aplicar bordes ✅
c) Porque la tabla tiene colores alternos
d) Porque la fila 1 está inmovilizada

**15. Sumaste cinco productos nuevos al final de la lista y la alerta roja no funciona con ellos. ¿Qué pasó?**
a) Los productos nuevos se cargaron como texto
b) La regla vigila solo el intervalo original; hay que ampliarlo hasta la nueva última fila ✅
c) El formato condicional se desactiva solo después de un tiempo
d) Hay que volver a crear la hoja

---

## 🏠 TAREA — "El semáforo completo"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** completar la alerta de stock con un segundo color, sumar una escala de colores a los costos y darle formato a la hoja de proveedores.
**Tiempo estimado:** 30 minutos.

1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **BD_PRODUCTOS**.
2. Seleccioná **D2:D16** y hacé clic en **Formato** → **Formato condicional**. En el panel aparece la regla roja que creaste en clase.
3. Hacé clic en **Añadir otra regla**.
4. En **Dar formato a las celdas si…**, elegí **Está entre**. Escribí `6` en el primer campo y `10` en el segundo.
5. En **Estilo de formato**, elegí un relleno **amarillo claro** y hacé clic en **Listo**.
6. Comprobá el semáforo: **5 productos en rojo** (menos de 6 unidades) y **5 en amarillo**, entre 6 y 10: Arroz, Queso Crema, Yerba Mate, Galletitas y Detergente. El resto queda sin color.
7. Ahora una escala de colores para los costos: seleccioná **E2:E16** → **Formato** → **Formato condicional** → **Añadir otra regla**.
8. Arriba del panel, hacé clic en la pestaña **Escala de colores**.
9. Elegí una de las escalas de **Vista previa** y hacé clic en **Listo**. Los costos más altos quedan con el color más intenso: la Yerba Mate se destaca sola.
10. Pasá a la hoja **PROVEEDORES**. Copiá el formato de los encabezados con el rodillo **Copiar formato** desde la fila 1 de **BD_PRODUCTOS**.
11. Aplicá **Todos los bordes** a **A1:E5**, **Colores alternos** a la tabla e inmovilizá la fila 1 con **Ver** → **Inmovilizar** → **1 fila**.
12. Pasá a **MEDIOS_PAGO** y exportala a PDF: **Archivo** → **Descargar** → **Documento PDF** → **Hoja actual**, orientación **Vertical** → **Exportar**.
13. Asigná un nombre a la versión: **Archivo** → **Historial de versiones** → **Asignar un nombre a la versión actual** → `Clase 2 terminada`.

✅ **Resultado:** el stock tiene un **semáforo de dos colores**, los costos tienen una escala que destaca los más caros, la hoja PROVEEDORES tiene el mismo estilo que el resto del libro y tenés el PDF de los medios de pago.
