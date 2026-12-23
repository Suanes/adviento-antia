// Calendario de Adviento de Antía — lógica de apertura y contenido.
const ZONA_HORARIA = "Europe/Madrid";
const ANIO_CALENDARIO = 2026;
const formatoMadrid = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
});

const calendario = document.getElementById("calendario");
const ventana = document.getElementById("ventana-regalo");
const contenido = document.getElementById("regalo-contenido");
const extra = document.getElementById("regalo-extra");
const aviso = document.getElementById("aviso");
const botonSonido = document.getElementById("sonido-toggle");
let sonidoActivado = true;
let casillaAnterior = null;
let temporizadorAviso = null;
let contextoAudio = null;

function obtenerFechaMadrid() {
    const partes = Object.fromEntries(
        formatoMadrid.formatToParts(new Date()).map(p => [p.type, p.value])
    );
    return { anio: +partes.year, mes: +partes.month, dia: +partes.day };
}

// En diciembre de 2026 Madrid está en CET (UTC+1): cada casilla se abre a las 00:00.
function instanteDesbloqueo(dia) {
    return Date.UTC(ANIO_CALENDARIO, 11, dia, -1, 0, 0);
}
function estaDesbloqueado(dia, ahora = Date.now()) {
    return ahora >= instanteDesbloqueo(dia);
}
function icono(tipo) {
    return ({
        carta: "💌", musica: "🎵", foto: "📸", reto: "✨", video: "🎬",
        cumple: "🎂", stardew: "🌱", audio: "🎧", pokemon: "💜",
        fuego: "🔥", inazuma: "⚡", interactivo: "🎲", preguntas: "💭",
        lista: "📋", sorpresa: "🎁"
    })[tipo] || "❤️";
}
function tiempoRestante(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const reloj = [h, m, s].map(n => String(n).padStart(2, "0")).join(":");
    return d ? `${d}d ${reloj}` : reloj;
}
function mostrarAviso(mensaje) {
    aviso.textContent = mensaje;
    aviso.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2300);
}
function sonidoApertura() {
    if (!sonidoActivado) return;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        contextoAudio ||= new AudioContext();
        if (contextoAudio.state === "suspended") contextoAudio.resume();
        const ahora = contextoAudio.currentTime;
        [659.25, 880].forEach((frecuencia, i) => {
            const oscilador = contextoAudio.createOscillator();
            const ganancia = contextoAudio.createGain();
            oscilador.type = "sine";
            oscilador.frequency.value = frecuencia;
            ganancia.gain.setValueAtTime(0.0001, ahora + i * 0.09);
            ganancia.gain.exponentialRampToValueAtTime(0.12, ahora + i * 0.09 + 0.025);
            ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + i * 0.09 + 0.32);
            oscilador.connect(ganancia);
            ganancia.connect(contextoAudio.destination);
            oscilador.start(ahora + i * 0.09);
            oscilador.stop(ahora + i * 0.09 + 0.34);
        });
    } catch (error) {
        // Si el navegador no permite audio, el calendario sigue funcionando con normalidad.
    }
}
function actualizarCalendario() {
    const ahora = Date.now();
    document.querySelectorAll(".dia[data-dia]").forEach(casilla => {
        const dia = Number(casilla.dataset.dia);
        const desbloqueado = estaDesbloqueado(dia, ahora);
        const estado = casilla.querySelector(".estado-dia");
        const simbolo = casilla.querySelector(".icono");
        casilla.classList.toggle("desbloqueado", desbloqueado);
        casilla.classList.toggle("bloqueado", !desbloqueado);
        simbolo.textContent = desbloqueado ? icono(regalos.find(r => r.dia === dia).tipo) : "🔒";
        estado.textContent = desbloqueado ? "¡Ya disponible!" : `En ${tiempoRestante(instanteDesbloqueo(dia) - ahora)}`;
        casilla.setAttribute("aria-label", desbloqueado
            ? `Día ${dia}, abrir sorpresa`
            : `Día ${dia}, se abre en ${estado.textContent}`);
    });

    const siguiente = regalos.find(r => !estaDesbloqueado(r.dia, ahora));
    const cuenta = document.getElementById("cuenta-atras");
    if (siguiente) {
        cuenta.textContent = `La próxima sorpresa se abre en ${tiempoRestante(instanteDesbloqueo(siguiente.dia) - ahora)}`;
    } else {
        cuenta.textContent = "¡Todas las sorpresas están desbloqueadas! ❤️";
    }
}
function crearCalendario() {
    calendario.replaceChildren();
    regalos.forEach(regalo => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "dia bloqueado";
        boton.dataset.dia = regalo.dia;
        const numero = document.createElement("span");
        numero.className = "numero";
        numero.textContent = regalo.dia;
        const simbolo = document.createElement("span");
        simbolo.className = "icono";
        simbolo.textContent = "🔒";
        const estado = document.createElement("span");
        estado.className = "estado-dia";
        estado.textContent = "Calculando…";
        boton.append(numero, simbolo, estado);
        boton.addEventListener("click", () => {
            if (!estaDesbloqueado(regalo.dia)) {
                boton.classList.remove("rechazo");
                void boton.offsetWidth;
                boton.classList.add("rechazo");
                mostrarAviso("¡Esa sorpresa todavía está descansando! 👀");
                return;
            }
            abrirRegalo(regalo, boton);
        });
        calendario.appendChild(boton);
    });
    actualizarCalendario();
}
function agregarParrafos(texto, clase = "") {
    const bloque = document.createElement("div");
    if (clase) bloque.className = clase;
    String(texto || "").split(/\n\s*\n/).forEach(fragmento => {
        if (!fragmento.trim()) return;
        const p = document.createElement("p");
        p.textContent = fragmento.trim();
        bloque.appendChild(p);
    });
    contenido.appendChild(bloque);
}
function agregarEnlace(url, texto, tachado = false) {
    if (!url) return;
    const enlace = document.createElement("a");
    enlace.className = "enlace-regalo";
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";

    if (tachado) {
        const textoTachado = document.createElement("span");
        textoTachado.className = "texto-tachado";
        textoTachado.textContent = texto || "Abrir enlace";
        enlace.appendChild(textoTachado);
    } else {
        enlace.textContent = texto || "Abrir enlace";
    }
    extra.appendChild(enlace);
}
function agregarEnlaces(enlaces) {
    if (!Array.isArray(enlaces)) return;
    enlaces.forEach(enlace => agregarEnlace(enlace.url, enlace.texto, enlace.tachado));
}

