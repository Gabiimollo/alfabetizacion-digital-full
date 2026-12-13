/* Guardado del Campus y sincronización con Firebase ("Mi progreso").

   localStorage sigue siendo la fuente de trabajo: el Campus funciona sin
   conexión y sin clave. Con una clave, cada cambio en una clave "campus:"
   se sube también a Firestore (progreso/{uid}), y al entrar en otro
   dispositivo se mezcla clave por clave: gana la fecha más nueva.

   No se sincronizan "campus:examen:..." (guarda nombre y apellido para el
   comprobante) ni las claves internas "campus:_...".

   Si Firebase no está configurado o no carga, todo sigue andando como antes. */
(function () {
  "use strict";

  const VERSION_SDK = "13.4.0";
  const BASE_SDK = `https://www.gstatic.com/firebasejs/${VERSION_SDK}/`;
  const K_TIEMPOS = "campus:_tiempos";
  const K_PENDIENTES = "campus:_pendientes";
  const K_SESION = "campus:_sesion";
  const RETARDO = 2000;           // ms: agrupa cambios antes de subir
  const ESPERA_MAXIMA = 15000;    // ms: si Firestore no contesta, se reintenta después
  const MAX_VALOR = 50000;        // caracteres: un valor más largo queda solo en el dispositivo

  const cfg = window.FIREBASE_CONFIG || {};
  const op = window.CAMPUS_OPCIONES || {};
  const activo = !!(cfg.apiKey && cfg.projectId);

  /* ---------- localStorage ---------- */
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
    claves() { try { return Object.keys(localStorage); } catch (e) { return []; } }
  };
  const leerJSON = (k, def) => { try { return JSON.parse(ls.get(k)) || def; } catch (e) { return def; } };
  const sincronizable = k => k.startsWith("campus:") && !k.startsWith("campus:examen:") && !k.startsWith("campus:_");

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
  const sesionAbierta = () => activo && ls.get(K_SESION) === "1";
  function poner(e) {
    estado = e;
    window.dispatchEvent(new CustomEvent("campus:estado", { detail: e }));
  }

  /* ---------- Firebase ---------- */
  let fb = null, cargando = null, usuario = null, listo = null;

  function cargar() {
    if (!activo) return Promise.reject(new Error("Firebase no está configurado."));
    if (cargando) return cargando;
    cargando = Promise.all([
      import(BASE_SDK + "firebase-app.js"),
      import(BASE_SDK + "firebase-auth.js"),
      import(BASE_SDK + "firebase-firestore.js")
    ]).then(([app, auth, fs]) => {
      const a = app.initializeApp(cfg);
      const au = auth.getAuth(a);
      const db = fs.getFirestore(a);
      if (op.emulador) {
        auth.connectAuthEmulator(au, op.emulador.auth, { disableWarnings: true });
        fs.connectFirestoreEmulator(db, op.emulador.firestore.host, op.emulador.firestore.puerto);
      }
      fb = { auth, fs, au, db };
      listo = new Promise(res => {
        let primera = true;
        auth.onAuthStateChanged(au, u => {
          usuario = u;
          if (primera) { primera = false; res(); }
        });
      });
      return listo.then(() => fb);
    });
    cargando.catch(() => { cargando = null; });
    return cargando;
  }

  const refProgreso = () => fb.fs.doc(fb.db, "progreso", usuario.uid);
  const conTiempo = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("tiempo")), ms))]);

  /* Baja el documento, mezcla clave por clave (gana la fecha más nueva)
     y escribe el resultado en los dos lados. */
  async function mezclar() {
    poner("cargando");
    const snap = await conTiempo(fb.fs.getDoc(refProgreso()), ESPERA_MAXIMA);
    const remoto = (snap.exists() && snap.data().datos) || {};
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
    if (Object.keys(subir).length) {
      await conTiempo(fb.fs.setDoc(refProgreso(), { datos: subir }, { merge: true }), ESPERA_MAXIMA);
    }
    // Lo que se escribió mientras tanto queda pendiente para la próxima subida.
    const t2 = leerJSON(K_TIEMPOS, {});
    ls.set(K_PENDIENTES, JSON.stringify(leerJSON(K_PENDIENTES, []).filter(k => t2[k] !== tiempos[k])));
    if (cambio) window.dispatchEvent(new CustomEvent("campus:datos"));
    poner("sincronizado");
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
    if (!pend.length) { if (usuario) poner("sincronizado"); return; }
    if (navigator.onLine === false) { poner("sin-conexion"); return; }
    if (subiendo) { programar(); return; }
    subiendo = true;
    try {
      await cargar(); await listo;
      if (!usuario) { subiendo = false; return; }
      const tiempos = leerJSON(K_TIEMPOS, {});
      const datos = {};
      for (const k of pend) {
        const v = ls.get(k);
        if (v !== null && v.length > MAX_VALOR) continue;
        datos[k] = { v, t: tiempos[k] || Date.now() };
      }
      await conTiempo(fb.fs.setDoc(refProgreso(), { datos }, { merge: true }), ESPERA_MAXIMA);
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

  function error(msg, codigo) { const e = new Error(msg); e.codigo = codigo; return e; }

  /* Entra con una clave. Devuelve { nueva: true } si es la primera vez que se usa. */
  async function entrar(clave) {
    const C = window.CLAVES;
    const prob = C.problema(clave);
    if (prob) throw error(prob, "clave");
    const n = C.normalizar(clave);
    try { await cargar(); await listo; }
    catch (e) { throw error("No pudimos conectarnos. Revisá tu conexión y probá de nuevo.", "red"); }
    const correo = (await sha256hex(n)).slice(0, 32) + "@" + (op.dominioClaves || "clave.campus.invalid");
    let nueva = false;
    try {
      await fb.auth.signInWithEmailAndPassword(fb.au, correo, n);
    } catch (e) {
      const c = e && e.code || "";
      if (c === "auth/network-request-failed") throw error("No pudimos conectarnos. Revisá tu conexión y probá de nuevo.", "red");
      if (c === "auth/too-many-requests") throw error("Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.", "intentos");
      if (!/invalid-credential|user-not-found|invalid-login-credentials|wrong-password/.test(c)) throw error("No pudimos entrar. Probá de nuevo en un rato.", c);
      try {
        await fb.auth.createUserWithEmailAndPassword(fb.au, correo, n);
        nueva = true;
      } catch (e2) {
        const c2 = e2 && e2.code || "";
        if (c2 === "auth/network-request-failed") throw error("No pudimos conectarnos. Revisá tu conexión y probá de nuevo.", "red");
        throw error("No pudimos entrar con esa clave. Si la copiaste bien, pedile ayuda al docente.", c2);
      }
    }
    usuario = fb.au.currentUser;
    ls.set(K_SESION, "1");
    try { await mezclar(); } catch (e) { poner("sin-conexion"); }
    return { nueva };
  }

  function limpiarLocal() {
    ls.claves().filter(k => sincronizable(k) || k === K_TIEMPOS || k === K_PENDIENTES).forEach(k => ls.del(k));
  }

  /* Sale en este dispositivo: sube lo pendiente y borra la copia local y la sesión. */
  async function salir() {
    clearTimeout(temporizador);
    try { await conTiempo(subirPendientes(), ESPERA_MAXIMA); } catch (e) {}
    try { await cargar(); await fb.auth.signOut(fb.au); } catch (e) {}
    usuario = null;
    ls.del(K_SESION);
    limpiarLocal();
    window.dispatchEvent(new CustomEvent("campus:datos"));
    poner("local");
  }

  /* Borra el progreso en Firebase y en este dispositivo. La clave sigue sirviendo. */
  async function borrarTodo() {
    clearTimeout(temporizador);
    if (sesionAbierta()) {
      await cargar(); await listo;
      if (usuario) await conTiempo(fb.fs.deleteDoc(refProgreso()), ESPERA_MAXIMA);
    }
    limpiarLocal();
    window.dispatchEvent(new CustomEvent("campus:datos"));
    poner(sesionAbierta() ? "sincronizado" : "local");
  }

  /* Datos del documento docentes/{uid}, o null si no es docente. */
  async function docente() {
    if (!sesionAbierta()) return null;
    try {
      await cargar(); await listo;
      if (!usuario) return null;
      const s = await conTiempo(fb.fs.getDoc(fb.fs.doc(fb.db, "docentes", usuario.uid)), ESPERA_MAXIMA);
      return s.exists() ? s.data() : null;
    } catch (e) { return null; }
  }

  /* Pide al flujo de n8n que envíe las claves pendientes. */
  async function enviarClaves() {
    const d = await docente();
    if (!d || !d.webhook) throw error("Tu cuenta no tiene permiso de docente.", "docente");
    const token = await usuario.getIdToken();
    let r;
    try {
      r = await fetch(d.webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify({ uid: usuario.uid })
      });
    } catch (e) { throw error("No pudimos comunicarnos con el envío de claves.", "red"); }
    if (r.status === 403) throw error("El envío de claves no reconoció tu cuenta de docente.", "403");
    if (!r.ok) throw error("El envío de claves respondió con un error (" + r.status + ").", String(r.status));
    return r.json();
  }

  /* ---------- Arranque ---------- */
  if (sesionAbierta()) {
    poner("cargando");
    cargar().then(() => listo).then(() => {
      if (!usuario) { ls.del(K_SESION); poner("local"); return; }
      return mezclar().then(subirPendientes);
    }).catch(() => poner("sin-conexion"));
  }
  window.addEventListener("online", () => { if (sesionAbierta()) subirPendientes(); });
  window.addEventListener("offline", () => { if (sesionAbierta()) poner("sin-conexion"); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && sesionAbierta()) { clearTimeout(temporizador); subirPendientes(); }
  });

  window.CAMPUS = {
    activo, guardar, leer, quitar, borrar,
    entrar, salir, borrarTodo, docente, enviarClaves,
    sesion: sesionAbierta,
    estado: () => estado,
    uid: () => (usuario && usuario.uid) || "",
    formularioClave: op.formularioClave || ""
  };
})();
