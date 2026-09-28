# Clase 03 — El Sistema Operativo y Windows
**Prof. Juan Gabriel Mollo** · Bloque 1: Fundamentos de Informática y Windows

---

## 📘 TEORÍA

### 1. ¿Qué es un sistema operativo?
En la Clase 1 dijimos que el **software** se divide en dos: el sistema operativo y las aplicaciones. Ahora vamos a fondo con el primero, porque es el que vas a tener delante de los ojos cada vez que enciendas la computadora.

El **sistema operativo** es el programa principal de la computadora. Es el que arranca primero, apenas presionás el botón de encendido, y el que se encarga de que todo lo demás funcione. Sus tareas son cuatro:

1. **Administrar el hardware:** le habla al procesador, a la memoria, al disco, a la impresora. Traduce lo que vos querés a algo que las piezas entienden.
2. **Ejecutar los programas:** decide cuánta memoria y cuánto procesador le toca a cada aplicación abierta.
3. **Organizar la información:** guarda tus archivos en carpetas y lleva el registro de dónde está cada cosa.
4. **Darte una forma de comunicarte:** te ofrece una pantalla con íconos, ventanas y menús para que no tengas que escribir comandos.

> 🏢 **El encargado del edificio.** Retomemos la comparación de la Clase 1, pero ahora en detalle. El sistema operativo es el **encargado**: mantiene la luz y el agua funcionando (el hardware), decide a qué departamento le toca el ascensor (los programas), lleva el libro con quién vive en cada piso (los archivos) y está en la entrada para atenderte (la pantalla que ves). Vos no bajás a la sala de máquinas: le pedís las cosas al encargado.

**Sin sistema operativo, la computadora no sirve para nada.** Por eso, en la Clase 1, vimos que una notebook que viene con "FreeDOS" o "sin sistema operativo" muestra apenas una pantalla negra: el hardware está, pero falta quien lo administre.

#### Los sistemas operativos más usados
| Dispositivo | Sistemas operativos |
|---|---|
| Computadoras | **Windows** (el más usado), macOS (en las Mac de Apple), Linux |
| Celulares y tablets | **Android** (Samsung, Motorola, Xiaomi), **iOS** (iPhone y iPad) |
| Lectores de libros | El sistema propio del Kindle |

> 🧩 **Ejemplo cotidiano:** cuando decís "tengo un Android" o "tengo un iPhone", en realidad estás nombrando el **sistema operativo** de tu celular, no la marca del aparato. Un celular Samsung y uno Motorola son hardware distinto, pero los dos usan Android, y por eso se manejan casi igual.

#### Las versiones de Windows
Windows fue cambiando con los años. Las versiones que todavía se ven son:
- **Windows 7** y **Windows 8:** ya sin soporte de seguridad. No conviene usarlas para home banking ni trámites.
- **Windows 10:** muy difundida, todavía en uso.
- **Windows 11:** la versión actual, con el menú Inicio centrado y esquinas redondeadas.

> 💡 **Consejo:** en la Clase 1 anotaste tu edición de Windows en la ficha técnica (Configuración → Sistema → Información). Tenerla presente sirve porque, según la versión, algunos menús cambian de lugar. En esta clase vamos a indicar las diferencias cuando existan.

---

### 2. El escritorio: tu mesa de trabajo
Cuando Windows termina de cargar, lo que aparece es el **escritorio** (desktop). Es la pantalla principal y tiene tres zonas.

> 🪑 **Es literalmente un escritorio real.** Sobre la mesa dejás las cosas que usás seguido (los **íconos**). Abajo tenés un cajón con las herramientas (la **barra de tareas**). Y en un rincón está el tacho de papeles (la **Papelera**). Windows copió el nombre de la oficina porque copió también su lógica.

#### a) Los íconos
Son los dibujitos sobre el fondo de pantalla. Hay tres tipos, y distinguirlos evita un error muy común:

| Tipo | Qué es | Cómo se reconoce |
|---|---|---|
| **Acceso directo** | Un atajo que lleva al programa o archivo | Suele tener una **flechita ↗** en la esquina |
| **Archivo** | El documento real, guardado ahí | Sin flechita, con el ícono del programa que lo abre |
| **Carpeta** | Un contenedor de archivos | Ícono de carpeta amarilla |

> 📏 **Regla importante sobre los accesos directos:** borrar un acceso directo **no borra el programa ni el archivo**, solo el atajo. Es como tirar el papelito donde anotaste una dirección: la casa sigue en pie. En cambio, borrar un **archivo** que está en el escritorio sí borra el documento.

#### b) La barra de tareas
La franja de abajo, presente en todo momento. De izquierda a derecha:

