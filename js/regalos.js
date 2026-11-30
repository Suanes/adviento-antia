// Contenido del calendario de Antía — diciembre de 2026.
// Los textos ya están preparados. Los archivos personales son opcionales:
// coloca tus medios en assets/ y escribe su ruta en el campo "archivo" correspondiente.
// Ejemplos: "assets/audio/audio-dia-03.mp3", "assets/img/foto-dia-09.jpg",
//           "assets/videos/video-dia-16.mp4".
const regalos = [
    {
        dia: 1, tipo: "carta", titulo: "¡Feliz diciembreee!",
        contenido: `Bueno… ¡pues ya está aquí diciembre!

Y eso significa que acaba de empezar algo que llevo un tiempecillo preparando. No es el típico calendario de Adviento de abrir un bombón como tú cada día, aunque tampoco habría estado mal.

He querido prepararte uno un poquito diferente: durante estos 24 días abrirás una pequeña sorpresa diaria. Muchas serán tonterías para hacerte sacar una sonrisa, es lo único que quiero.

No esperes nada del otro mundo, la idea es que tengas un pequeño momento diferente cada día, algo con lo que disfrutar.

Aviso de que puede que encuentres alguna de mis pulmonías. No me hago responsable jiji.

Pues nada, queda oficialmente inaugurado tu calendario de adviento.

Disfruta del primer día y no intentes mirar los siguientes, que no puedes. 👀

¡Nos vemos mañana! ❤️`
    },
    {
        dia: 2, tipo: "stardew", titulo: "Un día en Pueblo Pelícano",
        contenido: `Hoy toca desconectar un ratito y viajar mentalmente a Stardew Valley.

Imagínate que hoy no hay prisas, ni tareas pendientes, ni nada que resolver: solo una tarde tranquila, pasear por el pueblo, recoger alguna cosilla y acabar el día viendo cómo se pone el sol.

Tu pequeña misión de hoy: elegir qué harías primero si tuvieras una tarde libre en Stardew. ¿Irías a la playa, a las minas, a pescar o te quedarías cuidando la granja?

No hay respuesta incorrecta. Bueno, salvo olvidarte de regar los cultivos. Eso sí que es grave. 🌱`
    },
    {
        dia: 3, tipo: "audio", titulo: "Un ratito de mi voz",
        contenido: `Hoy la sorpresa es un poquito más personal: quería dejarte algo que no fuese solo texto en una pantalla.

Aquí irá un audio mío para que puedas escucharlo cuando te apetezca. Sin guion de película ni discurso preparado: simplemente yo, hablando contigo un ratito.`,
        archivo: "", // Añade aquí: "assets/audio/audio-dia-03.mp3"
        textoArchivo: "Este huequito está reservado para un audio. Cuando lo añadas, aparecerá aquí el reproductor."
    },
    {
        dia: 4, tipo: "pokemon", titulo: "Tu equipo Pokémon",
        contenido: `Si tuviera que preparar un equipo pensando en tus gustos, Eevee tendría que estar sí o sí. Y Espeon tendría un puesto reservado, que ya sé que tiene trato de favorito.

Umbreon y Sylveon tampoco se quedarían fuera. Cada uno tiene su estilo, así que el equipo tendría bastante personalidad.

Pero hay una pregunta importante: si pudieras llevarte solo uno de ellos de aventura, ¿con quién te quedarías? Yo ya tengo una sospecha… 👀`
    },
    {
        dia: 5, tipo: "carta", titulo: "Cinco cositas que me gustan",
        contenido: `Hoy quería dejarte cinco cosas que me gustan de estos días hablando contigo:

1. Que siempre acabamos encontrando algo de lo que hablar.
2. Que me descubras poco a poco tus gustos y tus pequeñas obsesiones.
3. Que podamos pasar de una conversación normal a una tontería en cuestión de segundos.
4. La curiosidad que me da seguir conociéndote.
5. Que, sin hacer demasiado ruido, te hayas convertido en parte de mis días.

Y seguro que se me ocurrirán más. Esto no es una lista cerrada, ni mucho menos. ❤️`
    },
    {
        dia: 6, tipo: "musica", titulo: "Una canción para escuchar",
        contenido: `Hoy me he puesto a escuchar un poquito más de Cruz Cafuné para encontrar una canción que tuviera algo que ver con nosotros.

He elegido «Cuenta Conmigo». Me gusta esa mezcla de cariño y de echar de menos a alguien que todavía está lejos. No hace falta buscarle mil significados: simplemente me apetecía compartirla contigo.

Ponte cómoda, dale al play y dime qué te transmite a ti. 🎧`,
        url: "https://www.youtube.com/results?search_query=Cruz+Cafun%C3%A9+Cuenta+Conmigo",
        textoEnlace: "Escuchar «Cuenta Conmigo» en YouTube"
    },
    {
        dia: 7, tipo: "fuego", titulo: "🔥 Fuego cruzado 🧊",
        contenido: `Axel y Shawn. Fuego y hielo. Dos estilos completamente distintos que, cuando se juntan, hacen una de las técnicas más míticas.

Y mira tú por dónde, nosotros tenemos hasta mascota de racha con ese nombre. No sé si es una señal del universo o simplemente otra de nuestras tonterías, pero me hace gracia que tengamos nuestro pequeño nombre para eso.

Así que hoy queda oficialmente dedicado a nuestro «🔥 Fuego cruzado 🧊».

Que la racha siga viva, entrenadora.`
    },
    {
        dia: 8, tipo: "reto", titulo: "La misión de hoy",
        contenido: `Misión de Stardew Valley: tienes una tarde libre y una mochila vacía.

Tu objetivo es elegir una sola actividad y defender tu decisión como si te fuera la vida en ello:

🌊 Playa y relax.
⛏️ Minas y aventura.
🎣 Pesca tranquila.
🌾 Día completo en la granja.

No vale responder «un poquito de todo». Hay que mojarse. La granjera tiene que tomar decisiones.`
    },
    {
        dia: 9, tipo: "foto", titulo: "Una ventanita a mi mundo",
        contenido: `Hoy te enseño un trocito de mi día a día. A veces hablamos desde lugares bastante distintos, así que me apetecía acercarte un poquito el mío.

Aquí puedes encontrar una foto de algún rincón de Almería o de algo que me haya encontrado por aquí y me haya apetecido compartir contigo.`,
        archivo: "", // Añade aquí: "assets/img/foto-dia-09.jpg"
        textoArchivo: "Aquí irá una foto de Almería o de algún rincón de mi día a día."
    },
    {
        dia: 10, tipo: "interactivo", titulo: "Elige nuestro plan imaginario",
        contenido: `Por un momento podemos saltarnos los kilómetros y elegir un plan. Si hoy pudiéramos compartir una tarde, ¿qué te apetecería más?`,
        opciones: [
            { texto: "🎮 Una tarde de videojuegos", respuesta: "Plan aprobado. Eso sí, luego no vale enfadarse si pierdes… o si pierdo yo." },
            { texto: "🍿 Película, manta y algo rico", respuesta: "Plan tranquilo de categoría. Solo falta ponerse de acuerdo con la película, que esa puede ser la verdadera batalla." },
            { texto: "🚶‍♀️ Salir a descubrir algún sitio", respuesta: "Me gusta. Paseo sin demasiados planes y a ver dónde acabamos." },
            { texto: "🍰 Merienda y charla sin mirar el reloj", respuesta: "Este plan tiene peligro: empezamos hablando de una cosa y acabamos arreglando el mundo." }
        ]
    },
    {
        dia: 11, tipo: "inazuma", titulo: "Un guiño a Bellatrix",
        contenido: `Hoy le toca su pequeño homenaje a Bellatrix.

Tiene ese punto de personaje que se te queda en la cabeza, y me gusta que tengamos estos gustos tan concretos que de repente aparecen en mitad de cualquier conversación.

Además, entre Axel, Shawn y Bellatrix, Inazuma Eleven ya tiene más de una aparición estelar en este calendario. No podía faltar. ⚽`
    },
    {
        dia: 12, tipo: "preguntas", titulo: "Pequeño test sobre ti",
        contenido: `Hoy no hay nota ni carta: hoy toca conocerte un poquito más.

Te dejo tres preguntas para cuando te apetezca contestarlas:

1. ¿Qué canción podrías escuchar veinte veces sin cansarte?
2. ¿Qué lugar te gustaría visitar aunque fuese solo un fin de semana?
3. ¿Qué pequeña cosa te alegra un día malo?

No hace falta responderlas todas de golpe. Me gusta ir descubriendo estas cosas poco a poco.`
    },
    {
        dia: 13, tipo: "pokemon", titulo: "El dilema de Eevee",
        contenido: `Eevee tiene demasiadas evoluciones buenas como para elegir fácilmente. Así que hoy te toca decidir: si pudieras evolucionarlo ahora mismo, ¿qué elegirías?`,
        opciones: [
            { texto: "🔮 Espeon", respuesta: "Elegancia, poderes psíquicos y encima tu favorito. Elección muy difícil de superar." },
            { texto: "🌙 Umbreon", respuesta: "Misterioso, tranquilo y con muchísimo estilo. Muy buena elección." },
            { texto: "🎀 Sylveon", respuesta: "Un encanto, literalmente. Tiene una personalidad imposible de ignorar." },
            { texto: "💛 Me quedo con Eevee", respuesta: "También vale. A veces la forma original ya es perfecta." }
        ]
    },
    {
        dia: 14, tipo: "carta", titulo: "Sin grandes discursos",
        contenido: `No quería que todo esto se convirtiera en una colección de frases enormes o promesas de película.

Me gusta más la idea de disfrutar de lo que tenemos ahora: las conversaciones, las bromas, las cosas que nos vamos contando y esa curiosidad por saber un poquito más del otro.

Estamos lejos y todavía nos quedan muchas cosas por descubrir, pero no hace falta correr. Un día detrás de otro también está bien. ❤️`
    },
    {
        dia: 15, tipo: "reto", titulo: "Tu recomendación musical",
        contenido: `Hoy te propongo un intercambio: tú eliges una canción de Cruz Cafuné que creas que debería escuchar sí o sí, y me la recomiendas.

Puede ser tu favorita, una que tengas en bucle o una que creas que me puede gustar. Prometo escucharla con atención y no fingir que conozco toda su discografía. 😌`
    },
    {
        dia: 16, tipo: "video", titulo: "Un saludo en vídeo",
        contenido: `Hoy quería cambiar un poco el formato y dejarte un vídeo mío. Algo sencillo, sin producción de cine: un saludo, una tontería o simplemente un momento que me apetezca compartir contigo.`,
        archivo: "", // Añade aquí: "assets/videos/video-dia-16.mp4"
        textoArchivo: "Aquí irá un vídeo mío. Puedes verlo cuando te apetezca."
    },
    {
        dia: 17, tipo: "lista", titulo: "Una lista de pequeñas aventuras",
        contenido: `No hace falta hacer planes enormes. A veces las mejores ideas son las más sencillas.

Te dejo algunas cosas que estaría guay hacer algún día, cuando se pueda y si nos apetece:

• Descubrir un sitio nuevo.
• Compartir una tarde de videojuegos.
• Probar algo rico que ninguno haya probado antes.
• Hacer una videollamada sin ningún plan especial.
• Tener alguna anécdota que luego recordemos y nos dé la risa.

La lista queda abierta. Se aceptan propuestas y cambios de última hora.`
    },
    {
        dia: 18, tipo: "stardew", titulo: "Nuestra pequeña granja",
        contenido: `Si esto fuera Stardew Valley, hoy tocaría diseñar una granjita sin preocuparnos por el dinero, la energía ni la hora de dormir.

Yo me encargaría de poner algún cofre en un sitio absurdo y tú seguramente acabarías organizándolo todo mejor. O quizá me equivoco y terminamos con una granja caótica. También tendría su encanto.

Lo importante es que habría animales, cultivos y cero prisas. 🌻`
    },
    {
        dia: 19, tipo: "carta", titulo: "Una invitación sin presión",
        contenido: `Hay algo que me gustaría hacer algún día: que podamos hablar también cara a cara, aunque sea a través de una pantalla.

Si en algún momento te apetece, podríamos hacer una videollamada tranquilamente. Sin obligación, sin fecha límite y sin convertirlo en un acontecimiento enorme.

Y si todavía no te apetece, no pasa absolutamente nada. Seguimos a nuestro ritmo, que también está bien. ❤️`
    },
    {
        dia: 20, tipo: "carta", titulo: "Lo que me está gustando",
        contenido: `Una de las cosas que más me está gustando de estos días es ir descubriendo cómo eres poco a poco.

Tus gustos, las cosas que te hacen ilusión, las conversaciones inesperadas y todas esas pequeñas pinceladas que hacen que alguien deje de ser simplemente una persona con la que hablas y empiece a tener un huequito en tu rutina.

No sé qué traerán los próximos días, pero sí sé que me apetece seguir conociéndote.`
    },
    {
        dia: 21, tipo: "cumple", titulo: "¡¡FELIZ CUMPLEAÑOS, ANTÍA!! 🎂",
        contenido: `¡¡FELIZ CUMPLEAÑOS!! ❤️

Hoy el calendario deja de ser de Adviento por un momento, porque el día importante es el tuyo.

Espero que tengas un día precioso, que te mimen mucho, que te rías un montón y que puedas disfrutarlo rodeada de la gente que quieres. Ojalá este nuevo año te traiga muchísimas cosas buenas, oportunidades bonitas y motivos para estar orgullosa de ti.

Me alegra que nuestros caminos se cruzaran y haber podido conocerte un poquito durante estos días. Aunque nos separen unos cuantos kilómetros, hoy quería hacerte llegar un trocito de cariño desde aquí.

Disfruta muchísimo de tu día, cumpleañera. Te mando un abrazo enorme desde Almería. ❤️

PD: Hoy tienes permiso para saltarte cualquier misión, granjera. Es tu día.`,
        archivo: "", // Opcional: "assets/videos/felicitacion-cumple.mp4"
        textoArchivo: "Si quieres, puedes añadir aquí tu vídeo de felicitación."
    },
    {
        dia: 22, tipo: "fuego", titulo: "El reto del Fuego Cruzado",
        contenido: `Última misión especial de nuestra dupla: hoy toca mantener viva la leyenda del Fuego Cruzado.

Elige una de estas tres pruebas:

1. Mandar un emoji que represente tu día.
2. Recomendar una canción para la banda sonora de nuestra racha.
3. Inventar un nombre todavía más absurdo para nuestra mascota.

La única regla es que no vale dejar a la mascota sin combustible. 🔥🧊`
    },
    {
        dia: 23, tipo: "sorpresa", titulo: "Un pequeño capítulo extra",
        contenido: `Si nuestra historia fuese un videojuego, este sería uno de esos capítulos tranquilos en los que no aparece ningún jefe final.

Solo dos personajes hablando, compartiendo música, descubriendo gustos y desbloqueando pequeñas escenas opcionales.

No sé cuál será la siguiente misión, pero me está gustando esta partida. Y eso que todavía no hemos visto ni la mitad del mapa. ✨`
    },
    {
        dia: 24, tipo: "carta", titulo: "Feliz Navidad ❤️",
        contenido: `Y llegamos al último día del calendario.

Espero que estas pequeñas sorpresas te hayan sacado alguna sonrisa, que hayas encontrado algún detalle que te haya gustado y que abrir una casilla cada día haya sido un ratito agradable.

No quería hacer algo enorme ni perfecto. Quería preparar algo que tuviera un poquito de nosotros: tus gustos, mis tonterías, alguna canción, videojuegos, recuerdos y muchas ganas de seguir descubriendo cosas.

Gracias por formar parte de mis días durante este tiempo. Ojalá pases una Navidad preciosa, llena de momentos bonitos y de gente que te quiera mucho.

Y aunque se acabe el calendario, no se acaba la conversación. Nos quedan muchas cosas por contarnos.

Feliz Navidad, Antía. ❤️`
    }
];