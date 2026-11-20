# Clase 09 — Cómo Pedirle a la IA: La Consigna
**Prof. Juan Gabriel Mollo** · Bloque 2: Inteligencia Artificial y Generación de Textos

---

## 📘 TEORÍA

### 1. El problema de esta clase
Al empezar a usar un asistente de IA aparece siempre el mismo problema: **a veces la respuesta no es lo que esperábamos**. Demasiado larga, demasiado informal, con información que no pedimos o sin la que nos importaba.

El problema casi nunca es la IA: es el pedido. Esta clase enseña **cómo pedir** para obtener lo que se quiere en el primer o segundo intento.

La instrucción que se le da a la IA se llama **consigna** (en inglés, *prompt*). Es la habilidad central de todo el bloque: quien sabe formular una buena consigna obtiene textos listos para usar; quien escribe cuatro palabras sueltas obtiene algo genérico que después hay que rehacer igual.

> 🛠️ **Es como pedirle un trabajo a un carpintero.** Si entrás y decís *"quiero un mueble"*, el carpintero va a hacer lo que le parezca, y lo más probable es que no te sirva. Si le decís *"necesito una biblioteca de 1,80 de alto por 1 metro de ancho, en pino, con cinco estantes, para libros grandes, y va en un living de paredes claras"*, te va a entregar exactamente lo que necesitás. **La IA es ese carpintero: trabaja con precisión, pero no adivina.**

> 📏 **Regla general:** la calidad de la respuesta es directamente proporcional a la calidad del pedido. No existe una IA que acierte con una instrucción vaga.

---

### 2. Las cinco partes de una buena consigna
Una consigna completa responde cinco preguntas. No hace falta que estén las cinco siempre, pero cuantas más incluyas, menos correcciones vas a necesitar.

| Parte | Qué define | Cómo se escribe |
|---|---|---|
| **1. ROL** | Desde qué lugar escribe | *"Actuá como un redactor de notas administrativas."* |
| **2. TAREA** | Qué tiene que hacer, con un verbo claro | *"Redactá una solicitud…"* · *"Resumí…"* · *"Corregí…"* |
| **3. CONTEXTO** | Tu situación y a quién va dirigido | *"Soy un particular, va dirigida al gerente de mi banco."* |
| **4. TONO** | El registro del texto | *"Formal pero cordial, sin palabras rebuscadas."* |
| **5. FORMATO** | Forma y extensión | *"Tres párrafos, máximo media página."* |

#### Las cinco partes en acción
**Consigna pobre:**
> `escribime una carta para el banco`

**Consigna completa:**
> `Actuá como un redactor de notas administrativas. Redactá una carta dirigida al gerente de mi sucursal bancaria solicitando la baja de un seguro que me cobran junto con el resumen de la tarjeta y que nunca contraté. Soy un cliente particular con más de veinte años de antigüedad en el banco. El tono debe ser formal y firme, pero cordial, sin sonar agresivo. Tres párrafos, máximo media página, y dejá los datos personales con guiones bajos para que yo los complete.`

> 🧩 **Lo que cambia en el resultado:** la primera consigna devuelve una carta genérica sobre un tema cualquiera, que hay que reescribir entera. La segunda devuelve un texto que, con los datos completados, **se puede imprimir y presentar**. Es la misma IA: cambió el pedido.

> 💡 **Consejo para arrancar: el mínimo viable son tres.** Si te resulta mucho pensar en cinco partes, usá siempre al menos **TAREA + CONTEXTO + FORMATO**. Es lo que más mejora el resultado con menos esfuerzo.

---

### 3. Las ocho instrucciones que más sirven
Más allá de la estructura, hay frases concretas que conviene tener a mano porque resuelven los problemas más frecuentes:

| Instrucción | Para qué sirve |
|---|---|
| *"En un solo párrafo"* / *"En cinco puntos"* | Controlar la extensión y la forma |
| *"Explicámelo como si no supiera nada del tema"* | Bajar el nivel técnico |
| *"Dame tres opciones distintas"* | Elegir en lugar de conformarse |
| *"No uses palabras rebuscadas"* | Evitar el tono acartonado |
| *"Dejá los datos personales con guiones bajos"* | Anonimizar, como vimos en la Clase 8 |
| *"Preguntame lo que necesites saber antes de escribir"* | Que la IA complete el contexto que falta |
| *"Mostrame solo el texto final, sin explicaciones"* | Evitar los comentarios que rodean la respuesta |
| *"Revisá si hay algo que convenga agregar"* | Detectar lo que uno no pensó |