- **Botón Inicio (⊞):** el logo de Windows. En Windows 11 está al centro; en Windows 10, a la izquierda.
- **Buscador:** la lupa o el campo "Escribe aquí para buscar".
- **Programas anclados:** los íconos de las aplicaciones que dejaste fijas ahí.
- **Programas abiertos:** los que están funcionando ahora, marcados con una línea o un subrayado debajo.
- **Área de notificaciones:** al lado del reloj, muestra el volumen, la red WiFi, la batería y la nube de OneDrive.
- **Reloj y calendario:** un clic muestra la fecha completa.

> 💡 **Consejo:** si un programa lo usás todos los días, **anclalo** a la barra de tareas: clic derecho sobre su ícono → **Anclar a la barra de tareas**. Queda siempre a un clic de distancia, sin buscarlo.

#### c) La Papelera de reciclaje
Cuando eliminás un archivo, no desaparece: va a la **Papelera**. Sigue ocupando lugar en el disco y se puede recuperar.

> 🗑️ **Es el tacho de papeles de la oficina.** Mientras el tacho no se vacía, podés meter la mano y recuperar lo que tiraste. Cuando pasa el servicio de limpieza (**Vaciar papelera**), ya no hay vuelta atrás.

---

### 3. El menú Inicio: la puerta a todo
El **menú Inicio** se abre con el botón ⊞ de la barra de tareas o con la **tecla Windows** del teclado. Es el lugar desde donde se llega a cualquier programa.

Contiene:
- **Programas anclados:** los íconos grandes de acceso rápido.
- **Todas las aplicaciones:** la lista completa, en orden alfabético.
- **Recomendados:** archivos abiertos recientemente.
- **Tu usuario:** para cambiar de cuenta o cerrar sesión.
- **Botón de encendido (⏻):** con Suspender, Reiniciar y Apagar, como vimos en la Clase 1.

#### La forma más rápida de abrir cualquier cosa
Hay un truco que reemplaza a buscar entre decenas de íconos:

1. Presionar la **tecla Windows (⊞)**.
2. **Escribir** las primeras letras de lo que se busca (por ejemplo, `word`, `calcu`, `chrome`).
3. Presionar **Enter**.

> 🔍 **Es como pedirle algo al encargado en lugar de recorrer el edificio.** No hace falta saber en qué piso está: decís el nombre y te lleva directo. Este método funciona para programas, archivos, carpetas y hasta configuraciones de Windows.

> 💡 **Consejo:** este atajo es el que más tiempo ahorra en toda la computadora. Vale la pena incorporarlo desde el primer día: **⊞ → escribir → Enter**.

---

### 4. Las ventanas: cada programa en su marco
Todo programa que se abre lo hace dentro de una **ventana**: un rectángulo que se puede mover, agrandar, achicar y cerrar. Todas las ventanas de Windows comparten los mismos controles, así que aprenderlos una vez alcanza para todos los programas.

#### Los tres botones de la esquina superior derecha
| Botón | Nombre | Qué hace |
|---|---|---|
| **—** | Minimizar | La ventana se guarda en la barra de tareas. **El programa sigue abierto.** |
| **❐** | Maximizar / Restaurar | Ocupa toda la pantalla, o vuelve a su tamaño anterior |
| **✕** | Cerrar | **Cierra el programa.** Si hay cambios sin guardar, pregunta antes |

> ⚠️ **Situación problemática: "Se me cerró el programa y perdí todo."** Minimizar y cerrar se confunden con facilidad porque los botones están pegados. **Minimizar (—)** solo guarda la ventana abajo: nada se pierde y se recupera con un clic en la barra de tareas. **Cerrar (✕)** termina el programa. Si aparece un cartel preguntando *"¿Desea guardar los cambios?"*, la respuesta casi siempre es **Guardar**, nunca "No guardar".

#### Otras partes de la ventana
- **Barra de título:** arriba, con el nombre del archivo y del programa. Sirve para **arrastrar** la ventana.
- **Barra de desplazamiento:** a la derecha, indica cuánto contenido falta ver. Se puede arrastrar o usar la rueda del mouse.
- **Bordes:** al acercar el puntero, se transforma en **↔** y permite estirar la ventana.

#### Trabajar con varias ventanas
- **Alt + Tab:** cambiar de una ventana a otra (lo practicamos en la Clase 2).
- **⊞ + flecha izquierda** o **derecha:** la ventana se acomoda en la mitad de la pantalla. Es la forma de tener dos programas lado a lado, ideal para copiar datos de uno a otro.
- **⊞ + D:** minimizar todo y ver el escritorio.
- **Doble clic en la barra de título:** maximiza o restaura la ventana.

