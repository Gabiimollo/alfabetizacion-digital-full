/* Guardado del Campus y sincronización del progreso ("Mi progreso").

   localStorage sigue siendo la fuente de trabajo: el Campus funciona sin
   conexión y sin clave. Con una clave, cada cambio en una clave "campus:"
   se manda también a un webhook de n8n, que lo guarda en MongoDB Atlas.
   El Campus nunca habla directo con la base: la credencial de MongoDB
   queda guardada en n8n.

   Al entrar en otro dispositivo se mezcla clave por clave: gana la fecha
   más nueva. No se sincronizan "campus:examen:..." (guarda nombre y
   apellido para el comprobante) ni las claves internas "campus:_...".

   Si las direcciones de campus-config.js están vacías, o n8n no responde,
   todo sigue andando como antes. */
(function () {
  "use strict";

  const K_TIEMPOS = "campus:_tiempos";
  const K_PENDIENTES = "campus:_pendientes";
  const K_CLAVE = "campus:_clave";   // la clave de este dispositivo, para guardar sin volver a pedirla
  const K_ID = "campus:_id";
  const RETARDO = 2000;           // ms: agrupa cambios antes de subir
  const ESPERA_MAXIMA = 15000;    // ms: si n8n no contesta, se reintenta después
  const MAX_VALOR = 50000;        // caracteres: un valor más largo queda solo en el dispositivo

  const cfg = window.CAMPUS_CONFIG || {};
  const activo = !!(cfg.webhookLeer && cfg.webhookGuardar);

  /* ---------- localStorage ---------- */
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
    claves() { try { return Object.keys(localStorage); } catch (e) { return []; } }
  };
  const leerJSON = (k, def) => { try { return JSON.parse(ls.get(k)) || def; } catch (e) { return def; } };
  const sincronizable = k => k.startsWith("campus:") && !k.startsWith("campus:examen:") && !k.startsWith("campus:_");
  const sesionAbierta = () => activo && !!ls.get(K_CLAVE);

  function anotar(k) {
    if (!sincronizable(k)) return;
    const t = leerJSON(K_TIEMPOS, {});
    t[k] = Math.max(Date.now(), (t[k] || 0) + 1);
    ls.set(K_TIEMPOS, JSON.stringify(t));
    if (!sesionAbierta()) return;
    const p = new Set(leerJSON(K_PENDIENTES, []));
    p.add(k);
    ls.set(K_PENDIENTES, JSON.stringify([...p]));
    programar();
  }

  function guardar(k, v) { if (ls.set(k, v)) anotar(k); }
  function leer(k) { return ls.get(k); }
  function quitar(k) { if (ls.get(k) === null) return; ls.del(k); anotar(k); }
  function borrar(prefijo) { ls.claves().filter(k => k.startsWith(prefijo)).forEach(quitar); }

  /* ---------- Estado visible ---------- */
  // local | cargando | sincronizado | guardando | sin-conexion
  let estado = "local";
  let esDocente = false;
  function poner(e) {
    estado = e;
    window.dispatchEvent(new CustomEvent("campus:estado", { detail: e }));
  }

  function error(msg, codigo) { const e = new Error(msg); e.codigo = codigo; return e; }
  const SIN_RED = "No pudimos conectarnos. Revisá tu conexión y probá de nuevo.";

  /* POST a un webhook de n8n, con JSON. El webhook acepta solo el origen
     del Campus (opción Allowed Origins de n8n). */
  async function llamar(url, cuerpo) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ESPERA_MAXIMA);
    let r;
    try {
      r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo), signal: ctrl.signal });
    } catch (e) {
      throw error(SIN_RED, "red");
    } finally { clearTimeout(t); }
    let datos = null;
    try { datos = await r.json(); } catch (e) {}
    if (!r.ok) throw error((datos && datos.mensaje) || "El servidor respondió con un error (" + r.status + ").", String(r.status));
    return datos || {};
  }

  /* Mezcla lo que vino del servidor con lo local (gana la fecha más nueva)
     y devuelve lo que hay que subir. */
  function mezclar(remoto) {
    const tiempos = leerJSON(K_TIEMPOS, {});
    const ahora = Date.now();
    const subir = {};
    let cambio = false;
    const todas = new Set([...Object.keys(remoto), ...ls.claves().filter(sincronizable), ...Object.keys(tiempos).filter(sincronizable)]);
    for (const k of todas) {
      if (!sincronizable(k)) continue;
      const r = remoto[k], tl = tiempos[k] || 0, vl = ls.get(k);
      if (r && r.t > tl) {
        if (r.v === null || r.v === undefined) { if (vl !== null) { ls.del(k); cambio = true; } }
        else if (r.v !== vl) { ls.set(k, r.v); cambio = true; }
        tiempos[k] = r.t;
      } else if (!r || r.t < tl) {
        if (vl === null && !tl) continue;
        if (vl !== null && vl.length > MAX_VALOR) continue;
        const t = tl || ahora;
        subir[k] = { v: vl, t };
        tiempos[k] = t;
      }
    }
    ls.set(K_TIEMPOS, JSON.stringify(tiempos));
    if (cambio) window.dispatchEvent(new CustomEvent("campus:datos"));
    return subir;
  }

  /* Baja el progreso, lo mezcla y sube lo que el servidor no tenía. */
  async function sincronizarTodo() {
    poner("cargando");
    const r = await llamar(cfg.webhookLeer, { clave: ls.get(K_CLAVE) });
    esDocente = r.docente === true;
    const subir = mezclar(r.datos || {});
    const enviados = Object.keys(subir);
    if (enviados.length) await llamar(cfg.webhookGuardar, { clave: ls.get(K_CLAVE), datos: subir });
    // Lo que se escribió mientras tanto queda pendiente para la próxima subida.
    const t = leerJSON(K_TIEMPOS, {});
    ls.set(K_PENDIENTES, JSON.stringify(leerJSON(K_PENDIENTES, []).filter(k => !(k in subir) || t[k] !== subir[k].t)));
    window.dispatchEvent(new CustomEvent("campus:docente", { detail: esDocente }));
    return r;
  }

  let temporizador = null, subiendo = false;
  function programar() {
    clearTimeout(temporizador);
    poner(navigator.onLine === false ? "sin-conexion" : "guardando");
    temporizador = setTimeout(subirPendientes, RETARDO);
  }

  async function subirPendientes() {
    if (!sesionAbierta()) return;
    const pend = leerJSON(K_PENDIENTES, []);
    if (!pend.length) { poner("sincronizado"); return; }
    if (navigator.onLine === false) { poner("sin-conexion"); return; }
    if (subiendo) { programar(); return; }
    subiendo = true;
    try {
      const tiempos = leerJSON(K_TIEMPOS, {});
      const datos = {};
      for (const k of pend) {
        const v = ls.get(k);
        if (v !== null && v.length > MAX_VALOR) continue;
        datos[k] = { v, t: tiempos[k] || Date.now() };
      }
      await llamar(cfg.webhookGuardar, { clave: ls.get(K_CLAVE), datos });
      // Saca de pendientes solo lo que no cambió mientras se subía.
      const t2 = leerJSON(K_TIEMPOS, {});
      const quedan = leerJSON(K_PENDIENTES, []).filter(k => !(k in datos) || t2[k] !== datos[k].t);
      ls.set(K_PENDIENTES, JSON.stringify(quedan));
      if (quedan.length) programar(); else poner("sincronizado");
    } catch (e) {
      poner("sin-conexion");
    } finally {
      subiendo = false;
    }
  }

  async function sha256hex(texto) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }

  /* Entra con una clave. Devuelve { nueva: true } si es la primera vez que se usa. */
  async function entrar(clave) {
    const C = window.CLAVES;
    const prob = C.problema(clave);
    if (prob) throw error(prob, "clave");
    const n = C.normalizar(clave);
    let r;
    try {
      r = await llamar(cfg.webhookLeer, { clave: n });
    } catch (e) {
      if (e.codigo === "401") throw error("Esa clave no está registrada. Revisala o pedile ayuda al docente.", "401");
      throw e;
    }
    ls.set(K_CLAVE, n);
    ls.set(K_ID, await sha256hex(n));
    esDocente = r.docente === true;
    try {
      const subir = mezclar(r.datos || {});
      if (Object.keys(subir).length) await llamar(cfg.webhookGuardar, { clave: n, datos: subir });
      ls.set(K_PENDIENTES, "[]");
      poner("sincronizado");
    } catch (e) { poner("sin-conexion"); }
    return { nueva: r.nueva === true };
  }

  function limpiarLocal() {
    ls.claves().filter(k => sincronizable(k) || k === K_TIEMPOS || k === K_PENDIENTES).forEach(k => ls.del(k));
  }

  /* Sale en este dispositivo: sube lo pendiente y borra la copia local y la clave. */
  async function salir() {
    clearTimeout(temporizador);
    try { await subirPendientes(); } catch (e) {}
    ls.del(K_CLAVE); ls.del(K_ID);
    esDocente = false;
    limpiarLocal();
    window.dispatchEvent(new CustomEvent("campus:datos"));
    poner("local");
  }

  /* Borra el progreso en la base y en este dispositivo. La clave sigue sirviendo. */
  async function borrarTodo() {
    clearTimeout(temporizador);
    if (sesionAbierta()) await llamar(cfg.webhookGuardar, { clave: ls.get(K_CLAVE), borrar: true });
    limpiarLocal();
    window.dispatchEvent(new CustomEvent("campus:datos"));
    poner(sesionAbierta() ? "sincronizado" : "local");
  }

  /* Pide al flujo de n8n que envíe las claves pendientes. n8n vuelve a
     comprobar que la clave sea de docente: esto solo decide si se ve el botón. */
  async function enviarClaves() {
    if (!cfg.webhookEnviarClaves) throw error("Falta la dirección del envío de claves en campus-config.js.", "config");
    try {
      return await llamar(cfg.webhookEnviarClaves, { clave: ls.get(K_CLAVE) });
    } catch (e) {
      if (e.codigo === "403") throw error("El envío de claves no reconoció tu clave de docente.", "403");
      throw e;
    }
  }

  /* ---------- Arranque ---------- */
  if (sesionAbierta()) {
    sincronizarTodo().then(subirPendientes).then(() => poner(leerJSON(K_PENDIENTES, []).length ? "guardando" : "sincronizado"))
      .catch(e => {
        if (e.codigo === "401") { ls.del(K_CLAVE); ls.del(K_ID); poner("local"); return; }
        poner("sin-conexion");
      });
  }
  window.addEventListener("online", () => { if (sesionAbierta()) subirPendientes(); });
  window.addEventListener("offline", () => { if (sesionAbierta()) poner("sin-conexion"); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && sesionAbierta()) { clearTimeout(temporizador); subirPendientes(); }
  });

  window.CAMPUS = {
    activo, guardar, leer, quitar, borrar,
    entrar, salir, borrarTodo, enviarClaves,
    sesion: sesionAbierta,
    estado: () => estado,
    docente: () => esDocente && !!cfg.webhookEnviarClaves,
    id: () => ls.get(K_ID) || "",
    formularioClave: cfg.formularioClave || ""
  };
})();
