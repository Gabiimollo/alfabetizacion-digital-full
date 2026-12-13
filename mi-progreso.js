/* Panel "Mi progreso" de la portada: entrar con la clave, ver si está
   sincronizado, salir, borrar el progreso y, para docentes, enviar claves. */
(function () {
  "use strict";
  const C = window.CAMPUS;
  const btn = document.getElementById("btn-progreso");
  const panel = document.getElementById("panel-progreso");
  const cuerpo = document.getElementById("panel-cuerpo");
  if (!C || !C.activo || !btn || !panel) return; // Firebase sin configurar: todo sigue como antes.

  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PRIVACIDAD = "Tu clave no tiene datos tuyos. Guardamos solo tu avance y tus respuestas. No escribas datos personales en las respuestas.";
  const AVISO = "Guardá esta clave. Es la única forma de recuperar tu avance en otro dispositivo. No la compartas: quien la tenga ve tus respuestas.";
  const TEXTOS = {
    sincronizado: { largo: "✓ Sincronizado", corto: "✓ Sincronizado", clase: "ok" },
    guardando: { largo: "Guardando…", corto: "Guardando…", clase: "" },
    cargando: { largo: "Cargando tu avance…", corto: "Cargando…", clase: "" },
    "sin-conexion": { largo: "Sin conexión, se guarda al volver", corto: "Sin conexión", clase: "off" }
  };

  let claveNueva = "";   // se muestra solo la primera vez que se entra con la clave
  let esDocente = null;  // null: no se sabe todavía

  async function copiar(texto, boton) {
    try { await navigator.clipboard.writeText(texto); }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.append(ta); ta.select();
      try { document.execCommand("copy"); } catch (e2) {}
      ta.remove();
    }
    if (boton) { const t = boton.textContent; boton.textContent = "¡Copiado!"; setTimeout(() => { boton.textContent = t; }, 1500); }
  }

  function descargar(clave) {
    const texto = `Mi clave del Campus de cursos: ${clave}\n\n${AVISO}\n\nPara entrar: en el Campus, tocá Mi progreso, después Tengo una clave, y pegá la clave.\n${location.origin}${location.pathname}\n`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([texto], { type: "text/plain;charset=utf-8" }));
    a.download = "clave-campus.txt";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function pintarBoton() {
    const t = C.sesion() ? TEXTOS[C.estado()] : null;
    btn.classList.toggle("ok", !!t && t.clase === "ok");
    btn.classList.toggle("off", !!t && t.clase === "off");
    document.getElementById("btn-progreso-texto").innerHTML = t
      ? `<span class="largo">${t.largo}</span><span class="corto">${t.corto}</span>`
      : `<span class="largo">Mi progreso</span><span class="corto">Progreso</span>`;
    btn.setAttribute("aria-label", t ? `Mi progreso: ${t.largo}` : "Mi progreso");
  }

  function vistaSinClave() {
    const pedir = C.formularioClave
      ? `<p><a class="enlace-pedir" href="${esc(C.formularioClave)}" target="_blank" rel="noopener">No tengo clave: pedila acá</a></p>` : "";
    cuerpo.innerHTML = `
      <p>Sin clave, tu avance se guarda solo en este dispositivo. Con tu clave, lo seguís en cualquier dispositivo.</p>
      <form id="form-clave" novalidate>
        <label for="campo-clave">Tengo una clave</label>
        <div class="fila-clave" style="margin-top:8px">
          <input id="campo-clave" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"
                 placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="24" aria-describedby="error-clave">
          <button type="submit" class="bp pri" id="btn-entrar">Entrar</button>
        </div>
      </form>
      <p class="panel-error" id="error-clave" role="alert"></p>
      ${pedir}
      <p class="privacidad">${PRIVACIDAD}</p>`;
    const campo = document.getElementById("campo-clave");
    const err = document.getElementById("error-clave");
    campo.addEventListener("input", () => {
      const pos = campo.selectionStart, antes = campo.value.length;
      campo.value = window.CLAVES.formatear(campo.value).slice(0, 19);
      const d = campo.value.length - antes;
      try { campo.setSelectionRange(pos + d, pos + d); } catch (e) {}
      err.textContent = "";
    });
    document.getElementById("form-clave").addEventListener("submit", async ev => {
      ev.preventDefault();
      const prob = window.CLAVES.problema(campo.value);
      if (prob) { err.textContent = prob; campo.focus(); return; }
      const b = document.getElementById("btn-entrar");
      b.disabled = true; b.textContent = "Entrando…";
      try {
        const r = await C.entrar(campo.value);
        if (r.nueva) claveNueva = window.CLAVES.formatear(campo.value);
        esDocente = null;
        dibujar();
      } catch (e) {
        err.textContent = e.message;
        b.disabled = false; b.textContent = "Entrar";
      }
    });
    setTimeout(() => campo.focus(), 50);
  }

  function vistaConClave() {
    const t = TEXTOS[C.estado()] || TEXTOS.cargando;
    const bienvenida = claveNueva ? `
      <p style="color:var(--ink)"><strong>¡Listo! Ya entraste con tu clave.</strong></p>
      <div class="clave-grande" id="clave-grande">${esc(claveNueva)}</div>
      <div class="botones">
        <button type="button" class="bp sec" id="btn-copiar-clave">Copiar</button>
        <button type="button" class="bp sec" id="btn-bajar-clave">Descargar</button>
      </div>
      <p class="aviso-clave">${AVISO}</p>` : "";
    const docente = esDocente ? `
      <div class="docente">
        <strong>Docente</strong>
        <div class="botones"><button type="button" class="bp pri" id="btn-enviar">Enviar claves</button></div>
        <p id="resultado-envio" aria-live="polite"></p>
      </div>` : "";
    cuerpo.innerHTML = `
      ${bienvenida}
      <p class="estado-sync ${t.clase}" id="estado-sync" aria-live="polite">${t.largo}</p>
      <p>Tu avance y tus respuestas se guardan en este dispositivo y en tu cuenta del Campus.</p>
      ${docente}
      <div class="botones">
        <button type="button" class="bp sec" id="btn-salir">Salir en este dispositivo</button>
        <button type="button" class="bp peligro" id="btn-borrar">Borrar mi progreso</button>
      </div>
      <p class="panel-error" id="error-panel" role="alert"></p>
      <p class="privacidad">${PRIVACIDAD}</p>
      <div class="tecnico">Identificador técnico: <code id="uid">${esc(C.uid())}</code>
        <button type="button" id="btn-copiar-uid">Copiar</button></div>`;
    const err = document.getElementById("error-panel");
    if (claveNueva) {
      document.getElementById("btn-copiar-clave").addEventListener("click", e => copiar(claveNueva, e.currentTarget));
      document.getElementById("btn-bajar-clave").addEventListener("click", () => descargar(claveNueva));
    }
    document.getElementById("btn-copiar-uid").addEventListener("click", e => copiar(C.uid(), e.currentTarget));
    document.getElementById("btn-salir").addEventListener("click", async e => {
      if (!confirm("¿Salir en este dispositivo? Se borra la copia de tu avance en este dispositivo. Tu avance sigue guardado con tu clave.")) return;
      e.currentTarget.disabled = true;
      await C.salir();
      claveNueva = ""; esDocente = null;
      dibujar();
    });
    document.getElementById("btn-borrar").addEventListener("click", async e => {
      if (!confirm("¿Borrar todo tu progreso? Se borran tu avance y tus respuestas en todos tus dispositivos. No se puede deshacer.")) return;
      const b = e.currentTarget; b.disabled = true;
      try { await C.borrarTodo(); dibujar(); }
      catch (x) { err.textContent = "No pudimos borrar tu progreso. Revisá tu conexión y probá de nuevo."; b.disabled = false; }
    });
    if (esDocente) {
      document.getElementById("btn-enviar").addEventListener("click", async e => {
        const b = e.currentTarget, res = document.getElementById("resultado-envio");
        b.disabled = true; b.textContent = "Enviando…"; res.textContent = "";
        try {
          const r = await C.enviarClaves();
          const n = v => Number(v) || 0;
          res.textContent = `Enviadas: ${n(r.enviadas)} · Pendientes: ${n(r.pendientes)} · Errores: ${n(r.errores)}`;
        } catch (x) { res.textContent = x.message; }
        b.disabled = false; b.textContent = "Enviar claves";
      });
    }
    if (esDocente === null) {
      esDocente = false;
      C.docente().then(d => { esDocente = !!(d && d.webhook); if (esDocente && panel.open) dibujar(); });
    }
  }

  function dibujar() {
    pintarBoton();
    if (!panel.open) return;
    if (C.sesion() && C.uid()) vistaConClave();
    else if (C.sesion()) cuerpo.innerHTML = `<p class="estado-sync">Cargando tu avance…</p>`;
    else vistaSinClave();
  }

  btn.hidden = false;
  btn.addEventListener("click", () => { panel.showModal(); dibujar(); });
  document.getElementById("panel-cerrar").addEventListener("click", () => panel.close());
  panel.addEventListener("click", e => { if (e.target === panel) panel.close(); });
  panel.addEventListener("close", () => { claveNueva = ""; });
  window.addEventListener("campus:estado", () => {
    pintarBoton();
    const el = document.getElementById("estado-sync");
    if (panel.open && C.sesion()) {
      if (!el || (C.uid() && !document.getElementById("uid"))) dibujar();
      else { const t = TEXTOS[C.estado()] || TEXTOS.cargando; el.className = "estado-sync " + t.clase; el.textContent = t.largo; }
    }
  });
  pintarBoton();
})();
