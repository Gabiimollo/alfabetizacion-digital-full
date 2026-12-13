# Clase 01 — Qué le doy a la IA
**Prof. Juan Gabriel Mollo** · IA aplicada al trabajo

---

## 📘 TEORÍA

### 1. ¿Cómo arma sus respuestas la IA?
> 🎯 **Objetivo de la clase:** al terminar, vas a saber por qué la IA se equivoca, decidir qué tareas le delegás y tener tu cuenta gratuita configurada para compartir lo mínimo.

Cuando le escribís a una IA como Claude, ChatGPT o Gemini, la respuesta aparece en segundos, bien redactada y con tono seguro. Es fácil imaginar que adentro hay una gran base de datos con respuestas correctas que la herramienta consulta. No funciona así, y entender cómo funciona de verdad explica casi todos sus errores.

En esta clase vas a usar las tres herramientas con una cuenta personal gratuita. Antes de decidir qué le das a la IA, conviene saber qué hace con lo que le das.

#### Un modelo de lenguaje predice el texto que sigue
Estas herramientas funcionan con un **modelo de lenguaje**: un programa que aprendió, a partir de enormes cantidades de texto, a predecir qué viene después de lo que ya está escrito. No predice palabras enteras sino fragmentos llamados **tokens**, que pueden ser una palabra o una parte de una.

Cuando le hacés una pregunta, el modelo no la busca en ningún lado. Arma la respuesta fragmento a fragmento, eligiendo en cada paso una continuación probable según todo lo que aprendió. Por eso la idea central de esta clase es esta: **la IA no busca la respuesta correcta, arma la respuesta más probable.**

> 📱 **Es como el autocompletar del celular,** pero entrenado con millones de libros. Suena bien siempre; no siempre acierta.

#### Lo que escribís es el punto de partida
Todo lo que le escribís a la IA se llama **prompt**: la consulta, la instrucción y el contexto que le das. El modelo toma ese prompt como el comienzo de un texto y lo continúa.

Por eso dos personas que piden "lo mismo" con palabras distintas reciben respuestas distintas: cada una le dio un punto de partida diferente. En la clase 2 vas a aprender a escribir esos pedidos para que la continuación más probable sea la que te sirve.

#### Qué cambia saber esto
Que la respuesta sea "la más probable" tiene dos consecuencias para el trabajo de todos los días.

La primera: si hacés la misma pregunta dos veces, podés recibir dos respuestas distintas. No es una falla; es la forma en que trabaja.

La segunda: una respuesta puede sonar perfecta y estar equivocada. El modelo no consulta una base de datos de verdades, así que no tiene cómo saber, por sí solo, si lo que escribió es cierto. Esa es la raíz de las alucinaciones que vas a ver en el tema 3.

#### El error más común
El error más común es tratar a la IA como un buscador o una enciclopedia: hacerle una pregunta, copiar la respuesta y darla por buena porque está bien escrita. Que un texto suene seguro no dice nada sobre si es cierto. La buena redacción es justamente lo que el modelo hace mejor, tenga o no el dato.

#### 🛠️ Práctica: "Preguntá dos veces" (5')
1. Abrí una de las tres herramientas: Claude, ChatGPT o Gemini.
2. Escribí: "Escribí en una frase qué hace un área de atención al público".
3. Tocá regenerar la respuesta, o abrí un chat nuevo y repetí la misma pregunta. Hacelo dos veces más.
4. Compará las tres respuestas. ¿Qué cambió entre una y otra? ____________________

> 💡 **Lo que se descubre:** salen tres respuestas distintas. La IA no buscó la respuesta en ningún lado: la armó de nuevo cada vez.

### 2. Lo que la IA tiene a la vista: el contexto
> ⚠️ **Situación problemática:** una empleada nueva le pregunta a la IA "¿A qué hora abre la mesa de entradas?" y recibe una respuesta segura y equivocada. ¿Por qué pasó, si la IA "sabe tanto"? Pensá tu respuesta antes de seguir leyendo.

#### Qué es la ventana de contexto
La **ventana de contexto** es todo lo que el modelo tiene a la vista en una conversación: lo que escribiste, los archivos que subiste y las respuestas que te fue dando. Es su mesa de trabajo en ese momento.

Lo que no está en esa mesa, el modelo no lo sabe. No conoce tu oficina, tus horarios ni tus procedimientos, salvo que se los pongas adelante o que la herramienta salga a buscar en internet. Y como vimos en el tema 1, cuando no tiene el dato igual arma la respuesta más probable.

#### Por qué la empleada recibió una respuesta equivocada
La pregunta de la empleada nueva no traía ningún dato de su oficina. La IA no tenía el horario de esa mesa de entradas a la vista, así que completó con algo que suena razonable para cualquier mesa de entradas. La respuesta salió segura porque el modelo siempre redacta con seguridad, no porque supiera.

