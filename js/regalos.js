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
        dia: 2, tipo: "stardew", titulo: "¡Nuevo Wallpaper desbloqueado!",
        contenido: `Nosotros en Stardew Valley.
        Sé que es to cutre pero está bonico 😽`,
        archivo: "assets/img/wallpaper-stardewvalley.png", // Añade aquí: "assets/img/wallpaper-stardewvalley.png"
        // textoArchivo: "Wallpaper de nosotros rollo Stardew Valley."
    },


    {
        dia: 3, tipo: "audio", titulo: "Mensajito",
        contenido: `Hoy solo soy yo diciendo tonterías`,
        archivo: "assets/audio/audio-dia-03.mp3", // Añadir aquí: "assets/audio/audio-dia-03.mp3"
        textoArchivo: "Este huequito está reservado para un audio. Cuando lo añada, aparecerá aquí el reproductor."
    },


    {
        dia: 4, tipo: "pokemon", titulo: "Tu equipo Pokémon",
        contenido: `Si los Pokémon existieran y pudieras preparar un equipo totalmente a tu gusto.

Qué 6 Pokémon formarían tu equipo?

Y otra pregunta, si solo te pudieras llevar a uno de ellos a todos lados cuál sería?`
    },


    {
        dia: 5, tipo: "lista", titulo: "Cinco cositas que me gustan",
        contenido: `Hoy quería decirte cinco cosas que me gustan del tiempo que llevamos hablando:

1. Que siempre acabamos encontrando algo de lo que hablar.

2. Que me enseñes poco a poco tus gustos y tus pequeñas obsesiones.

3. Que podemos empezar hablando de una tontería y acabamos teniendo una conversación profunda de cualquier tema.

4. No pierdo la curiosidad que me da seguir conociéndote.

5. Que al final sin querer te hayas convertido en parte de mis días.

Y seguro que se me ocurrirán más ❤️`
    },


    {
        dia: 6, tipo: "musica", titulo: "Una canción para escuchar",
        contenido: `Me he puesto a escuchar al Cruzzi porque sé que te encanta y he encontrado una to antigua que me ha gustado.

Mira que no me gusta mucho Cruz Cafuné pero esta canción me ha gustado porque dice cosas que me recuerdan a nosotros y simplemente me apetecía decírtelo, aunque supongo que es de las típicas suyas.

Dime qué piensas tú 🎧`,
        url: "https://youtu.be/YdPTVXUo_-c",
        textoEnlace: "Escuchar la canción en YouTube"
    },


    {
        dia: 7, tipo: "fuego", titulo: "🔥 Fuego cruzado 🧊",
        contenido: `Qué locura que nuestros personajes favoritos sean Axel y Shawn, que juntos tienen la técnica más guapa de todas.

Y que nuestro hijo en TikTok se llame así me flipa xd. Será una tontería, pero me hace gracia y me gusta mucho que tengamos eso juntos.

Así que hoy le dedico el día a nuestro «🔥 Fuego cruzado 🧊».

PD: Mantén la racha porfa.`
    },


    {
        dia: 8, tipo: "reto", titulo: "¡Necesito una estilista para Lucía!",
        contenido: `¡Tengo una misión para ti! Y esta vez necesito tu buen gusto. 👀

Ahora que por fin puedo jugar al GTA VI me he dado cuenta de que tengo un pequeño problema: no tengo ni idea de vestir a Jason, así que imagínate a Lucía. Por eso te necesito a ti.

Te he dejado dos herramientas para que puedas crear outfits para Lucía a tu gusto. Cuando tengas uno que te encante, pulsa el botón «Share» de la página y envíame el enlace que te genere. Así podré ver las prendas e intentar recrear el conjunto en el juego.

Si el enlace no funciona o no te deja compartirlo, mándame una captura de pantalla del outfit y nos apañamos igualmente.

Tu reto es crear al menos UN outfit para Lucía. Y si otro día te apetece pasarme más, yo encantado: ¡cuantos más, mejor! jiji ❤️`,
        enlaces: [
            { url: "https://luciaswardrobe.netlify.app/", texto: "Lucia's Wardrobe", tachado: true },
            { url: "https://viceandseek.com/outfits#closet", texto: "👗 Vice and Seek" },
            { url: "https://six.mics.dev/customize?who=lucia", texto: "VI Customizer" }
        ]
    },


    {
        dia: 9, tipo: "foto", titulo: "Una ventanita a mi Almería",
        contenido: `Hoy te enseño un trocito de mi tierra. Ya te he hablado de este sitio y me apetecía enseñártelo un poquito mejor.

Ayer me fui al Zapillo a echar unas fotos al atardecer y te he preparado una pequeña galería con las que más me gustan.

Oojalá algún día pueda enseñarte este sitio en persona. ❤️`,
        galeria: [
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-01.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-01.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-02.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-02.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-03.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-03.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-04.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-04.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-05.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-05.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-06.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-06.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-07.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-07.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-08.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-08.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-09.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-09.jpg" },
            { archivo: "assets/img/dia-09-zapillo/2026-12-07_Dia-09_Adviento-10.jpg", nombreDescarga: "2026-12-07_Dia-09_Adviento-10.jpg" }
        ]
    },


    {
        dia: 10, tipo: "interactivo", titulo: "Si tuvieras que elegir",
        contenido: `Imagina que por momento podemos skipear los kilómetros y estar una tarde juntos, ¿qué te apetecería más hoy?`,
        opciones: [
            { texto: "🎮 Tarde de juegos", respuesta: "Me apetece un montón jugar a algo juntos la verdad, no sé a qué, pero a cualquier cosa." },
            { texto: "🍿 Peli, manta y algo rico", respuesta: "Netflix and cuddle, falta ponerse de acuerdo con la película, yo propongo Interstellar." },
            { texto: "🚶‍♀️ Salir a descubrir algún sitio", respuesta: "Te enseño algún sitio chulo de mi tierra, o me lo enseñas tú de la tuya, me vale cualquiera." }
        ]
    },


    {
        dia: 11, tipo: "inazuma", titulo: "Antrix",
        contenido: `Ya sé que tu personaje favorito es Axel, pero:

Me acuerdo que dijiste que de pequeña querías ser ella, así que, aunque muy cutre, quería hacerlo "realidad" xd.

Entonces toma esta foto de tí caracterizada de ella, por lo menos que te haga gracia ajjajaa.`,
        archivo: "assets/img/antia-bellatrix.png", // Añadir aquí: "assets/img/antia-bellatrix.png"
        textoArchivo: "Aquí irá una foto de Antía caracterizada como Bellatrix."
    },


    {
        dia: 12, tipo: "preguntas", titulo: "Pequeño test sobre ti",
        contenido: `Tres preguntas para cuando te apetezca contestarlas:

1. ¿Qué canción podrías escuchar veinte veces sin cansarte?

2. ¿Qué lugar te gustaría visitar un finde?

3. ¿Qué pequeña cosa te alegra un mal día?`
    },


    {
        dia: 13, tipo: "pokemon", titulo: "Eeveelutions",
        contenido: `Imagina que tienes un Eevee en la vida real, si pudieras evolucionarlo ahora mismo, ¿qué elegirías?`,
        opciones: [
            { texto: "🔮 Espeon", respuesta: "Me parece super elegante y encima es tu favorito jiji." },
            { texto: "🌙 Umbreon", respuesta: "Interesante, es mi favorito, aunque es mas guarro que Folagor." },
            { texto: "🎀 Sylveon", respuesta: "Literalmente tú, bueno tú eres más bonita aún." },
            { texto: "💛 Me quedo con Eevee", respuesta: "También vale, es más bonico que to las cosas." }
        ]
    },