function agregarDescarga(ruta, texto, nombreArchivo) {
    if (!ruta) return;

    const enlace = document.createElement("a");
    enlace.className = "boton-regalo";
    enlace.href = ruta;
    enlace.download = nombreArchivo || ruta.split("/").pop() || "regalo.zip";
    enlace.textContent = texto || "⬇️ Descargar archivo";
    enlace.setAttribute("aria-label", texto || "Descargar archivo");
    extra.appendChild(enlace);
}
function agregarAvisoAlternativo(aviso) {
    if (!aviso) return;

    const desplegable = document.createElement("details");
    desplegable.className = "aviso-alternativo";

    const titulo = document.createElement("summary");
    titulo.textContent = aviso.titulo || "⚠️ Aviso";
    desplegable.appendChild(titulo);

    const cuerpo = document.createElement("div");
    cuerpo.className = "contenido-aviso-alternativo";

    // Introducción
    agregarTexto(aviso.introduccion);

    function agregarTexto(texto) {
        if (!texto) return;

        const bloque = document.createElement("div");

        String(texto).split(/\n\s*\n/).forEach(fragmento => {
            if (!fragmento.trim()) return;

            const parrafo = document.createElement("p");
            parrafo.textContent = fragmento.trim();
            bloque.appendChild(parrafo);
        });

        cuerpo.appendChild(bloque);
    }

    // Código QR
    if (aviso.tituloQR) {
        const subtitulo = document.createElement("h4");
        subtitulo.textContent = aviso.tituloQR;
        cuerpo.appendChild(subtitulo);
    }

    agregarTexto(aviso.textoQR);

    if (aviso.qr) {
        const imagen = document.createElement("img");
        imagen.className = "media-regalo";
        imagen.src = aviso.qr;
        imagen.alt = "Código QR del regalo";
        imagen.loading = "lazy";
        cuerpo.appendChild(imagen);
    }

    // Descarga manual
    if (aviso.tituloDescarga) {
        const subtitulo = document.createElement("h4");
        subtitulo.textContent = aviso.tituloDescarga;
        cuerpo.appendChild(subtitulo);
    }

    agregarTexto(aviso.textoInstrucciones);

    // Botón de descarga
    if (aviso.descarga) {
        const boton = document.createElement("a");
        boton.className = "boton-regalo";
        boton.href = aviso.descarga;
        boton.download = aviso.nombreDescarga || "regalo.zip";
        boton.textContent = aviso.textoBotonDescarga || "⬇️ Descargar archivo";
        cuerpo.appendChild(boton);
    }

    // Instrucciones numeradas
    if (Array.isArray(aviso.instrucciones)) {
        const lista = document.createElement("ol");

        aviso.instrucciones.forEach(paso => {
            const elemento = document.createElement("li");
            elemento.textContent = paso;
            lista.appendChild(elemento);
        });

        cuerpo.appendChild(lista);
    }

    // Despedida
    agregarTexto(aviso.despedida);

    desplegable.appendChild(cuerpo);
    extra.appendChild(desplegable);
}
function agregarMedio(regalo) {
    if (!regalo.archivo) {
        if (regalo.textoArchivo) {
            const nota = document.createElement("p");
            nota.className = "aviso-media";
            nota.textContent = regalo.textoArchivo;
            extra.appendChild(nota);
        }
        return;
    }

    // Detectamos el tipo de archivo por su extensión. Así puedes añadir
    // imágenes a cualquier día escribiendo únicamente la ruta en "archivo".
    const rutaArchivo = regalo.archivo;
    const rutaSinParametros = rutaArchivo.split(/[?#]/)[0];
    const extension = rutaSinParametros.split(".").pop().toLowerCase();

    const extensionesImagen = ["jpg", "jpeg", "png", "gif", "webp", "avif", "svg", "bmp"];
    const extensionesAudio = ["mp3", "m4a", "ogg", "wav", "aac", "flac"];
    const extensionesVideo = ["mp4", "webm", "mov", "m4v", "ogv"];

    let elemento;
    const esImagen = extensionesImagen.includes(extension);

    if (extensionesAudio.includes(extension)) {
        elemento = document.createElement("audio");
        elemento.controls = true;
        elemento.preload = "none";
    } else if (extensionesVideo.includes(extension)) {
        elemento = document.createElement("video");
        elemento.controls = true;
        elemento.playsInline = true;
        elemento.preload = "metadata";
    } else {
        // Si la extensión no está en las listas, mantenemos el comportamiento
        // anterior: se tratará como imagen.
        elemento = document.createElement("img");
        elemento.alt = regalo.descripcionImagen || "Una sorpresa para ti";
    }

    elemento.className = "media-regalo";
    elemento.src = rutaArchivo;
    elemento.addEventListener("error", () => {
        elemento.remove();
        const botonGuardar = extra.querySelector(".guardar-imagen");
        if (botonGuardar) botonGuardar.remove();
        mostrarAviso("No se ha encontrado ese archivo. Revisa su nombre y ubicación.");
    }, { once: true });
    extra.appendChild(elemento);

    // Solo las imágenes incluyen el botón de guardado.
    if (esImagen || elemento.tagName === "IMG") {
        const botonGuardar = document.createElement("a");
        botonGuardar.className = "boton-regalo guardar-imagen";
        botonGuardar.href = rutaArchivo;
        botonGuardar.download = regalo.nombreDescarga || rutaSinParametros.split("/").pop() || `imagen-dia-${regalo.dia}`;
        botonGuardar.setAttribute("aria-label", "Guardar esta imagen");
        botonGuardar.textContent = "❤️ Guardar imagen";
        extra.appendChild(botonGuardar);
    }

    // Pie opcional para la imagen, si quieres añadir una pequeña descripción.
    if ((esImagen || elemento.tagName === "IMG") && regalo.pieArchivo) {
        const pie = document.createElement("p");
        pie.className = "pie-media";
        pie.textContent = regalo.pieArchivo;
        extra.appendChild(pie);
    }
}
function agregarGaleria(galeria, regalo) {
    if (!Array.isArray(galeria) || !galeria.length) return;

    const contenedor = document.createElement("div");
    contenedor.className = "galeria-regalo";
    contenedor.setAttribute("aria-label", `Galería de imágenes del día ${regalo.dia}`);

    galeria.forEach((foto, indice) => {
        const datos = typeof foto === "string" ? { archivo: foto } : foto;
        if (!datos || !datos.archivo) return;

        const tarjeta = document.createElement("figure");
        tarjeta.className = "foto-galeria";

        // La imagen se sirve directamente desde el JPG original, sin recomprimirlo.
        const enlaceFoto = document.createElement("a");
        enlaceFoto.className = "abrir-foto-original";
        enlaceFoto.href = datos.archivo;
        enlaceFoto.target = "_blank";
        enlaceFoto.rel = "noopener noreferrer";
        enlaceFoto.setAttribute("aria-label", `Abrir foto ${indice + 1} a tamaño original`);

        const imagen = document.createElement("img");
        imagen.className = "imagen-galeria";
        imagen.src = datos.archivo;
        imagen.alt = datos.alt || `Fotografía ${indice + 1} del atardecer en El Zapillo`;
        imagen.loading = "lazy";
        imagen.decoding = "async";
        imagen.addEventListener("error", () => {
            tarjeta.remove();
            mostrarAviso(`No se ha podido cargar la foto ${indice + 1}. Revisa su ruta.`);
        }, { once: true });
        enlaceFoto.appendChild(imagen);

        const pie = document.createElement("figcaption");
        pie.className = "pie-foto-galeria";
        pie.textContent = datos.pie || `Foto ${String(indice + 1).padStart(2, "0")}`;

        const botonGuardar = document.createElement("a");
        botonGuardar.className = "boton-regalo guardar-imagen guardar-foto-galeria";
        botonGuardar.href = datos.archivo;
        botonGuardar.download = datos.nombreDescarga || datos.archivo.split("/").pop();
        botonGuardar.textContent = "❤️ Guardar foto";
        botonGuardar.setAttribute("aria-label", `Guardar foto ${indice + 1} en calidad original`);

        tarjeta.append(enlaceFoto, pie, botonGuardar);
        contenedor.appendChild(tarjeta);
    });

    if (contenedor.childElementCount) extra.appendChild(contenedor);
}
function agregarOpciones(opciones) {
    if (!Array.isArray(opciones) || !opciones.length) return;
    const grupo = document.createElement("div");
    grupo.className = "opciones-regalo";
    const respuesta = document.createElement("p");
    respuesta.className = "respuesta-opcion";
    respuesta.setAttribute("aria-live", "polite");
    opciones.forEach(opcion => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "boton-regalo secundario";
        boton.textContent = opcion.texto;
        boton.addEventListener("click", () => {
            respuesta.textContent = opcion.respuesta;
            grupo.querySelectorAll("button").forEach(b => b.classList.remove("seleccionado"));
            boton.classList.add("seleccionado");
        });
        grupo.appendChild(boton);
    });
    extra.append(grupo, respuesta);
}
function abrirRegalo(regalo, casilla) {
    casillaAnterior = casilla || null;
    sonidoApertura();
    document.getElementById("regalo-icono").textContent = icono(regalo.tipo);
    document.getElementById("regalo-dia").textContent = `Día ${regalo.dia} · Diciembre 2026`;
    document.getElementById("regalo-titulo").textContent = regalo.titulo;
    contenido.replaceChildren();
    extra.replaceChildren();

    const clase = regalo.tipo === "cumple" ? "cumple-regalo"
        : ["carta"].includes(regalo.tipo) ? "carta-regalo"
        : ["reto", "interactivo", "preguntas"].includes(regalo.tipo) ? "reto-regalo"
        : "tarjeta-regalo";
    agregarParrafos(regalo.contenido, clase);
    agregarMedio(regalo);
    agregarGaleria(regalo.galeria, regalo);
    agregarEnlace(regalo.url, regalo.textoEnlace);
    agregarEnlaces(regalo.enlaces);
    agregarDescarga(regalo.descarga, regalo.textoDescarga, regalo.nombreDescarga);
    agregarAvisoAlternativo(regalo.avisoAlternativo);
    agregarOpciones(regalo.opciones);

    ventana.classList.remove("ventana-oculta");
    document.getElementById("cerrar-ventana").focus();
    document.body.classList.add("modal-abierto");
}
function cerrarRegalo() {
    ventana.classList.add("ventana-oculta");
    document.body.classList.remove("modal-abierto");
    if (casillaAnterior) casillaAnterior.focus();
}
document.getElementById("cerrar-ventana").addEventListener("click", cerrarRegalo);
ventana.addEventListener("click", evento => {
    if (evento.target === ventana) cerrarRegalo();
});
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !ventana.classList.contains("ventana-oculta")) cerrarRegalo();
});
botonSonido.addEventListener("click", () => {
    sonidoActivado = !sonidoActivado;
    botonSonido.setAttribute("aria-pressed", String(sonidoActivado));
    botonSonido.innerHTML = sonidoActivado
        ? '<span aria-hidden="true">🔔</span> Sonido activado'
        : '<span aria-hidden="true">🔕</span> Sonido desactivado';
    mostrarAviso(sonidoActivado ? "Sonido activado ❤️" : "Sonido desactivado");
});

crearCalendario();
actualizarCalendario();
setInterval(actualizarCalendario, 1000);
