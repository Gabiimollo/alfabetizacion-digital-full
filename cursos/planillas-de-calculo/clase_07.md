# Clase 07 — Gráficos y Tablero de Control
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 3: Visualización y examen final

---

## 📘 TEORÍA

### 1. Por qué graficar
Un **gráfico** representa datos numéricos de forma visual y muestra de un vistazo **diferencias, proporciones y tendencias** que en una tabla cuestan ver.

> 🗺️ **Es la diferencia entre una lista de calles y un mapa.** En la tabla de ventas por producto cuesta notar que la Yerba Mate vende casi tres veces más que el segundo; en un gráfico de barras, no se puede pasar por alto.

> 📏 **Regla de la pregunta:** antes de hacer un gráfico, preguntate **qué querés que se vea**. Un gráfico que no responde una pregunta concreta es decoración.

---

### 2. Qué gráfico elegir
| Tipo | Para qué se usa | En el almacén |
|---|---|---|
| **Columnas** | **Comparar** pocos grupos | Ventas por categoría |
| **Barras** (horizontales) | **Comparar** muchos elementos o nombres largos: rankings | Ranking de productos |
| **Líneas** | Ver la **evolución en el tiempo** | Caja día por día |
| **Circular** (torta) | Ver la **proporción** de cada parte en el total | Stock por categoría |

> 🎯 **Elegir el gráfico es elegir la herramienta.** Para un clavo, martillo; para un tornillo, destornillador. Con el gráfico equivocado los datos están, pero el mensaje no llega.

> ⚠️ **Situación problemática: "Hice una torta con los 15 productos y no se entiende nada."** La torta funciona con **cinco o seis porciones** como máximo. Para muchos elementos, **barras** ordenadas de mayor a menor.

> ⚠️ **Situación problemática: "Usé líneas para comparar categorías y parece que bajan de una a otra."** La línea une puntos y sugiere un recorrido, pero entre "Almacén" y "Bebidas" no hay camino: son grupos separados.

---

### 3. Crear y editar un gráfico
1. Seleccionar los datos **con sus encabezados**.
2. **Insertar → Gráfico**.
3. Se abre a la derecha el **Editor de gráficos**, con dos pestañas:
   - **Configurar:** el **tipo de gráfico**, el intervalo de datos, el eje X y las series.
   - **Personalizar:** estilo, títulos, colores, leyenda, etiquetas de datos y ejes.

Para volver al editor: **doble clic** sobre el gráfico. Se mueve arrastrándolo desde el centro y se agranda desde los cuadraditos de los bordes.

> 💡 **Consejo: columnas separadas.** Para graficar los nombres de una columna y los importes de otra que no está al lado, se selecciona la primera, se mantiene **Ctrl** y se selecciona la segunda.

#### Las partes de un gráfico
| Parte | Qué es |
|---|---|
| **Título** | El nombre del gráfico |
| **Serie** | Cada conjunto de datos graficado |
| **Leyenda** | A qué serie corresponde cada color; con una sola serie, se puede quitar |
| **Etiquetas de datos** | El valor exacto escrito sobre cada barra o porción |
| **Ejes** | Las escalas horizontal y vertical; el de importes, con formato de moneda |

> 📏 **Regla del título que responde:** "Ventas de abril por categoría ($)" dice qué se mide y en qué unidad. "Gráfico 1" no dice nada.

Un gráfico está **vinculado a sus datos**: si cambia un número, se redibuja solo.

> 🌡️ **Es un termómetro, no una foto.** Como los resúmenes de REPORTE se calculan desde el registro, cargar una venta mueve el termómetro: se actualizan las tablas **y** los gráficos.

---

### 4. Imágenes y dibujos
| Herramienta | Dónde está | Para qué sirve |
|---|---|---|
| **Imagen sobre las celdas** | **Insertar → Imagen** | Un logo que flota sobre la hoja |
| **Imagen en la celda** | **Insertar → Imagen** | Una foto dentro de una celda, como un dato |
| **Dibujo** | **Insertar → Dibujo** | Flechas, recuadros y cuadros de texto; al terminar, **Guardar y cerrar** |

> 📏 **Regla de la señal:** los dibujos son para **señalar**, no para decorar. Una flecha con "REVISAR URGENTE" junto al indicador de alertas guía la mirada adonde tiene que ir.