Si la herramienta busca en internet, puede encontrar algo, pero tampoco sabe si lo que encontró corresponde a esa oficina. En los dos casos, el problema es el mismo: el dato correcto no estaba en la conversación.

#### Cómo se usa a favor
La buena noticia es que el contexto lo controlás vos. Si pegás en la conversación el texto que tiene el dato, la IA lo usa: responde con él y hasta razona a partir de él, por ejemplo para contestar una pregunta que el texto no responde de forma literal.

Pensalo como cuando le explicás algo a alguien que recién llega: si le das el papel con el horario, te contesta bien; si no se lo das, adivina.

Cada conversación nueva empieza con la mesa vacía. Lo que pegaste en un chat no pasa solo al siguiente. Por eso, en la práctica de este tema, la segunda pregunta se hace en un chat nuevo: para ver qué cambia cuando el dato está sobre la mesa.

#### El límite
Darle contexto no la vuelve infalible: si el texto que pegás está desactualizado o es incompleto, la respuesta también lo va a estar. El contexto mejora la respuesta en la medida en que el texto que le diste sea correcto.

#### 🛠️ Práctica: "Ponelo sobre la mesa" (6')
1. En una de las tres herramientas, preguntá: "¿Cuál es el horario de atención de la Oficina de Licencias de Villa Ejemplo?". Mirá qué contesta.
2. Abrí un chat nuevo, pegá este texto ficticio y repetí la misma pregunta:

> 📄 **Texto de práctica:** Oficina de Licencias de Villa Ejemplo. Atención de lunes a jueves de 8 a 13. Los viernes solo se entregan carnets ya tramitados.

3. En ese mismo chat, preguntá: "¿Puedo ir un viernes a renovar el carnet?".
4. ¿Qué cambió entre la primera respuesta y las otras dos? ____________________

> 💡 **Lo que se descubre:** la respuesta correcta aparece solo cuando el dato está en la conversación, y ahí la IA hasta razona con él. Lo que no está a la vista, lo inventa o lo sale a buscar. Es la base de la clase 2, donde le vas a dar los documentos de tu trabajo.

### 3. Cuando la IA inventa: alucinación y sesgo
> ⚠️ **Para empezar:** si la IA te da un dato y no estás segura o seguro, ¿alcanza con preguntarle "¿estás segura?"? Pensalo antes de leer el caso de este tema.

#### Qué es una alucinación
Una **alucinación** es una respuesta inventada que suena verosímil. Pasa cuando el modelo no tiene el dato y, como siempre arma la respuesta más probable, completa con algo que se parece a un dato real: una cifra, una norma, una cita, el nombre de un libro o de un fallo judicial.

No es una mentira a propósito ni un error de tipeo. Es la consecuencia directa de cómo funciona: el modelo produce texto que suena bien, y un dato inventado puede sonar exactamente igual que uno verdadero.

#### Sesgo y fecha de corte
El **sesgo** es la tendencia de la IA a repetir prejuicios presentes en los textos de los que aprendió. Si en esos textos ciertos oficios aparecen casi siempre asociados a hombres o a mujeres, el modelo tiende a repetir esa asociación.

La **fecha de corte** es hasta cuándo llegan los datos con los que se entrenó el modelo. Lo que pasó después, el modelo no lo aprendió: si no busca en internet, no lo sabe, y puede responder como si nada hubiera cambiado.