/*
    {
        dia: 14, tipo: "carta", titulo: "Sin grandes discursos",
        contenido: `No quería que todo esto se convirtiera en una colección de frases enormes o promesas de película.

Me gusta más la idea de disfrutar de lo que tenemos ahora: las conversaciones, las bromas, las cosas que nos vamos contando y esa curiosidad por saber un poquito más del otro.

Estamos lejos y todavía nos quedan muchas cosas por descubrir, pero no hace falta correr. Un día detrás de otro también está bien. ❤️`
    },
*/


    {
    dia: 14, tipo: "carta", titulo: "Un día más cerca de conseguirlo",
    contenido: `Bueno pequeña, ha llegado el día. ❤️

Llevamos mucho tiempo esperando este lunes y por eso hoy quería decirte una cosita.

Ojalá esta noche puedas descansar bien, que duermas del tirón y no darle más vueltas de las necesarias. Mañana no tienes que demostrarle nada a nadie, ni tampoco tienes que ir pensando en todo lo que podría salir mal. Has llegado hasta aquí y ahora simplemente toca dar todo lo que tengas, con calma y a tu ritmo, hay tiempo.

De verdad espero que salga bien, porque me haría muchísima ilusión que mañana pudieras quitarte ese peso de encima y celebrar que lo has conseguido. Pero quiero que tengas algo muy claro: si no sale a la primera, tampoco pasa absolutamente nada. No va a cambiar nada, no voy a pensar diferente de ti y te aseguro que no vas a tener que afrontar un mal día tú sola si no quieres.

Si sale bien, lo celebraremos. Y si no, aquí estaré igualmente para escucharte, animarte y recordarte que siempre hay otra oportunidad.

No quiero que te pongas presión por nadie, solo quiero que estés tranquila, que descanses y que mañana te trates con un poquito más de cariño del que a veces te das.

Confía un poquito en ti, aunque sea solo por mañana. Yo ya confío por los dos. ❤️

Muchísima suerte mi niña. Estoy contigo.`
    },


    {
        dia: 15, tipo: "reto", titulo: "Recomiéndame",
        contenido: `Te propongo lo siguiente: tú eliges una canción de Cruz Cafuné que creas que debería escuchar sí o sí, y me la recomiendas.

Puede ser cualquiera, una que creas que me puede gustar. Y yo te prometo que la escucho y busco una que te recomendaría a tí.`
    },