> 💡 **Consejo: la instrucción más útil de todas.** *"Preguntame lo que necesites saber antes de escribir"* invierte el trabajo: en lugar de que vos adivines qué información hace falta, la IA te hace tres o cuatro preguntas concretas y después redacta con esa base. Para un texto importante, es el camino más corto a un buen resultado.

> 📏 **Regla de las tres opciones:** cuando no sepas bien cómo querés que suene algo, pedí **tres versiones distintas** en lugar de una. Leyendo las tres descubrís qué tono preferís, y después pedís que profundice la que te gustó.

---

### 4. Iterar: el verdadero método de trabajo
Acá está el cambio de mentalidad más importante de la clase. **La primera respuesta no es el producto final: es un borrador.** Trabajar con IA no es pedir y aceptar; es pedir, leer, corregir y volver a pedir. Eso se llama **iterar**.

Y como vimos en la Clase 8, el asistente **recuerda la conversación**, así que no hay que repetir nada: alcanza con decir qué cambiar.

#### Las correcciones más frecuentes
| Si el texto... | Pedí |
|---|---|
| Es muy largo | *"Acortalo a la mitad."* |
| Es muy corto o superficial | *"Desarrollá más el segundo párrafo."* |
| Suena acartonado | *"Hacelo más natural, como lo diría una persona."* |
| Suena demasiado informal | *"Subile el nivel de formalidad."* |
| Se fue del tema | *"Centrate solo en el pedido de la baja del seguro."* |
| Está casi bien | *"Dejá todo igual pero cambiá el cierre."* |
| No te gusta nada | *"Probá un enfoque completamente distinto."* |

> ✂️ **Es dirigir a un sastre en el probador.** El sastre trae el saco, vos te lo probás y le decís: *"las mangas un poco más cortas"*, *"acá queda ancho"*. No le explicás de nuevo qué saco querías ni volvés a empezar desde la tela: señalás el ajuste. Con la IA es idéntico, y cada vuelta lleva segundos.

> ⚠️ **Situación problemática: "No me gustó, así que empecé todo de nuevo."** Es el error más común y el que más tiempo hace perder. Se descarta una respuesta que estaba en un 80% y se vuelve a escribir la consigna desde cero. **La forma correcta:** quedarse en la misma conversación y pedir el ajuste puntual. Incluso cuando algo salió mal, conviene decir *"eso no es lo que buscaba, lo que necesito es…"*, porque el asistente ya tiene todo el contexto cargado.

> 💡 **Consejo: señalá qué estuvo bien.** Si decís *"el primer párrafo quedó perfecto, cambiá solo el segundo"*, la IA conserva lo bueno. Si solo pedís "mejoralo", puede rehacer todo y perder lo que te gustaba.

---

### 5. Generar textos desde cero: los casos reales
Ahora apliquemos el método a los documentos que se necesitan de verdad. Para cada caso, lo que no se puede dejar de aclarar:

#### a) Una carta o solicitud formal
**Qué especificar:** a quién va dirigida y su cargo, qué se pide concretamente, en qué te basás para pedirlo, y qué querés que pase después.
> `Redactá una solicitud dirigida al director de un hospital público pidiendo un turno con un especialista en traumatología. Mencioná que tengo una derivación de mi médico de cabecera. Tono formal y respetuoso. Dos párrafos. Dejá mis datos con guiones bajos.`

#### b) Una nota de agradecimiento
**Qué especificar:** a quién, por qué motivo, qué relación tenés con esa persona y cuánta calidez querés.
> `Escribí una nota breve de agradecimiento para el equipo de trabajo que me acompañó durante cuatro años de gestión. Tono cálido y personal, sin solemnidad. Un párrafo de cierre que mencione que seguimos en contacto. Media página.`

#### c) Un currículum o perfil profesional
**Qué especificar:** tu trayectoria, a qué apuntás ahora y el formato.
> `Preparame un resumen profesional de tres párrafos para un currículum. Mi experiencia es en gestión pública y administración. Apunto a trabajos de consultoría y asesoramiento en el sector privado. Tono sobrio, sin exageraciones ni frases hechas.`

#### d) Unas palabras para decir en público
**Qué especificar:** la ocasión, el público, la duración y el tono.
> `Escribí unas palabras breves para decir en el cumpleaños de 80 de mi madre, frente a la familia. Entre dos y tres minutos leídas en voz alta. Tono emotivo pero sin golpes bajos. Dejá espacios para que yo agregue dos anécdotas propias.`

> 📏 **Regla del texto en primera persona:** cuando el texto lo vas a firmar o a decir vos, **siempre hay que intervenirlo**. Pedile que deje huecos para tus anécdotas, tus nombres y tus detalles. Un texto 100% generado suena correcto pero impersonal, y la gente lo nota.