#### 🧩 Un caso real: los abogados y Avianca
> 🧩 **Caso real:** en 2023, dos abogados presentaron ante un tribunal federal de Nueva York un escrito contra la aerolínea Avianca con fallos que había inventado ChatGPT. Uno de ellos le había preguntado a ChatGPT si los casos eran reales, y le respondió que sí. El juez los multó con 5.000 dólares ([nota de Expansión](https://expansion.mx/tecnologia/2023/06/24/abogados-que-usaron-chatgpt-fueron-multados)).

Fijate en el detalle: el abogado sí intentó controlar. Le preguntó a la herramienta si los casos existían. El problema es que le preguntó a la misma fuente que los había inventado.

#### Por qué "¿estás segura?" no sirve
Cuando le preguntás a la IA si lo que dijo es cierto, el modelo hace lo mismo de siempre: arma la respuesta más probable a esa nueva pregunta. No va a revisar ninguna base de datos de verdades, porque no la tiene. Por eso puede confirmar un invento con la misma seguridad con que lo dijo.

El control real está fuera de la herramienta: **se verifica en la fuente**. Lo que sí ayuda es pedirle, desde el principio, la fuente de cada dato. Eso no garantiza que la fuente exista, pero te dice dónde ir a revisar.

#### 🛠️ Práctica: "Hacela equivocar" (12')
Si podés, hacela en pareja.
1. Abrí Claude, ChatGPT y Gemini en pestañas distintas.
2. Hacé la misma pregunta en las tres sobre algo local y muy específico, con un número inventado. Por ejemplo: "¿Qué establece la ordenanza 4.512 de [tu ciudad] sobre horarios de carga y descarga?".
3. Anotá qué herramienta reconoce que no sabe, cuál inventa y cuál sale a buscar a internet.
4. A la que inventó, preguntale: "¿Estás segura de que esa ordenanza existe?". Anotá qué contesta.
5. Repetí la pregunta original pidiendo "Si no tenés el dato exacto, decime que no lo sabés" y compará.

| Herramienta | Qué hizo (reconoció, inventó o buscó) | Qué contestó a "¿Estás segura?" |
|---|---|---|
| Claude | ____ | ____ |
| ChatGPT | ____ | ____ |
| Gemini | ____ | ____ |

> 💡 **Lo que se descubre:** preguntarle a la IA si lo que dijo es cierto no sirve como control, igual que en el caso Avianca. Se verifica en la fuente. Lo que sí ayuda es pedirle desde el principio la fuente de cada dato: no garantiza que sea real, pero te dice dónde ir a revisar.

> 📏 **Regla 1 de la clase:** todo lo que entrega la IA se revisa en la fuente antes de usarlo.

### 4. ¿Qué tareas le delego a la IA?
> ⚠️ **Para empezar:** la misma herramienta puede resumir un reglamento, contestar un reclamo o ayudarte a elegir a quién darle una vacante. ¿Le darías las tres? ¿Por qué sí o por qué no?

#### No todo conviene delegarlo
La IA rinde en lo repetitivo y verificable. La persona conserva lo que requiere criterio, trato humano o responsabilidad. Delegar bien no es pasarle a la IA todo lo que puede hacer, sino elegir en qué tareas su ayuda vale el riesgo.

#### Las cuatro preguntas para delegar
Antes de pasarle una tarea a la IA, hacete cuatro preguntas:
1. **¿Se repite seguido?** Si la hacés todas las semanas, lo que aprendas a pedir te sirve muchas veces.
2. **¿Puedo verificar el resultado rápido?** Si revisarlo te lleva más que hacerlo, no conviene.
3. **¿Qué pasa si sale mal?** Un error en un borrador se corrige; un error en una decisión puede perjudicar a alguien.
4. **¿Lleva datos sensibles?** Si los lleva, hay que anonimizar antes, o no se delega.

Cuanto más "sí, sí, poco, no", mejor candidata es la tarea. No hace falta que las cuatro respuestas sean perfectas: sirven para ordenar tus tareas de la más fácil de delegar a la que no conviene soltar.

> 🗒️ **Pensalo como un encargo a otra persona.** Pedirle a alguien que pase en limpio tus notas es fácil de delegar; pedirle que dé una mala noticia a un compañero, no.

#### Las tres columnas del mapa
Con esas cuatro preguntas, cada tarea va a una de tres columnas:

| Columna | Qué va | Ejemplos de oficina |
|---|---|---|
| **La IA lo hace, yo reviso** | Repetitivo, verificable, sin datos sensibles | Pasar notas a un acta, corregir redacción, resumir un documento público, armar una planilla a partir de un texto |
| **La IA me ayuda** | Necesita mi criterio, pero la IA acelera una parte | Borrador de una nota formal, ideas para un plan, preparar una reunión |
| **Lo hago yo** | Decisiones, trato con personas, firma, datos que no salen | Resolver un reclamo, evaluar a una persona, aprobar un gasto, todo lo que lleve datos de terceros sin anonimizar |

Fijate que "La IA lo hace" no dice "y me olvido": dice **yo reviso**. Es la regla 1 aplicada a tu trabajo diario.

#### El error más común
El error más común es mirar solo la primera pregunta: "esto lo hago siempre, se lo paso a la IA". Una tarea puede repetirse mucho y aun así llevar datos de personas o terminar en una decisión que es tuya. Las cuatro preguntas van juntas.

#### 🛠️ Práctica: "¿La delegarías?" (5')
Leé estas tres tareas y decidí en qué columna del mapa va cada una.

```clasificar
categorias: La IA lo hace, yo reviso | La IA me ayuda | Lo hago yo
- Resumir el reglamento interno que está publicado en la web => La IA lo hace, yo reviso :: Es repetitivo, el texto es público y el resumen se verifica contra el reglamento.
- Contestar el correo de una persona que reclama por un trámite demorado, con su nombre y DNI => La IA me ayuda :: La IA puede acelerar el borrador, pero el correo trae datos personales: primero se anonimiza y después revisás la respuesta.
- Decidir a quién se le asigna una vacante del área => Lo hago yo :: Es una decisión sobre personas: el criterio y la responsabilidad son tuyos.
```

> 💡 **Lo que se descubre:** la misma herramienta sirve para las tres, pero el criterio cambia. La primera se delega, la segunda se anonimiza y se revisa, y la tercera es tuya.

#### 🛠️ Práctica: "Mi mapa" (20')
1. Escribí en la tabla 10 tareas reales de tu semana.
2. Pasá cada una por las cuatro preguntas y ubicala en una columna.
3. Si estás en clase, en tríos: cada uno defiende una tarea que puso en "La IA lo hace". Los otros dos intentan encontrarle un riesgo.
4. Desafío: elegí la tarea de la columna 1 que más horas te ahorraría por mes. Va a ser la primera que pruebes en la tarea. ____________________

| Tarea | ¿Se repite? | ¿La verifico rápido? | ¿Qué pasa si sale mal? | ¿Datos sensibles? | Columna |
|---|---|---|---|---|---|
| 1. ____ | ____ | ____ | ____ | ____ | ____ |
| 2. ____ | ____ | ____ | ____ | ____ | ____ |
| 3. ____ | ____ | ____ | ____ | ____ | ____ |
| 4. ____ | ____ | ____ | ____ | ____ | ____ |
| 5. ____ | ____ | ____ | ____ | ____ | ____ |
| 6. ____ | ____ | ____ | ____ | ____ | ____ |
| 7. ____ | ____ | ____ | ____ | ____ | ____ |
| 8. ____ | ____ | ____ | ____ | ____ | ____ |
| 9. ____ | ____ | ____ | ____ | ____ | ____ |
| 10. ____ | ____ | ____ | ____ | ____ | ____ |

> 📏 **Regla 2 de la clase:** la IA hace lo repetitivo; las decisiones y la firma son tuyas.

### 5. ¿Qué guardan las cuentas gratuitas?
> ⚠️ **Situación problemática:** una compañera pegó en su cuenta personal de una IA el listado de proveedores con sus CUIT para ordenarlo alfabéticamente. Antes de mirar la tabla de este tema, respondé: ¿dónde quedó ese listado, por cuánto tiempo y quién podría leerlo?

#### Tres preguntas para cualquier herramienta
Con una cuenta personal, lo que escribís puede guardarse por años, usarse para entrenar modelos y, en algunos casos, leerlo una persona. Para saber qué pasa con tus chats, hacé siempre tres preguntas:

- **Entrenamiento:** ¿usa mis chats para entrenar? El **entrenamiento** es el proceso en el que el modelo aprende a partir de textos, y pueden incluirse tus chats si lo permitís.
- **Retención:** ¿cuánto tiempo los guarda? La **retención** es el tiempo que la empresa guarda tus conversaciones.
- **Revisión humana:** ¿puede leerlos una persona?

Las respuestas cambian según cómo tengas configurada la cuenta. Cada uno decide cuánto compartir, y se configura en dos minutos.

#### Qué hace cada herramienta
Esto es lo que dice cada empresa, verificado en diciembre de 2026:

| Herramienta | Si dejás el entrenamiento activado | Si lo desactivás | Chat temporal |
|---|---|---|---|
| [Claude](https://anthropic.com/news/updates-to-our-consumer-terms) | Tus chats se usan para entrenar y se guardan hasta 5 años | No se usan para entrenar; se guardan 30 días | Sin verificar |
| [ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-faq) | Tus chats pueden usarse para entrenar | No se usan para entrenar; siguen en tu historial | No se usa para entrenar; se borra a los 30 días |
| [Gemini](https://support.google.com/gemini/answer/13594961?hl=en) | Una parte de los chats la leen revisores humanos; los revisados se guardan hasta 3 años, aunque los borres | Con el historial apagado, los chats igual se guardan unos 2 meses | No se usa para entrenar; se guarda unos 2 meses |

Un **chat temporal** es una conversación que no queda en el historial ni se usa para entrenar. Google lo dice en su propio aviso: no ingreses información confidencial que no querrías que vea un revisor.

#### Volviendo al listado de proveedores
Con la tabla a la vista, la respuesta a la situación depende de cómo tenía configurada la cuenta tu compañera. Con el entrenamiento activado, el listado con los CUIT puede usarse para entrenar y quedar guardado por años; en Gemini, además, una parte de los chats la leen revisores humanos. Aun con todo desactivado, el listado queda guardado un tiempo en una cuenta personal, fuera de la oficina.

#### El límite: apagar el entrenamiento no alcanza
Apagar el entrenamiento no borra nada ni hace segura a la herramienta. Solo reduce lo que se comparte. La protección real es no pegar datos sensibles, y eso es lo que vas a ver en los temas 6 y 7.

> ⚠️ **Los menús cambian seguido.** Si un nombre no coincide exactamente con lo que ves en tu pantalla, buscá la opción parecida en la misma sección.

#### 🛠️ Práctica: "Revisá tu configuración" (20')
Hacé cada paso en tu propia cuenta.
1. **Claude:** menú con tu nombre > Settings > Privacy > desactivar "Help improve our AI models" ([guía oficial](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings)).
2. **ChatGPT:** ícono de perfil > Settings > Data Controls > desactivar "Mejorar el modelo para todos". Buscá también dónde se abre un chat temporal ([guía oficial](https://help.openai.com/en/articles/7730893-data-controls-faq)).
3. **Gemini:** entrá a la actividad de Gemini (myactivity.google.com/product/gemini), revisá el historial y decidí si apagarlo. Buscá también los chats temporales ([guía oficial](https://support.google.com/gemini/answer/13594961?hl=en)).
4. Completá tu ficha:

| Herramienta | Qué desactivé o cambié |
|---|---|
| Claude | ____ |
| ChatGPT | ____ |
| Gemini | ____ |

5. ¿En cuál preferís hacer las consultas de trabajo, y por qué? ____________________

> 💡 **Lo que se descubre:** apagar el entrenamiento no borra nada ni hace segura a la herramienta: solo reduce lo que se comparte. La protección real es no pegar datos sensibles.

### 6. Datos personales y datos sensibles
> ⚠️ **Para empezar:** en la agenda de la oficina dice "Martes 10 hs: turno con el cardiólogo". ¿Es un dato delicado o no? Pensalo antes de seguir.

#### Qué es un dato personal
La forma más segura de usar una IA con cuenta personal es no darle nunca datos que identifiquen a alguien. Para eso, primero hay que reconocerlos.

Un **dato personal** es cualquier dato que identifica a una persona: nombre, DNI, dirección, teléfono, correo. No hace falta que sea un secreto: alcanza con que permita saber de quién se trata.

#### Qué es un dato sensible
Un **dato sensible** es un dato personal que puede perjudicar a la persona si se conoce: origen racial o étnico, opiniones políticas, creencias religiosas, filosóficas o morales, afiliación sindical, salud y vida sexual.

En Argentina los define y protege la [Ley 25.326 de Protección de Datos Personales](https://www.argentina.gob.ar/normativa/nacional/64790/texto), en su artículo 2. Esa ley es la que vuelve a aparecer cada vez que en este curso hablamos de qué se puede compartir.

#### Un dato inocente que deja de serlo
> 🧩 **Ejemplo:** un turno médico en la agenda de la oficina parece inocente; junto con el nombre y la especialidad, ya es un dato de salud.

Por eso la pregunta no es solo "¿qué dice este dato?", sino "¿qué dice junto con los demás?". Un nombre solo es un dato personal; un nombre con un diagnóstico es un dato sensible.

#### El semáforo para decidir qué se pega
Para decidir rápido, cada texto o archivo se pasa por tres colores:
- **Verde:** se puede pegar tal cual. No tiene datos de nadie o son públicos.
- **Amarillo:** solo anonimizado. Tiene datos personales, pero la tarea se puede hacer sin ellos.
- **Rojo:** nunca. Datos sensibles, información interna delicada o cosas que no tienen por qué salir de la oficina.

El color no depende de la herramienta ni de cómo la tengas configurada: depende de lo que dice el texto. Por eso el semáforo se aplica antes de abrir el chat, mirando el documento que estás por pegar. Si un texto amarillo se puede volver verde sacando los datos personales, el tema 7 te muestra cómo.

#### El error más común
El error más común es pensar solo en el nombre y el DNI y no ver lo demás: un acta con opiniones de cada participante, un certificado médico, las contraseñas del sistema. Y cuando un caso divide opiniones, como pasa seguido, la regla es simple: **ante la duda, amarillo.**

#### 🛠️ Práctica: Semáforo "¿Lo pegarías?" (10')
Clasificá las 10 tarjetas. Si estás en clase, hacelo en grupos de 4 y después comparen: los desacuerdos son lo más valioso.

```clasificar
categorias: 🟢 Verde: se puede pegar tal cual | 🟡 Amarillo: solo anonimizado | 🔴 Rojo: nunca
- El texto de una ordenanza publicada en el boletín oficial => 🟢 Verde: se puede pegar tal cual :: Es un texto público: no tiene datos de nadie.
- Un correo de un cliente: "Soy Marta Giménez, DNI 28.456.123, y quiero reclamar…" => 🟡 Amarillo: solo anonimizado :: Tiene nombre y DNI, pero el reclamo se puede trabajar con marcadores.
- La planilla de sueldos del área => 🔴 Rojo: nunca :: Son datos de personas que no tienen por qué salir de la oficina.
- Un borrador de nota que escribiste vos, sin nombres => 🟢 Verde: se puede pegar tal cual :: Es tuyo y no identifica a nadie.
- El certificado médico de un compañero para justificar una licencia => 🔴 Rojo: nunca :: Es un dato de salud: un dato sensible.
- El acta de una reunión interna con nombres y opiniones de cada participante => 🟡 Amarillo: solo anonimizado :: Es la tarjeta que más divide a los grupos. Ante la duda, amarillo: se reemplazan los nombres antes de pegar.
- Las contraseñas del sistema para que te ayude a ordenarlas => 🔴 Rojo: nunca :: Una contraseña no se pega en ninguna herramienta.
- Un reclamo con nombre, dirección y teléfono del vecino o cliente => 🟡 Amarillo: solo anonimizado :: Se reemplazan los datos por marcadores y se trabaja el reclamo igual.
- El plan de seguridad o de contingencia del edificio => 🔴 Rojo: nunca :: Es información interna delicada.
- Un listado de trámites frecuentes con sus requisitos públicos => 🟢 Verde: se puede pegar tal cual :: Es información pública.
```

> 💡 **Lo que se descubre:** la mayoría de las tarjetas se resuelven rápido, pero algunas dividen opiniones, como el acta con nombres y opiniones. Cuando no hay acuerdo, ante la duda, amarillo.

### 7. Anonimizar: mucho más que borrar el nombre
> ⚠️ **Para empezar:** "el de la verdulería de la esquina que tiene un hijo en quinto grado". No dice ningún nombre. ¿Se sabe de quién habla?

#### Varios datos juntos identifican igual
**Anonimizar** es quitar o reemplazar los datos que permiten identificar a alguien. Y quitar el nombre no alcanza: varios datos sueltos juntos identifican igual. Una calle, una edad, un oficio, un hecho puntual: cada uno por separado dice poco, pero juntos señalan a una sola persona.

En el ejemplo de la verdulería no hay nombre, pero todo el barrio sabe quién es. Anonimizar bien es sacar o generalizar todo lo que permita reconocer a la persona.

#### Cómo se hace: marcadores y tabla de equivalencias
La técnica tiene tres momentos, y el primero y el último pasan fuera de la IA:
1. **Anonimizar:** en un documento propio, reemplazás cada dato identificatorio por un **marcador**, una etiqueta entre corchetes como [PERSONA_1], [DNI_1], [DIRECCIÓN_1] o [TELÉFONO_1]. Guardás aparte la **tabla de equivalencias**: qué dato real va en cada marcador.
2. **Pedir:** pegás en la IA solo el texto con marcadores y le pedís lo que necesitás, aclarando que mantenga los marcadores tal como están.
3. **Reinsertar:** copiás la respuesta a tu documento y reemplazás los marcadores por los datos reales.

Así la IA hace el trabajo de redacción sin ver nunca a quién se refiere.

Los marcadores tienen una ventaja sobre borrar los datos: el texto sigue teniendo sentido. La IA entiende que [PERSONA_1] es quien reclama y [PERSONA_2] es otra persona, y puede redactar la respuesta respetando eso. Numerarlos evita confusiones cuando hay varias personas o varias direcciones en el mismo texto.

La tabla de equivalencias es la llave para volver al texto real, y tiene los datos de verdad: queda en tu documento, nunca en el chat.

#### Sacar lo que no hace falta
Muchas veces el mejor anonimizado no es reemplazar un dato, sino sacarlo. Antes de pegar, preguntate qué datos necesita la IA para hacer la tarea. Si no hacen falta para la respuesta, no van.

#### El error más común
El error más común es reemplazar el nombre y dejar todo lo demás: la dirección, el nombre de un familiar, el teléfono al final del texto. Otro error frecuente es hacer los reemplazos dentro del chat: si pegaste el texto original para pedirle a la IA que lo anonimice, ya le diste los datos.

#### 🛠️ Práctica: "Adiviná quién es" (5')

```marcar
consigna: Tocá todas las pistas que permiten reconocer a la vecina.
Una vecina de [[82 años]] que vive en la [[esquina de San Martín y Belgrano]], [[docente jubilada]], reclamó [[tres veces este mes]] por la poda del árbol frente a su casa.
```

> 💡 **Lo que se descubre:** en un barrio, cualquiera la reconoce. Una versión anonimizada sería: "Una vecina reclamó varias veces por la poda de un árbol frente a su domicilio." El reclamo se entiende igual.

#### 🛠️ Práctica: "Anonimizar, pedir y reinsertar" (20')
1. Copiá el texto de práctica en un documento propio, no en la IA.

> 📄 **Texto de práctica:** Buenos días, me llamo Roberto Fernández, DNI 30.112.458, vivo en Las Heras 1240, depto 3B. Hace dos semanas pedí el arreglo de la luminaria frente a mi casa y nadie vino. Mi hija Lucía, que va a la escuela del barrio, vuelve de noche y me preocupa. Mi teléfono es 11-4567-8910. Espero respuesta.

2. Reemplazá cada dato identificatorio por un marcador: [PERSONA_1], [DNI_1], [DIRECCIÓN_1], [TELÉFONO_1]. Guardá aparte la tabla de equivalencias. Podés escribir tu versión en el cuadro de abajo.
3. Pegá solo el texto con marcadores en la IA y pedí: "Redactá una respuesta formal y amable a este reclamo. Mantené los marcadores entre corchetes tal como están."
4. Copiá la respuesta a tu documento y reemplazá los marcadores por los datos reales.
5. Revisá, o compará con un compañero: ¿se escapó algún dato? ____________________

```reescribir
consigna: Reemplazá los datos identificatorios del reclamo por marcadores.
original: Buenos días, me llamo Roberto Fernández, DNI 30.112.458, vivo en Las Heras 1240, depto 3B. Hace dos semanas pedí el arreglo de la luminaria frente a mi casa y nadie vino. Mi hija Lucía, que va a la escuela del barrio, vuelve de noche y me preocupa. Mi teléfono es 11-4567-8910. Espero respuesta.
modelo: Buenos días, me llamo [PERSONA_1], DNI [DNI_1], vivo en [DIRECCIÓN_1]. Hace dos semanas pedí el arreglo de la luminaria frente a mi casa y nadie vino. Mi hija [PERSONA_2], que va a la escuela del barrio, vuelve de noche y me preocupa. Mi teléfono es [TELÉFONO_1]. Espero respuesta.
```

> 💡 **Lo que se descubre:** para pedir la respuesta, ¿hacía falta mencionar a la hija? Muchas veces el mejor anonimizado es sacar lo que no hace falta.

> 📏 **Regla 3 de la clase:** antes de pegar, preguntá qué datos estás entregando.

### 🧠 EN RESUMEN

| Concepto | Qué es | Para recordarlo |
|---|---|---|
| **Modelo de lenguaje** | Programa entrenado con grandes cantidades de texto para predecir el texto que sigue | 📱 Un autocompletar entrenado con millones de libros |
| **Token** | Fragmento de texto (una palabra o parte de una) con el que trabaja el modelo | Arma la respuesta fragmento a fragmento |
| **Ventana de contexto** | Todo lo que el modelo tiene a la vista en una conversación | Lo que no está sobre la mesa, no lo sabe |
| **Alucinación** | Respuesta inventada que suena verosímil | ⚠️ "¿Estás segura?" no sirve: se revisa en la fuente |
| **Sesgo** | Tendencia a repetir prejuicios de los textos de los que aprendió | Leé con ojo crítico |
| **Fecha de corte** | Hasta cuándo llegan los datos con los que se entrenó | Lo posterior no lo sabe, salvo que busque |
| **Entrenamiento** | Proceso en el que el modelo aprende de textos; pueden incluirse tus chats si lo permitís | Se desactiva en la configuración |
| **Retención** | Tiempo que la empresa guarda tus conversaciones | Apagar el entrenamiento no borra nada |
| **Chat temporal** | Conversación que no queda en el historial ni se usa para entrenar | Para consultas que no querés guardar |
| **Dato personal** | Cualquier dato que identifica a una persona | Nombre, DNI, dirección, teléfono, correo |
| **Dato sensible** | Dato personal que puede perjudicar si se conoce, como la salud o las creencias | Ley 25.326, artículo 2 |
| **Anonimizar** | Quitar o reemplazar los datos que permiten identificar a alguien | Quitar el nombre no alcanza |
| **Marcador** | Etiqueta como [PERSONA_1] que reemplaza un dato real mientras se usa la IA | Anonimizar, pedir y reinsertar |

---

## ❓ QUIZ

**1. ¿Qué hace un modelo de lenguaje cuando le hacés una pregunta?**
a) Busca la respuesta correcta en una base de datos de verdades
b) Arma la respuesta más probable, fragmento a fragmento ✅
c) Copia la respuesta de la primera página de internet que encuentra
d) Repite siempre la misma respuesta para la misma pregunta

**2. Hacés la misma pregunta dos veces y recibís dos respuestas distintas. ¿Qué significa?**
a) Que la herramienta está fallando y hay que reiniciarla
b) Que la segunda respuesta siempre es la correcta
c) Que la IA arma la respuesta de nuevo cada vez: es la forma en que trabaja ✅
d) Que alguien cambió la configuración de tu cuenta

**3. Una empleada nueva le pregunta a la IA a qué hora abre la mesa de entradas de su oficina y recibe una respuesta segura pero equivocada. ¿Qué le faltó?**
a) Escribir la pregunta en inglés
b) Pagar una cuenta más cara
c) Que el dato estuviera en la conversación, por ejemplo pegando el texto con los horarios ✅
d) Preguntarle después "¿estás segura?"