---

### 5. El tablero de control
Un **tablero de control** (*dashboard*) reúne en una sola pantalla los números y gráficos más importantes del negocio.

> 🚗 **Es el tablero de un auto:** el conductor no abre el capot para saber la velocidad.

Un buen tablero sigue cinco principios:
1. **Lo más importante arriba a la izquierda**, donde empieza la lectura.
2. **Pocos gráficos**: tres o cuatro que respondan las preguntas clave.
3. **Colores con significado**: el rojo, solo para lo que requiere acción.
4. **Títulos que responden.**
5. **Se actualiza solo**: ningún número se escribe a mano.

---

### 6. Proteger el sistema
Una fórmula borrada por error puede dejar sin funcionar todo el tablero. **Datos → Proteger hojas e intervalos** pone candado a lo que no se debe tocar: un **intervalo** (las columnas calculadas D, E y G del registro), una **hoja** entera o una hoja **excepto determinadas celdas** (REPORTE, menos la celda de la fecha a consultar).

En **Establecer permisos** se elige el nivel del candado:
- **Mostrar una advertencia:** aparece un aviso, pero se puede seguir.
- **Restringir quién puede editar:** solo las personas elegidas, por ejemplo **Solo tú**.

> 🔒 **Es el vidrio de la caja de herramientas de emergencia:** para usarla hay que romperlo a propósito, nadie la toca por accidente. Se protegen **las fórmulas**, no los datos de entrada, porque el vendedor tiene que poder cargar ventas.

> ⚠️ **Situación problemática: "Protegí la hoja y yo igual puedo editarla."** La persona propietaria del archivo **siempre** puede editar: la protección actúa sobre las personas con quienes se comparte. Para probarla en tu archivo, usá **Mostrar una advertencia**.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Gráfico** | Datos vistos de un golpe | 🗺️ El mapa en lugar de la lista de calles |
| **Columnas y barras** | Comparar grupos; barras para rankings | 🎯 Elegir la herramienta |
| **Líneas** | Evolución en el tiempo | ⚠️ Nunca para comparar grupos |
| **Circular** | Proporción del total | ⚠️ Cinco o seis porciones como máximo |
| **Editor de gráficos** | Configurar y Personalizar | Doble clic para volver a abrirlo |
| **Columnas separadas** | Seleccionar con **Ctrl** | 💡 Nombres e importes de lugares distintos |
| **Título** | Dice qué se mide y en qué unidad | 📏 El título que responde |
| **Gráfico vivo** | Se redibuja al cambiar los datos | 🌡️ Un termómetro, no una foto |
| **Dibujos** | Flechas y recuadros | 📏 Para señalar, no para decorar |
| **Tablero de control** | Lo clave en una sola pantalla | 🚗 El tablero del auto |
| **Proteger** | Candado a fórmulas y hojas | 🔒 El vidrio de emergencia |

---

## 🛠️ PRÁCTICA — "El tablero del almacén"
**Objetivo:** convertir los resúmenes de REPORTE en un tablero visual, agregarle identidad y señales de alerta, proteger el sistema y exportar el tablero a PDF.
**Duración estimada:** 70 minutos.

### Parte A — La torta del stock (12')
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **REPORTE**.
2. Seleccioná la tabla **Stock por Categoría**, desde **A11** hasta **B15**, encabezados incluidos.
3. Hacé clic en **Insertar** → **Gráfico**. Aparece un gráfico y, a la derecha, el **Editor de gráficos**.
4. En la pestaña **Configurar**, abrí **Tipo de gráfico** y elegí **Gráfico circular**.
5. Pasá a la pestaña **Personalizar** y abrí **Títulos de gráficos y ejes**.
6. En el campo **Texto del título**, escribí `Stock por categoría (unidades)`.
7. Abrí la sección **Gráfico circular** y, en **Etiqueta de la porción**, elegí **Porcentaje**.
8. Comprobá las porciones: **Limpieza 46,1%**, **Almacén 42,2%**, **Lácteos 9,1%** y **Bebidas 2,6%**.
9. Cerrá el editor con la **X** y arrastrá el gráfico hacia la derecha de las tablas, debajo de la fila 20, donde no tape ningún dato.