> 🪟 **Son hojas de papel sobre la mesa.** Podés tener varias apiladas, correr una al costado para ver la de abajo, o poner dos lado a lado para comparar. La que está adelante es la **ventana activa**: todo lo que escribís va ahí.

---

### 5. Los menús: dónde están las órdenes
Dentro de cada programa hay **menús**, que agrupan las acciones disponibles. Aunque cada programa tiene los suyos, hay una lógica que se repite:

- **Archivo:** todo lo que afecta al documento completo → Nuevo, Abrir, Guardar, Guardar como, Imprimir, Salir.
- **Edición:** cambios sobre el contenido → Deshacer, Copiar, Cortar, Pegar, Buscar.
- **Ver:** cómo se muestra en pantalla → Zoom, tipo de vista.
- **Ayuda:** manuales y soporte.

En los programas modernos de Microsoft (Word, Excel) los menús están organizados en una **cinta de opciones** con pestañas, que vamos a ver en detalle en la Clase 6.

> 📏 **Regla de los tres puntitos y la flechita.** Dentro de un menú:
> - Una opción con **tres puntos (…)**, como *Guardar como…*, abre una ventana que pide más información.
> - Una opción con una **flechita (▸)** despliega un submenú.
> - Una opción **gris claro** está deshabilitada: no se puede usar en este momento (por ejemplo, *Pegar* cuando no copiaste nada).

---

### 6. Configuración básica y personalización
Windows permite ajustar cosas que hacen mucho más cómodo el uso diario. Todo se hace desde **Configuración**: ⊞ → engranaje ⚙️, o el atajo **⊞ + I**.

Lo que más conviene ajustar al principio:

| Qué | Dónde | Para qué |
|---|---|---|
| **Tamaño del texto y escala** | Sistema → Pantalla | Agrandar todo si la letra se ve chica |
| **Fondo de pantalla** | Personalización → Fondo | Poner una foto propia |
| **Volumen** | Ícono del altavoz en la barra | Ajustar el sonido |
| **Fecha y hora** | Hora e idioma | Corregir si el reloj está mal |
| **Impresoras** | Bluetooth y dispositivos | Agregar una impresora |
| **Modo claro u oscuro** | Personalización → Colores | Cansa menos la vista de noche |

> 💡 **Consejo para leer más cómodo:** en Configuración → Sistema → Pantalla → **Escala**, subir de 100% a **125%** agranda todo el sistema: menús, íconos y textos. Es distinto del zoom de Ctrl + rueda, que afecta solo a un programa.

> ⚠️ **Situación problemática: "Se ve todo gigante (o chiquísimo) y no sé qué toqué."** Probablemente se cambió la **escala** o la **resolución** de la pantalla. Se arregla en Configuración → Sistema → Pantalla: la resolución debe quedar en la que diga **(Recomendada)** y la escala en 100% o 125%.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Sistema operativo** | El programa que administra todo el equipo | 🏢 El encargado del edificio |
| **Windows / Android / iOS** | Sistemas de computadora y de celular | "Tengo un Android" nombra el sistema, no la marca |
| **Escritorio** | La pantalla principal de trabajo | 🪑 La mesa con las cosas a mano |
| **Acceso directo** | Un atajo al programa, con flechita ↗ | Borrarlo no borra el programa |
| **Barra de tareas** | La franja de abajo, siempre visible | El cajón de herramientas |
| **Papelera** | Guarda lo eliminado hasta vaciarla | 🗑️ El tacho: se puede recuperar |
| **Menú Inicio** | La puerta de acceso a todo | ⊞ → escribir → Enter |
| **Minimizar (—)** | Guarda la ventana abajo, sin cerrar | Nada se pierde |
| **Cerrar (✕)** | Termina el programa | Si pregunta, **Guardar** |
| **Ventana activa** | La que está adelante y recibe lo que escribís | 🪟 Hojas sobre la mesa |
| **⊞ + flecha** | Dos programas lado a lado | Ideal para comparar o copiar |
| **Menús** | Archivo, Edición, Ver, Ayuda | 📏 (…) pide datos · (▸) submenú · gris = no disponible |
| **Escala** | Agranda todo el sistema | Configuración → Sistema → Pantalla |

---

## 🛠️ PRÁCTICA — "Tomando el control de Windows"
**Objetivo:** reconocer las zonas del escritorio, dominar las ventanas y personalizar el equipo.
**Duración estimada:** 35 minutos.