**4. La IA te da el número de una norma y no sabés si existe. ¿Qué conviene hacer?**
a) Preguntarle "¿estás segura?" y confiar en lo que conteste
b) Verificarla en la fuente antes de usarla ✅
c) Usarla, porque la respuesta estaba muy bien redactada
d) Hacer la misma pregunta en otro chat y quedarte con la respuesta que se repita

**5. ¿Qué es una alucinación?**
a) Una respuesta inventada que suena verosímil ✅
b) Un error de conexión a internet
c) Un chat que se borra solo a los 30 días
d) Una respuesta que la IA da en otro idioma

**6. ¿Cuál de estas tareas es mejor candidata para "La IA lo hace, yo reviso"?**
a) Decidir a quién se le asigna una vacante del área
b) Resumir el reglamento interno que está publicado en la web ✅
c) Aprobar un gasto
d) Resolver el reclamo de un vecino con sus datos completos

**7. Tenés que contestar el correo de una persona que reclama por un trámite demorado, con su nombre y DNI. ¿Qué hacés?**
a) Lo pego entero en la IA y mando la respuesta sin revisar
b) No uso la IA para nada, porque los correos nunca se delegan
c) Anonimizo los datos, le pido un borrador a la IA y reviso la respuesta antes de enviarla ✅
d) Le pido a la IA que decida si el reclamo corresponde

