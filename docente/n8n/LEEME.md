# Progreso y claves del Campus con n8n y MongoDB Atlas

El Campus es un sitio estático: **nunca habla directo con la base**, porque la credencial quedaría a la vista en el navegador. Guarda y lee el progreso a través de webhooks de n8n, y n8n habla con MongoDB Atlas con la credencial guardada en n8n.

```
Campus (navegador) ──POST {clave}──▶ webhook de n8n ──credencial de n8n──▶ MongoDB Atlas
```

Los nombres, los correos y las claves en texto quedan **solo en la planilla** "Claves del Campus". La base guarda únicamente el SHA-256 de cada clave y el avance (qué lecciones y actividades se hicieron). El Campus no pide ni muestra datos personales.

Mientras `webhookLeer` o `webhookGuardar` estén vacíos en `campus-config.js`, el Campus funciona como siempre (guarda en el dispositivo) y no muestra el botón Mi progreso.

## Archivos

| Archivo | Qué es |
|---|---|
| `leer-progreso.json` | Flujo "Campus: leer progreso". |
| `guardar-progreso.json` | Flujo "Campus: guardar progreso" (también borra). |
| `enviar-claves.json` | Flujo "Campus: enviar claves", con la verificación de docente. |
| `pedir-clave.json` | Flujo "Campus: pedir clave": el formulario "¿Perdiste tu clave o no tenés una?". |
| `correo-ejemplo.html` | Cómo se ve el correo, con datos ficticios. |
| `../../campus-config.js` | Las direcciones de los webhooks que usa el Campus. |
| `../pruebas/claves-n8n.test.js` | Prueba los flujos: `node docente/pruebas/claves-n8n.test.js` |

Ningún flujo trae credenciales, direcciones privadas ni datos.

## Lo que guarda la base

Base `campus` (o el nombre que elijas), tres colecciones:

| Colección | Documento | Quién lo escribe |
|---|---|---|
| `claves` | `{ id, emitida, docente, usada }` | `id`, `emitida` y `docente`: el envío de claves, según la columna Docente de la planilla. `usada`: el primer ingreso. |
| `progreso` | `{ id, datos, actualizado }` | El flujo guardar progreso. |
| `pedidos` | `{ id, fecha, tipo }` | El flujo pedir clave, para los límites. `id` es el SHA-256 del correo (nunca el correo). Se borran solos a las 24 horas. |

`id` es el SHA-256 (hexadecimal) de la clave sin guiones ni espacios, en mayúsculas. Con el `id` no se puede reconstruir la clave.

## Los flujos

Todos los webhooks aceptan solo POST y solo el origen del Campus. El Campus manda la clave en el cuerpo (`{ "clave": "..." }`), nunca en la dirección.

### 1. Leer progreso (`campus-leer`)
1. **Validar clave**: formato y carácter de control, con el mismo algoritmo de `claves.js`. Si no vale → **Responder 401**.
2. **Hash de la clave** → **Buscar clave** en `claves`. Si no está registrada → **Responder 401**. Así nadie crea cuentas inventando claves.
3. **Buscar progreso** → **Armar respuesta**: `{ datos, docente, nueva }`.
4. **Anotar primer ingreso** (`usada`) y **Responder con el progreso**.

### 2. Guardar progreso (`campus-guardar`)
1. La misma validación que el flujo 1.
2. Si el cuerpo trae `borrar: true` → **Borrar progreso**. La clave sigue valiendo.
3. Si no, **Buscar progreso** → **Mezclar**: por cada dato gana el más reciente, y descarta lo que no se sincroniza (los exámenes y los datos internos). Si el resultado es demasiado grande → **Responder 413**.
4. **Guardar en la base** (crea el documento si no existe) → **Responder OK**.

### 3. Verificación de docente (dentro de `enviar-claves.json`)
Si el envío lo pidió el Campus: **Validar clave** → **Hash de la clave** → **Buscar docente** (`{ id, docente: true }`). Si no hay documento → **Responder 403** y el flujo no hace nada más. Esconder el botón no alcanza, porque el Campus es público: la verificación real está acá.

El botón **Enviar claves** solo aparece si la cuenta es docente y `webhookEnviarClaves` tiene una dirección.

