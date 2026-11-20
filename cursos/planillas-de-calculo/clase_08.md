# Clase 08 — Examen Final Integrador
**Prof. Juan Gabriel Mollo** · Planillas de Cálculo I · Bloque 3: Visualización y examen final

---

## 📘 TEORÍA

### 1. Cómo es el examen
El examen final consiste en **construir desde cero el sistema de gestión de un comercio nuevo** y responder un quiz. No se trata de recordar definiciones, sino de demostrar que podés armar una planilla de cálculo que funcione.

| Aspecto | Detalle |
|---|---|
| **El caso** | **Librería El Cuaderno**, un comercio distinto al del curso, con sus propios datos |
| **Duración total** | **2 horas**: 20 minutos de quiz, 90 minutos de práctica y 10 minutos para entregar |
| **El quiz** | 20 preguntas de opción múltiple. Vale el **30%** de la nota |
| **La práctica** | Un libro de Google Sheets armado en siete partes, con una grilla de 100 puntos. Vale el **70%** de la nota |
| **La nota** | De 1 a 10. Se aprueba con **6** |
| **Condiciones** | El profesor indica al comienzo si se trabaja en forma individual o en pareja, y si se puede consultar el material del curso |

> 🏗️ **Es la prueba de manejo, no el examen teórico.** Para sacar el registro no alcanza con saber qué significa cada señal: hay que manejar el auto por la calle. Acá, cada tema del curso tiene que aparecer funcionando dentro de una planilla real.

---

### 2. Cómo se rinde en el Campus
1. **Te registrás** con tu nombre y apellido. Sin ese dato no se genera el resultado.
2. **Respondés el quiz.** Las preguntas aparecen de a una y podés volver atrás. No se muestra si acertaste hasta el final.
3. **Hacés la práctica** en tu propia planilla, parte por parte. Al terminar cada parte, la pantalla te hace unas **preguntas de control**: valores que tiene que mostrar tu planilla si la parte quedó bien.
4. **Entregás el examen.** El Campus corrige solo el quiz y los controles, calcula la nota y te muestra el **comprobante** con tu nombre.

Algunos puntos de la práctica, como los gráficos o el formato, no se pueden comprobar con un número. En esas partes marcás lo que hiciste, y el profesor lo verifica en el archivo que le compartís.

> ⚠️ **Situación problemática: "Escribí el valor de control y me lo marcó mal."** El control no corrige lo que escribís: corrige lo que muestra **tu planilla**. Si el número no te convence, revisá la parte en la planilla antes de seguir; no intentes adivinar. Una vez entregado, el examen no se puede modificar.

---

### 3. Cómo administrar las 2 horas
| Momento | Tiempo sugerido |
|---|---|
| Leer la consigna completa | 5 minutos |
| Quiz | 20 minutos |
| Parte 1 — Estructura y carga | 10 minutos |
| Parte 2 — Formato | 12 minutos |
| Parte 3 — Datos limpios y blindados | 13 minutos |
| Parte 4 — Cálculos | 18 minutos |
| Parte 5 — Registro de ventas | 15 minutos |
| Parte 6 — Resúmenes | 14 minutos |
| Parte 7 — Tablero y entrega | 8 minutos |
| Revisar y entregar | 5 minutos |

> 💡 **Consejo:** cada parte suma por separado. Si algo no te sale, no te quedes trabado: seguí con la parte siguiente y, si te sobra tiempo, volvé.

> 📏 **Regla del orden:** las partes están en el orden en que se construye el sistema. Saltear una puede dejar sin datos a las que vienen después.

---

### 4. Qué se evalúa
| Parte | Lo que tiene que quedar funcionando | Puntos |
|---|---|---|
| **1. Estructura y carga** | El libro con su nombre, la región correcta, las cuatro hojas y los datos completos | 10 |
| **2. Formato** | Una planilla que se lee de un vistazo y avisa cuando falta mercadería | 15 |
| **3. Datos limpios y blindados** | Los datos revisados, corregidos, protegidos contra errores nuevos y ordenados | 15 |
| **4. Cálculos** | Los precios y los indicadores del negocio, calculados por la planilla | 20 |
| **5. Registro de ventas** | Un registro donde se cargan pocos datos y la planilla completa el resto | 15 |
| **6. Resúmenes** | Las ventas resumidas por categoría, por producto y por día, con totales que coinciden | 15 |
| **7. Tablero y entrega** | Gráficos que comunican, el sistema protegido y el archivo entregado | 10 |

