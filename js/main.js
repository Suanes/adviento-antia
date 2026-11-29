// Calendario de Adviento de Antía
// Las fechas se interpretan en la zona horaria de España peninsular.
// Nota: GitHub Pages es alojamiento estático; el reloj del dispositivo puede manipularse.
const ZONA_HORARIA = "Europe/Madrid";
const ANIO_CALENDARIO = 2026;

const formatoMadrid = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
});

function obtenerFechaMadrid() {
    const partes = Object.fromEntries(
        formatoMadrid.formatToParts(new Date()).map(parte => [parte.type, parte.value])
    );
    return {
        anio: Number(partes.year),
        mes: Number(partes.month),
        dia: Number(partes.day),
        hora: Number(partes.hour),
        minuto: Number(partes.minute),
        segundo: Number(partes.second)
    };
}

// En diciembre, la España peninsular utiliza CET (UTC+1).
function instanteDesbloqueo(dia) {
    return Date.UTC(ANIO_CALENDARIO, 11, dia, -1, 0, 0);
}

function estaDesbloqueado(dia, ahora = Date.now()) {
    return ahora >= instanteDesbloqueo(dia);
}

function obtenerIcono(tipo) {
    const iconos = {
        carta: "💌", musica: "🎵", foto: "📸", reto: "✨",
        video: "🎬", sorpresa: "🎁", cumple: "🎂"
    };
    return iconos[tipo] || "❤️";
}

function formatearTiempo(milisegundos) {
    const total = Math.max(0, Math.floor(milisegundos / 1000));
    const dias = Math.floor(total / 86400);
    const horas = Math.floor((total % 86400) / 3600);
    const minutos = Math.floor((total % 3600) / 60);
    const segundos = total % 60;
    const hh = String(horas).padStart(2, "0");
    const mm = String(minutos).padStart(2, "0");
    const ss = String(segundos).padStart(2, "0");
    return dias > 0 ? `${dias}d ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`;
}

function actualizarCalendario() {
    const ahora = Date.now();
    document.querySelectorAll(".dia[data-dia]").forEach(casilla => {
        const dia = Number(casilla.dataset.dia);
        const regalo = regalos.find(item => item.dia === dia);
        const desbloqueado = estaDesbloqueado(dia, ahora);
        const icono = casilla.querySelector(".icono");
        const estado = casilla.querySelector(".estado-dia");

        casilla.classList.toggle("desbloqueado", desbloqueado);
        casilla.classList.toggle("bloqueado", !desbloqueado);
        casilla.disabled = false;

        if (desbloqueado) {
            icono.textContent = obtenerIcono(regalo.tipo);
            estado.textContent = "¡Ya disponible!";
            casilla.setAttribute("aria-label", `Día ${dia}, abrir sorpresa`);
        } else {
            icono.textContent = "🔒";
            estado.textContent = `En ${formatearTiempo(instanteDesbloqueo(dia) - ahora)}`;
            casilla.setAttribute("aria-label", `Día ${dia}, se desbloquea en ${estado.textContent}`);
        }
    });

    const siguiente = regalos.find(regalo => !estaDesbloqueado(regalo.dia, ahora));
    const cuenta = document.getElementById("cuenta-atras");
    if (cuenta) {
        if (siguiente) {
            cuenta.textContent = `La próxima sorpresa se abre en ${formatearTiempo(instanteDesbloqueo(siguiente.dia) - ahora)}`;
        } else {
            cuenta.textContent = "¡Todas las sorpresas están desbloqueadas! ❤️";
        }
    }
}

function crearCalendario() {
    const calendario = document.getElementById("calendario");
    calendario.replaceChildren();

    regalos.forEach(regalo => {
        const casilla = document.createElement("button");
        casilla.type = "button";
        casilla.className = "dia bloqueado";
        casilla.dataset.dia = regalo.dia;
        casilla.innerHTML = `
            <span class="numero">${regalo.dia}</span>
            <span class="icono">🔒</span>
            <span class="estado-dia">Calculando…</span>
        `;
        casilla.addEventListener("click", () => {
            if (estaDesbloqueado(regalo.dia)) abrirRegalo(regalo);
        });
        calendario.appendChild(casilla);
    });
    actualizarCalendario();
}

function abrirRegalo(regalo) {
    const ventana = document.getElementById("ventana-regalo");
    const contenido = document.getElementById("regalo-contenido");
    document.getElementById("regalo-icono").textContent = obtenerIcono(regalo.tipo);
    document.getElementById("regalo-titulo").textContent = regalo.titulo;
    contenido.replaceChildren();

    const texto = document.createElement("p");
    texto.textContent = regalo.contenido;
    const clases = {
        carta: "carta-regalo", reto: "reto-regalo", musica: "aviso-regalo",
        foto: "aviso-regalo", video: "aviso-regalo", sorpresa: "aviso-regalo", cumple: "carta-regalo"
    };
    texto.classList.add(clases[regalo.tipo] || "aviso-regalo");
    contenido.appendChild(texto);
    ventana.classList.remove("ventana-oculta");
}

function cerrarRegalo() {
    document.getElementById("ventana-regalo").classList.add("ventana-oculta");
}

document.getElementById("cerrar-ventana").addEventListener("click", cerrarRegalo);
document.getElementById("ventana-regalo").addEventListener("click", evento => {
    if (evento.target.id === "ventana-regalo") cerrarRegalo();
});
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") cerrarRegalo();
});

crearCalendario();
// Actualiza cada segundo el contador y el estado de las casillas.
setInterval(actualizarCalendario, 1000);
