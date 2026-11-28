// ============================================
//  AQUÍ PONEMOS NOSOTROS LA KEY (invisible)
// ============================================
const API_KEY = "xai-0BL3ja7RMEBAWh9ay9LXjoaiEbXCJmOXThU0k49MTUpiLGGw51zOP7ibcaEdId6D2Nni2gddueX0lw2d";
const MODEL = "grok-3-latest";
const MODEL_PROYECTO = "grok-3-latest";
let planetaActual = TIERRA;
const cacheLibros = {}; // guarda los libros ya leídos para no bajarlos cada vez
let cargaEnCurso = null;
// ============================================
// ============================================
// 🎤 LÓGICA DE GROK VOICE TRANSCRIBE
// ============================================
const micBtn = document.getElementById("micBtn");
let mediaRecorder;
let audioChunks = [];
let estaGrabando = false;

micBtn.addEventListener("click", async () => {
  if (estaGrabando) {
    detenerGrabacion();
    return;
  }

  try {
    // Pedir permiso al micrófono
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // Configurar grabador (formato webm/opus es lo más compatible)
    mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      // Detener pistas de audio para liberar el micro
      stream.getTracks().forEach(track => track.stop());
      
      // Crear Blob de audio
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      
      // Convertir a Base64 para mandar a la API
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        let base64Audio = reader.result.split(',')[1]; // Quitar prefijo "data:..."
        
        // Mostrar indicador visual de "Transcribiendo..."
        userInput.placeholder = "🔄 Transcribiendo voz a texto...";
        userInput.disabled = true;

        try {
          // LLAMADA A LA API DE AUDIO DE GROK
          const res = await fetch("https://api.x.ai/v1/audio/transcriptions", {
            method: "POST",
            headers: {
              "Authorization": "Bearer " + API_KEY
            },
            body: (() => {
              const formData = new FormData();
              formData.append("file", audioBlob, "audio.webm");
              formData.append("model", "grok-asr-1"); // Modelo oficial de ASR de xAI
              formData.append("language", "es"); // Forzar español para mayor precisión
              return formData;
            })()
          });

          if (!res.ok) throw new Error(await res.text());
          
          const data = await res.json();
          
          // Poner el texto transcrito en el input
          userInput.value = data.text || "";
          userInput.focus();
          
        } catch (error) {
          console.error("Error transcripción:", error);
          userInput.value = "[Error al transcribir el audio]";
        } finally {
          userInput.placeholder = "Escibe tu pregunta...";
          userInput.disabled = false;
        }
      };
    };

    // Iniciar grabación
    mediaRecorder.start();
    estaGrabando = true;
    micBtn.classList.add("recording");
    userInput.placeholder = " Grabando... haz click de nuevo para terminar.";
    
  } catch (err) {
    alert("No pude acceder al micrófono. Revisa los permisos de tu navegador.");
    console.error(err);
  }
});

function detenerGrabacion() {
  if (mediaRecorder && estaGrabando) {
    mediaRecorder.stop();
    estaGrabando = false;
    micBtn.classList.remove("recording");
  }
}
const chat = document.getElementById("chat");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

const messages = [
  { role: "system", content: planetaActual.instrucciones }
];

let enviando = false;

// Enviar con Enter
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") enviar();
});

// Enviar con el botón
sendBtn.addEventListener("click", enviar);

function enviar() {
  const text = userInput.value.trim();
  if (text === "" || enviando) return;
  userInput.value = "";
  sendMessage(text);
}

// Menú hamburguesa
const menuBtn = document.getElementById("menuBtn");
const planetPanel = document.getElementById("planetPanel");

menuBtn.addEventListener("click", () => {
  planetPanel.classList.toggle("hidden");
});