### 4. Envío de claves (`campus-enviar-claves` o a mano)
1. **Leer planilla** → **Elegir pendientes** (Estado *Pendiente* o vacío, con correo; como máximo `limitePorEnvio`). También lee la columna **Docente**.
2. **Bytes al azar** → **Armar claves y correos**: genera las claves que faltan, sin repetir ninguna de la planilla. Si un correo ya tiene clave, se reenvía la misma.
3. **Hash de cada clave** → **Registrar clave** en `claves`, con `docente: true` si la fila dice Sí en Docente, o `false` si no.
4. **Enviar correo** (Gmail). Si un envío falla, sigue con los demás.
5. **Anotar en la planilla**: *Enviada* con fecha y hora, o *Error*.
6. **Contar** → **Responder al Campus** con `{ enviadas, pendientes, errores }`.

### 5. Pedir clave (`campus-pedir-clave`)
El formulario "¿Perdiste tu clave o no tenés una?" del panel Mi progreso manda `{ correo, nombre, sitio }`.
1. **Validar pedido**: si el correo no tiene formato válido → **Responder 400**. Si no, **Responder OK** enseguida, siempre igual, mande o no el correo: así nadie averigua qué correos están en la planilla.
2. Si el campo escondido `sitio` vino completo (lo llenan los bots), no hace nada más.
3. **Hash del correo** → **Borrar pedidos viejos** y **Pedidos de hoy** (colección `pedidos`) → **Leer planilla** → **Decidir**:
   - Límites (en el nodo **Configuración**): 3 pedidos por correo cada 24 horas, 15 minutos entre uno y otro, 30 claves nuevas y 100 pedidos en total por día. Si se pasa, no manda nada.
   - Si el correo ya tiene clave en la planilla, **reenvía la misma**: el progreso sigue igual.
   - Si no, genera una clave nueva, la registra en `claves` (con Docente si su fila dice Sí) y la manda.
4. **Enviar correo** (el mismo correo que el envío de claves) → **Agregar fila** (correo nuevo) o **Actualizar fila** (Clave, Estado *Enviada* o *Error*, Enviada el) → **Anotar pedido**.

Las claves salen solas, sin que nadie las apruebe: cualquiera que escriba un correo recibe una. Los límites cuidan el cupo diario de Gmail, que comparte con el envío de claves.

Si cambiás el algoritmo de `claves.js`, copiá el bloque marcado "bloque compartido con n8n" en todos los nodos **Validar clave**, en **Armar claves y correos** y en **Decidir** (pedir clave). La prueba avisa si quedaron distintos.

## Lo que tenés que hacer, una vez

### 1. MongoDB Atlas (proyecto "Plataforma Cursos UTEC")
1. **Clusters**: si no hay uno, creá un cluster (el gratuito M0 alcanza), en la región más cercana (por ejemplo São Paulo).
2. **Browse Collections > Create Database**: base `campus`, colección `claves`. Después creá la colección `progreso`.
3. En cada colección, pestaña **Indexes > Create Index**: `{ "id": 1 }` con **unique** activado.
4. **Database Access > Add New Database User**: usuario solo para n8n, con contraseña generada y el rol **readWrite** sobre la base `campus` únicamente (Specific Privileges), no "Atlas admin".
5. **Network Access > Add IP Address**: la IP pública del servidor de n8n en Hostinger. Evitá `0.0.0.0/0`.
6. **Connect > Drivers**: copiá la cadena de conexión (`mongodb+srv://...`). Va solo en n8n; no la pegues en el repositorio ni en el Campus.

En Atlas no hay que tocar nada a mano después: los docentes se marcan desde la planilla.

### 2. La planilla
1. En tu Drive, la planilla **Claves del Campus**, pestaña **Hoja 1**, con estas columnas en la fila 1, escritas así:

   | Nombre | Correo | Clave | Estado | Docente | Enviada el |
   |---|---|---|---|---|---|

2. **Docente**: *Sí*, *Si* o *X* marca a un docente; vacía, es alumno.
3. Anotate vos en la primera fila con Docente **Sí** y Estado **Pendiente**. La columna Clave la completa n8n.
4. No compartas la planilla: quien la vea ve todas las claves.

