# Envío de claves del Campus con n8n

Este flujo envía por correo la clave del Campus a cada estudiante que figura como **Pendiente** en la planilla "Claves del Campus". Lo dispara el botón **Enviar claves** del panel Mi progreso (solo lo ven las cuentas de docente) o el disparador manual dentro de n8n.

Los nombres, los correos y las claves quedan **solo en la planilla**. El Campus y Firebase no guardan ningún dato personal: el Campus manda al webhook su credencial de sesión y recibe tres números.

## Archivos

| Archivo | Qué es |
|---|---|
| `enviar-claves.json` | El flujo para importar en n8n. No trae datos, credenciales ni direcciones privadas. |
| `correo-ejemplo.html` | Cómo se ve el correo, con datos ficticios. Abrilo en el navegador. |
| `../pruebas/claves-n8n.test.js` | Prueba que las claves del flujo valen en el Campus: `node docente/pruebas/claves-n8n.test.js` |
| `../pruebas/reglas.test.mjs` | Prueba las reglas de Firestore con el emulador (las instrucciones están al principio del archivo). |

## Lo que tenés que hacer, una vez

### 1. Firebase
1. En la consola de Firebase, creá el proyecto (plan gratuito Spark, sin Google Analytics).
2. En **Authentication**, activá **Correo electrónico/contraseña** y, en la configuración, la protección contra la enumeración de correos.
3. En **Firestore Database**, creá la base en modo producción, en la región más cercana (por ejemplo `southamerica-east1`).
4. En **Reglas** de Firestore, pegá el contenido de `firestore.rules` (en la raíz del repositorio) y publicalas.
5. En la configuración del proyecto, agregá una **app web** y copiá el objeto de configuración en `firebase-config.js` (raíz del repositorio), en `window.FIREBASE_CONFIG`.
6. En Authentication, en **Dominios autorizados**, agregá el dominio donde está publicado el Campus.

Mientras `apiKey` esté vacío en `firebase-config.js`, el Campus funciona como siempre y no muestra el botón Mi progreso.

### 2. La planilla
1. En tu Drive, creá la planilla **Claves del Campus**, con una hoja llamada **Claves** y estas columnas en la fila 1, escritas exactamente así:

   | Nombre | Correo | Clave | Estado | Enviada el |
   |---|---|---|---|---|

2. Anotate vos en la primera fila: tu nombre, tu correo y Estado **Pendiente**. La columna Clave queda vacía: la completa n8n.
3. No compartas la planilla: quien la vea ve todas las claves, y con una clave se ve el avance de esa persona.

Una fila se envía si su Estado es **Pendiente** o está vacío y tiene correo. Si un correo ya tiene clave en alguna fila, se reenvía la misma, nunca una nueva. Para reenviarle la clave a alguien, cambiá su Estado a **Pendiente**.

### 3. n8n
1. En n8n, **Import from file** y elegí `enviar-claves.json`.
2. Abrí el nodo **Configuración** y completá los tres campos:
   - `idPlanilla`: el id de la planilla (lo que está entre `/d/` y `/edit` en su dirección).
   - `proyectoFirebase`: el id del proyecto de Firebase.
   - `urlCampus`: la dirección del Campus, por ejemplo `https://tu-usuario.github.io/tu-repo/`.
   - `limitePorEnvio` queda en 450: una cuenta gratuita de Gmail envía a unos 500 destinatarios por día. Lo que no entra queda Pendiente para la próxima vez.
3. En el nodo **Botón Enviar claves**, en **Options > Allowed Origins**, reemplazá `COMPLETAR_DIRECCION_DEL_CAMPUS` por el origen del Campus, sin la ruta (por ejemplo `https://tu-usuario.github.io`).
4. En **Leer planilla** y **Anotar en la planilla**, elegí tu credencial de Google Sheets. En **Anotar en la planilla**, revisá que la columna para buscar la fila sea `row_number` (si n8n no la muestra, tocá el ícono para recargar las columnas).
5. En **Enviar correo**, elegí tu credencial de Gmail.
6. En la configuración del flujo (**Settings**), dejá **Save successful production executions** en *Do not save*, así n8n no guarda los nombres y correos de cada envío. Las ejecuciones con error sí se guardan para que veas qué pasó: borralas cuando las revises.
7. Activá el flujo y copiá la dirección de producción del webhook (**Production URL** del nodo Botón Enviar claves).

### 4. Tu cuenta de docente
1. En n8n, abrí el flujo y tocá **Test workflow** (usa el disparador manual). Te llega tu clave por correo.
2. Entrá al Campus con esa clave (Mi progreso > Tengo una clave) y copiá el **Identificador técnico** que aparece abajo del panel.
3. En Firestore, creá la colección `docentes` con un documento cuyo id sea ese identificador y un campo `webhook` (texto) con la dirección del paso 3.7.
4. Volvé a abrir Mi progreso: ahora aparece **Enviar claves**.
5. Antes de enviar al grupo, probá con tu propio correo: anotate en otra fila como Pendiente y tocá Enviar claves.

### 5. Opcional: "Pedí tu clave"
Un formulario con nombre y correo (de Google o un Form Trigger de n8n) que agregue la fila con Estado **Pendiente**. Pasá el enlace a `firebase-config.js`, en `CAMPUS_OPCIONES.formularioClave`, y el panel muestra **No tengo clave: pedila acá**. Conviene que envíes vos con el botón después de mirar la lista: si el envío fuera automático, cualquiera que encuentre el formulario podría hacer que tu Gmail escriba a direcciones ajenas.

## Cómo se protege el webhook

El Campus es un sitio público: esconder el botón o la dirección no alcanza. Por eso:

1. El Campus manda un POST con `Authorization: Bearer <token de la sesión>` y el `uid` en el cuerpo.
2. **Verificar docente** pide a Firestore `docentes/{uid}` con ese mismo token. Firestore lo entrega solo si el token es válido, es de ese `uid` y el documento existe. Si no, el flujo responde 403 y no hace nada más.
3. El webhook acepta solo POST y solo el origen del Campus, y cada ejecución procesa como máximo `limitePorEnvio` filas.

## Qué hace el flujo, paso a paso

1. **Botón Enviar claves** (webhook) o **Ejecutar a mano** → **Configuración**.
2. Si lo pidió el Campus: **Verificar docente** → si no es docente, **Responder 403**.
3. **Leer planilla** → **Elegir pendientes**.
4. **Bytes al azar** (nodo Crypto) → **Armar claves y correos**: genera las claves que faltan con el mismo algoritmo de `claves.js`, copiado tal cual, sin repetir ninguna de la planilla.
5. **Enviar correo** (Gmail). Si un envío falla, el flujo sigue con los demás.
6. **Resultado de cada envío** → **Anotar en la planilla**: Estado *Enviada* con fecha y hora, o *Error*.
7. **Contar** → **Responder al Campus** con `{ enviadas, pendientes, errores }`.

Si cambiás el algoritmo de `claves.js`, hay que copiar el bloque marcado "bloque compartido con n8n" también en el nodo **Armar claves y correos**. La prueba `claves-n8n.test.js` avisa si quedaron distintos.

## Un límite del nodo Gmail

El nodo Gmail envía el correo en HTML o en texto, no las dos versiones juntas. El flujo envía el HTML; la versión en texto simple ya está armada en el campo `texto` de cada correo. Si querés las dos, cambiá el nodo Gmail por **Send Email** (SMTP de Gmail con una contraseña de aplicación), con **Email Format: Both**, `{{ $json.html }}` y `{{ $json.texto }}`.
