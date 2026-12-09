# El Adviento de Antía — versión actualizada

## Sustitución
1. Descarga y descomprime `Adviento-Antia-actualizado.zip`.
2. Sustituye los archivos `index.html`, `css/style.css`, `js/main.js` y `js/regalos.js` en tu repositorio por los de esta carpeta.
3. Mantén las carpetas `assets/audio`, `assets/img` y `assets/videos`.
4. Haz commit/push a GitHub y espera a que GitHub Pages publique los cambios.

## Añadir tus medios (opcional)
Los huecos de audio, foto y vídeo ya están preparados. Copia tus archivos a la carpeta indicada y rellena el campo `archivo` del día correspondiente en `js/regalos.js`:
- Día 3: `assets/audio/audio-dia-03.mp3`
- Día 9: utiliza la propiedad `galeria` (ver el apartado de galerías más abajo).
- Día 16: `assets/videos/video-dia-16.mp4`
- Día 21: `assets/videos/felicitacion-cumple.mp4` (opcional)

Si todavía no tienes alguno, déjalo como cadena vacía (`archivo: ""`): no aparecerá un reproductor roto.

## Notas
- Las casillas se desbloquean a las 00:00 de España peninsular (Europe/Madrid).
- El sonido es una pequeña campanita generada al tocar una sorpresa. No hay música automática y se puede desactivar.
- El enlace musical del día 6 abre una búsqueda de YouTube de «Cruz Cafuné — Cuenta Conmigo» para evitar enlazar una subida no oficial.
- GitHub Pages es alojamiento estático: el bloqueo es una función de la web, no una protección contra alguien que manipule el reloj o el código.


## Añadir una imagen a cualquier día y permitir que Antía la guarde

No tienes que modificar `main.js` ni `index.html`. Abre `js/regalos.js`, busca el día que quieras y añade la propiedad `archivo` con la ruta de la imagen:

    {
        dia: 5, tipo: "carta", titulo: "Una sorpresa extra",
        contenido: `Hoy también quería dejarte una imagen.`,
        archivo: "assets/img/mi-imagen-dia-05.png"
    },

Al abrir ese regalo, la web detectará que es una imagen y mostrará automáticamente el botón «❤️ Guardar imagen».

Opcionalmente puedes personalizar el nombre del archivo que se descargará y añadir un pie de foto:

    archivo: "assets/img/mi-imagen-dia-05.png",
    nombreDescarga: "Nuestra-imagen.png",
    pieArchivo: "Una pequeña descripción debajo de la imagen."

Formatos de imagen reconocidos: JPG, JPEG, PNG, GIF, WEBP, AVIF, SVG y BMP.
El botón de guardado aparece únicamente cuando el medio es una imagen. Los audios y vídeos mantienen sus reproductores habituales.

**En iPhone:** el botón puede descargar la imagen a Archivos/Descargas, según el navegador y la versión de iOS. Desde ahí se puede compartir y guardar en Fotos. También puede mantener pulsada la imagen para usar la opción de guardar que ofrezca Safari.


## Añadir una galería de varias imágenes a cualquier día

En cualquier regalo puedes añadir una propiedad `galeria` con una lista de fotos. Cada foto puede ser una ruta simple o un objeto con opciones:

    galeria: [
        "assets/img/foto-01.jpg",
        { archivo: "assets/img/foto-02.jpg", nombreDescarga: "Mi-foto.jpg", pie: "Atardecer" }
    ]

La web crea automáticamente una galería adaptable al móvil y un botón para guardar cada foto. Al tocar la imagen se abre también el archivo original en otra pestaña. No se convierten ni se comprimen los JPG.

Las fotos del día 9 están en `assets/img/dia-09-zapillo/` y se llaman `2026-12-07_Dia-09_Adviento-01.jpg` hasta `2026-12-07_Dia-09_Adviento-10.jpg`. Se conserva el orden numérico que tenían en la carpeta original.


## Actualizar la web en GitHub

1. Descomprime esta versión actualizada.
2. En la carpeta de tu repositorio local, sustituye los archivos del proyecto por los actualizados (`index.html`, `css/`, `js/` y `README.txt`). Conserva y vuelve a copiar tus carpetas `assets/` originales: este ZIP de trabajo no incluye tus fotos ni audios.
3. Abre GitHub Desktop (si es el método que utilizas), revisa los cambios y escribe un resumen como `Actualiza el día 8 del calendario`.
4. Pulsa **Commit to main** y después **Push origin**. Si trabajas desde la web de GitHub, sube los archivos modificados respetando las mismas rutas y confirma los cambios.
5. En GitHub, entra en **Actions** para comprobar que la publicación termina correctamente (si tu Pages está configurado mediante Actions). Si Pages publica directamente desde una rama, el cambio aparecerá al terminar el despliegue.
6. Abre la web y fuerza una recarga (Ctrl + F5) para comprobar el día 8 y los tres botones.

Importante: no subas una carpeta `assets/` vacía encima de la que ya tienes; conserva tus archivos multimedia originales.
