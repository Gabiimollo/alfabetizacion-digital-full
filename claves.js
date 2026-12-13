/* Claves del Campus: generador y validador.

   Formato: 16 caracteres en grupos de 4, por ejemplo K7QM-3XRA-P9TD-W2HN.
   - Alfabeto de 31 caracteres, sin los que se confunden (O, 0, I, 1, L).
   - 15 caracteres al azar y 1 de control al final.
   - Da igual mayúsculas o minúsculas, guiones o espacios.

   El carácter de control es la suma ponderada (posición 1 a 15) de los
   15 primeros, módulo 31. Como 31 es primo, detecta cualquier carácter
   cambiado y cualquier par de caracteres vecinos invertidos.

   El flujo de n8n (docente/n8n/enviar-claves.json) usa estas mismas
   funciones, copiadas tal cual: si se cambia algo acá, hay que cambiarlo allá. */
(function (raiz) {
  "use strict";

  // --- inicio del bloque compartido con n8n ---
  const ALFABETO = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const LARGO_AZAR = 15;

  function caracterControl(cuerpo) {
    let suma = 0;
    for (let i = 0; i < cuerpo.length; i++) suma += (i + 1) * ALFABETO.indexOf(cuerpo[i]);
    return ALFABETO[suma % ALFABETO.length];
  }

  /* Convierte bytes al azar en una clave. Descarta los bytes de 248 en
     adelante (248 = 31 × 8) para que todos los caracteres salgan con la
     misma probabilidad. Devuelve null si no alcanzaron los bytes. */
  function claveDesdeBytes(bytes) {
    let cuerpo = "";
    for (let i = 0; i < bytes.length && cuerpo.length < LARGO_AZAR; i++) {
      if (bytes[i] < 248) cuerpo += ALFABETO[bytes[i] % ALFABETO.length];
    }
    if (cuerpo.length < LARGO_AZAR) return null;
    return formatear(cuerpo + caracterControl(cuerpo));
  }

  function normalizar(texto) {
    return String(texto || "").toUpperCase().replace(/[\s-]/g, "");
  }

  function formatear(texto) {
    return normalizar(texto).replace(/(.{4})(?=.)/g, "$1-");
  }

  function esValida(texto) {
    const n = normalizar(texto);
    if (n.length !== LARGO_AZAR + 1) return false;
    for (const c of n) if (ALFABETO.indexOf(c) < 0) return false;
    return caracterControl(n.slice(0, LARGO_AZAR)) === n[LARGO_AZAR];
  }
  // --- fin del bloque compartido con n8n ---

  /* Dice qué está mal en una clave, para mostrarlo al participante. */
  function problema(texto) {
    const n = normalizar(texto);
    if (!n) return "Escribí tu clave.";
    const raras = [...n].filter(c => ALFABETO.indexOf(c) < 0);
    if (raras.length) {
      const conf = raras.some(c => "O0I1L".includes(c));
      return conf
        ? "Las claves no usan O, 0, I, 1 ni L. Revisá si confundiste alguna letra con un número."
        : "La clave tiene caracteres que no corresponden. Revisala.";
    }
    if (n.length !== LARGO_AZAR + 1) return `La clave tiene 16 caracteres y escribiste ${n.length}.`;
    if (!esValida(n)) return "Esa clave tiene un error de tipeo. Revisala carácter por carácter.";
    return "";
  }

  function generar() {
    const c = (raiz.crypto || (typeof require === "function" ? require("crypto").webcrypto : null));
    if (!c || !c.getRandomValues) throw new Error("No hay generador seguro de números al azar.");
    for (;;) {
      const clave = claveDesdeBytes(c.getRandomValues(new Uint8Array(32)));
      if (clave) return clave;
    }
  }

  const API = { ALFABETO, caracterControl, claveDesdeBytes, normalizar, formatear, esValida, problema, generar };
  if (typeof module === "object" && module.exports) module.exports = API;
  else raiz.CLAVES = API;
})(typeof globalThis !== "undefined" ? globalThis : this);
