/* Prueba los nodos Code de los flujos de n8n contra claves.js del Campus.
   Uso, desde la raíz del repositorio:  node docente/pruebas/claves-n8n.test.js */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const assert = require("assert");
const raiz = path.join(__dirname, "..", "..");
const C = require(path.join(raiz, "claves.js"));
const cargar = f => JSON.parse(fs.readFileSync(path.join(raiz, "docente/n8n", f), "utf8"));
const flujo = cargar("enviar-claves.json"), leerF = cargar("leer-progreso.json"), guardarF = cargar("guardar-progreso.json");
const pedirF = cargar("pedir-clave.json");
const nodo = (n, f = flujo) => f.nodes.find(x => x.name === n);
let pruebas = 0;
const prueba = (nombre, fn) => { fn(); pruebas++; console.log("✔", nombre); };

// 1. claves.js
prueba("el alfabeto tiene 31 caracteres sin O, 0, I, 1 ni L", () => {
  assert.strictEqual(C.ALFABETO.length, 31);
  for (const c of "O0I1L") assert(!C.ALFABETO.includes(c));
});
prueba("10.000 claves generadas son válidas, distintas y con el formato", () => {
  const vistas = new Set();
  for (let i = 0; i < 10000; i++) {
    const k = C.generar();
    assert.match(k, /^[2-9A-HJKMNP-Z]{4}(-[2-9A-HJKMNP-Z]{4}){3}$/);
    assert(C.esValida(k));
    vistas.add(k);
  }
  assert.strictEqual(vistas.size, 10000);
});
prueba("acepta minúsculas, espacios y sin guiones", () => {
  const k = C.generar();
  assert(C.esValida(k.toLowerCase()));
  assert(C.esValida(k.replace(/-/g, " ")));
  assert(C.esValida(k.replace(/-/g, "")));
});
prueba("detecta cualquier carácter cambiado y cualquier par vecino invertido", () => {
  for (let n = 0; n < 200; n++) {
    const k = C.normalizar(C.generar());
    for (let i = 0; i < 16; i++) {
      for (const c of C.ALFABETO) if (c !== k[i]) assert(!C.esValida(k.slice(0, i) + c + k.slice(i + 1)));
      if (i < 15 && k[i] !== k[i + 1]) assert(!C.esValida(k.slice(0, i) + k[i + 1] + k[i] + k.slice(i + 2)));
    }
  }
});
prueba("explica el problema de una clave mal escrita", () => {
  assert.match(C.problema("ABC"), /16 caracteres/);
  assert.match(C.problema("O000-0000-0000-0000"), /O, 0, I, 1 ni L/);
  assert.strictEqual(C.problema(C.generar()), "");
});

// 2. El bloque compartido es idéntico en claves.js y en el flujo
const marca = /\/\/ --- inicio del bloque compartido con n8n ---[\s\S]*?\/\/ --- fin del bloque compartido con n8n ---/;
const jsArmar = nodo("Armar claves y correos").parameters.jsCode;
prueba("los nodos Code usan el mismo algoritmo que claves.js, copiado tal cual", () => {
  const original = fs.readFileSync(path.join(raiz, "claves.js"), "utf8").match(marca)[0];
  for (const [f, n] of [[flujo, "Armar claves y correos"], [flujo, "Validar clave"], [leerF, "Validar clave"], [guardarF, "Validar clave"], [pedirF, "Decidir"]]) {
    const js = nodo(n, f).parameters.jsCode;
    assert.strictEqual(js.match(marca)[0], original, f.name + " / " + n);
    assert(!/Math\.random/.test(js));
  }
});

