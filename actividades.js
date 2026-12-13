/* =====================================================================
   ACTIVIDADES DE PRÁCTICA
   En el .md de una clase, una actividad se escribe como un bloque de código
   con el nombre del tipo. Ejemplos:

   ```clasificar
   categorias: 🟢 Se puede pegar | 🟡 Pegar anonimizado | 🔴 No se pega
   - Borrador de un aviso al público, sin nombres => 🟢 Se puede pegar :: No tiene datos de nadie.
   ```

   ```marcar
   consigna: Tocá todos los datos que identifican a una persona.
   La vecina [[Marta Ruiz]], DNI [[30.123.456]], pidió un turno.
   ```

   ```decidir
   pregunta: ¿Qué hacés?
   - Una opción :: Devolución de esa opción.
   - La opción correcta ✅ :: Devolución de la correcta.
   ```

   ```reescribir
   consigna: Anonimizá este pedido antes de pegarlo.
   original: Texto original.
   modelo: Una versión posible.
   ```

   leccion.html las muestra para resolver (con Comprobar) y clase.html las
   dibuja en papel, sin respuestas. Lo que escribe cada participante se
   guarda en el dispositivo con las mismas funciones que los campos.
   ===================================================================== */
(function () {
  const TIPOS = ["clasificar", "marcar", "decidir", "reescribir"];
  const NOMBRES = {
    clasificar: "🗂️ Clasificá",
    marcar: "👆 Tocá en el texto",
    decidir: "🤔 ¿Qué hacés?",
    reescribir: "✍️ Reescribí"
  };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inline = t => (window.marked ? marked.parseInline(String(t), { mangle: false }) : esc(t));

  /* ---------- Lectura del bloque ---------- */
  function campo(linea, nombre) {
    const m = linea.match(new RegExp("^" + nombre + "\\s*:\\s*(.*)$", "i"));
    return m ? m[1].trim() : null;
  }
  function parsear(tipo, src) {
    const lineas = String(src).replace(/\r/g, "").split("\n");
    if (tipo === "clasificar") {
      const a = { categorias: [], items: [] };
      lineas.forEach(l => {
        const c = campo(l, "categor[ií]as");
        if (c != null) { a.categorias = c.split("|").map(x => x.trim()).filter(Boolean); return; }
        const m = l.match(/^\s*[-*]\s+(.*?)\s*=>\s*(.*?)\s*(?:::\s*(.*))?$/);
        if (m) a.items.push({ texto: m[1], cat: m[2], porque: (m[3] || "").trim() });
      });
      return a;
    }
    if (tipo === "marcar") {
      const a = { consigna: "", texto: [] };
      lineas.forEach(l => {
        const c = campo(l, "consigna");
        if (c != null && !a.consigna) a.consigna = c;
        else a.texto.push(l);
      });
      a.texto = a.texto.join("\n").trim();
      return a;
    }
    if (tipo === "decidir") {
      const a = { pregunta: "", opciones: [] };
      let ultima = null;
      lineas.forEach(l => {
        const c = campo(l, "pregunta");
        if (c != null) { a.pregunta = c; ultima = null; return; }
        const m = l.match(/^\s*[-*]\s+(.*?)\s*(?:::\s*(.*))?$/);
        if (m) {
          let t = m[1];
          const ok = /✅\s*$/.test(t);
          t = t.replace(/\s*✅\s*$/, "");
          ultima = { texto: t, ok, dev: (m[2] || "").trim() };
          a.opciones.push(ultima);
        } else if (l.trim() && !a.opciones.length) a.pregunta += (a.pregunta ? " " : "") + l.trim();
      });
      return a;
    }
    if (tipo === "reescribir") {
      const a = { consigna: "", original: "", modelo: "" };
      let actual = null;
      lineas.forEach(l => {
        for (const k of ["consigna", "original", "modelo"]) {
          const c = campo(l, k);
          if (c != null) { a[k] = c; actual = k; return; }
        }
        if (actual && l.trim()) a[actual] += "\n" + l;
        else if (actual && !l.trim()) a[actual] += "\n";
      });
      Object.keys(a).forEach(k => a[k] = a[k].trim());
      return a;
    }
    return null;
  }

  /* Divide el texto de "marcar" en piezas: palabras sueltas y respuestas [[...]] */
  function piezasMarcar(texto) {
    const parrafos = texto.split(/\n\s*\n/);
    return parrafos.map(par => {
      const piezas = [];
      const re = /\[\[([\s\S]+?)\]\]/g;
      let ult = 0, m;
      const sueltas = t => t.split(/(\s+)/).forEach(w => { if (!w) return; piezas.push(/^\s+$/.test(w) ? { esp: w } : { t: w, ok: false }); });
      while ((m = re.exec(par))) {
        sueltas(par.slice(ult, m.index));
        piezas.push({ t: m[1], ok: true });
        ult = m.index + m[0].length;
      }
      sueltas(par.slice(ult));
      return piezas;
    });
  }

  /* ---------- Antes de mostrar: marcadores en el HTML de la clase ---------- */
  /* Reemplaza los bloques de código de actividades por <div class="actividad">,
     agrega el botón Copiar a los cuadros 📄 y marca los enlaces a materiales. */
  function decorar(raiz) {
    raiz.querySelectorAll("pre > code").forEach(code => {
      const m = (code.className || "").match(/language-(\w+)/);
      if (!m || !TIPOS.includes(m[1])) return;
      const div = document.createElement("div");
      div.className = "actividad";
      div.dataset.tipo = m[1];
      div.dataset.src = code.textContent;
      code.parentElement.replaceWith(div);
    });
    raiz.querySelectorAll(".cuadro.texto").forEach(c => {
      if (c.querySelector(".copiar")) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "copiar";
      b.innerHTML = '<span aria-hidden="true">📋</span> Copiar';
      b.setAttribute("aria-label", "Copiar el texto de práctica");
      c.append(b);
    });
    raiz.querySelectorAll("a[href]").forEach(a => {
      const href = a.getAttribute("href");
      if (!/(^|\/)materiales\//.test(href)) return;
      a.classList.add("descarga");
      a.setAttribute("download", "");
      if (!/^\s*📥/.test(a.textContent)) a.insertAdjacentHTML("afterbegin", '<span aria-hidden="true">📥</span> ');
    });
  }

  /* ---------- Copiar (un solo escuchador para toda la página) ---------- */
  function textoDeCuadro(cuadro) {
    const txt = cuadro.querySelector(".txt");
    const copia = txt.cloneNode(true);
    const primero = copia.querySelector("p strong, strong");
    if (primero && /texto de pr[aá]ctica/i.test(primero.textContent)) primero.remove();
    return (copia.innerText || copia.textContent).replace(/^\s*:?\s*/, "").trim();
  }
  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); return true; }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.append(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e2) {}
      ta.remove();
      return ok;
    }
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest(".copiar");
    if (!b) return;
    const ok = await copiar(textoDeCuadro(b.closest(".cuadro")));
    b.classList.toggle("listo", ok);
    b.innerHTML = ok ? '<span aria-hidden="true">✅</span> ¡Copiado!' : "Seleccioná el texto y copialo";
    setTimeout(() => { b.classList.remove("listo"); b.innerHTML = '<span aria-hidden="true">📋</span> Copiar'; }, 2200);
  });

  /* ---------- Versión interactiva (leccion.html) ---------- */
  /* opciones: { clave, leer(k), guardar(k, v) } */
  function montar(el, op) {
    const tipo = el.dataset.tipo;
    const a = parsear(tipo, el.dataset.src || "");
    if (!a) return;
    let est = {};
    try { est = JSON.parse(op.leer(op.clave)) || {}; } catch (e) { est = {}; }
    const salvar = () => op.guardar(op.clave, JSON.stringify(est));
    el.className = "act act-" + tipo;
    const cab = `<p class="act-tipo">${NOMBRES[tipo]}</p>`;

    if (tipo === "clasificar") {
      est.sel = est.sel || [];
      const dibujar = () => {
        el.innerHTML = cab + `<p class="act-consigna">Elegí dónde va cada tarjeta y tocá Comprobar.</p><ol class="act-items"></ol>
          <div class="act-acc"><button type="button" class="act-btn" data-a="comprobar">Comprobar</button><button type="button" class="act-btn sec" data-a="reiniciar">Volver a empezar</button></div>
          <p class="act-res" hidden aria-live="polite"></p>`;
        const lista = el.querySelector(".act-items");
        a.items.forEach((it, i) => {
          const li = document.createElement("li");
          li.className = "act-item";
          li.innerHTML = `<div class="act-txt">${inline(it.texto)}</div><div class="act-cats" role="group" aria-label="Categorías"></div><div class="act-dev" hidden></div>`;
          a.categorias.forEach(c => {
            const b = document.createElement("button");
            b.type = "button"; b.className = "act-cat"; b.innerHTML = inline(c);
            b.setAttribute("aria-pressed", String(est.sel[i] === c));
            b.disabled = !!est.ok;
            b.addEventListener("click", () => { est.sel[i] = c; salvar(); li.querySelectorAll(".act-cat").forEach(x => x.setAttribute("aria-pressed", String(x === b))); });
            li.querySelector(".act-cats").append(b);
          });
          lista.append(li);
        });
        if (est.ok) corregir();
      };
      const corregir = () => {
        let bien = 0;
        el.querySelectorAll(".act-item").forEach((li, i) => {
          const it = a.items[i], elegida = est.sel[i];
          const acierto = elegida === it.cat;
          if (acierto) bien++;
          li.classList.add(acierto ? "bien" : "mal");
          li.querySelectorAll(".act-cat").forEach(b => b.disabled = true);
          const d = li.querySelector(".act-dev");
          d.hidden = false;
          d.innerHTML = (acierto ? "<b>✅ Bien</b>" : `<b>${elegida ? "❌ No va ahí." : "⏭️ Sin responder."} Va en: ${inline(it.cat)}</b>`) + (it.porque ? inline(it.porque) : "");
        });
        const r = el.querySelector(".act-res");
        r.hidden = false;
        r.textContent = `Acertaste ${bien} de ${a.items.length}.` + (bien === a.items.length ? " ¡Excelente!" : " Leé por qué va cada una.");
        el.querySelector('[data-a="comprobar"]').disabled = true;
      };
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-a]");
        if (!b) return;
        if (b.dataset.a === "comprobar") { est.ok = true; salvar(); corregir(); }
        if (b.dataset.a === "reiniciar") { est = { sel: [] }; salvar(); dibujar(); }
      });
      dibujar();
      return;
    }

    if (tipo === "marcar") {
      est.sel = est.sel || [];
      const parrafos = piezasMarcar(a.texto);
      const dibujar = () => {
        let n = 0;
        const html = parrafos.map(par => "<p>" + par.map(p => p.esp ? p.esp : `<span role="button" tabindex="0" class="act-pal" data-i="${n++}" aria-pressed="false">${inline(p.t)}</span>`).join("") + "</p>").join("");
        el.innerHTML = cab + (a.consigna ? `<p class="act-consigna">${inline(a.consigna)}</p>` : "") + `<div class="act-texto">${html}</div>
          <div class="act-acc"><button type="button" class="act-btn" data-a="comprobar">Comprobar</button><button type="button" class="act-btn sec" data-a="reiniciar">Volver a empezar</button></div>
          <p class="act-res" hidden aria-live="polite"></p>`;
        el.querySelectorAll(".act-pal").forEach(b => {
          if (est.sel.includes(+b.dataset.i)) b.setAttribute("aria-pressed", "true");
          b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } });
          b.addEventListener("click", () => {
            if (est.ok) return;
            const i = +b.dataset.i, k = est.sel.indexOf(i);
            if (k >= 0) est.sel.splice(k, 1); else est.sel.push(i);
            b.setAttribute("aria-pressed", String(k < 0));
            salvar();
          });
        });
        if (est.ok) corregir();
      };
      const correctas = parrafos.flat().filter(p => !p.esp).map((p, i) => p.ok ? i : -1).filter(i => i >= 0);
      const corregir = () => {
        let hits = 0, extra = 0;
        el.querySelectorAll(".act-pal").forEach(b => {
          const i = +b.dataset.i, ok = correctas.includes(i), sel = est.sel.includes(i);
          b.setAttribute("aria-pressed", "false");
          if (ok && sel) { b.classList.add("acierto"); hits++; }
          else if (ok) b.classList.add("falto");
          else if (sel) { b.classList.add("demas"); extra++; }
        });
        const r = el.querySelector(".act-res");
        r.hidden = false;
        const faltan = correctas.length - hits;
        r.innerHTML = `Encontraste ${hits} de ${correctas.length}.` + (faltan ? ` Te ${faltan === 1 ? "faltó 1" : "faltaron " + faltan}.` : "") + (extra ? ` Marcaste ${extra} de más.` : "") + (!faltan && !extra ? " ¡Perfecto!" : "") +
          `<div class="act-leyenda"><span class="l-ok">Encontrado</span><span class="l-falto">Faltó</span><span class="l-demas">Marcado de más</span></div>`;
        el.querySelector('[data-a="comprobar"]').disabled = true;
      };
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-a]");
        if (!b) return;
        if (b.dataset.a === "comprobar") { est.ok = true; salvar(); corregir(); }
        if (b.dataset.a === "reiniciar") { est = { sel: [] }; salvar(); dibujar(); }
      });
      dibujar();
      return;
    }

    if (tipo === "decidir") {
      const dibujar = () => {
        el.innerHTML = cab + `<p class="act-consigna">${inline(a.pregunta)}</p><div class="act-ops" role="group"></div>
          <div class="act-acc" hidden><button type="button" class="act-btn sec" data-a="reiniciar">Volver a elegir</button></div>`;
        const ops = el.querySelector(".act-ops");
        a.opciones.forEach((o, i) => {
          const b = document.createElement("button");
          b.type = "button"; b.className = "act-op";
          b.innerHTML = `<span>${inline(o.texto)}</span><div class="act-dev" hidden></div>`;
          b.addEventListener("click", () => { if (est.eleccion != null) return; est.eleccion = i; salvar(); mostrar(); });
          ops.append(b);
        });
        if (est.eleccion != null) mostrar();
      };
      const mostrar = () => {
        el.querySelectorAll(".act-op").forEach((b, i) => {
          const o = a.opciones[i];
          b.disabled = true;
          if (o.ok) b.classList.add("bien");
          else if (i === est.eleccion) b.classList.add("mal");
          if (i === est.eleccion) b.classList.add("elegida");
          const d = b.querySelector(".act-dev");
          d.hidden = false;
          d.innerHTML = `<b>${o.ok ? "✅ La mejor opción" : i === est.eleccion ? "❌ Tu elección" : ""}</b>${inline(o.dev)}`;
        });
        el.querySelector(".act-acc").hidden = false;
      };
      el.addEventListener("click", e => {
        if (e.target.closest('[data-a="reiniciar"]')) { est = {}; salvar(); dibujar(); }
      });
      dibujar();
      return;
    }

    if (tipo === "reescribir") {
      el.innerHTML = cab + (a.consigna ? `<p class="act-consigna">${inline(a.consigna)}</p>` : "") +
        (a.original ? `<div class="act-original"><small>Original</small>${inline(a.original).replace(/\n/g, "<br>")}</div>` : "") +
        `<label><span class="act-nota" style="display:block;margin:0 0 6px">Tu versión:</span><textarea placeholder="Escribí acá tu versión"></textarea></label>
        <div class="act-acc"><button type="button" class="act-btn" data-a="ver">Ver una versión posible</button></div>
        <div class="act-modelo" hidden><small>Una versión posible</small>${inline(a.modelo).replace(/\n/g, "<br>")}<p class="act-nota">Hay más de una respuesta válida: compará la idea, no las palabras exactas.</p></div>`;
      const ta = el.querySelector("textarea");
      ta.value = est.texto || "";
      ta.addEventListener("input", () => { est.texto = ta.value; salvar(); });
      const modelo = el.querySelector(".act-modelo"), b = el.querySelector('[data-a="ver"]');
      const ver = abierto => { modelo.hidden = !abierto; b.textContent = abierto ? "Ocultar la versión posible" : "Ver una versión posible"; };
      ver(!!est.visto);
      b.addEventListener("click", () => { est.visto = modelo.hidden; salvar(); ver(est.visto); });
    }
  }

  /* ---------- Versión en papel (clase.html, para leer o imprimir) ---------- */
  function papel(el) {
    const tipo = el.dataset.tipo;
    const a = parsear(tipo, el.dataset.src || "");
    if (!a) return;
    el.className = "act papel act-" + tipo;
    let h = `<p class="act-tipo">${NOMBRES[tipo]}</p>`;
    if (tipo === "clasificar") {
      h += `<p class="act-consigna">Anotá dónde va cada una: ${a.categorias.map(inline).join(" · ")}</p>
        <table class="act-tabla"><thead><tr><th>Tarjeta</th><th>Va en</th></tr></thead><tbody>` +
        a.items.map(it => `<tr><td>${inline(it.texto)}</td><td class="vacia"></td></tr>`).join("") + "</tbody></table>";
    } else if (tipo === "marcar") {
      const limpio = a.texto.replace(/\[\[([\s\S]+?)\]\]/g, "$1");
      h += (a.consigna ? `<p class="act-consigna">${inline(a.consigna)} (Subrayalos.)</p>` : "") +
        limpio.split(/\n\s*\n/).map(p => `<p>${inline(p)}</p>`).join("");
    } else if (tipo === "decidir") {
      h += `<p class="act-consigna">${inline(a.pregunta)}</p>` + a.opciones.map(o => `<div class="casilla">${inline(o.texto)}</div>`).join("");
    } else if (tipo === "reescribir") {
      h += (a.consigna ? `<p class="act-consigna">${inline(a.consigna)}</p>` : "") +
        (a.original ? `<div class="act-original"><small>Original</small>${inline(a.original).replace(/\n/g, "<br>")}</div>` : "") +
        '<div class="renglon"></div>'.repeat(5);
    }
    el.innerHTML = h;
  }

  window.ACTIVIDADES = { TIPOS, decorar, montar, papel, parsear };
})();