> ⚠️ **Situación problemática: "El texto está perfecto pero no parece mío."** Pasa cuando se toma la respuesta tal cual. La IA escribe bien, pero escribe **neutro**: no usa tus muletillas, tus expresiones ni tus referencias. **La solución** son dos pasos: pedirle que deje espacios para lo personal, y después leer el texto en voz alta cambiando las palabras que vos nunca usarías. Ese segundo paso es el que lo vuelve tuyo.

---

### 6. Los tres errores más comunes al empezar

**a) Escribir como en Google.** Tirar tres palabras clave (`carta baja seguro banco`) y esperar un texto a medida. La IA no es un buscador: necesita frases completas.

**b) Aceptar el primer resultado.** Es un borrador, siempre. Una o dos iteraciones separan un texto genérico de uno que se puede presentar.

**c) Pedir dos cosas muy distintas a la vez.** *"Redactá la carta al banco y de paso resumime este otro documento"* genera una respuesta confusa. **Una tarea por pedido.**

> 🧩 **Ejemplo de la diferencia que hace iterar.**
> **Vuelta 1:** `Redactá una carta pidiendo la baja de un seguro al banco.` → sale correcta pero genérica.
> **Vuelta 2:** `Agregá que nunca firmé la contratación y que lo detecté revisando los resúmenes de los últimos seis meses.` → ahora tiene el argumento real.
> **Vuelta 3:** `Hacela más firme en el pedido pero sin perder la cordialidad, y agregá al final que solicito respuesta por escrito.` → **lista para presentar.**
> Tres pedidos, menos de dos minutos, y un documento que de otro modo habría costado media hora de redacción.

---

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Consigna (prompt)** | La instrucción que se le da a la IA | 🛠️ Encargarle un mueble al carpintero |
| **Regla general** | La respuesta vale lo que vale el pedido | 📏 Ninguna IA acierta con una instrucción vaga |
| **Las 5 partes** | Rol · Tarea · Contexto · Tono · Formato | 💡 El mínimo: **tarea + contexto + formato** |
| **"Preguntame lo que necesites"** | La IA completa el contexto que falta | 💡 La instrucción más útil de todas |
| **"Dame tres opciones"** | Elegir en lugar de conformarse | 📏 Útil cuando no sabés qué tono querés |
| **"Guiones bajos en los datos"** | Anonimizar el pedido | Los datos se completan después en Word |
| **Iterar** | Corregir sobre la misma conversación | ✂️ Dirigir al sastre en el probador |
| **La primera respuesta** | Es un borrador, nunca el producto final | ⚠️ No empezar de nuevo: pedir el ajuste |
| **Señalar lo bueno** | "El primero quedó bien, cambiá el segundo" | 💡 Si no, rehace todo y pierde lo que gustaba |
| **Texto en primera persona** | Siempre hay que intervenirlo | 📏 Pedir huecos para lo propio |
| **"No parece mío"** | La IA escribe bien pero neutro | ⚠️ Leerlo en voz alta y cambiar lo que no decís |
| **Error 1** | Escribir palabras clave como en Google | Frases completas, como a una persona |
| **Error 2** | Aceptar el primer resultado | Una o dos vueltas cambian todo |
| **Error 3** | Pedir dos tareas distintas juntas | Una tarea por pedido |

---

## 🛠️ PRÁCTICA — "El taller de consignas"
**Objetivo:** comprobar la diferencia entre una consigna pobre y una completa, y dominar la corrección por iteración.
**Duración estimada:** 35 minutos.

### Parte A — La prueba de la consigna pobre (7')
1. Encendé la computadora, abrí el navegador y entrá al asistente desde **Favoritos**, donde lo guardaste en la Clase 8.
2. Hacé clic en **Nuevo chat**.
3. Escribí esta consigna pobre, tal cual, y presioná **Enter**:
   `escribime una carta para el banco`
4. Leé la respuesta completa. Anotá dos problemas que le encontrás: ____________________
5. Hacé clic en **Nuevo chat** para empezar limpio y comparar en igualdad de condiciones.
6. Ahora escribí la consigna completa, con las cinco partes:
   `Actuá como un redactor de notas administrativas. Redactá una carta dirigida al gerente de mi sucursal bancaria solicitando la baja de un seguro que me cobran junto con el resumen de la tarjeta y que nunca contraté. Soy un cliente particular con más de veinte años de antigüedad. Tono formal y firme, pero cordial. Tres párrafos, máximo media página. Dejá mis datos personales con guiones bajos.`