> 🧾 **Es el arqueo de caja final.** Los controles comparan lo que muestra tu planilla con lo que debería mostrar. Si la caja cierra, es porque cada parte del sistema hizo su trabajo.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **El examen** | Quiz y construcción de un sistema completo | 🏗️ La prueba de manejo |
| **Duración** | 2 horas: quiz 20', práctica 90', entrega 10' | ⏱️ Cuidá el tiempo de cada parte |
| **La nota** | Quiz 30% y práctica 70%, de 1 a 10 | Se aprueba con 6 |
| **Registro** | Nombre y apellido al comenzar | Sin nombre no hay comprobante |
| **Controles** | Valores que muestra tu planilla al terminar cada parte | ⚠️ Revisá la planilla, no adivines |
| **Puntos declarados** | Lo que el profesor verifica en el archivo | Gráficos, formato y entrega |
| **Comprobante** | El resultado con tu nombre y tu nota | 🧾 El arqueo final |

---

## 🛠️ PRÁCTICA — "EXAMEN FINAL: Librería El Cuaderno"
**Objetivo:** construir el sistema de gestión completo de Librería El Cuaderno: inventario, medios de pago, registro de ventas y tablero de control.
**Duración estimada:** 90 minutos.
**Controles:** al terminar cada parte, la pantalla del examen te pide algunos valores que muestra tu planilla. Se corrigen solos, así que copialos tal como los ves.

**La consigna:** la dueña de Librería El Cuaderno lleva el negocio en un cuaderno y te pide que le armes una planilla. Te entrega la lista de productos, los medios de cobro que acepta y las ventas de la primera semana de mayo. Sus reglas: vende con un **margen del 40%** sobre el costo, el **IVA es del 21%** y quiere que le avise cuando un producto tenga **menos de 6 unidades**.

> ⚠️ **Atención:** la lista de productos llegó tal como la anotó la dueña. Revisala antes de calcular.

**Datos 1 — Productos**

| SKU | DESCRIPCION | CATEGORIA | STOCK | PRECIO_COSTO | FECHA_INGRESO |
|---|---|---|---|---|---|
| LIB001 | Cuaderno Tapa Dura 48h | Escolar | 25 | 2500 | 20/4/2026 |
| LIB002 | Lapicera Azul Trazo Fino | Escritura | 60 | 600 | 20/4/2026 |
| LIB003 | Resma A4 500 Hojas | Papelería | 8 | 7000 | 20/4/2026 |
| LIB004 | Marcadores x12 Colores | Arte | 4 | 4500 | 22/4/2026 |
| LIB005 | Corrector Líquido | Escritura | 15 | 900 | 22/4/2026 |
| LIB006 | Carpeta Escolar N°3 | Escolar | 12 | 3200 | 22/4/2026 |
| LIB007 | Témperas x6 | Arte | 9 | 3800 | 27/4/2026 |
| LIB008 | Sobres Manila A4 x10 | papeleria | 3 | 1500 | 27/4/2026 |
| LIB009 | Lápiz Negro HB | Escritura | 80 | 250 | 27/4/2026 |
| LIB010 | Block de Dibujo N°5 | Arte | 5 | 2200 | 27/4/2026 |

**Datos 2 — Medios de pago**

| CODIGO | DESCRIPCION | PORCEN_COMISION |
|---|---|---|
| 1 | Efectivo | 0% |
| 2 | Débito | 3% |
| 3 | Crédito | 7% |
| 4 | Transferencia | 0% |
| 5 | QR | 6% |

**Datos 3 — Ventas de la primera semana de mayo**

