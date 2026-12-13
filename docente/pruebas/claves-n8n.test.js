/* Prueba que las claves del flujo de n8n valen en el Campus.
   Uso, desde la raíz del repositorio:  node docente/pruebas/claves-n8n.test.js */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const assert = require("assert");
const raiz = path.join(__dirname, "..", "..");
const C = require(path.join(raiz, "claves.js"));
const flujo = JSON.parse(fs.readFileSync(path.join(raiz, "docente/n8n/enviar-claves.json"), "utf8"));
const nodo = n => flujo.nodes.find(x => x.name === n);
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
prueba("el nodo Code usa el mismo algoritmo que claves.js, copiado tal cual", () => {
  assert.strictEqual(jsArmar.match(marca)[0], fs.readFileSync(path.join(raiz, "claves.js"), "utf8").match(marca)[0]);
  assert(!/Math\.random/.test(jsArmar));
});

// 3. Los nodos Code, con datos ficticios
function correr(js, entrada, otros) {
  const $ = n => ({ first: () => otros[n][0], all: () => otros[n] });
  const $input = { all: () => entrada };
  const $now = { setZone: () => ({ toFormat: () => "01/01/2027 10:00" }) };
  return new Function("$", "$input", "$now", js)($, $input, $now);
}
const cfg = [{ json: { urlCampus: "https://ejemplo.invalid/campus/", limitePorEnvio: 3 } }];
const existente = C.generar();
const planilla = [
  { json: { row_number: 2, Nombre: "Ana", Correo: "ana@ejemplo.invalid", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 3, Nombre: "Beto", Correo: "beto@ejemplo.invalid", Clave: existente, Estado: "Enviada" } },
  { json: { row_number: 4, Nombre: "Beto", Correo: "BETO@ejemplo.invalid ", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 5, Nombre: "Cora", Correo: "cora@ejemplo.invalid", Clave: "", Estado: "" } },
  { json: { row_number: 6, Nombre: "Cora", Correo: "cora@ejemplo.invalid", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 7, Nombre: "Dani", Correo: "dani@ejemplo.invalid", Clave: "", Estado: "Pendiente" } },
  { json: { row_number: 8, Nombre: "Sin correo", Correo: "", Clave: "", Estado: "Pendiente" } }
];
const elegidas = correr(nodo("Elegir pendientes").parameters.jsCode, planilla, { "Configuración": cfg });
prueba("elige las pendientes, respeta el límite y cuenta las que quedan", () => {
  assert.deepStrictEqual(elegidas.map(e => e.json.row_number), [2, 4, 5]);
  assert.strictEqual(elegidas[0].json.restantes, 2);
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
  for (const campo of ["COMPLETAR_ID_DE_LA_PLANILLA", "COMPLETAR_ID_DEL_PROYECTO_DE_FIREBASE", "COMPLETAR_DIRECCION_DEL_CAMPUS"]) assert(txt.includes(campo));
});
console.log(`\n${pruebas} pruebas bien`);