### Parte A — Reconocer el escritorio (6')
1. Encendé la computadora y esperá a ver el **escritorio**.
2. Señalá y nombrá en voz alta: el **fondo de pantalla**, los **íconos**, la **barra de tareas**, el botón **Inicio**, el **reloj** y la **Papelera**.
3. Mirá los íconos del escritorio y buscá cuáles tienen la **flechita ↗** en la esquina: esos son **accesos directos**.
4. Hacé **un clic** sobre el **reloj**: se despliega el calendario del mes. Presioná **Esc** para cerrarlo.
5. Hacé **un clic** sobre el ícono de **red o WiFi**, al lado del reloj, y observá a qué red estás conectado. Cerralo con **Esc**.
6. Hacé **clic derecho** en una zona vacía del escritorio → **Ordenar por** → **Nombre**. Los íconos se reorganizan alfabéticamente.

### Parte B — El menú Inicio y el buscador (7')
7. Presioná la **tecla Windows (⊞)**: se abre el menú Inicio. Recorré con la vista los programas anclados.
8. Hacé clic en **Todas las aplicaciones** (en Windows 10, la lista aparece directamente a la izquierda) y bajá con la rueda del mouse para ver la lista completa.
9. Presioná **Esc** para cerrar el menú.
10. Ahora el atajo clave: presioná **⊞**, escribí `calculadora` y presioná **Enter**. Se abre la Calculadora.
11. Hacé una cuenta cualquiera con los botones para comprobar que funciona.
12. Repetí el atajo: presioná **⊞**, escribí `bloc` y presioná **Enter**. Se abre el Bloc de notas.
13. Presioná **⊞**, escribí `paint` y presioná **Enter**. Ya tenés tres programas abiertos.

### Parte C — Dominar las ventanas (10')
14. En la ventana de **Paint**, hacé clic en el botón **Minimizar (—)**. La ventana desaparece de la vista.
15. Mirá la **barra de tareas**: el ícono de Paint tiene una línea debajo, porque **sigue abierto**. Hacé clic en él para recuperarlo.
16. Hacé clic en **Maximizar (❐)**: Paint ocupa toda la pantalla. Volvé a hacer clic en el mismo botón para **restaurarlo**.
17. Hacé **doble clic** sobre la **barra de título** de Paint (la franja superior): también maximiza y restaura.
18. Poné el puntero sobre la **barra de título** y, manteniendo presionado el botón izquierdo, **arrastrá** la ventana a otra zona de la pantalla. Soltá.
19. Llevá el puntero a un **borde** de la ventana hasta que se transforme en **↔**, y arrastrá para agrandarla.
20. Con Paint seleccionado, presioná **⊞ + flecha izquierda**: la ventana se acomoda en la mitad izquierda de la pantalla.
21. Hacé clic en la ventana del **Bloc de notas** y presioná **⊞ + flecha derecha**: queda en la mitad derecha. Ahora ves los dos programas lado a lado.
22. Presioná **Alt + Tab** varias veces para pasar de una ventana a otra.
23. Presioná **⊞ + D** para minimizar todo y ver el escritorio. Volvé a presionarlo para recuperar las ventanas.

### Parte D — Menús, guardar y cerrar (7')
24. En el **Bloc de notas**, escribí: `Practica de la clase 3`
25. Hacé clic en el menú **Archivo** y leé las opciones. Observá que **Guardar como…** tiene **tres puntos**: va a pedirte más información.
26. Hacé clic en **Guardar como…**. Se abre una ventana.
27. En el panel izquierdo, hacé clic en **Escritorio**, escribí el nombre `clase3` y hacé clic en el botón **Guardar**.
28. Cerrá el Bloc de notas con la **✕**. Como ya guardaste, se cierra sin preguntar nada.
29. Mirá el escritorio: ahí está tu archivo `clase3`.
30. Volvé a abrirlo con **doble clic**, agregá el texto ` - segunda linea` y cerralo con la **✕** **sin guardar**.
31. Aparece el cartel preguntando por los cambios: hacé clic en **Guardar**. Esa es la respuesta correcta en la mayoría de los casos.
32. Cerrá también **Paint** y la **Calculadora** con la **✕**.

### Parte E — Personalizar y anclar (5')
33. Presioná **⊞ + I** para abrir **Configuración**.
34. Hacé clic en **Sistema** → **Pantalla**. Ubicá la opción **Escala** y verificá que esté en 100% o 125%.
35. Volvé atrás con la flecha **←** de la esquina superior izquierda y entrá en **Personalización** → **Fondo**. Elegí una imagen distinta de las que ofrece Windows.
36. Entrá en **Personalización** → **Colores** y probá cambiar el modo de **Claro** a **Oscuro**. Dejalo en el que te resulte más cómodo.
37. Cerrá Configuración con la **✕**.
38. Presioná **⊞**, escribí `bloc`, y en lugar de Enter hacé **clic derecho** sobre el resultado → **Anclar a la barra de tareas**. Ahora el Bloc de notas queda siempre a un clic.
39. Apagá la computadora: **Inicio** → **⏻** → **Apagar**.