/*       
    {
        dia: 16, tipo: "musica", titulo: "Un saludo en vídeo",
        contenido: `Hoy quería cambiar un poco el formato y dejarte un vídeo mío. Algo sencillo, sin producción de cine: un saludo, una tontería o simplemente un momento que me apetezca compartir contigo.`,
        archivo: "assets/video/video-dia-16.mp3", // Añadir aquí: "assets/video/video-dia-16.mp3"
        textoArchivo: "Este huequito está reservado para un vídeo. Cuando lo añada, aparecerá aquí el reproductor."
    },
*/

    {
        dia: 16, tipo: "musica", titulo: "Re-recomendación",
        contenido: `Vale he escuchado la que me recomendaste, Movezz en silencio. Y siendo sincero no me ha gustado mucho jajaja 🙃, pero no pasa nada, te lo agradezco igual, es solo que no es mi rollo.

Bien pues quería recomendarte yo una que me parece muy bonita de Triana.`,
        enlaces: [
            { url: "https://open.spotify.com/intl-es/track/7sIBeVQuOEphoVrOfbZcj4?si=040c457bdb5f41a9", texto: "🎧 Escuchar en Spotify" },
            { url: "https://youtu.be/rI3rCM_7xEw", texto: "▶️ Escuchar en YouTube" }
        ]
    },


/*
    {
        dia: 17, tipo: "lista", titulo: "Una pequeña lista",
        contenido: `Cuando podamos vernos en persona no hace falta hacer planes enormes. A veces las mejores ideas son las más sencillas:

• Descubrir un sitio nuevo.
• Compartir una tarde de videojuegos.
• Probar algo rico que ninguno haya probado antes.
• Hacer una videollamada sin ningún plan especial.
• Tener alguna anécdota que luego recordemos y nos dé la risa.

La lista queda abierta. Se aceptan propuestas y cambios de última hora.`
    },
*/


    {
        dia: 17, tipo: "inazuma", titulo: "¡Esto es fútbol al rojo vivo!",
        contenido: `La tontería del día xd nosotros entrenando en la Ribera del río.`,
        galeria: [
            { archivo: "assets/img/2026-12-17_Dia-17_Adviento-01.png", nombreDescarga: "2026-12-17_Dia-17_Adviento-01.png" },
            { archivo: "assets/img/2026-12-17_Dia-17_Adviento-02.png", nombreDescarga: "2026-12-17_Dia-17_Adviento-02.png" }
        ]
    },


