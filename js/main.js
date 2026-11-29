// FECHA DE PRUEBA
// Cuando terminemos, cambiaremos esta fecha a null.
const fechaPrueba = "2026-12-05";

// Obtenemos la fecha que utilizaremos
const fechaActual = fechaPrueba
    ? new Date(fechaPrueba + "T12:00:00")
    : new Date();

// Comprobamos si un día está desbloqueado
function estaDesbloqueado(dia) {
    const año = fechaActual.getFullYear();
    const mes = fechaActual.getMonth();

    if (año > 2026) return true;
    if (año < 2026) return false;
    if (mes > 11) return true;
    if (mes < 11) return false;

    return fechaActual.getDate() >= dia;
}

// Iconos según el tipo de regalo
function obtenerIcono(tipo) {
    const iconos = {
        carta: "💌",
        musica: "🎵",
        foto: "📸",
        reto: "✨",
        video: "🎬",
        sorpresa: "🎁"
    };

    return iconos[tipo] || "❤️";
}

// Pintamos las 24 casillas
function crearCalendario() {
    const calendario = document.getElementById("calendario");

    regalos.forEach(regalo => {
        const desbloqueado = estaDesbloqueado(regalo.dia);

        const casilla = document.createElement("button");
        casilla.classList.add("dia");

        if (desbloqueado) {
            casilla.classList.add("desbloqueado");
        } else {
            casilla.classList.add("bloqueado");
        }

        casilla.innerHTML = `
            <span class="numero">${regalo.dia}</span>
            <span class="icono">
                ${desbloqueado ? obtenerIcono(regalo.tipo) : "🔒"}
            </span>
        `;

        casilla.addEventListener("click", () => {
            if (desbloqueado) {
                abrirRegalo(regalo);
            } else {
                alert("¡Todavía no! ❤️\nEsta sorpresa estará disponible el día " + regalo.dia + " de diciembre.");
            }
        });

        // Añadimos la casilla creada al HTML
        calendario.appendChild(casilla);
    }); // <-- Faltaba cerrar el forEach aquí
}

// Iniciamos el calendario
crearCalendario();

// ABRIR UNA SORPRESA
function abrirRegalo(regalo) {
    const ventana = document.getElementById("ventana-regalo");
    const contenido = document.getElementById("regalo-contenido");

    document.getElementById("regalo-icono").textContent =
        obtenerIcono(regalo.tipo);

    document.getElementById("regalo-titulo").textContent =
        regalo.titulo;

    // Limpiamos el contenido anterior
    contenido.replaceChildren();

    // Creamos el contenido según el tipo de regalo
    const texto = document.createElement("p");
    texto.textContent = regalo.contenido;

    switch (regalo.tipo) {

        case "carta":
            texto.classList.add("carta-regalo");
            contenido.appendChild(texto);
            break;

        case "musica":
            texto.classList.add("aviso-regalo");
            contenido.appendChild(texto);
            break;

        case "foto":
            texto.classList.add("aviso-regalo");
            contenido.appendChild(texto);
            break;

        case "video":
            texto.classList.add("aviso-regalo");
            contenido.appendChild(texto);
            break;

        case "reto":
            texto.classList.add("reto-regalo");
            contenido.appendChild(texto);
            break;

        case "sorpresa":
            texto.classList.add("aviso-regalo");
            contenido.appendChild(texto);
            break;

        default:
            contenido.appendChild(texto);
    }

    ventana.classList.remove("ventana-oculta");
}

// CERRAR LA VENTANA
function cerrarRegalo() {
    document.getElementById("ventana-regalo")
        .classList.add("ventana-oculta");
}

document.getElementById("cerrar-ventana")
    .addEventListener("click", cerrarRegalo);

// Cerrar al pulsar fuera de la ventana
document.getElementById("ventana-regalo")
    .addEventListener("click", (evento) => {
        if (evento.target.id === "ventana-regalo") {
            cerrarRegalo();
        }
    });

// Cerrar con la tecla Escape
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarRegalo();
    }
});
