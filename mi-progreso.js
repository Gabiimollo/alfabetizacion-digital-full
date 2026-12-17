/* Panel "Mi progreso" de la portada: entrar con la clave, ver si está
   sincronizado, salir, borrar el progreso y, para docentes, enviar claves. */
(function () {
  "use strict";
  const C = window.CAMPUS;
  const btn = document.getElementById("btn-progreso");
  const panel = document.getElementById("panel-progreso");
  const cuerpo = document.getElementById("panel-cuerpo");
  const panelPedir = document.getElementById("panel-pedir");   // segundo modal: "Pedir mi clave"
  if (!C || !C.activo || !btn || !panel) return; // Sin las direcciones de n8n en campus-config.js: todo sigue como antes.

  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PRIVACIDAD = "Tu clave no tiene datos tuyos. No escribas datos personales en las respuestas.";
  const AVISO = "Guardá esta clave. Es la única forma de recuperar tu avance en otro dispositivo. No la compartas: quien la tenga ve tus respuestas.";
  // Texto del botón de arriba y del estado en el panel, según cómo está el guardado.
  const TEXTOS = {
    sincronizado: { largo: "✓ Guardado", corto: "✓ Guardado", clase: "ok", icono: "✓",
      titulo: "Tu avance está guardado en tu cuenta",
      detalle: "Podés seguir en cualquier dispositivo entrando con tu clave." },
    guardando: { largo: "Guardando…", corto: "Guardando…", clase: "", icono: "⟳",
      titulo: "Guardando tus últimos cambios…",
      detalle: "Ya están en este dispositivo. En unos segundos quedan también en tu cuenta." },
    cargando: { largo: "Cargando…", corto: "Cargando…", clase: "", icono: "⟳",
      titulo: "Trayendo tu avance…",
      detalle: "Estamos buscando lo que hiciste en otros dispositivos." },
    "sin-conexion": { largo: "Sin conexión", corto: "Sin conexión", clase: "off", icono: "!",
      titulo: "Sin conexión a internet",
      detalle: "Tu avance se guarda en este dispositivo. Cuando vuelva internet, lo pasamos a tu cuenta solo." },
    error: { largo: "Sin guardar en la cuenta", corto: "Reintentando", clase: "off", icono: "!",
      titulo: "No pudimos guardar en tu cuenta",
      detalle: "Tu avance está a salvo en este dispositivo. Lo volvemos a intentar solo en unos segundos." }
  };

  /* "recién", "hace 5 minutos", "hoy a las 14:32", "ayer a las 9:05", "12/3 a las 10:00". */
  function cuando(ms) {
    if (!ms) return "";
    const d = new Date(ms), ahora = new Date(), min = Math.floor((ahora - d) / 60000);
    if (min < 1) return "recién";
    if (min < 60) return min === 1 ? "hace 1 minuto" : `hace ${min} minutos`;
    const hora = d.toLocaleTimeString("es-AR", { hour: "numeric", minute: "2-digit" });
    const dia = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const dias = Math.round((dia(ahora) - dia(d)) / 86400000);
    if (dias === 0) return `hoy a las ${hora}`;
    if (dias === 1) return `ayer a las ${hora}`;
    return `el ${d.getDate()}/${d.getMonth() + 1} a las ${hora}`;
  }

  function htmlEstado() {
    const t = TEXTOS[C.estado()] || TEXTOS.cargando;
    const u = cuando(C.ultima());
    const ultima = u && C.estado() !== "cargando" ? `<span class="ultima">Guardado en tu cuenta por última vez: ${u}.</span>` : "";
    const boton = C.estado() === "error" ? `<button type="button" class="bp sec chico" id="btn-reintentar">Probar ahora</button>` : "";
    return `<div class="estado-sync ${t.clase}" id="estado-sync" role="status" aria-live="polite">
        <span class="icono" aria-hidden="true">${t.icono}</span>
        <div><strong>${t.titulo}</strong><span>${t.detalle}</span>${ultima}${boton}</div>
      </div>`;
  }

  function pintarEstado() {
    const el = document.getElementById("estado-sync");
    if (!el) return;
    el.outerHTML = htmlEstado();
    const b = document.getElementById("btn-reintentar");
    if (b) b.addEventListener("click", () => { b.disabled = true; C.reintentar(); });
  }

  let claveNueva = "";   // se muestra solo la primera vez que se entra con la clave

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
    const t = C.sesion() ? (TEXTOS[C.estado()] || TEXTOS.cargando) : null;
    btn.classList.toggle("ok", !!t && t.clase === "ok");
    btn.classList.toggle("off", !!t && t.clase === "off");
    document.getElementById("btn-progreso-texto").innerHTML = t
      ? `<span class="largo">${t.largo}</span><span class="corto">${t.corto}</span>`
      : `<span class="largo">Mi progreso</span><span class="corto">Progreso</span>`;
    btn.setAttribute("aria-label", t ? `Mi progreso: ${t.largo}` : "Mi progreso");
  }

  function vistaSinClave() {
    const aviso = C.aviso();
    const pedir = C.pedirActivo && panelPedir
      ? `<button type="button" class="enlace-boton" id="btn-abrir-pedir">¿Perdiste tu clave o no tenés una?</button>`
      : C.formularioClave
        ? `<p><a class="enlace-pedir" href="${esc(C.formularioClave)}" target="_blank" rel="noopener">No tengo clave: pedila acá</a></p>` : "";
    cuerpo.innerHTML = `
      ${aviso ? `<p class="aviso-clave" role="alert">${esc(aviso)}</p>` : ""}
      <p>Entrá con tu clave para guardar tu avance y seguirlo en cualquier dispositivo.</p>
      <form id="form-clave" novalidate>
        <label for="campo-clave">Tengo una clave</label>
        <div class="fila-clave" style="margin-top:8px">
          <input id="campo-clave" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"
                 placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="24" aria-describedby="error-clave">
          <button type="submit" class="bp pri" id="btn-entrar">Entrar</button>
        </div>
      </form>
      <p class="panel-info" id="info-clave" aria-live="polite"></p>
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
      campo.removeAttribute("aria-invalid");
    });
    document.getElementById("form-clave").addEventListener("submit", async ev => {
      ev.preventDefault();
      const prob = window.CLAVES.problema(campo.value);
      if (prob) { err.textContent = prob; campo.setAttribute("aria-invalid", "true"); campo.focus(); return; }
      const b = document.getElementById("btn-entrar");
      const info = document.getElementById("info-clave");
      b.disabled = true; b.textContent = "Entrando…"; err.textContent = "";
      info.textContent = "Comprobando tu clave y trayendo tu avance…";
      try {
        const r = await C.entrar(campo.value);
        if (r.nueva) claveNueva = window.CLAVES.formatear(campo.value);
        dibujar();
      } catch (e) {
        info.textContent = "";
        err.textContent = e.message;
        if (e.codigo === "401" || e.codigo === "clave") { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
        b.disabled = false; b.textContent = "Entrar";
      }
    });
    const abrir = document.getElementById("btn-abrir-pedir");
    if (abrir) abrir.addEventListener("click", abrirPedido);
    setTimeout(() => campo.focus(), 50);
  }

  /* "¿Perdiste tu clave o no tenés una?" abre un segundo modal, "Pedir mi clave":
     n8n manda la clave al correo. La respuesta es siempre la misma, así no se
     puede averiguar qué correos están anotados. */
  function abrirPedido() {
    panel.close();
    document.getElementById("pedir-cuerpo").innerHTML = `
      <form id="form-pedir" class="pedir-clave" novalidate>
        <p>Te la mandamos por correo. Si ya tenías una, te llega la misma.</p>
        <label for="pedir-correo">Tu correo</label>
        <input id="pedir-correo" type="email" autocomplete="email" inputmode="email" maxlength="120" spellcheck="false" aria-describedby="error-pedir">
        <label for="pedir-nombre">Tu nombre <span class="opcional">(opcional)</span></label>
        <input id="pedir-nombre" autocomplete="name" maxlength="80">
        <div class="trampa" aria-hidden="true"><label for="pedir-sitio">No completes este campo</label><input id="pedir-sitio" tabindex="-1" autocomplete="off"></div>
        <button type="submit" class="bp pri" id="btn-pedir">Enviarme la clave</button>
        <p class="panel-info" id="info-pedir" aria-live="polite"></p>
        <p class="panel-error" id="error-pedir" role="alert"></p>
      </form>
      <button type="button" class="enlace-boton" id="btn-volver-clave">Ya tengo una clave</button>`;
    document.getElementById("btn-volver-clave").addEventListener("click", () => {
      panelPedir.close(); panel.showModal(); dibujar();
    });
    panelPedir.showModal();
    prepararPedido();
    setTimeout(() => document.getElementById("pedir-correo").focus(), 50);
  }

  function prepararPedido() {
    const form = document.getElementById("form-pedir");
    const correo = document.getElementById("pedir-correo");
    const info = document.getElementById("info-pedir");
    const err = document.getElementById("error-pedir");
    const b = document.getElementById("btn-pedir");
    correo.addEventListener("input", () => { err.textContent = ""; correo.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      const valor = correo.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
        err.textContent = valor ? "Revisá el correo: parece que tiene un error de tipeo." : "Escribí tu correo.";
        correo.setAttribute("aria-invalid", "true"); correo.focus(); return;
      }
      b.disabled = true; b.textContent = "Enviando…"; err.textContent = ""; info.textContent = "";
      try {
        await C.pedirClave(valor, document.getElementById("pedir-nombre").value.trim(), document.getElementById("pedir-sitio").value);
        info.textContent = "Listo. Revisá tu email en unos minutos, también en el correo no deseado.";
        b.textContent = "Enviarme la clave";
        setTimeout(() => { b.disabled = false; }, 15000);
      } catch (e) {
        err.textContent = e.message;
        if (e.codigo === "400") { correo.setAttribute("aria-invalid", "true"); correo.focus(); }
        b.disabled = false; b.textContent = "Enviarme la clave";
      }
    });
  }

  function vistaConClave() {
    const bienvenida = claveNueva ? `
      <p style="color:var(--ink)"><strong>¡Listo! Ya entraste con tu clave.</strong></p>
      <div class="clave-grande" id="clave-grande">${esc(claveNueva)}</div>
      <div class="botones">
        <button type="button" class="bp sec" id="btn-copiar-clave">Copiar</button>
        <button type="button" class="bp sec" id="btn-bajar-clave">Descargar</button>
      </div>
      <p class="aviso-clave">${AVISO}</p>` : "";
    const docente = C.docente() ? `
      <div class="docente">
        <strong>Docente</strong>
        <div class="botones"><button type="button" class="bp pri" id="btn-enviar">Enviar claves</button></div>
        <p id="resultado-envio" aria-live="polite"></p>
      </div>` : "";
    cuerpo.innerHTML = `
      ${bienvenida}
      <div id="estado-sync"></div>
      ${docente}
      <div class="botones">
        <button type="button" class="bp sec" id="btn-salir">Salir en este dispositivo</button>
        <button type="button" class="bp peligro" id="btn-borrar">Borrar mi progreso</button>
      </div>
      <p class="panel-error" id="error-panel" role="alert"></p>
      <p class="privacidad">${PRIVACIDAD}</p>`;
    pintarEstado();
    const err = document.getElementById("error-panel");
    if (claveNueva) {
      document.getElementById("btn-copiar-clave").addEventListener("click", e => copiar(claveNueva, e.currentTarget));
      document.getElementById("btn-bajar-clave").addEventListener("click", () => descargar(claveNueva));
    }
    document.getElementById("btn-salir").addEventListener("click", async e => {
      if (!confirm("¿Salir en este dispositivo? Se borra la copia de tu avance en este dispositivo. Tu avance sigue guardado con tu clave.")) return;
      e.currentTarget.disabled = true;
      await C.salir();
      claveNueva = "";
      dibujar();
    });
    document.getElementById("btn-borrar").addEventListener("click", async e => {
      if (!confirm("¿Borrar todo tu progreso? Se borran tu avance y tus respuestas en todos tus dispositivos. No se puede deshacer.")) return;
      const b = e.currentTarget; b.disabled = true;
      try { await C.borrarTodo(); dibujar(); }
      catch (x) { err.textContent = "No pudimos borrar tu progreso. " + x.message; b.disabled = false; }
    });
    if (C.docente()) {
      document.getElementById("btn-enviar").addEventListener("click", async e => {
        const b = e.currentTarget, res = document.getElementById("resultado-envio");
        b.disabled = true; b.textContent = "Enviando…"; res.textContent = "Enviando los correos. Puede tardar un minuto…";
        try {
          const r = await C.enviarClaves();
          const n = v => Number(v) || 0;
          res.textContent = `Enviadas: ${n(r.enviadas)} · Pendientes: ${n(r.pendientes)} · Errores: ${n(r.errores)}`;
        } catch (x) { res.textContent = x.message; }
        b.disabled = false; b.textContent = "Enviar claves";
      });
    }
  }

  function dibujar() {
    pintarBoton();
    if (!panel.open) return;
    if (C.sesion()) vistaConClave();
    else vistaSinClave();
  }

  btn.hidden = false;
  btn.addEventListener("click", () => { panel.showModal(); dibujar(); });
  // Mantiene al día el "hace N minutos" mientras el panel está abierto.
  setInterval(() => { if (panel.open && C.sesion()) pintarEstado(); }, 30000);
  document.getElementById("panel-cerrar").addEventListener("click", () => panel.close());
  panel.addEventListener("click", e => { if (e.target === panel) panel.close(); });
  panel.addEventListener("close", () => { claveNueva = ""; });
  if (panelPedir) {
    document.getElementById("pedir-cerrar").addEventListener("click", () => panelPedir.close());
    panelPedir.addEventListener("click", e => { if (e.target === panelPedir) panelPedir.close(); });
  }
  window.addEventListener("campus:estado", () => {
    pintarBoton();
    const el = document.getElementById("estado-sync");
    if (!panel.open) return;
    if (C.sesion()) { if (!el) dibujar(); else pintarEstado(); }
    else if (el) dibujar();   // la clave dejó de valer: vuelve a pedirla
  });
  window.addEventListener("campus:docente", () => { if (panel.open && C.sesion()) dibujar(); });
  pintarBoton();
})();