/*    
    {
        dia: 18, tipo: "stardew", titulo: "Nuestra pequeña granja",
        contenido: `Si esto fuera Stardew Valley, hoy tocaría diseñar una granjita sin preocuparnos por el dinero, la energía ni la hora de dormir.

Yo me encargaría de poner algún cofre en un sitio absurdo y tú seguramente acabarías organizándolo todo mejor. O quizá me equivoco y terminamos con una granja caótica. También tendría su encanto.

Lo importante es que habría animales, cultivos y cero prisas. 🌻`
    },
*/


    {
        dia: 18, tipo: "carta", titulo: "Solo quería decirte que...",
        contenido: `Solo quería decirte que te echo de menos y que quiero que te pongas buena de una vez, cuídate mucho y descansa, que me pone triste verte así de mal.
        
    Además viene un día importante y te tienes que poner buena para entonces, tú puedes con todo en serio, ánimo.`
    },


/*
    {
        dia: 19, tipo: "carta", titulo: "Una invitación sin presión",
        contenido: `Hay algo que me gustaría hacer algún día: que podamos hablar también cara a cara, aunque sea a través de una pantalla.

Si en algún momento te apetece, podríamos hacer una videollamada tranquilamente. Sin obligación, sin fecha límite y sin convertirlo en un acontecimiento enorme.

Y si todavía no te apetece, no pasa absolutamente nada. Seguimos a nuestro ritmo, que también está bien. ❤️`
    },
*/

    {
        dia: 19, tipo: "stardew", titulo: "¡Nuevo Wallpaper desbloqueado!",
        contenido: `Nosotros en Stardew Valley versión verano.
        Sé que es más cutre aún que el anterior xd pero está igual de bonico 😽`,
        archivo: "assets/img/wallpaper-stardewvalley-verano.png", // Añade aquí: "assets/img/wallpaper-stardewvalley-verano.png"
        // textoArchivo: "Wallpaper de nosotros rollo Stardew Valley pero en verano."
    },

/*
    {
        dia: 20, tipo: "carta", titulo: "Lo que me está gustando",
        contenido: `Una de las cosas que más me está gustando de estos días es ir descubriendo cómo eres poco a poco.

Tus gustos, las cosas que te hacen ilusión, las que no y todas esas pequeñas pinceladas que hacen que alguien se convierta en una persona especial, y para mí es inevitable pensar que eres especial.

No sé qué pasará en los próximos días, pero sí sé que me apetece seguir conociéndote.`
    },
*/


    {
        dia: 20, tipo: "inazuma", titulo: "¡Fuego Cruzado!",
        contenido: `Nosotros haciendo la supertécnica, seríamos un equipazo 🔥🧊 `,
        archivo: "assets/img/fuego-cruzado_antia-manuel.png", // Añade aquí: "assets/img/fuego-cruzado_antia-manuel.png"
        // textoArchivo: "Wallpaper de nosotros haciendo el Fuego Cruzado."
    },