7. Leé el resultado y compará con el del paso 3.
8. Anotá cuál de las cinco partes creés que hizo la mayor diferencia: ____________________

### Parte B — Iterar sobre el mismo texto (8')
9. **Sin cambiar de chat**, escribí: `Agregá que nunca firmé la contratación de ese seguro y que lo detecté revisando los resúmenes de los últimos seis meses.` y presioná **Enter**.
10. Observá que incorporó el argumento **sin que repitieras nada** de la consigna original.
11. Escribí: `Hacela más firme en el pedido, pero sin perder la cordialidad.` y presioná **Enter**.
12. Escribí: `Dejá todo igual pero agregá al final que solicito respuesta por escrito.` y presioná **Enter**.
13. Fijate en algo importante: al decir *"dejá todo igual"*, **conservó** el texto y modificó solo el cierre.
14. Ahora probá lo contrario: escribí solamente `mejoralo` y presioná **Enter**.
15. Compará. Observá que con un pedido vago **rehízo cosas que ya estaban bien**. Esa es la razón por la que conviene señalar siempre qué cambiar.
16. Escribí: `Volvé a la versión anterior, la que tenía el pedido de respuesta por escrito.` Comprobá que puede retroceder dentro de la conversación.

### Parte C — Las instrucciones que más sirven (7')
17. Hacé clic en **Nuevo chat**.
18. Probá la instrucción más útil de la clase. Escribí:
   `Necesito redactar una nota de agradecimiento al equipo con el que trabajé los últimos años. Preguntame lo que necesites saber antes de escribir.`
19. Leé las preguntas que te devuelve y **respondelas** con tus datos reales en el mismo chat.
20. Observá el texto que produce ahora: está hecho sobre tu información concreta, no sobre supuestos.
21. Escribí: `Dame tres versiones distintas del párrafo de cierre: una emotiva, una sobria y una con una nota de humor.` y presioná **Enter**.
22. Elegí la que más te gusta y escribí: `Quedate con la segunda opción e integrala al texto.` *(cambiá el número por el de la que elegiste)*.
23. Escribí: `Mostrame solo el texto final, sin explicaciones ni comentarios.` Observá que ahora la respuesta viene limpia, lista para copiar.

### Parte D — Un texto propio, de punta a punta (8')
24. Hacé clic en **Nuevo chat**.
25. Pensá en **un texto real que necesites escribir esta semana**: una solicitud, un reclamo, una nota, un mensaje formal.
26. Escribí la consigna aplicando las cinco partes. Usá esta guía y completá con tu caso:
    - **Rol:** `Actuá como ______________________`
    - **Tarea:** `Redactá ______________________`
    - **Contexto:** `Soy ______________ y va dirigido a ______________`
    - **Tono:** `Tono ______________________`
    - **Formato:** `______ párrafos, ______ de extensión. Dejá los datos con guiones bajos.`
27. Presioná **Enter** y leé el resultado.
28. Hacé **al menos dos iteraciones** sobre ese texto, pidiendo ajustes concretos con tus palabras.
29. Cuando esté como lo querés, escribí: `Revisá si hay algo que convenga agregar y que yo no haya mencionado.` Leé la sugerencia: muchas veces señala algo útil que uno no pensó.
30. Decidí si incorporás esa sugerencia o no. **La decisión es tuya, no de la IA.**

### Parte E — Pasarlo a Word y guardarlo (5')
31. Hacé clic en el **botón de copiar** debajo de la respuesta final.
32. Presioná **⊞**, escribí `word` y presioná **Enter**. Elegí **Documento en blanco**.
33. Presioná **Ctrl + V** para pegar el texto.
34. Completá a mano los espacios con guiones bajos con tus datos reales.
35. Aplicá el formato que aprendiste en las Clases 6 y 7: alineá la fecha a la derecha con **Ctrl + D** y justificá el cuerpo con **Ctrl + J**.
36. Presioná **F12**, navegá a **Documentos** → **Personal**, poné un nombre descriptivo y hacé clic en **Guardar**.
37. Leé el documento **en voz alta** y cambiá al menos dos palabras por las que usarías vos. Eso es lo que lo vuelve tuyo.
38. Presioná **Ctrl + G** para guardar y apagá la computadora correctamente.

✅ **Resultado:** comprobaste en tu propia pantalla la diferencia entre una consigna pobre y una completa, aprendiste a corregir sin empezar de nuevo y produjiste un documento real que necesitabas, generado con IA y maquetado en Word. En la Clase 10 vamos a trabajar sobre textos que ya existen: mejorarlos, resumirlos y verificarlos.

---