| FECHA_VENTA | DESC_PRODUCTO | CANTIDAD | MEDIO_PAGO |
|---|---|---|---|
| 4/5/2026 | Cuaderno Tapa Dura 48h | 3 | Efectivo |
| 4/5/2026 | Lapicera Azul Trazo Fino | 10 | QR |
| 4/5/2026 | Resma A4 500 Hojas | 2 | Crédito |
| 5/5/2026 | Témperas x6 | 1 | Débito |
| 5/5/2026 | Lápiz Negro HB | 12 | Efectivo |
| 5/5/2026 | Carpeta Escolar N°3 | 2 | Transferencia |
| 6/5/2026 | Marcadores x12 Colores | 1 | Crédito |
| 6/5/2026 | Cuaderno Tapa Dura 48h | 5 | Débito |
| 6/5/2026 | Block de Dibujo N°5 | 2 | QR |
| 7/5/2026 | Corrector Líquido | 4 | Efectivo |
| 7/5/2026 | Resma A4 500 Hojas | 1 | Transferencia |
| 7/5/2026 | Lapicera Azul Trazo Fino | 6 | Débito |

### Parte 1 — Estructura y carga (10 puntos)
1. Creá un libro nuevo de Google Sheets llamado `Librería El Cuaderno - [tu apellido]`.
2. Configurá la región en **Argentina**.
3. Creá las hojas **BD_PRODUCTOS**, **REGISTRO_VENTAS**, **MEDIOS_PAGO** y **REPORTE**, en ese orden.
4. Escribí los encabezados de cada hoja, con los mismos nombres de columna que el proyecto del curso.
5. Cargá los **Datos 1** en BD_PRODUCTOS (columnas SKU, DESCRIPCION, CATEGORIA, STOCK, PRECIO_COSTO y FECHA_INGRESO) y los **Datos 2** en MEDIOS_PAGO.

### Parte 2 — Formato (15 puntos)
6. Dale a la fila de encabezados de las cuatro hojas un mismo estilo: negrita, relleno oscuro, texto claro, centrado y ajuste de texto.
7. Aplicá el formato que corresponde a cada columna: número sin decimales para el stock, moneda para todos los importes, fecha para las fechas y porcentaje para las comisiones.
8. Aplicá bordes a la tabla de productos e inmovilizá la fila de encabezados en BD_PRODUCTOS y en REGISTRO_VENTAS.
9. Creá un **formato condicional** que pinte de rojo el stock de los productos con **menos de 6 unidades**.

### Parte 3 — Datos limpios y blindados (15 puntos)
10. Revisá la columna de categorías con un **filtro**. Identificá el dato mal cargado y anotá en la celda **L5** de BD_PRODUCTOS cuál era y cómo lo corregiste.
11. Creá una **validación de datos** para la columna CATEGORIA con las cuatro categorías correctas como menú desplegable, estilo chip, **rechazando la entrada** de cualquier otro valor.
12. En REGISTRO_VENTAS, creá los menús desplegables de **DESC_PRODUCTO**, tomado de la lista de productos, y de **MEDIO_PAGO**, tomado de la hoja MEDIOS_PAGO. Ambos deben rechazar valores que no estén en la lista.
13. Ordená la tabla de productos por **CATEGORIA** de la A a la Z y, dentro de cada categoría, por **STOCK** de mayor a menor.

### Parte 4 — Cálculos (20 puntos)
14. En BD_PRODUCTOS, creá dos celdas de control: el **margen del 40%** y el **IVA del 21%**.
15. Calculá con fórmulas, para todos los productos, el **PRECIO_VENTA**, la **GANANCIA**, el **PRECIO_C/IVA** y el **VALOR_STOCK**. Las fórmulas de precio deben usar las celdas de control con **referencias absolutas**.
16. En REPORTE, armá los seis indicadores generales: Cantidad de Productos, Unidades en Stock, Valor de Inventario ($), Producto más Caro ($), Precio Promedio y Alertas de Stock (<6).

### Parte 5 — Registro de ventas (15 puntos)
17. Cargá en REGISTRO_VENTAS las 12 ventas de los **Datos 3**, completando solo fecha, producto, cantidad y medio de pago.
18. Hacé que **PRECIO_UNITARIO** y **CATEGORIA** se completen solos con **BUSCARX**, y que **PRECIO_FINAL** se calcule como cantidad por precio.
19. Prepará las fórmulas hasta la fila 50, con **SI** para que las filas vacías se vean en blanco y con el cuarto argumento de BUSCARX para avisar si un producto no se encuentra.