### Parte B — Las columnas de ventas por categoría (12')
10. Seleccioná **A20:A24** (los nombres de las categorías).
11. Mantené presionada **Ctrl** y seleccioná **C20:C24** (los totales en pesos). Quedan seleccionados los dos rangos separados.
12. Hacé clic en **Insertar** → **Gráfico** y, en **Tipo de gráfico**, elegí **Gráfico de columnas**.
13. En **Personalizar** → **Títulos de gráficos y ejes**, escribí el título `Ventas de abril por categoría ($)`.
14. Abrí la sección **Serie** y marcá la casilla **Etiquetas de datos**. Cada columna muestra su importe.
15. Abrí la sección **Leyenda** y, en **Posición**, elegí **Ninguna**: con una sola serie no hace falta.
16. Comprobá que la columna más alta sea **Almacén**, con **$ 855.530**.
17. Ubicá el gráfico al lado de la torta.

### Parte C — El ranking de productos (8')
18. Seleccioná **H2:H17** (los productos), mantené **Ctrl** y seleccioná **J2:J17** (los totales).
19. Hacé clic en **Insertar** → **Gráfico** y elegí **Gráfico de barras**.
20. Poné el título `Ranking de productos — abril ($)`.
21. Como en la Clase 6 ordenaste la tabla de mayor a menor, la barra de arriba es la **Yerba Mate 1 KG**. Observá cuánto más larga es que el resto.
22. Ubicá el gráfico debajo de los anteriores y agrandalo hacia abajo hasta que se lean todos los nombres.

### Parte D — La caja de la primera semana (12')
23. Hacé clic en **L1** y escribí `Caja primera semana`. En **L2** escribí `Fecha` y en **M2**, `Total`.
24. En **L3** escribí `1/4/2026` y en **L4** escribí `2/4/2026`.
25. Seleccioná **L3:L4** y arrastrá el cuadradito azul hasta **L9**. La planilla continúa la serie sola hasta el `7/4/2026`.
26. En **M3** escribí `=SUMAR.SI(REGISTRO_VENTAS!A:A;L3;REGISTRO_VENTAS!E:E)` y copiala hasta **M9**.
27. Dale formato **Moneda** a **M3:M9**.
28. Seleccioná **L2:M9**, hacé clic en **Insertar** → **Gráfico** y elegí **Gráfico de líneas**.
29. Poné el título `Caja diaria: primera semana de abril ($)`.
30. Observá la forma de la línea: dos picos, el **1 de abril** con **$ 205.878,40** y el **4 de abril** con **$ 188.357,00**, y el punto más bajo el **5 de abril**, con **$ 14.820,00**. Anotá qué día de la semana fue cada uno: ____________________

### Parte E — Identidad y señales de alerta (12')
31. Hacé clic en **Insertar** → **Imagen** → **Insertar imagen sobre las celdas**.
32. Elegí una imagen para usar como logo del almacén: subí una de tu computadora con **Subir** o buscá una en **Google Imágenes**. Hacé clic en **Insertar**.
33. Achicá la imagen arrastrando una esquina y ubicala en la esquina superior derecha del tablero.
34. Ahora la alerta: hacé clic en **B7** (Alertas de Stock) → **Formato** → **Formato condicional**.
35. Elegí la regla **Mayor que**, escribí `0`, elegí relleno **rojo claro** y texto **rojo oscuro**, y hacé clic en **Listo**. Como hay **5** alertas, la celda se pinta de rojo.
36. Hacé clic en **Insertar** → **Dibujo**. Se abre el editor de dibujos.
37. Hacé clic en el ícono de **Forma** → **Flechas** y elegí una flecha. Dibujala arrastrando el mouse.
38. Hacé clic en el ícono de **Cuadro de texto**, dibujá un recuadro y escribí `REVISAR URGENTE`.
39. Hacé clic en **Guardar y cerrar**.
40. Arrastrá el dibujo hasta que la flecha apunte a la celda **B7**.