✅ **Resultado:** ya sabés moverte por el escritorio, abrir cualquier programa en tres pasos, manejar ventanas y guardar un archivo. En la Clase 4 vamos a ordenar todo eso con el Explorador de archivos.

---

## ❓ QUIZ

**1. ¿Cuál es la función principal de un sistema operativo?**
a) Navegar por internet
b) Administrar el hardware, los programas y los archivos ✅
c) Escribir documentos
d) Proteger la computadora de virus

**2. ¿Cuáles de estos son sistemas operativos?**
a) Word y Excel
b) Chrome y Firefox
c) Windows, Android y iOS ✅
d) Intel y AMD

**3. Un ícono del escritorio tiene una flechita ↗ en la esquina. ¿Qué significa?**
a) Que el archivo está dañado
b) Que es un acceso directo, un atajo al programa ✅
c) Que está guardado en la nube
d) Que es un archivo nuevo

**4. Borrás del escritorio un acceso directo de Word. ¿Qué pasa?**
a) Se desinstala Word de la computadora
b) Se borra solo el atajo; Word sigue instalado ✅
c) Se borran todos los documentos de Word
d) Windows no permite borrarlo

**5. ¿Cuál es la forma más rápida de abrir un programa?**
a) Buscarlo entre todos los íconos del escritorio
b) Presionar ⊞, escribir las primeras letras y Enter ✅
c) Reiniciar la computadora
d) Entrar en Configuración

**6. ¿Qué hace el botón Minimizar (—)?**
a) Cierra el programa definitivamente
b) Guarda la ventana en la barra de tareas sin cerrar el programa ✅
c) Reduce el tamaño de la letra
d) Elimina el archivo abierto

**7. Estabas escribiendo un documento y la ventana desapareció de la pantalla, pero el ícono del programa tiene una línea debajo en la barra de tareas. ¿Qué pasó?**
a) El programa se cerró y se perdió el trabajo
b) Se minimizó: un clic en ese ícono lo recupera intacto ✅
c) La computadora se apagó
d) El archivo se movió a la Papelera

**8. Al cerrar un programa aparece el cartel "¿Desea guardar los cambios?". ¿Qué conviene responder?**
a) No guardar, para cerrar más rápido
b) Cancelar siempre
c) Guardar ✅
d) Es indistinto

**9. ¿Para qué sirve el atajo ⊞ + flecha izquierda?**
a) Para mover el cursor al comienzo del renglón
b) Para acomodar la ventana en la mitad izquierda de la pantalla ✅
c) Para cerrar la ventana
d) Para deshacer el último cambio

**10. En un menú, una opción aparece en gris claro. ¿Qué significa?**
a) Que es la opción recomendada
b) Que está deshabilitada y no se puede usar en este momento ✅
c) Que abre un submenú
d) Que borrará el archivo

**11. Dentro de un menú, una opción termina en tres puntos, como "Guardar como…". Eso indica que...**
a) La opción no funciona
b) Va a abrir una ventana pidiendo más información ✅
c) Hay que hacer doble clic
d) Es un submenú

**12. Eliminás un archivo por error. ¿Dónde hay que buscarlo?**
a) En el menú Inicio
b) En la Papelera de reciclaje ✅
c) En Configuración
d) Ya no se puede recuperar

**13. Un familiar te dice que su computadora tiene Windows 7 y hace home banking desde ahí. ¿Qué le conviene saber?**
a) Que Windows 7 es más rápido y seguro que Windows 11
b) Que Windows 7 ya no recibe actualizaciones de seguridad y no es recomendable para operaciones bancarias ✅
c) Que da exactamente lo mismo
d) Que tiene que desconectarse de internet

**14. De un día para el otro ves todo gigante en la pantalla y no sabés qué tocaste. ¿Dónde se arregla?**
a) En la Papelera de reciclaje
b) En Configuración → Sistema → Pantalla, revisando escala y resolución ✅
c) Desenchufando el monitor
d) En el menú Archivo del programa

**15. Querés tener siempre a mano el programa que usás todos los días. ¿Qué conviene hacer?**
a) Dejarlo abierto para siempre
b) Clic derecho sobre su ícono → Anclar a la barra de tareas ✅
c) Copiarlo a la Papelera
d) Cambiarle el nombre