Para reenviarle la clave a alguien, cambiá su Estado a **Pendiente**. Para que alguien que ya tiene clave pase a ser docente (o deje de serlo), cambiá su Docente y poné su Estado en **Pendiente**: el envío actualiza la base y le reenvía la misma clave.

### 3. n8n
Los tres flujos ya están publicados en n8n. Las credenciales de Google Sheets y Gmail son de la cuenta **prof.jgabimollo**; la de MongoDB, la del usuario del paso 1.4. Para volver a armarlos desde cero:

1. **Credentials > Add credential > MongoDB**: tipo *Connection String*, pegá la cadena del paso 1.6 con el usuario y la contraseña, y Database `campus`.
2. **Import from file** de los tres flujos: `leer-progreso.json`, `guardar-progreso.json` y `enviar-claves.json`.
3. En cada nodo de MongoDB, elegí esa credencial. En **Leer planilla** y **Anotar en la planilla**, la de Google Sheets; en **Enviar correo**, la de Gmail.
4. En el nodo **Configuración** de "enviar claves", reemplazá `COMPLETAR_ID_DE_LA_PLANILLA` por el id de la planilla (lo que está entre `/d/` y `/edit` en su dirección). `urlCampus` ya tiene la dirección pública del Campus (`https://cursosutec.juangabrielmollo.com.ar/`). `limitePorEnvio` queda en 450: Gmail gratuito envía a unos 500 destinatarios por día; lo que no entra queda Pendiente.
5. Los webhooks ya aceptan solo los orígenes del Campus, en **Options > Allowed Origins**: `https://cursosutec.juangabrielmollo.com.ar,https://alfabetizacion-digital-steel.vercel.app`. Si el Campus cambia de dirección, cambialo en los tres.
6. En **Anotar en la planilla**, revisá que la columna para buscar la fila sea `row_number`.
7. Los flujos vienen con **Save successful production executions** en *Do not save*: así n8n no guarda claves, nombres ni correos. Las ejecuciones con error sí se guardan; borralas cuando las revises.
8. Activá los tres flujos. Si las **Production URL** cambian, copialas en `campus-config.js`.

### 4. El Campus
`campus-config.js` ya tiene las tres direcciones:

```js
webhookLeer: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-leer",
webhookGuardar: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-guardar",
webhookEnviarClaves: "https://n8n-vv8a.srv2110018.hstgr.cloud/webhook/campus-enviar-claves",
```

Con el Campus publicado, aparece el botón **Mi progreso**.

### 5. Tu cuenta de docente
1. Con tu fila en Docente **Sí** y Estado **Pendiente**, en n8n abrí "Campus: enviar claves" y tocá **Test workflow** (disparador manual). Te llega tu clave, ya registrada como docente.
2. Entrá al Campus con esa clave (Mi progreso > Tengo una clave): aparece **Enviar claves**.
3. Antes de enviar al grupo, probá con otro correo tuyo como Pendiente y Docente vacío: esa clave entra, pero no ve Enviar claves.

### 6. "¿Perdiste tu clave o no tenés una?"
1. Importá `pedir-clave.json` como los otros: credencial de MongoDB en sus cuatro nodos de MongoDB, Google Sheets en **Leer planilla**, **Agregar fila** y **Actualizar fila**, y Gmail en **Enviar correo**. En **Configuración**, el id de la planilla.
2. Activalo y copiá su **Production URL** en `webhookPedirClave` de `campus-config.js`. Con eso el panel muestra el formulario.
3. Probalo con un correo tuyo que esté en la planilla (te llega la misma clave) y con uno que no esté (te llega una nueva y aparece la fila).

`formularioClave` sigue sirviendo para enlazar otro formulario, pero solo se usa si `webhookPedirClave` está vacío.

## Un límite del nodo Gmail

El nodo Gmail envía HTML o texto, no las dos versiones juntas. El flujo envía el HTML; la versión en texto está en el campo `texto`. Si querés las dos, usá **Send Email** (SMTP de Gmail con contraseña de aplicación) con **Email Format: Both**.