### Parte F — Proteger el sistema (8')
41. Hacé clic en **Datos** → **Proteger hojas e intervalos**. Se abre un panel a la derecha.
42. Hacé clic en **Añadir una hoja o un intervalo** y elegí la pestaña **Hoja**.
43. En el desplegable, elegí **REPORTE**.
44. Marcá **Excepto determinadas celdas** y escribí `E2`, la celda de la fecha a consultar.
45. Hacé clic en **Establecer permisos**, elegí **Mostrar una advertencia al editar este intervalo** y hacé clic en **Listo**.
46. Repetí el procedimiento para las columnas calculadas del registro: **Añadir una hoja o un intervalo** → pestaña **Intervalo** → escribí `REGISTRO_VENTAS!D2:E100` → **Establecer permisos** → **Mostrar una advertencia** → **Listo**.
47. Probá la protección: en **REGISTRO_VENTAS**, hacé clic en **D5** y escribí `1000`. Aparece la advertencia. Hacé clic en **Cancelar**: la fórmula queda intacta.
48. En **REPORTE**, cambiá la fecha de **E2** por `12/4/2026`. Esa celda sí se puede editar sin aviso. El total cobrado pasa a **$ 137.930,00**.

### Parte G — Exportar el tablero (6')
49. Con la hoja **REPORTE** abierta, hacé clic en **Archivo** → **Descargar** → **Documento PDF**.
50. En **Exportar**, elegí **Hoja actual**. En **Orientación de página**, elegí **Horizontal**. En **Escala**, elegí **Ajustar a la página**.
51. Revisá la vista previa: tienen que verse las tablas y los gráficos completos.
52. Hacé clic en **Exportar** y abrí el PDF descargado.

✅ **Resultado:** la hoja REPORTE es un **tablero de control** completo: indicadores generales, cuatro gráficos que responden cuatro preguntas del negocio, un logo, una alerta roja con su flecha de "REVISAR URGENTE" y un buscador de caja. Las fórmulas están protegidas y el tablero se exporta a PDF en un minuto. El sistema **Gestión de Negocio** está terminado.

---

## ❓ QUIZ

**1. ¿Qué tipo de gráfico conviene para comparar las ventas de cuatro categorías?**
a) Líneas
b) Columnas ✅
c) Circular con quince porciones
d) Ninguno, alcanza con la tabla

**2. ¿Para qué sirve un gráfico de líneas?**
a) Para mostrar proporciones de un total
b) Para ver la evolución de un valor en el tiempo ✅
c) Para comparar nombres largos
d) Para mostrar un solo número

**3. ¿Cuándo conviene un gráfico circular?**
a) Para mostrar la proporción de cada parte en un total, con pocas porciones ✅
b) Para mostrar quince productos
c) Para ver la evolución de las ventas
d) Siempre

**4. ¿Cuál es el mejor título para un gráfico de ventas por categoría?**
a) Gráfico 1
b) Datos
c) Ventas de abril por categoría ($) ✅
d) Columnas

**5. ¿Dónde se elige el tipo de gráfico en Google Sheets?**
a) En la pestaña Personalizar del editor
b) En la pestaña Configurar del Editor de gráficos ✅
c) En Archivo → Configuración
d) En Datos → Validación

**6. ¿Cómo se seleccionan dos columnas separadas para un mismo gráfico?**
a) Con Shift
b) Seleccionando la primera, manteniendo Ctrl y seleccionando la segunda ✅
c) Con doble clic
d) No se puede

**7. ¿Qué pasa con un gráfico si cambian los datos de su tabla?**
a) Queda igual hasta que se lo vuelve a crear
b) Se actualiza solo ✅
c) Se borra
d) Muestra un error

**8. ¿Qué son las etiquetas de datos?**
a) El nombre de la hoja
b) Los valores exactos escritos sobre cada barra o porción ✅
c) Los colores de la leyenda
d) Las líneas de la cuadrícula

**9. ¿Qué es un tablero de control?**
a) Una hoja que reúne en una pantalla los indicadores y gráficos clave del negocio ✅
b) La barra de herramientas de la planilla
c) Un tipo de gráfico circular
d) El menú de configuración

**10. ¿Para qué sirve proteger un intervalo?**
a) Para ocultarlo
b) Para evitar que se modifique por accidente, por ejemplo una columna de fórmulas ✅
c) Para cambiarle el formato
d) Para enviarlo por correo

**11. ¿Qué hay que proteger en una planilla de gestión?**
a) Los datos de entrada, para que nadie cargue ventas
b) Las fórmulas y los cálculos, dejando libres las celdas donde se cargan datos ✅
c) Todo el archivo, incluidas las celdas de carga
d) Nada