/*
    {
        dia: 21, tipo: "cumple", titulo: "¡¡FELIZ CUMPLEAÑOS ANTÍAAA!! 🎂",
        contenido: `¡¡FELIZ CUMPLEAÑOS!! ❤️

Hoy el calendario deja de ser de Adviento por un momento, porque el día importante es el tuyo.

Espero que tengas un día precioso, que te mimen mucho, que te rías un montón y que puedas disfrutarlo rodeada de la gente que quieres. Ojalá este nuevo año te traiga muchísimas cosas buenas, oportunidades bonitas y motivos para estar orgullosa de ti.

Me alegra que nuestros caminos se cruzaran y haber podido conocerte un poquito durante estos días. Aunque nos separen unos cuantos kilómetros, hoy quería hacerte llegar un trocito de cariño desde aquí.

Disfruta muchísimo de tu día, cumpleañera. Te mando un abrazo enorme desde Almería. ❤️

PD: Hoy tienes permiso para saltarte cualquier misión, granjera. Es tu día.`,
        archivo: "", // Opcional: "assets/videos/felicitacion-cumple.mp4"
        textoArchivo: "Si quieres, puedes añadir aquí tu vídeo de felicitación."
    },
*/


    {
        dia: 21, tipo: "cumple", titulo: "¡¡FELIZ CUMPLEAÑOS ANTÍAAA!! 🎂",
        contenido: `¡¡FELICIDADEEESSS!! ❤️

Qué ilusión me hace poder felicitarte hoy en tu día, el día más importante.

No sabes la rabia que me da no poder estar presente. Por eso espero que tengas un día precioso, que te mimen mucho, que te rías un montón y que puedas disfrutarlo rodeada de la gente que quieres. Ojalá este nuevo año te traiga muchísimas cosas buenas, oportunidades bonitas y motivos para seguir adelante y poder estar orgullosa de ti misma.

Me alegra que nuestros caminos se cruzaran y que haya podido conocerte. Agradezco un montón que me diera el venazo de hablarte y no me arrepiento. Es una pena la distancia, aunque creo que mil kilómetros se restan cuando dos almas se suman. Hoy solo quería mandarte un poco de cariño desde aquí, y si te puedo sacar una sonrisa, solo con eso sería el más feliz del mundo.

Disfruta muchísimo de tu día y bienvenida a los 19, ya casi me pillas jiji. Te mando un abrazo enorme. ❤️

PD: La sorpresa aún no está lista y no depende de mí desgraciadamente, así que por lo menos te doy un adelanto, lo siento, no puedo darte mucho más.`,
        archivo: "assets/img/wide_bottom.png", // Añade: "assets/img/wide_bottom.png"
        textoArchivo: "Pantalla inferior wide scroll"
    },


    {
        dia: 22, tipo: "carta", titulo: "Fin de cumple",
        contenido: `Día 1 de 365 con 19 añicos.

Na ya en serio, espero que hayas tenido un día muy bonito, que te lo hayas pasado genial con la gente que quieres y sobre todo que te hayas reído mucho y que más adelante puedas recordar el día de ayer con alegría.

Y que este próximo año venga cargado de buenas noticias, y aunque lleguen malas, que llegarán, seas capaz de ser fuerte y mirar hacia adelante, confío en ti, sé que podrás.

Te quiero dar un consejo aprovechando este día. Creeme cuando te digo que jode mucho que la primera cifra de tu edad sea un "1", esto te lo digo porque el tiempo no para y pasa volando, quiero decir que aproveches cada segundo, cada momento, cada oportunidad, que no te dé miedo ni corte hacer nada. Si tienes la oportunidad de hacer algo, hazlo, no te lo pienses ni busques excusas para no hacerlo (obviamente cosas positivas o divertidas, no hagas tonterías), no rechaces planes guays, pasa el máximo tiempo posible con tus mayores aunque parezca un coñazo porque luego los echarás de menos. Te lo dice un viejo que te aprecia y no quiere que cometas sus mismos errores.

Hazme caso, te parecerá una tontería pero ojalá pudiera retroceder en el tiempo y tener tu edad. Pásatelo muy bien este año. Quiero que te lo tomes de la siguiente manera: cada momento en el que no estés riendo es un momento desaprovechado. No estés triste y cuídate mucho.

La vida hay que tomarla con amor y con humor. ❤️

Como último regalo de cumple, como la sorpresa aún no está lista, lo único que puedo hacer es darte el último adelanto, espero que la tengan lo antes posible, sorry.`,
        archivo: "assets/img/bellota_explosiva.jpg", // Añade: "assets/img/bellota_explosiva.jpg"
        textoArchivo: "Bellota Explosiva"
    },


    {
        dia: 23, tipo: "carta", titulo: "Expresión",
        contenido: `Simplemente te he hecho una lista en Spotify para que la escuches cuando quieras.

Aparte, quería dedicarte este poema:

Ahora te tengo más alta.
Te he hecho sufrir sin querer,
por quererte. Cada angustia
que de mi amor te ha nacido
en vez de hundirte en la pena
a otro escalón te empinaba
de tu propia gloria en mí.

Cada dolor por mi culpa
te volvía más sagrada.
Ahora no estás a mi lado:
miro hacia arriba y te veo.
Pero tú hacia mí te inclinas,
y hasta mi suelo te tiendes,
escala de tu cariño,
desde arriba, tu mirada.

Ahora estás lejos. Mi afán
de tenerte siempre cerca
te dio a ti afán de distancia.
Yo, ciego, siempre creyendo
que los abrazos enlazan,
te abrazaba y te abrazaba.

Ahora ya sé que los árboles
tienen sus pájaros fieles
porque las ramas no atan:
ofrecen. Y que las nubes
nunca desertan los cielos
porque los cielos las dejan
que ellas escojan su rumbo
y que vengan o se vayan
como quieran, siempre abiertos
para que se busquen ellas
su camino. Amor, o cielo,
no son un camino son
una oferta de infinitos
caminos, a nubes, almas.

¿Estarás ahora más cerca?
¿Tú, libre, suelta, lejana,
estarás ahora viniendo
hacia mí, porque me callo,
porque mi voz silenciosa
ardiendo toda de espera,
parece que no te llama?

— Pedro Salinas`,
        url: "https://open.spotify.com/playlist/7AJZWypkcZ2j0IvVqmKKqD?si=8cf045c600cd48f3&pt=bc9e4e5831e4cea0341579f12cb218f8",
        textoEnlace: "🎧 Abrir lista en Spotify"
    },


    {
    dia: 24, tipo: "sorpresa", titulo: "Feliz Navidad ❤️",
    contenido: `Y llegamos al último día del calendario.

Espero que estas pequeñas sorpresas te hayan sacado alguna sonrisa, que hayas encontrado algún detalle que te haya gustado y que abrir una casilla cada día haya sido un momento agradable.

No quería hacer algo enorme ni perfecto, solo quería preparar algo que tuviera un poquito de nosotros, tus gustos, mis tonterías...

Gracias por haber formado parte de mis días durante esta última parte del año. Ojalá pases una Navidad preciosa con tu gente, que seguro que te quiere mucho.

Y aunque me da pena que se acabe el calendario, me ha encantado prepararlo para ti y espero que te haya gustado. Con sacarte una sonrisa se habrá cumplido mi propósito.

Feliz Navidad Antía ❤️

Y ahora sí, aquí tienes tu último regalo. Espero que te guste tanto como me ha gustado preparártelo. ❤️`,

    url: "https://themeplaza.art/item/161240",
    textoEnlace: "🎁 Abrir el regalo final",

    avisoAlternativo: {
        titulo: "⚠️ AVISO: Abrir SOLO si no funciona la web",

        introduccion: `Si has llegado hasta aquí porque el enlace no funciona o no has conseguido abrir el regalo, no te preocupes. Hay otra forma de conseguirlo. ❤️

Te dejo dos alternativas:`,

        textoQR: `**Opción 1: probar con el código QR**

        Guarda o muestra esta imagen y prueba a escanearla desde la aplicación correspondiente de la consola.`,

        qr: "assets/img/QR_dia_24_adviento.png",

        textoDescarga: `**Opción 2: descarga manual**

        Si lo anterior tampoco funciona, puedes descargar el archivo directamente, o solamente esperar hasta que el primer enlace funciona, pero parece que va para largo y no depende de mí.

        1. Descarga el archivo ZIP desde el botón de abajo.
        2. Apaga la consola y saca la tarjeta SD para conectarla al ordenador.
        3. En la raíz de la tarjeta SD, busca una carpeta llamada "Themes". Si no existe, créala.
        4. Copia dentro el archivo ZIP que has descargado. ¡No lo descomprimas!
        5. Vuelve a poner la SD en la consola y abre Anemone3DS.
        6. Selecciona el archivo. Pulsa A para abrir el menú de instalación y después pulsa arriba en la cruceta para instalarlo con su música.
        7. Cuando termine, pulsa START para salir y vuelve al menú HOME.

        ¡Y ya estaría! Espero que te guste. ❤️`,

        descarga: "assets/Robe-Iniesta-by-Suanes-161240.zip",
        textoDescarga: "⬇️ Descargar archivo",
        nombreDescarga: "Robe-Iniesta-by-Suanes-161240.zip"
    }
    },
];