document.querySelectorAll(".planet-card").forEach(card => {
  card.addEventListener("click", () => {
    if (card.dataset.planet === "tierra") planetaActual = TIERRA;
    if (card.dataset.planet === "mercurio") planetaActual = MERCURIO; // <-- AGREGAR ESTA LÍNEA
    if (card.dataset.planet === "saturno") planetaActual = SATURNO;
    
    document.querySelectorAll(".planet-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    messages[0] = { role: "system", content: planetaActual.instrucciones };
    planetPanel.classList.add("hidden");
  });
});

// Abre las páginas y saca solo el texto limpio
// Abre las páginas a través del proxy lector (evita el bloqueo CORS)
async function leerPaginasInterno(links) {
  let texto = "";
  const LOTE = 4; // más pequeño = menos rate-limit de jina
  for (let i = 0; i < links.length; i += LOTE) {
    const lote = links.slice(i, i + LOTE);
    const resultados = await Promise.all(lote.map(async (url) => {
      if (cacheLibros[url]) return cacheLibros[url];
      try {
        const r = await fetch("https://r.jina.ai/" + url, { signal: AbortSignal.timeout(15000) });
        if (!r.ok) return "";
        let limpio = (await r.text())
          .replace(/\s+/g, " ")
          .replace(/Advertisement|Cookie|Privacy|Subscribe|Sign up|Log in/gi, "")
          .trim()
          .slice(0, 9000); // un poco menos para no saturar
        if (limpio.length < 300) return "";
        cacheLibros[url] = `[Fuente: ${url}]\n` + limpio + "\n\n";
        return cacheLibros[url];
      } catch { return ""; }
    }));
    texto += resultados.join("");
    if (i + LOTE < links.length) await new Promise(r => setTimeout(r, 18000));
  }
  return texto;
}
function leerPaginas(links) {
  if (!cargaEnCurso) {
    cargaEnCurso = leerPaginasInterno(links).finally(() => { cargaEnCurso = null; });
  }
  return cargaEnCurso;
}

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = who === "user" ? "msg-user" : "msg-ai";
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

function renderMarkdown(texto) {
  // ═══ KEYCAPS FUERA PRIMERO QUE NADA ═══
  texto = texto.replace(/([0-9#*])\uFE0F?\u20E3/g, "$1");
  texto = texto.replace(/\u20E3/g, "");

  // ═══ SATURNO: archivos descargables [[ARCHIVO: nombre]] ═══
  const entregados = [];
  texto = texto.replace(/\[\[ARCHIVO:\s*([^\]\n]+?)\s*\]\]\s*\r?\n?```([\w+-]*)\r?\n([\s\S]*?)```\s*(?:\[\[FIN\]\])?/g,
    (m, nombre, lang, code) => {
      entregados.push({ nombre: nombre.trim(), codigo: code.replace(/\n$/, ""), cortado: false });
      return "\u0000F" + (entregados.length - 1) + "\u0000";
    });

  // ═══ Archivo TRUNCADO: valla abierta sin cierre → rescatar lo que llegó ═══
  texto = texto.replace(/\[\[ARCHIVO:\s*([^\]\n]+?)\s*\]\]\s*\r?\n?```([\w+-]*)\r?\n([\s\S]*)$/,
    (m, nombre, lang, code) => {
      entregados.push({ nombre: nombre.trim(), codigo: code.replace(/\n$/, ""), cortado: true });
      return "\u0000F" + (entregados.length - 1) + "\u0000";
    });

  // ═══ Sacar bloques de código ANTES de escapar ═══
  const bloquesCodigo = [];
  texto = texto.replace(/```([\w+-]*)\r?\n([\s\S]*?)```/g, (m, lang, code) => {
    bloquesCodigo.push(resaltarCodigo(code.replace(/\n$/, ""), (lang || "").toLowerCase()));
    return "\u0000B" + (bloquesCodigo.length - 1) + "\u0000";
  });

  let t = texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Mata keycaps CON y SIN caracter invisible
  t = t.replace(/([0-9#*])\uFE0F?\u20E3/g, '$1');
  t = t.replace(/\u20E3/g, '');
  t = t.replace(/([0-9])\s+([0-9])/g, '$1$2');

  // Tablas
  t = t.replace(/((?:^\|.*\|\s*$\n?)+)/gm, (bloque) => {
    const filas = bloque.trim().split("\n").filter(f => !/^\|[\s\-:|]+\|$/.test(f));
    const celdas = filas.map((f, i) => {
      const cells = f.split("|").slice(1, -1).map(c => c.trim());
      const tag = i === 0 ? "th" : "td";
      return "<tr>" + cells.map(c => `<${tag}>${c}</${tag}>`).join("") + "</tr>";
    }).join("");
    return `<div class="md-tabla-wrap"><table class="md-tabla">${celdas}</table></div>`;
  });

  // ═══ ORGANIZADORES GRÁFICOS NEÓN ═══
  t = t.replace(/((?:^\[\[.*\]\]\s*$\n?)+)/gm, (bloque) => {
    const lineas = bloque.trim().split("\n").map(l => l.trim()).filter(Boolean);
    let html = '<div class="org-grafico">';
    let colorIdx = 0;
    for (const linea of lineas) {
      const contenido = linea.slice(2, -2).trim();
      if (contenido.startsWith("TITULO:")) {
        html += `<div class="org-titulo">${contenido.slice(7).trim()}</div>`;
      } else if (contenido.startsWith("FLECHA")) {
        html += `<div class="org-flecha">▼</div>`;
      } else if (contenido.startsWith("RAMAS:")) {
        const ramas = contenido.slice(6).split("|").map(r => r.trim());
        html += '<div class="org-ramas">' + ramas.map(r => {
          const [titulo, ...resto] = r.split(":");
          return `<div class="org-rama"><div class="org-rama-titulo">${titulo.trim()}</div>${resto.length ? `<div class="org-rama-texto">${resto.join(":").trim()}</div>` : ""}</div>`;
        }).join("") + '</div>';
      } else if (contenido.includes("|") && !contenido.match(/^PASO/i)) {
        const cajas = contenido.split("|").map(c => c.trim());
        html += '<div class="org-fila">' + cajas.map((c, i) =>
          `<div class="org-caja color-${i % 4}">${c}</div>` + (i < cajas.length - 1 ? '<div class="org-conector">→</div>' : "")
        ).join("") + '</div>';
      } else if (contenido.match(/^PASO/i)) {
        const numMatch = contenido.match(/(\d+)/);
        const num = numMatch ? numMatch[1] : "•";
        const textoPaso = contenido.replace(/^PASO\s*\d*\s*[️⃣0-9]*:?\s*/i, "").replace(/[️⃣]/g, "");
        html += `<div class="org-paso color-${colorIdx % 4}"><span class="org-num">${num}</span><span class="org-paso-texto">${textoPaso}</span></div>`;
        colorIdx++;
      } else {
        html += `<div class="org-caja-suelta">${contenido}</div>`;
      }
    }
    return html + '</div>';
  });

  t = t.replace(/^---$/gm, '<div class="md-divisor"></div>');
  t = t.replace(/^### (.+)$/gm, '<h4 class="md-subtitulo">$1</h4>');
  t = t.replace(/^## (\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)\s*(.+)$/gmu, '<h3 class="md-titulo"><span class="emoji-titulo">$1</span><span class="texto-titulo">$2</span></h3>');
  t = t.replace(/^## (.+)$/gm, '<h3 class="md-titulo"><span class="texto-titulo">$1</span></h3>');
  t = t.replace(/^(?:&gt;\s*)?💡\s*(?:Ejemplo:)?\s*(.+)$/gm, '<div class="md-ejemplo"><span class="md-ejemplo-icono">💡</span><div>$1</div></div>');
  t = t.replace(/^(?:&gt;\s*)?🔬\s*(?:¿Sabías que\.\.\.\?)?\s*(.+)$/gm, '<div class="md-dato"><span class="md-ejemplo-icono">🔬</span><div>$1</div></div>');
  t = t.replace(/^(?:&gt;\s*)?🐛\s*(?:Error común:)?\s*(.+)$/gm, '<div class="md-bug"><span class="md-ejemplo-icono">🐛</span><div>$1</div></div>');
  t = t.replace(/^&gt;\s*(.+)$/gm, '<div class="md-ejemplo"><span class="md-ejemplo-icono">✦</span><div>$1</div></div>');
  t = t.replace(/^- (.+)$/gm, '<li class="md-item">$1</li>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong class="md-clave">$1</strong>');

  // Inline code con chip ámbar SOLO en Saturno (en los otros planetas queda texto normal)
  if (typeof SATURNO !== "undefined" && planetaActual === SATURNO) {
    t = t.replace(/`([^`\n]+)`/g, '<code class="md-code-inline">$1</code>');
  }

  t = t.replace(/\n/g, "<br>");
  t = t.replace(/<br>\s*(<h3|<h4|<div|<table|<li)/g, "$1");
  t = t.replace(/(<\/h3>|<\/h4>|<\/div>|<\/table>|<\/li>)\s*<br>/g, "$1");

  // ═══ Restaurar bloques de código ya resaltados ═══
  t = t.replace(/\u0000B(\d+)\u0000/g, (m, i) => bloquesCodigo[+i]);
  t = t.replace(/<br>\s*(<div class="md-code")/g, "$1");
  t = t.replace(/(<\/pre><\/div>)\s*<br>/g, "$1");

   // ═══ Restaurar tarjetas de archivo ═══
  const tarjetas = entregados.map(f => tarjetaArchivo(f));
  t = t.replace(/\u0000F(\d+)\u0000/g, (m, i) => tarjetas[+i] || "");
  t = t.replace(/<br>\s*(<div class="md-archivo")/g, "$1");

  // ═══ Botón ZIP si esta respuesta trajo 2+ archivos ═══
  if (tarjetas.length >= 2) {
    const ids = tarjetas
      .map(html => (html.match(/data-file="([^"]+)"/) || [])[1])
      .filter(Boolean);
    t += `<button class="md-zip-btn" type="button" data-files="${ids.join(",")}">⬇ Todo (.zip)</button>`;
  }

  // ═══ Auditoría visible del proyecto ═══
  t += auditarProyecto(entregados);

  return t;
}

// ═══════ SATURNO: resaltado de código con la paleta de la casa ═══════
// ═══════ SATURNO: ARCHIVOS DESCARGABLES ═══════
const archivosGenerados = {};
let contadorArchivos = 0;

function tarjetaArchivo(f) {
  const id = "file-" + (++contadorArchivos);
  archivosGenerados[id] = { nombre: f.nombre, codigo: f.codigo };
  const kb = (new Blob([f.codigo]).size / 1024).toFixed(1);
  const ext = (f.nombre.split(".").pop() || "").toLowerCase();
  const iconos = {
    html: "🧩", css: "🎨", js: "⚡", ts: "🔷", json: "📦",
    py: "🐍", java: "☕", c: "🔧", cpp: "⚙️", cs: "🎯",
    go: "🐹", rs: "🦀", php: "🐘", rb: "💎", sql: "🗄️",
    sh: "🖥️", bash: "🖥️", md: "📝", txt: "📄", yml: "🧾", yaml: "🧾",
    gd: "🎮", tscn: "🎬", tres: "🧱", godot: "⚙️", cfg: "🔧", svg: "🖼️",
  };
  const icono = iconos[ext] || "📄";
  const badge = f.cortado ? `<span class="md-archivo-cortado">⚠ cortado</span>` : "";
  return `<div class="md-archivo"><span class="md-archivo-icono">${icono}</span><div class="md-archivo-info"><span class="md-archivo-nombre">${f.nombre}</span><span class="md-archivo-meta">${ext.toUpperCase()} · ${kb} KB ${badge}</span></div><button class="md-archivo-btn" type="button" data-file="${id}">⬇ Descargar</button></div>`;
}

// ═══════ SATURNO: AUDITORÍA AUTOMÁTICA DEL PROYECTO ═══════
function auditarProyecto(files) {
  if (!files.length) return "";
  const norm = s => s.replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\//, "");
  const nombres = new Set(files.map(f => norm(f.nombre)));
  const faltantes = new Set();
  let modulos = false;
  for (const f of files) {
    if (/\.html?$/i.test(f.nombre)) {
      for (const m of f.codigo.matchAll(/<script[^>]*\ssrc\s*=\s*["']([^"']+)["']/gi)) {
        const r = m[1];
        if (!/^(https?:|data:|\/\/)/i.test(r) && !nombres.has(norm(r))) faltantes.add(r);
      }
      for (const m of f.codigo.matchAll(/<link[^>]*>/gi)) {
        const tag = m[0];
        if (/rel\s*=\s*["'][^"']*icon/i.test(tag)) continue;
        const h = tag.match(/href\s*=\s*["']([^"']+)["']/i);
        if (h && !/^(https?:|data:|\/\/)/i.test(h[1]) && !nombres.has(norm(h[1]))) faltantes.add(h[1]);
      }
      if (/type\s*=\s*["']module["']/i.test(f.codigo)) modulos = true;
    }
    if (/\.m?js$/i.test(f.nombre) && /^\s*(import|export)\s/m.test(f.codigo)) modulos = true;
  }
    // ═══ Auditoría GODOT: load_steps y referencias de escena ═══
  const godotRoto = [];
  for (const f of files) {
    if (/\.tscn$/i.test(f.nombre)) {
      const ext = (f.codigo.match(/^\[ext_resource/gm) || []).length;
      const sub = (f.codigo.match(/^\[sub_resource/gm) || []).length;
      const dec = f.codigo.match(/load_steps=(\d+)/);
      if (dec && parseInt(dec[1]) !== ext + sub + 1)
        godotRoto.push(f.nombre + " (load_steps=" + dec[1] + ", debe ser " + (ext + sub + 1) + ")");
      const ids = new Set([...f.codigo.matchAll(/\[(?:ext|sub)_resource[^\]]*id="([^"]+)"/g)].map(m => m[1]));
      for (const m of f.codigo.matchAll(/(?:Ext|Sub)Resource\("([^"]+)"\)/g))
        if (!ids.has(m[1])) godotRoto.push(f.nombre + " (referencia huérfana: " + m[1] + ")");
    }
    for (const m of f.codigo.matchAll(/res:\/\/([\w./-]+)/g))
      if (!nombres.has(norm(m[1]))) faltantes.add("res://" + m[1]);
  }

  const cortados = files.filter(f => f.cortado).map(f => f.nombre);
  const problemas = [];
  if (faltantes.size) problemas.push(`<div class="aud-linea peligro">✗ Faltan archivos referenciados: <strong>${[...faltantes].join(", ")}</strong>. Así el proyecto no arranca. Pídele: "entrégame los archivos faltantes".</div>`);
  if (cortados.length) problemas.push(`<div class="aud-linea aviso">⚠ Respuesta cortada en: <strong>${cortados.join(", ")}</strong>. Pídele: "continúa exactamente donde quedaste".</div>`);
  if (modulos) problemas.push(`<div class="aud-linea aviso">⚠ Usa módulos ES (import/export): ábrelo con Live Server, el doble clic directo no los carga.</div>`);
    if (godotRoto.length) problemas.push(`<div class="aud-linea peligro">✗ Escenas Godot inválidas: <strong>${godotRoto.join(", ")}</strong>. Godot rechazará el proyecto. Pídele: "corrige load_steps y referencias".</div>`);
  if (!problemas.length) {
    const totalLineas = files.reduce((s, f) => s + f.codigo.split("\n").length, 0);
const totalKB = (files.reduce((s, f) => s + new Blob([f.codigo]).size, 0) / 1024).toFixed(0);
const veredicto = totalLineas >= 2500 ? "Proyecto de escala seria." : totalLineas >= 800 ? "Escala media: pide 'más sistemas y niveles' si lo quieres más grande." : "⚠ Entrega pequeña: si pediste algo profesional, dile 'rechazado, entrega el proyecto completo'.";
return `<div class="md-auditoria ok"><span class="aud-icono">✓</span><div><strong>Auditoría de Saturno:</strong> ${files.length} archivos · ${totalLineas.toLocaleString("es")} líneas · ${totalKB} KB de código fuente. Rutas OK, nada cortado. ${veredicto}</div></div>`;
  }
  return `<div class="md-auditoria warn"><span class="aud-icono">🐛</span><div><strong>Auditoría de Saturno:</strong>${problemas.join("")}</div></div>`;
}

// Descarga real con feedback (delegado, junto al listener de Copiar)
chat.addEventListener("click", (e) => {
  const btn = e.target.closest(".md-archivo-btn");
  if (!btn) return;
  const f = archivosGenerados[btn.dataset.file];
  if (!f) return;
  const blob = new Blob([f.codigo], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = f.nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  btn.textContent = "✓ Descargado";
  btn.classList.add("descargado");
  setTimeout(() => { btn.textContent = "⬇ Descargar"; btn.classList.remove("descargado"); }, 1800);
});
// ═══════ SATURNO: DESCARGAR TODO COMO .ZIP ═══════
function crc32(buf) {
  let tabla = crc32.tabla;
  if (!tabla) {
    tabla = crc32.tabla = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tabla[n] = c >>> 0;
    }
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) crc = tabla[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function crearZip(archivos) {
  const enc = new TextEncoder();
  const partes = [];
  const centrales = [];
  let offset = 0;

  for (const f of archivos) {
    const nombre = enc.encode(f.nombre);
    const datos = enc.encode(f.codigo);
    const crc = crc32(datos);

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true);
    local.setUint16(8, 0, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, datos.length, true);
    local.setUint32(22, datos.length, true);
    local.setUint16(26, nombre.length, true);

    partes.push(new Uint8Array(local.buffer), nombre, datos);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0x0800, true);
    central.setUint32(16, crc, true);
    central.setUint32(20, datos.length, true);
    central.setUint32(24, datos.length, true);
    central.setUint16(28, nombre.length, true);
    central.setUint32(42, offset, true);

    centrales.push(new Uint8Array(central.buffer), nombre);
    offset += 30 + nombre.length + datos.length;
  }

  const tamCentral = centrales.reduce((s, p) => s + p.length, 0);
  const fin = new DataView(new ArrayBuffer(22));
  fin.setUint32(0, 0x06054b50, true);
  fin.setUint16(8, archivos.length, true);
  fin.setUint16(10, archivos.length, true);
  fin.setUint32(12, tamCentral, true);
  fin.setUint32(16, offset, true);

  return new Blob([...partes, ...centrales, new Uint8Array(fin.buffer)], {
    type: "application/zip"
  });
}

// Listener separado: SOLO para el botón .md-zip-btn
chat.addEventListener("click", (e) => {
  const btn = e.target.closest(".md-zip-btn");
  if (!btn) return;

  const ids = btn.dataset.files.split(",");
  const archivos = ids.map(id => archivosGenerados[id]).filter(Boolean);
  if (!archivos.length) return;

  const url = URL.createObjectURL(crearZip(archivos));
  const a = document.createElement("a");
  a.href = url;
  a.download = "proyecto-saturno.zip";
  document.body.appendChild(a);
  a.click();
  a.remove();

  setTimeout(() => URL.revokeObjectURL(url), 4000);

  btn.textContent = "✓ Proyecto descargado";
  setTimeout(() => {
    btn.textContent = "⬇ Todo (.zip)";
  }, 1800);
});
function resaltarCodigo(code, lang) {
  code = code.replace(/([0-9#*])\uFE0F?\u20E3/g, "$1").replace(/\u20E3/g, "");
  const esc = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const alias = { javascript: "js", jsx: "js", ts: "js", typescript: "js", json: "js", py: "python", sh: "bash", shell: "bash", zsh: "bash", xml: "html", 
    gd: "gdscript", godot: "ini", tscn: "ini", tres: "ini", cfg: "ini"
  };
  lang = alias[lang] || lang;

  const reglas = {
    js: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|do|class|new|await|async|import|export|from|default|try|catch|finally|throw|switch|case|break|continue|typeof|instanceof|of|in|yield|static|extends|super|this|null|undefined|true|false|void|delete)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()/g,
    python: /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(def|return|if|elif|else|for|while|class|import|from|as|with|try|except|finally|raise|lambda|pass|break|continue|yield|global|nonlocal|assert|del|in|is|not|and|or|None|True|False|self)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()/g,
    html: /(&lt;!--[\s\S]*?--&gt;)|("[^"]*"|'[^']*')|((?<=&lt;\/?)[a-zA-Z][\w-]*)|([a-zA-Z-]+(?==))/g,
    css: /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(@[\w-]+|[a-zA-Z-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|s|ms|fr|deg)?)/g,
    sql: /(--[^\n]*)|('(?:[^'\n]|'')*')|\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP|BY|ORDER|HAVING|LIMIT|AS|AND|OR|NOT|NULL|PRIMARY|KEY|FOREIGN|REFERENCES|DISTINCT|COUNT|SUM|AVG|MIN|MAX|CASE|WHEN|THEN|END|LIKE|BETWEEN|UNION|INDEX|ALTER|DROP)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*(?=\s*\())/gi,
    bash: /(#[^\n]*)|("[^"]*"|'[^']*')|\b(sudo|cd|ls|mkdir|rm|cp|mv|git|npm|npx|node|python|python3|pip|pip3|echo|export|source|chmod|curl|cat|grep|touch)\b|(\s--?[\w-]+)/g,
    gdscript: /(#[^\n]*)|("""[\s\S]*?"""|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(extends|class_name|func|var|const|enum|signal|return|if|elif|else|for|while|match|break|continue|pass|class|static|await|super|self|is|in|as|and|or|not|null|true|false|void|assert|breakpoint|preload|yield)\b|(\b\d+(?:\.\d+)?\b)|(@\w+|\$[\w/%]+|[A-Za-z_]\w*(?=\s*\())/g,
    ini: /(#[^\n]*|;[^\n]*)|("(?:[^"\\\n]|\\.)*")|^\s*(\[.*?\])|(\b\d+(?:\.\d+)?\b)|([\w/]+(?==))/gm,
  };
  const re = reglas[lang] || /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(function|return|if|else|for|while|class|import|export|const|let|var|def|true|false|null|None)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*(?=\s*\())/g;

  const out = esc.replace(re, (m, com, str, key, num, fn) => {
    if (com) return `<span class="tok-com">${com}</span>`;
    if (str) return `<span class="tok-str">${str}</span>`;
    if (key) return `<span class="tok-key">${key}</span>`;
    if (num) return `<span class="tok-num">${num}</span>`;
    if (fn)  return `<span class="tok-fn">${fn}</span>`;
    return m;
  });

  const nombres = { js: "JavaScript", python: "Python", html: "HTML", css: "CSS", sql: "SQL", bash: "Bash", gdscript: "GDScript", ini: "Godot Config" };
  const etiqueta = nombres[lang] || (lang ? lang.toUpperCase() : "CÓDIGO");
  return `<div class="md-code"><div class="md-code-top"><span class="md-code-lang">${etiqueta}</span><button class="md-code-copy" type="button">Copiar</button></div><pre>${out}</pre></div>`;
}

// Botón Copiar con feedback real (delegado, sirve para todos los bloques)
chat.addEventListener("click", async (e) => {
  const btn = e.target.closest(".md-code-copy");
  if (!btn) return;
  const pre = btn.closest(".md-code").querySelector("pre");
  try {
    await navigator.clipboard.writeText(pre.textContent);
    btn.textContent = "✓ Copiado";
    btn.classList.add("copiado");
  } catch {
    btn.textContent = "Selecciona y copia";
  }
  setTimeout(() => { btn.textContent = "Copiar"; btn.classList.remove("copiado"); }, 1600);
});

// ═══════ MATEMÁTICAS PRO: LaTeX → KaTeX ═══════
function renderMates(html) {
  if (typeof katex === "undefined") return html;
  const esMates = (typeof MERCURIO !== "undefined" && planetaActual === MERCURIO);

  const decodificar = (s) => s
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/gi, "&");

  const bloqueado = /<(div|p|pre|table|ul|ol|li|h[1-6]|section)[\s>]/i;
  const tieneMath = (s) => /\\[a-zA-Z]+|[\^_]|\b[a-z]\s*'?\s*=/.test(s);

  const aKatex = (tex, display) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: display, throwOnError: false, strict: "ignore"
      });
    } catch (e) { return null; }
  };

  const procesar = (seg) => {
    seg = seg.replace(/\\\[([\s\S]{1,800}?)\\\]/g,
      (m, t) => bloqueado.test(t) ? m : (aKatex(decodificar(t), true) || m));
    seg = seg.replace(/\\\(([\s\S]{1,400}?)\\\)/g,
      (m, t) => bloqueado.test(t) ? m : (aKatex(decodificar(t), false) || m));
    seg = seg.replace(/\$\$([\s\S]{1,800}?)\$\$/g,
      (m, t) => bloqueado.test(t) ? m : (aKatex(decodificar(t), true) || m));
    if (esMates) {
      // Formato roto actual: [ fórmula ] sola y ( fórmula ) inline
      seg = seg.replace(/\[([^\[\]<>]{1,600})\](?!\()/g,
        (m, t) => (bloqueado.test(t) || !tieneMath(t)) ? m : (aKatex(decodificar(t), true) || m));
      seg = seg.replace(/\(((?:[^()<>]|\([^()<>]{0,80}\)){1,300})\)/g,
        (m, t) => (bloqueado.test(t) || !tieneMath(t)) ? m : (aKatex(decodificar(t), false) || m));
    }
    return seg;
  };

  // No tocar lo que esté dentro de <pre> (matrices de texto del pizarrón)
  return html.split(/(<pre[\s\S]*?<\/pre>)/gi)
    .map((seg, i) => i % 2 ? seg : procesar(seg)).join("");
}

// Decide si la pregunta necesita libros o es charla simple
// Elige solo los libros relevantes para la pregunta
function elegirLibros(texto) {
  const t = texto.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // quita acentos
  const todas = planetaActual.paginas;
  const temas = planetaActual.temas || {};

  // Scoring: más keywords = más relevante
  const scores = todas.map(url => {
    let score = 0;
    for (const clave in temas) {
      if (url.includes(clave)) {
        const matches = temas[clave].filter(p => t.includes(p)).length;
        score += matches * 3; // peso alto
        // bonus si la clave aparece en el texto
        if (t.includes(clave.replace(/_/g, " "))) score += 2;
      }
    }
    // bonus por palabras clave genéricas del planeta
    if (planetaActual === TIERRA) {
      if (t.match(/enzima|adn|prote[ií]na|c[eé]lula|mitocondri|fotos[ií]ntesis|metabolismo|gen[eé]tica/)) score += 1;
    }
    if (planetaActual === MERCURIO) {
      if (t.match(/derivad|integral|matriz|vector|l[ií]mite|ecuaci[oó]n|probabilidad|estad[ií]stica|serie|taylor/)) score += 1;
    }

  if (typeof SATURNO !== "undefined" && planetaActual === SATURNO) {
  if (t.match(/javascript|python|codigo|funcion|bucle|array|objeto|clase|sql|git|html|css|react|node|api|algoritmo|variable|bug|programa|servidor|base de datos|complejidad|recursion|promesa|async/)) score += 1;
}
    return { url, score };
  });

  const elegidas = scores
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.url)
    .slice(0, 6); // subimos a 6

  if (elegidas.length > 0) return elegidas;
  if (t.length < 12) return []; // charla corta
  return todas.slice(0, 2); // fallback más conservador
}

async function sendMessage(text) {
  enviando = true;

  // Burbuja del usuario
  addMessage(text, "user");
  messages.push({ role: "user", content: text });

  // Respuesta libre (sin burbuja)
  const aiDiv = addMessage("...", "ai");

  try {
        let mensajesConLibros = messages;
    const librosElegidos = elegirLibros(text);
    if (librosElegidos.length > 0) {
      const contenidoLibros = await leerPaginas(librosElegidos);
      if (contenidoLibros) {
        mensajesConLibros = [...messages, { role: "system", content: "Contenido de los libros de referencia:\n" + contenidoLibros }];
      }
    }
    const esProyecto = (typeof SATURNO !== "undefined" && planetaActual === SATURNO &&
  (
    /\b(godot|gdscript|tscn|motor|engine)\b/i.test(text) ||
    /\b(juego|videojuego|game|plataformas?|platformer|rpg|shooter|arcade|tower defense|puzzle|snake|tetris|pong|breakout|flappy|runner|roguelike|dungeon|nave|asteroides|memoria|ajedrez|damas|jugar)\b/i.test(text) ||
    (/\b(crea|crear|creame|haz|hazme|construye|genera|desarrolla|arma|armame|quiero|necesito|dame|programa|programame|implementa|monta|montame)\b/i.test(text) &&
     /\b(pagina|página|web|sitio|landing|portafolio|app|aplicacion|aplicación|tienda|dashboard|formulario|calculadora|catalogo|catálogo|productos|proyecto|fullstack|api|servidor|backend|frontend|sistema|herramienta|script|bot|scraper|chat|foro|blog|ecommerce|red social)\b/i.test(text)) ||
    (/\b(crea|crear|creame|haz|hazme|construye|genera|desarrolla|arma|armame|quiero|necesito|dame|programa|programame|implementa|monta|montame)\b/i.test(text) &&
     /\b(hardcore|pesad[oa]|duro|durísimo|completo|avanzado|profesional|aaa|al m[aá]ximo|sin l[ií]mites)\b/i.test(text))
  ));

     

    const pedir = (msgs) => fetch("https://api.x.ai/v1/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json", "Authorization": "Bearer " + API_KEY },
  body: JSON.stringify({
    model: esProyecto ? MODEL_PROYECTO : MODEL,
    messages: msgs,
    max_tokens: esProyecto ? 32000 : 5000,
    temperature: 0.35,
  })
}).then(async r => { if (!r.ok) throw new Error(); return r.json(); });

    let data = await pedir(mensajesConLibros);
    let reply = data.choices[0].message.content;

    // ═══ EXPRIMIR A GROK: si se corta, continuar hasta 3 veces más ═══
    let vueltas = 0;
    while (esProyecto && data.choices[0].finish_reason === "length" && vueltas < 2) {
  vueltas++;
  aiDiv.textContent = "Exprimiendo a Grok… vuelta " + (vueltas + 1) + " de 3";
      data = await pedir([
        ...mensajesConLibros,
        { role: "assistant", content: reply },
        { role: "user", content: "Te cortaste por límite de tokens. Continúa EXACTAMENTE donde quedaste: retoma el mismo archivo en el mismo punto, sin repetir nada ya escrito, sin encabezados ni explicaciones nuevas. Termina ese archivo y entrega todos los que falten con el formato [[ARCHIVO: ...]] completo." }
      ]);
      reply += data.choices[0].message.content;
    }

    // ═══ ANTI-ESTAFA: si la entrega es pobre, RECLAMAR automáticamente ═══
const medirEntrega = (txt) => {
  const archivos = [...txt.matchAll(/\[\[ARCHIVO:\s*[^\]\n]+?\]\]\s*\r?\n?```[\w+-]*\r?\n([\s\S]*?)```/g)];
  const lineas = archivos.reduce((s, m) => s + m[1].split("\n").length, 0);
  return { n: archivos.length, lineas };
};
const pidePesado = /\b(profesional|duro|dur[ií]simo|pesado|completo|aaa|hardcore|publicable|avanzado)\b/i.test(text);
const esGodot = /\b(godot|gdscript)\b/i.test(text) || /\[\[ARCHIVO:[^\]]*\.(gd|tscn|godot)\]\]/i.test(reply);
if (esProyecto && pidePesado) {
  let reclamos = 0;
  let medida = medirEntrega(reply);
  if (reclamos === 0 && (medida.n < 10 || medida.lineas < 2500)) {
    reclamos++;
    aiDiv.textContent = "Entrega pobre detectada (" + medida.lineas + " líneas). Exigiendo calidad… reclamo " + reclamos + " de 3";
    data = await pedir([
      ...mensajesConLibros,
      { role: "assistant", content: reply },
      { role: "user", content: "RECHAZADO. Entregaste " + medida.n + " archivos con " + medida.lineas + " líneas totales para un proyecto que exigía mínimo 12 archivos y 3500 líneas. Eso es una entrega vacía. CONTINÚA el proyecto AHORA: entrega los sistemas que faltan " + (esGodot ? "(scripts/player.gd, scripts/enemy.gd, scripts/game.gd, scripts/hud.gd, scripts/save.gd, scenes/*.tscn por nivel con load_steps correcto, project.godot con [input] completo, assets SVG)" : "(assets.js con sprites procedurales de 300+ líneas, audio.js con síntesis y música de 250+ líneas, levels.js con 8 niveles escritos a mano, ai.js, particles.js, ui.js completo, storage.js)") + " en formato [[ARCHIVO: ...]] completo. NO repitas lo ya entregado, NO des explicaciones, solo código real." }
    ]);
    reply += "\n" + data.choices[0].message.content;
    medida = medirEntrega(reply);
  }
}

    aiDiv.innerHTML = renderMates(renderMarkdown(reply));
    messages.push({ role: "assistant", content: reply });
  } catch {
    // Nada técnico, solo esto:
    aiDiv.textContent = "Planets AI falló, intenta de nuevo.";
    messages.pop(); // quita el mensaje fallido del historial
  }

  enviando = false;
  chat.scrollTop = chat.scrollHeight;
}