// 3. Los nodos Code, con datos ficticios
function correr(js, entrada, otros) {
  const $ = n => ({ first: () => otros[n][0], all: () => otros[n] });
  const $input = { all: () => entrada, first: () => entrada[0] };
  const $now = { setZone: () => ({ toFormat: () => "01/01/2027 10:00" }) };
  return new Function("$", "$input", "$now", js)($, $input, $now);
}
const cfg = [{ json: { urlCampus: "https://ejemplo.invalid/campus/", limitePorEnvio: 3 } }];
const existente = C.generar();
const planilla = [
  { json: { row_number: 2, Nombre: "Ana", Correo: "ana@ejemplo.invalid", Clave: "", Estado: "Pendiente", Docente: "Sí" } },
  { json: { row_number: 3, Nombre: "Beto", Correo: "beto@ejemplo.invalid", Clave: existente, Estado: "Enviada" } },
  { json: { row_number: 4, Nombre: "Beto", Correo: "BETO@ejemplo.invalid ", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 5, Nombre: "Cora", Correo: "cora@ejemplo.invalid", Clave: "", Estado: "", Docente: "x" } },
  { json: { row_number: 6, Nombre: "Cora", Correo: "cora@ejemplo.invalid", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 7, Nombre: "Dani", Correo: "dani@ejemplo.invalid", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 8, Nombre: "Sin correo", Correo: "", Clave: "", Estado: "Pendiente" } }
];
const elegidas = correr(nodo("Elegir pendientes").parameters.jsCode, planilla, { "Configuración": cfg });
prueba("elige las pendientes, respeta el límite y cuenta las que quedan", () => {
  assert.deepStrictEqual(elegidas.map(e => e.json.row_number), [2, 4, 5]);
  assert.strictEqual(elegidas[0].json.restantes, 2);
});
prueba("la columna Docente marca a los docentes (Sí, Si o X)", () => {
  assert.deepStrictEqual(elegidas.map(e => e.json.docente), [true, false, true]);
});
prueba("si el correo ya tiene clave, la reusa", () => {
  assert.strictEqual(elegidas[1].json.Clave, existente);
});
const conBytes = elegidas.concat([{ json: { row_number: 6, Nombre: "Cora", Correo: "cora@ejemplo.invalid", Clave: "", restantes: 0 } }])
  .map(e => ({ json: Object.assign({}, e.json, { aleatorio: crypto.randomBytes(32).toString("hex") }) }));