## ❓ QUIZ

**1. ¿Qué es una consigna o prompt?**
a) El nombre del asistente de IA
b) La instrucción que se le da a la IA para que haga algo ✅
c) El botón de enviar
d) La respuesta que devuelve la IA

**2. ¿Cuáles son las cinco partes de una buena consigna?**
a) Saludo, pregunta, despedida, firma y fecha
b) Rol, tarea, contexto, tono y formato ✅
c) Título, cuerpo, conclusión, anexo y bibliografía
d) Quién, cómo, cuándo, dónde y por qué

**3. Si te cuesta pensar en las cinco partes, ¿cuál es el mínimo recomendable?**
a) Solo el rol
b) Tarea, contexto y formato ✅
c) Solo el tono
d) Rol y formato

**4. ¿Para qué sirve la instrucción "Preguntame lo que necesites saber antes de escribir"?**
a) Para que la IA responda más rápido
b) Para que la IA te haga preguntas concretas y redacte con esa información, en lugar de suponerla ✅
c) Para acortar el texto
d) Para cambiar el idioma

**5. ¿Qué significa "iterar"?**
a) Repetir la misma consigna varias veces
b) Corregir el texto pidiendo ajustes sucesivos en la misma conversación ✅
c) Abrir un chat nuevo para cada pedido
d) Traducir el texto a otro idioma

**6. La primera respuesta de la IA hay que considerarla...**
a) El producto final, listo para usar
b) Un borrador sobre el que se trabaja ✅
c) Un error que hay que descartar
d) Una sugerencia que no se puede modificar

**7. ¿Por qué conviene decir "el primer párrafo quedó perfecto, cambiá solo el segundo"?**
a) Porque la IA responde más rápido así
b) Porque conserva lo que estaba bien en lugar de rehacer todo ✅
c) Porque es más corto de escribir
d) Porque de otro modo no entiende el pedido

**8. ¿Para qué sirve pedir "dame tres opciones distintas"?**
a) Para que el texto sea más largo
b) Para elegir entre alternativas cuando no tenés claro qué tono querés ✅
c) Para corregir la ortografía
d) Para traducir el texto

**9. ¿Por qué conviene pedir que los datos personales queden con guiones bajos?**
a) Porque queda más prolijo
b) Para no cargar información personal en el chat y completarla después en Word ✅
c) Porque la IA no sabe escribir números
d) Porque Word lo exige

**10. ¿Cuál de estos es un error común al empezar a usar la IA?**
a) Escribir frases completas
b) Escribir tres palabras clave como si fuera el buscador de Google ✅
c) Especificar el tono
d) Pedir un formato concreto

**11. El texto que te devolvió está en un 80% bien, pero el cierre no te gusta. ¿Qué conviene hacer?**
a) Abrir un chat nuevo y reescribir toda la consigna desde cero
b) Quedarte en la misma conversación y pedir que cambie solo el cierre ✅
c) Aceptarlo como está
d) Copiarlo a Word y reescribir el cierre a mano

**12. Necesitás una carta al banco y de paso resumir un documento largo. ¿Cómo conviene pedirlo?**
a) Todo junto en el mismo mensaje, para ahorrar tiempo
b) Una tarea por pedido, porque dos tareas distintas juntas generan una respuesta confusa ✅
c) En dos asistentes diferentes al mismo tiempo
d) Pidiendo primero el resumen y mencionando la carta al final

**13. Tenés que decir unas palabras en el cumpleaños de un familiar y la IA te entrega un texto correcto pero que no suena a vos. ¿Qué conviene hacer?**
a) Leerlo tal cual, porque está bien escrito
b) Pedir que deje espacios para tus anécdotas y después leerlo en voz alta cambiando las palabras que no usarías ✅
c) Descartarlo y escribir todo a mano
d) Pedir que lo haga más largo

**14. Escribís solamente "mejoralo" y la IA rehace párrafos que ya estaban bien. ¿Por qué pasó?**
a) Porque el asistente tuvo una falla
b) Porque el pedido fue vago y no indicó qué conservar ni qué cambiar ✅
c) Porque se agotó la versión gratuita
d) Porque había que abrir un chat nuevo

**15. Después de varias iteraciones el texto quedó como lo querías y la IA sugiere agregar un párrafo que no habías pensado. ¿Cómo conviene tomarlo?**
a) Incorporarlo siempre, porque la IA sabe más de redacción
b) Leerlo, evaluar si aporta a tu caso y decidir vos si lo incluís ✅
c) Ignorar cualquier sugerencia que no hayas pedido
d) Empezar el texto de nuevo incluyendo esa idea