### Parte 6 — Resúmenes (15 puntos)
20. En REPORTE, armá la tabla **Stock por Categoría** con **SUMAR.SI**.
21. Armá la tabla **Venta por Categoría**, con la cantidad vendida y el total en pesos de cada categoría, y una fila de **Total**.
22. Armá la tabla **Ventas por Producto**, con cantidad y total de los diez productos y una fila de **Total**, ordenada de mayor a menor por total.
23. Armá un **buscador de caja**: una celda donde se escribe una fecha y, al lado, el total cobrado ese día.
24. **Autocontrol:** comprobá que el total de Venta por Categoría, el total de Ventas por Producto y la suma de PRECIO_FINAL del registro den exactamente lo mismo. Si no coinciden, buscá el error antes de seguir.

### Parte 7 — Tablero y entrega (10 puntos)
25. Creá **dos gráficos** en REPORTE, elegidos según lo que muestran: uno que **compare** las ventas por categoría y otro que muestre la **proporción** del stock por categoría. Cada uno con un título descriptivo.
26. Protegé las columnas calculadas de REGISTRO_VENTAS con una advertencia.
27. Descargá la hoja REPORTE como **PDF**, en orientación horizontal y ajustada a la página.
28. Compartí el archivo con el profesor con permiso de **Lector** y entregá también el PDF.

### Grilla de evaluación

| Parte | Qué se evalúa | Puntos |
|---|---|---|
| **1. Estructura y carga** | Nombre, configuración regional, cuatro hojas en orden, encabezados correctos y datos completos sin errores de tipeo | 10 |
| **2. Formato** | Encabezados uniformes, formato correcto en cada columna, bordes, filas inmovilizadas y alerta de stock funcionando | 15 |
| **3. Datos limpios** | Error detectado y corregido con su explicación, validación de categorías con rechazo, desplegables del registro y orden multinivel | 15 |
| **4. Cálculos** | Celdas de control, fórmulas con referencias absolutas, columnas calculadas correctas y seis indicadores correctos | 20 |
| **5. Registro de ventas** | 12 ventas cargadas, BUSCARX con intervalos correctos, total calculado y filas vacías resueltas con SI | 15 |
| **6. Resúmenes** | Tres tablas resumen con SUMAR.SI, buscador de caja y totales que cuadran | 15 |
| **7. Tablero y entrega** | Gráficos del tipo adecuado con títulos, protección, PDF y archivo compartido | 10 |
| | **Total** | **100** |

**Corrección:** las partes 1, 3, 4, 5 y 6 se corrigen solas con los controles. En las partes 2 y 7, una parte de los puntos sale del control y otra de lo que marcás como hecho, que el profesor verifica en el archivo.

**Nota final:** práctica 70% y quiz 30%, de 1 a 10. Se aprueba con **6**. Una parte con errores no anula las demás: cada fórmula que funciona, suma.

✅ **Resultado:** Librería El Cuaderno tiene un sistema de gestión completo, construido de cero: inventario con precios automáticos, datos limpios y blindados, un registro de ventas que se completa solo y un tablero de control con gráficos. Es la demostración de que podés llevar los números de cualquier comercio con una planilla de cálculo.

---

## ❓ QUIZ
**Tiempo:** 20 minutos. El resultado se ve al entregar el examen.

**1. ¿Qué es lo primero que conviene hacer al crear un archivo nuevo en Google Sheets?**
a) Crear los gráficos
b) Configurar la región en Argentina, antes de cargar datos ✅
c) Proteger todas las hojas
d) Descargarlo como PDF

**2. Un precio quedó alineado a la izquierda en la columna de importes. ¿Qué indica?**
a) Que es el precio más bajo
b) Que la planilla lo tomó como texto ✅
c) Que tiene formato de moneda
d) Que está protegido

**3. ¿Qué formato se le aplica a una columna de comisiones?**
a) Moneda
b) Fecha
c) Porcentaje ✅
d) Texto sin formato

**4. ¿Cuál es la herramienta para que el stock bajo se pinte de rojo solo?**
a) Colores alternos
b) Formato condicional ✅
c) Validación de datos
d) Proteger intervalo