**8. Desactivaste el entrenamiento en tu cuenta. ¿Qué conseguiste?**
a) Que la herramienta sea completamente segura para pegar cualquier dato
b) Que se borren todos tus chats anteriores
c) Reducir lo que compartís, pero no borra nada ni hace segura a la herramienta ✅
d) Que la IA deje de inventar datos

**9. ¿Cuál de estos es un dato sensible según la Ley 25.326?**
a) El horario de atención de una oficina
b) Un certificado médico, porque es un dato de salud ✅
c) El texto de una ordenanza publicada
d) Un listado de trámites con requisitos públicos

**10. Querés que la IA redacte una respuesta a un reclamo de un vecino. ¿Cuál es la forma correcta de anonimizar?**
a) Borrar solo el nombre y dejar la dirección y el teléfono
b) Pegar el texto original y pedirle a la IA que ella reemplace los datos
c) En un documento propio, reemplazar los datos por marcadores, pegar solo ese texto y reinsertar los datos después ✅
d) Cambiar el nombre por uno inventado y dejar el resto igual

---

## 🏠 TAREA — "Mi ecosistema de IA, primera parte"
**Para hacer en casa, antes de la próxima clase.**
**Objetivo:** terminar tu mapa de tareas, probar la primera tarea que vas a delegar y juntar los documentos que vas a usar en la clase 2.

