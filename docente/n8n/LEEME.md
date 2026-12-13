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
| `correo-ejemplo.html` | Cómo se ve el correo, con datos ficticios. |
| `../../campus-config.js` | Las direcciones de los webhooks que usa el Campus. |
| `../pruebas/claves-n8n.test.js` | Prueba los flujos: `node docente/pruebas/claves-n8n.test.js` |

Ningún flujo trae credenciales, direcciones privadas ni datos.

## Lo que guarda la base

Base `campus` (o el nombre que elijas), dos colecciones:

| Colección | Documento | Quién lo escribe |
|---|---|---|
| `claves` | `{ id, emitida, usada, docente }` | `id` y `emitida`: el envío de claves. `usada`: el primer ingreso. `docente: true`: vos, a mano. |
| `progreso` | `{ id, datos, actualizado }` | El flujo guardar progreso. |

`id` es el SHA-256 (hexadecimal) de la clave sin guiones ni espacios, en mayúsculas. Es el mismo valor que el panel muestra como **Identificador técnico**. Con el `id` no se puede reconstruir la clave.

## Los cuatro flujos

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
1. **Leer planilla** → **Elegir pendientes** (Estado *Pendiente* o vacío, con correo; como máximo `limitePorEnvio`).
2. **Bytes al azar** → **Armar claves y correos**: genera las claves que faltan, sin repetir ninguna de la planilla. Si un correo ya tiene clave, se reenvía la misma.
3. **Hash de cada clave** → **Registrar clave** en `claves`.
4. **Enviar correo** (Gmail). Si un envío falla, sigue con los demás.
5. **Anotar en la planilla**: *Enviada* con fecha y hora, o *Error*.
6. **Contar** → **Responder al Campus** con `{ enviadas, pendientes, errores }`.

Si cambiás el algoritmo de `claves.js`, copiá el bloque marcado "bloque compartido con n8n" en todos los nodos **Validar clave** y en **Armar claves y correos**. La prueba avisa si quedaron distintos.

## Lo que tenés que hacer, una vez

### 1. MongoDB Atlas (proyecto "Plataforma Cursos UTEC")
1. **Clusters**: si no hay uno, creá un cluster (el gratuito M0 alcanza), en la región más cercana (por ejemplo São Paulo).
2. **Browse Collections > Create Database**: base `campus`, colección `claves`. Después creá la colección `progreso`.
3. En cada colección, pestaña **Indexes > Create Index**: `{ "id": 1 }` con **unique** activado.
4. **Database Access > Add New Database User**: usuario solo para n8n, con contraseña generada y el rol **readWrite** sobre la base `campus` únicamente (Specific Privileges), no "Atlas admin".
5. **Network Access > Add IP Address**: la IP pública del servidor de n8n en Hostinger. Evitá `0.0.0.0/0`.
6. **Connect > Drivers**: copiá la cadena de conexión (`mongodb+srv://...`). Va solo en n8n; no la pegues en el repositorio ni en el Campus.

### 2. La planilla
1. En tu Drive, creá la planilla **Claves del Campus**, con una hoja **Claves** y estas columnas en la fila 1, escritas así:

   | Nombre | Correo | Clave | Estado | Enviada el |
   |---|---|---|---|---|

2. Anotate vos en la primera fila con Estado **Pendiente**. La columna Clave la completa n8n.
3. No compartas la planilla: quien la vea ve todas las claves.

Para reenviarle la clave a alguien, cambiá su Estado a **Pendiente**.

### 3. n8n
1. **Credentials > Add credential > MongoDB**: tipo *Connection String*, pegá la cadena del paso 1.6 con el usuario y la contraseña, y Database `campus`.
2. **Import from file** de los tres flujos: `leer-progreso.json`, `guardar-progreso.json` y `enviar-claves.json`.
3. En cada nodo de MongoDB, elegí esa credencial. En **Leer planilla** y **Anotar en la planilla**, tu credencial de Google Sheets; en **Enviar correo**, la de Gmail.
4. En cada webhook (**Campus pide su progreso**, **Campus guarda su progreso**, **Botón Enviar claves**), en **Options > Allowed Origins**, reemplazá `COMPLETAR_DIRECCION_DEL_CAMPUS` por el origen del Campus, sin la ruta (por ejemplo `https://tu-usuario.github.io`).
5. En el nodo **Configuración** de "enviar claves":
   - `idPlanilla`: lo que está entre `/d/` y `/edit` en la dirección de la planilla.
   - `urlCampus`: la dirección completa del Campus, la que va en el correo.
   - `limitePorEnvio` queda en 450: Gmail gratuito envía a unos 500 destinatarios por día. Lo que no entra queda Pendiente.
6. En **Anotar en la planilla**, revisá que la columna para buscar la fila sea `row_number`.
7. Los flujos ya vienen con **Save successful production executions** en *Do not save*: así n8n no guarda claves, nombres ni correos. Las ejecuciones con error sí se guardan; borralas cuando las revises.
8. Activá los tres flujos y copiá la **Production URL** de cada webhook.

### 4. El Campus
En `campus-config.js` (raíz del repositorio) pegá las tres direcciones:

```js
webhookLeer: "https://.../webhook/campus-leer",
webhookGuardar: "https://.../webhook/campus-guardar",
webhookEnviarClaves: "https://.../webhook/campus-enviar-claves",
```

Publicá el Campus. Desde ahí aparece el botón **Mi progreso**.

### 5. Tu cuenta de docente
1. En n8n, abrí "Campus: enviar claves" y tocá **Test workflow** (disparador manual). Te llega tu clave.
2. Entrá al Campus con esa clave (Mi progreso > Tengo una clave) y copiá el **Identificador técnico** del panel.
3. En Atlas, **Browse Collections > campus > claves**, buscá `{ "id": "<ese identificador>" }` y agregale el campo `docente` de tipo **Boolean** en `true`.
4. Volvé a abrir Mi progreso: aparece **Enviar claves**.
5. Antes de enviar al grupo, probá con otro correo tuyo como Pendiente.

### 6. Opcional: "Pedí tu clave"
Un formulario (Google o Form Trigger de n8n) que agregue la fila con Estado **Pendiente**. Pegá su enlace en `formularioClave` de `campus-config.js` y el panel muestra **No tengo clave: pedila acá**. Conviene que el envío siga siendo con el botón, después de mirar la lista: si fuera automático, cualquiera podría hacer que tu Gmail escriba a direcciones ajenas.

## Un límite del nodo Gmail

El nodo Gmail envía HTML o texto, no las dos versiones juntas. El flujo envía el HTML; la versión en texto está en el campo `texto`. Si querés las dos, usá **Send Email** (SMTP de Gmail con contraseña de aplicación) con **Email Format: Both**.