**5. ¿Qué hay que seleccionar antes de ordenar una tabla?**
a) Solo la columna que se quiere ordenar
b) La tabla completa, marcando que tiene fila de encabezado ✅
c) Solo la fila de títulos
d) Una celda vacía

**6. ¿Qué herramienta impide escribir una categoría que no esté en la lista?**
a) Filtro
b) Validación de datos con "Rechazar la entrada" ✅
c) Formato condicional
d) Buscar y reemplazar

**7. ¿Qué fórmula calcula el precio de venta con un margen anclado en M1?**
a) `=E2*(1+M1)`
b) `=E2*(1+$M$1)` ✅
c) `=E2+$M$1`
d) `=SUMA(E2;M1)`

**8. ¿Qué devuelve `=CONTARA(BD_PRODUCTOS!B2:B)` si hay diez productos cargados?**
a) 0
b) 10 ✅
c) La suma de los precios
d) Un error, porque son textos

**9. En `=BUSCARX(B2;BD_PRODUCTOS!B:B;BD_PRODUCTOS!F:F)`, ¿qué indica `BD_PRODUCTOS!B:B`?**
a) La columna de donde se trae el precio
b) La columna donde se busca el producto, porque ahí están los nombres ✅
c) La fila donde está el producto
d) Que la búsqueda es aproximada

**10. ¿Para qué sirve `=SI(B2="";"";…)` en el registro de ventas?**
a) Para corregir los errores de carga
b) Para que las filas preparadas sin ventas se vean en blanco ✅
c) Para borrar las ventas incorrectas
d) Para proteger las fórmulas

**11. ¿Qué función suma las ventas de una sola categoría?**
a) SUMA
b) CONTAR.SI
c) SUMAR.SI ✅
d) BUSCARX

**12. ¿Qué gráfico conviene para mostrar qué porcentaje del stock representa cada categoría?**
a) Líneas
b) Circular ✅
c) Barras con diez productos
d) Dispersión

**13. ¿Qué gráfico conviene para mostrar cómo evolucionó la caja día por día?**
a) Circular
b) Líneas ✅
c) Columnas apiladas por categoría
d) Ninguno

**14. ¿Qué permiso hay que dar al compartir el examen con el profesor?**
a) Editor
b) Lector ✅
c) Propietario
d) Ninguno, se envía la contraseña

**15. En una planilla de un kiosco, al filtrar la columna de categorías aparecen "Golosinas" y "golosinas" como opciones distintas. ¿Qué hacés?**
a) Nada, son la misma categoría
b) Corrijo "golosinas" por "Golosinas" y creo una validación que impida volver a escribirla mal ✅
c) Borro el producto
d) Creo una quinta categoría

**16. La fórmula del precio de venta da bien en la primera fila y mal en todas las demás. ¿Qué es lo más probable?**
a) Los costos están mal cargados
b) Falta anclar la celda del margen con $ ✅
c) Falta el formato de moneda
d) La hoja está protegida

**17. En el registro, un producto muestra "No encontrado" aunque figura en el inventario. ¿Qué revisás primero?**
a) El formato de la columna
b) Que el nombre esté escrito exactamente igual en las dos hojas, sin espacios de más ✅
c) La configuración regional
d) El gráfico

**18. El total de Venta por Categoría da distinto que el total de Ventas por Producto. ¿Qué indica?**
a) Que es normal que difieran
b) Que hay un error en alguna de las tablas resumen, como un criterio mal escrito o un producto que falta ✅
c) Que hay que redondear
d) Que falta un gráfico

**19. La dueña quiere aumentar el margen del 40% al 45% para todos los productos. Con el sistema bien armado, ¿qué tiene que hacer?**
a) Reescribir la fórmula de cada producto
b) Cambiar el valor de la celda de control del margen ✅
c) Cargar los precios nuevos a mano
d) Crear una hoja nueva

**20. Un empleado con permiso de editor escribe un precio encima de la columna PRECIO_UNITARIO del registro. ¿Cómo se previene?**
a) Escondiendo la hoja
b) Protegiendo las columnas calculadas del registro ✅
c) Borrando la validación
d) Cambiando la configuración regional