**12. Hiciste un gráfico circular con las ventas de los 15 productos y las porciones no se distinguen. ¿Qué conviene?**
a) Agrandar la torta
b) Cambiarlo por un gráfico de barras ordenado de mayor a menor ✅
c) Cambiar los colores
d) Quitar la leyenda

**13. Protegiste la hoja REPORTE y comprobás que vos la podés editar igual. ¿Qué pasa?**
a) La protección no funcionó
b) Es lo esperado: la persona propietaria siempre puede editar; la protección actúa sobre los demás editores ✅
c) Hay que proteger dos veces
d) Hay que cerrar sesión

**14. Un socio te pide ver el tablero en el celular sin tocar nada. ¿Cuál de estas opciones es adecuada?**
a) Compartir el archivo como Editor
b) Exportar REPORTE a PDF o compartir el archivo como Lector ✅
c) Pasarle tu contraseña
d) Copiarle los números en un mensaje cada día

**15. Usaste un gráfico de líneas para comparar las ventas de Almacén, Bebidas, Lácteos y Limpieza, y alguien interpreta que "las ventas bajaron de Almacén a Bebidas". ¿Cuál es el problema?**
a) El título está mal escrito
b) Las líneas sugieren una evolución en el tiempo; para comparar categorías corresponde un gráfico de columnas ✅
c) Faltan las etiquetas de datos
d) Los datos están mal cargados

---

## 🏠 TAREA — "El cierre de mes"
**Para hacer en casa.**
**Objetivo:** graficar el análisis de medios de pago, sacar una conclusión para el negocio y cerrar abril congelando sus precios, para que el sistema quede listo para cargar mayo.
**Tiempo estimado:** 40 minutos.

> 💡 **Consejo:** si no hiciste la tarea de la Clase 6, hacé solo las partes del cierre de mes y de la protección.

### Un gráfico y una conclusión
1. Abrí **Gestión de Negocio** y hacé clic en la pestaña **ANALISIS**.
2. Seleccioná **A2:A11**, mantené **Ctrl** y seleccioná **E2:E11**.
3. Hacé clic en **Insertar** → **Gráfico** y elegí **Gráfico de barras**.
4. Poné el título `Comisiones pagadas por medio de pago - abril ($)` y activá las **etiquetas de datos** en **Personalizar** → **Serie**.
5. En **A15** escribí `Conclusión:` y, en **B15**, una recomendación para el negocio en una oración. Por ejemplo, qué medio de pago convendría promover y cuál conviene evitar, según lo que muestra el gráfico.

### El cierre de abril
6. Pasá a **REGISTRO_VENTAS** y seleccioná **D2:D78**, los precios de todas las ventas de abril.
7. Presioná **Ctrl + C** y, sin cambiar la selección, **Ctrl + Shift + V**. Como la columna está protegida, aparece la advertencia: hacé clic en **Aceptar**. Los precios de abril quedan congelados.
8. Hacé clic en **D2**: la barra de fórmulas muestra `7121,4`, un valor fijo. Hacé clic en **D79**: sigue teniendo la fórmula, lista para mayo.
9. Probá el cierre: en **BD_PRODUCTOS**, cambiá el margen de **M1** a `40%`.
10. Pasá a **REPORTE**: el **Valor de Inventario** sube, porque el stock se valúa con los precios nuevos, pero el total de **Venta por Categoría** (**C25**) sigue siendo **$ 1.820.353,60**. El mes cerrado ya no cambia.
11. Volvé a dejar **M1** en `30%`.

### Proteger las hojas nuevas
12. Hacé clic en **Datos** → **Proteger hojas e intervalos** → **Añadir una hoja o un intervalo** → pestaña **Hoja** → elegí **CONSULTA**.
13. Marcá **Excepto determinadas celdas**, escribí `B3` → **Establecer permisos** → **Mostrar una advertencia al editar este intervalo** → **Listo**.
14. Repetí la protección para **PROMOCIONES**, dejando libres las celdas de control `G1:G2`.
15. Asigná un nombre a la versión: `Abril cerrado`.

✅ **Resultado:** el sistema tiene **ocho hojas**: las cuatro del proyecto, más PROVEEDORES, PROMOCIONES, CONSULTA y ANALISIS. Abril quedó cerrado con sus precios congelados, y el registro está listo para empezar a cargar las ventas de mayo.
