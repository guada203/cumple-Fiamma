# Invitación de cumpleaños Fiebre Bieber

Página estática de una sola carpeta para invitar al cumpleaños con temática Justin Bieber, edición 2010. No requiere instalación ni compilación; solo necesita conexión para cargar las fuentes de Google (hay respaldo local).

## Cómo abrirla

1. Haga doble clic en `index.html`.
2. Opcionalmente, desde esta carpeta ejecute `python -m http.server 8000` y abra `http://localhost:8000`.

## Qué editar

### Textos visibles: `index.html`

Todo lo que se lee en la página está escrito directamente en el HTML: título, subtítulo, intro, captions del álbum, filas de "La data", tarjetas y pie. Busque el texto y reemplácelo entre las etiquetas. Para las fotos, ajuste también el atributo `alt`.

Las caption actuales (`My World`, `One Time`, `Baby`, etc.) son nombres de temas de Bieber; puede cambiarlas por recuerdos propios.

### Datos funcionales: `CONFIG` en `script.js`

| Campo | Qué define | Formato y ejemplo |
|---|---|---|
| `fechaISO` | Fecha y hora exactas de la cuenta regresiva | `"2026-12-06T11:30:00-03:00"` (incluya el huso) |
| `whatsapp` | Número que recibe las confirmaciones | `"5493794913037"`: código de país `54`, `9`, código de área y número, sin `+` ni espacios |
| `mensajeWA` | Texto precargado al confirmar | `"¡Hola Fiamma! Sí, confirmo a ser parte de la fiebre Bieber!!"` |
| `mapaUrl` | Link de Google Maps que abren "Ver ubicación" y la fila "Dónde" | `"https://maps.app.goo.gl/itQaKa5Fnf1F4kUm8"` |
| `cancion` | Ruta del audio opcional | `"audio/cancion.mp3"` |

`fechaISO` debe coincidir con la fecha visible en "La data", porque la cuenta regresiva usa ese valor.

El número de WhatsApp y la dirección actuales son de ejemplo. Reemplácelos antes de compartir el enlace.

## Dónde poner las imágenes

| Archivo | Contenido recomendado |
|---|---|
| `img/foto-1.jpg` … `img/foto-6.jpg` | JPG; las polaroids las recortan en cuadrado con `object-fit: cover`, así que conviene usar fotos cuadradas o con el sujeto centrado. |
| `img/preview.jpg` | JPG de 1200 × 630 para la vista previa al compartir el enlace. |

Si falta una foto, la polaroid muestra un cartel con el nombre del archivo esperado. No aparecen iconos de imagen rota.

Al publicar el sitio, reemplace `og:image` y `twitter:image` en `index.html` por la URL absoluta de la vista previa (`https://su-sitio.com/img/preview.jpg`); WhatsApp y las redes necesitan una URL completa para mostrar la tarjeta.

## Audio

Coloque `audio/cancion.mp3` si quiere música en el reproductor. El audio nunca se reproduce automáticamente: se inicia con el botón **Darle play**. Si el archivo no existe, el reproductor indica la ruta faltante y la página sigue funcionando.

## Publicación gratuita

1. Cree una cuenta en Vercel o Netlify e ingrese.
2. Arrastre la carpeta `invitacion-bieber` al panel de despliegue (nuevo proyecto / arrastrar y soltar).
3. Copie la URL publicada y compártala por WhatsApp; el enlace ya lleva el mensaje de confirmación precargado.

## Verificación rápida

- [ ] Los textos de `index.html` tienen el nombre, la fecha, la hora y el lugar reales.
- [ ] `CONFIG.fechaISO` coincide con la fecha visible en "La data".
- [ ] `CONFIG.whatsapp` y `CONFIG.mapaUrl` son los reales.
- [ ] Las seis fotos y `img/preview.jpg` están en `img/`.
- [ ] El botón de confirmación abre WhatsApp con el mensaje correcto.
- [ ] El enlace de ubicación abre la dirección esperada en Google Maps.