const armadas = correr(jsArmar, conBytes, { "Configuración": cfg, "Leer planilla": planilla });
prueba("las claves del nodo Code valen en el Campus", () => {
  for (const a of armadas) assert(C.esValida(a.json.Clave), a.json.Clave);
});
prueba("no repite claves y el mismo correo recibe la misma clave", () => {
  assert.strictEqual(armadas[1].json.Clave, existente);
  assert.strictEqual(armadas[2].json.Clave, armadas[3].json.Clave);
  assert.notStrictEqual(armadas[0].json.Clave, armadas[2].json.Clave);
});
prueba("el correo tiene el saludo, la clave, el enlace y el aviso", () => {
  const h = armadas[0].json.html, t = armadas[0].json.texto;
  assert(h.includes("Hola, Ana:") && h.includes(armadas[0].json.Clave) && h.includes("https://ejemplo.invalid/campus/"));
  assert(h.includes("Guardá esta clave. No la compartas: quien la tenga ve tus respuestas."));
  for (const p of ["Mi progreso", "Tengo una clave"]) assert(h.includes(p) && t.includes(p));
  assert.strictEqual(armadas[0].json.asunto, "Tu clave para el Campus de cursos");
});
prueba("el registro de la clave guarda si es docente", () => {
  assert.deepStrictEqual(armadas.map(a => a.json.docente), [true, false, true, false]);
  assert.strictEqual(nodo("Registrar clave").parameters.fields, "id,emitida,docente");
  for (const n of ["Leer planilla", "Anotar en la planilla"]) assert.strictEqual(nodo(n).parameters.sheetName.value, "Hoja 1");
});
prueba("escapa el nombre en el HTML", () => {
  const r = correr(jsArmar, [{ json: { row_number: 9, Nombre: "<b>x</b>", Correo: "x@ejemplo.invalid", Clave: "", aleatorio: crypto.randomBytes(32).toString("hex") } }],
    { "Configuración": cfg, "Leer planilla": [] });
  assert(r[0].json.html.includes("&lt;b&gt;x&lt;/b&gt;"));
});
prueba("marca Enviada o Error y cuenta el resultado", () => {
  const gmail = armadas.map((a, i) => ({ json: i === 2 ? { error: "falló" } : { id: "x" } }));
  const res = correr(nodo("Resultado de cada envío").parameters.jsCode, gmail, { "Armar claves y correos": armadas });
  assert.deepStrictEqual(res.map(r => r.json.Estado), ["Enviada", "Enviada", "Error", "Enviada"]);
  assert(!("Enviada el" in res[2].json));
  const cuenta = correr(nodo("Contar").parameters.jsCode, [], { "Resultado de cada envío": res, "Elegir pendientes": elegidas });
  assert.deepStrictEqual(cuenta[0].json, { enviadas: 3, pendientes: 2, errores: 1 });
});
prueba("el flujo no trae datos, credenciales ni direcciones privadas", () => {
  const txt = JSON.stringify(flujo);
  assert(!/"credentials"/.test(txt));
  assert(!/@(gmail|hotmail|yahoo)\./i.test(txt));
  assert(txt.includes("COMPLETAR_ID_DE_LA_PLANILLA"));
  const origen = "https://cursosutec.juangabrielmollo.com.ar,https://alfabetizacion-digital-steel.vercel.app";
  for (const f of [flujo, leerF, guardarF, pedirF]) {
    const t = JSON.stringify(f);
    assert(!/"credentials"/.test(t) && !/mongodb(\+srv)?:\/\//.test(t));
    assert.strictEqual(f.nodes.find(n => n.type === "n8n-nodes-base.webhook").parameters.options.allowedOrigins, origen);
  }
});

// 4. Validar clave, leer y guardar progreso
const validar = (f, body) => correr(nodo("Validar clave", f).parameters.jsCode, [{ json: { body } }], {})[0].json;
prueba("Validar clave acepta el cuerpo como objeto o como texto, y normaliza", () => {
  const k = C.generar();
  const v1 = validar(leerF, { clave: k.toLowerCase() });
  const v2 = validar(guardarF, JSON.stringify({ clave: k, datos: { a: 1 }, borrar: true }));
  assert(v1.valida && v1.clave === C.normalizar(k));
  assert(v2.valida && v2.borrar === true && v2.datos.a === 1);
  assert(!validar(leerF, { clave: "AAAA-AAAA-AAAA-AAAA" }).valida);
  assert(!validar(leerF, "no es json").valida);
  assert.deepStrictEqual(validar(leerF, { clave: k, datos: [1] }).datos, {});
});
const hashDe = k => crypto.createHash("sha256").update(k).digest("hex");
prueba("Armar respuesta: primer ingreso, docente y datos", () => {
  const js = nodo("Armar respuesta", leerF).parameters.jsCode;
  const otros = u => ({ "Buscar clave": [{ json: u }], "Hash de la clave": [{ json: { id: "x" } }] });
  const r1 = correr(js, [{ json: {} }], otros({ id: "x" }))[0].json;
  assert.deepStrictEqual(r1.respuesta, { datos: {}, docente: false, nueva: true });
  assert(r1.usada);
  const r2 = correr(js, [{ json: { datos: { "campus:p": { v: "1", t: 1 } } } }], otros({ id: "x", usada: "2027-01-01", docente: true }))[0].json;
  assert.deepStrictEqual(r2.respuesta, { datos: { "campus:p": { v: "1", t: 1 } }, docente: true, nueva: false });
  assert.strictEqual(r2.usada, "2027-01-01");
});
prueba("Mezclar: gana la fecha más nueva y descarta lo que no se sincroniza", () => {
  const js = nodo("Mezclar", guardarF).parameters.jsCode;
  const guardado = { "campus:a": { v: "viejo", t: 10 }, "campus:b": { v: "nuevo", t: 50 } };
  const mandado = { "campus:a": { v: "nuevo", t: 20 }, "campus:b": { v: "viejo", t: 30 }, "campus:c": { v: null, t: 5 },
    "campus:examen:x": { v: "Ana Pérez", t: 99 }, "campus:_clave": { v: "x", t: 99 }, "otra": { v: "x", t: 99 }, "campus:d": { v: 3, t: 99 } };
  const r = correr(js, [{ json: { datos: guardado } }], { "Validar clave": [{ json: { datos: mandado } }], "Hash de la clave": [{ json: { id: "h" } }] })[0].json;
  assert.deepStrictEqual(r.datos, { "campus:a": { v: "nuevo", t: 20 }, "campus:b": { v: "nuevo", t: 50 }, "campus:c": { v: null, t: 5 } });
  assert.strictEqual(r.cambios, 2);
  assert.strictEqual(r.id, "h");
  assert.strictEqual(r.grande, false);
});
prueba("Mezclar: marca como grande un progreso enorme", () => {
  const js = nodo("Mezclar", guardarF).parameters.jsCode;
  const r = correr(js, [{ json: {} }], { "Validar clave": [{ json: { datos: { "campus:x": { v: "a".repeat(900000), t: 1 } } } }], "Hash de la clave": [{ json: { id: "h" } }] })[0].json;
  assert.strictEqual(r.grande, true);
});
prueba("el Campus y n8n calculan el mismo identificador (SHA-256 de la clave normalizada)", () => {
  const k = C.generar();
  const armada = correr(jsArmar, [{ json: { row_number: 2, Nombre: "Ana", Correo: "a@ejemplo.invalid", Clave: k.toLowerCase(), restantes: 0 } }], { "Configuración": cfg, "Leer planilla": [] })[0].json;
  assert.strictEqual(armada.claveNormalizada, C.normalizar(k));
  assert.strictEqual(hashDe(armada.claveNormalizada), hashDe(validar(leerF, { clave: k }).clave));
  const h = n => nodo(n, leerF);
  assert.strictEqual(h("Hash de la clave").parameters.type, "SHA256");
  assert.strictEqual(nodo("Hash de cada clave").parameters.value, "={{ $json.claveNormalizada }}");
});

// 5. Pedir clave (formulario "¿Perdiste tu clave?")
const pedir = n => nodo(n, pedirF).parameters.jsCode;
const pedidoDe = body => correr(pedir("Validar pedido"), [{ json: { body } }], {})[0].json;
prueba("Validar pedido normaliza el correo, rechaza los inválidos y detecta el campo trampa", () => {
  const p = pedidoDe({ correo: "  Ana@Ejemplo.Invalid ", nombre: "Ana <b>" });
  assert(p.valido && p.correo === "ana@ejemplo.invalid" && p.nombre === "Ana b" && !p.trampa);
  for (const c of ["", "ana", "ana@", "a b@x.com", "a@b", "a@b.com, c@d.com", "x".repeat(120) + "@b.com"]) assert(!pedidoDe({ correo: c }).valido, c);
  assert(pedidoDe(JSON.stringify({ correo: "a@b.com", sitio: "http://spam" })).trampa);
  assert(!pedidoDe("no es json").valido);
});
const cfgP = [{ json: { urlCampus: "https://ejemplo.invalid/campus/", pedidosPorCorreo: 3, minutosEntrePedidos: 15, nuevasPorDia: 2, pedidosPorDia: 5 } }];
const filaP = [
  { json: { row_number: 2, NOMBRE: "Ana", CORREO: "Ana@ejemplo.invalid ", CLAVE: existente, ESTADO: "Enviada", DOCENTE: "" } },
  { json: { row_number: 3, NOMBRE: "Beto", CORREO: "beto@ejemplo.invalid", CLAVE: "", ESTADO: "Pendiente", DOCENTE: "Sí" } }
];
const decidir = (correo, pedidos = [], planilla = filaP) => correr(pedir("Decidir"),
  [{ json: { aleatorio: crypto.randomBytes(32).toString("hex") } }],
  { "Configuración": cfgP, "Validar pedido": [{ json: { correo, nombre: "Nueva Persona" } }],
    "Hash del correo": [{ json: { idCorreo: hashDe(correo) } }], "Pedidos de hoy": pedidos.map(p => ({ json: p })), "Leer planilla": planilla })[0].json;
prueba("si el correo ya tiene clave, reenvía la misma (no toca el progreso)", () => {
  const d = decidir("ana@ejemplo.invalid");
  assert.strictEqual(d.accion, "reenviar");
  assert.strictEqual(d.clave, existente);
  assert.strictEqual(d.row_number, 2);
  assert(d.html.includes("Hola, Ana:") && d.html.includes(existente));
});
prueba("si el correo no está, genera una clave nueva válida y una fila nueva", () => {
  const d = decidir("nuevo@ejemplo.invalid");
  assert.strictEqual(d.accion, "nueva");
  assert(C.esValida(d.clave) && d.clave !== existente);
  assert.strictEqual(d.row_number, null);
  assert.strictEqual(d.docente, false);
  assert.strictEqual(d.nombre, "Nueva Persona");
  assert.deepStrictEqual(d.columnas, { nombre: "NOMBRE", correo: "CORREO", clave: "CLAVE", estado: "ESTADO", docente: "DOCENTE", enviada: "ENVIADO EL." });
  assert.strictEqual(d.idCorreo, hashDe("nuevo@ejemplo.invalid"));
});
prueba("si el correo estaba anotado sin clave, completa esa fila y respeta Docente", () => {
  const d = decidir("beto@ejemplo.invalid");
  assert.strictEqual(d.accion, "nueva");
  assert.strictEqual(d.row_number, 3);
  assert.strictEqual(d.docente, true);
  assert.strictEqual(d.nombre, "Beto");
});
prueba("respeta los límites: por correo, minutos entre pedidos, claves nuevas y total del día", () => {
  const ahora = Date.now(), id = hashDe("ana@ejemplo.invalid");
  assert.strictEqual(decidir("ana@ejemplo.invalid", [{ id, fecha: ahora - 5 * 60000, tipo: "reenviar" }]).accion, "nada");
  assert.strictEqual(decidir("ana@ejemplo.invalid", [{ id, fecha: ahora - 20 * 60000, tipo: "reenviar" }]).accion, "reenviar");
  assert.strictEqual(decidir("ana@ejemplo.invalid", [1, 2, 3].map(h => ({ id, fecha: ahora - h * 3600000, tipo: "reenviar" }))).accion, "nada");
  assert.strictEqual(decidir("ana@ejemplo.invalid", [{ id, fecha: ahora - 25 * 3600000, tipo: "reenviar" }]).accion, "reenviar");
  const nuevas = [1, 2].map(h => ({ id: "otro" + h, fecha: ahora - h * 3600000, tipo: "nueva" }));
  assert.strictEqual(decidir("nuevo@ejemplo.invalid", nuevas).accion, "nada");
  assert.strictEqual(decidir("ana@ejemplo.invalid", nuevas).accion, "reenviar");
  const muchos = [1, 2, 3, 4, 5].map(h => ({ id: "x" + h, fecha: ahora - h * 60000, tipo: "reenviar" }));
  assert.strictEqual(decidir("ana@ejemplo.invalid", muchos).accion, "nada");
  assert.strictEqual(decidir("ana@ejemplo.invalid", [{}]).accion, "reenviar");   // "Pedidos de hoy" vacío da un ítem vacío
});
prueba("con la planilla vacía usa los nombres de columna de la planilla real", () => {
  const d = decidir("nuevo@ejemplo.invalid", [], [{ json: {} }]);
  assert.strictEqual(d.accion, "nueva");
  assert.strictEqual(d.columnas.enviada, "ENVIADO EL.");
});
prueba("la fila de la planilla: nueva con nombre y correo, existente por número de fila, y Error si Gmail falla", () => {
  const nueva = decidir("nuevo@ejemplo.invalid"), vieja = decidir("ana@ejemplo.invalid");
  const fila = (d, gmail) => correr(pedir("Fila para la planilla"), [{ json: gmail }], { "Decidir": [{ json: d }] })[0].json;
  assert.deepStrictEqual(fila(nueva, { id: "x" }), { NOMBRE: "Nueva Persona", CORREO: "nuevo@ejemplo.invalid", CLAVE: nueva.clave, ESTADO: "Enviada", "ENVIADO EL.": "01/01/2027 10:00" });
  assert.deepStrictEqual(fila(vieja, { error: "falló" }), { row_number: 2, CLAVE: existente, ESTADO: "Error" });
});
prueba("el pedido se anota sin el correo, solo con su SHA-256", () => {
  const d = decidir("nuevo@ejemplo.invalid");
  const p = correr(pedir("Datos del pedido"), [{ json: {} }], { "Decidir": [{ json: d }] })[0].json;
  assert.deepStrictEqual(Object.keys(p), ["id", "fecha", "tipo"]);
  assert.strictEqual(p.id, hashDe("nuevo@ejemplo.invalid"));
  assert.strictEqual(nodo("Anotar pedido", pedirF).parameters.fields, "id,fecha,tipo");
  assert.strictEqual(nodo("Registrar clave", pedirF).parameters.fields, "id,emitida,docente");
  assert.strictEqual(nodo("Hash de la clave", pedirF).parameters.value, "={{ $json.claveNormalizada }}");
});
console.log(`\n${pruebas} pruebas bien`);