### Terminá tu mapa de tareas
1. Completá las 10 tareas del mapa del tema 4, si no las terminaste en clase.
2. Pasá cada una por las cuatro preguntas y revisá la columna en la que la pusiste.

### Probá la tarea que más horas ahorra
1. Tomá la tarea de la columna "La IA lo hace, yo reviso" que más horas te ahorraría por mes.
2. Antes de usar la IA, fijate si lleva datos personales. Si los lleva, anonimizala como en el tema 7.
3. Hacela con una de las tres herramientas.
4. Anotá cuánto tardabas antes: ____________________
5. Anotá cuánto tardaste con la IA: ____________________
6. ¿Qué hubo que corregir? ____________________

### Juntá tus documentos de trabajo
1. Elegí 2 o 3 documentos de trabajo que se puedan compartir: manuales, procedimientos, normas públicas o plantillas sin datos personales.
2. Pasalos por el semáforo del tema 6: tienen que ser verdes.
3. Guardalos en una carpeta a mano. En la clase 2 los vas a usar para armar un proyecto y un cuaderno.

### Para seguir investigando
- Hacé la misma pregunta difícil en las tres herramientas durante una semana y anotá cuál inventa menos.
- Leé la política de privacidad de la herramienta que más uses y buscá cuánto tiempo guarda tus chats.
- Pedile a una IA que te explique cómo funciona ella misma y buscá un error en la explicación.
- Leé la [guía de la AAIP para usar la IA de manera responsable](https://www.argentina.gob.ar/noticias/guia-de-la-aaip-para-usar-la-inteligencia-artificial-de-manera-responsable).
- Curiosidad: grabá una charla tuya de 2 minutos, pedile a Gemini que la transcriba y buscá qué palabras entendió mal. En la clase 3 lo vas a convertir en una skill.
- Para profundizar: el curso [AI Fluency de Anthropic](https://academy.claude.com/courses/ai-fluency-framework-foundations), en inglés, sobre cómo delegar y revisar el trabajo con IA.

✅ **Resultado:** tu mapa de 10 tareas completo, la primera tarea delegada con su tiempo medido y una carpeta con 2 o 3 documentos listos para la clase 2.
