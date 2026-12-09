# Web de reserva directa · Apartamentos Turísticos Somo

Web estática (HTML + Tailwind CSS + JavaScript, sin servidor) para captar reservas directas. Funciona como una sola página con navegación por `#`:

| Dirección | Qué muestra |
|---|---|
| `#inicio`, `#apartamentos`, `#entorno`, `#faq`, `#contacto` | Página principal y sus secciones |
| `#burby-2a`, `#burby-2b`, `#burby-3`, `#villa-luisa` | Ficha completa de cada apartamento |
| `#aviso-legal` | Aviso legal y privacidad |

## Archivos

- `index.html`: estructura de la página principal, cabecera, pie y aviso legal.
- `assets/app.js`: **todo el contenido editable** (datos del negocio, apartamentos, fotos, entorno, ventajas y preguntas frecuentes) y la lógica (galería, formularios, navegación).
- `src/input.css`: estilos y paleta de la marca (Tailwind v4). Se compila a `assets/styles.css`.
- `img/`: fotos de los apartamentos (WebP, máx. 1600 px).

## Cambiar textos o fotos

Abre `assets/app.js` y edita el bloque `APARTAMENTOS`. Cada foto es así:

```js
{ src: 'img/burby-2a-salon-1.webp', label: 'FOTO_BURBY_2A_1', alt: 'Salón luminoso' }
```

Si `src` está vacío se muestra un marcador elegante con la etiqueta (`FOTO_BURBY_2B_1`, `FOTO_VILLA_LUISA_1`…). Los textos entre `[corchetes]` son datos pendientes de confirmar.

Para la imagen principal de portada, rellena `NEGOCIO.fotoHero` (por ejemplo `'img/hero.webp'`). Para el registro turístico, `NEGOCIO.registroTurismo`.

## Formularios

- **WhatsApp**: la barra de fechas de la portada y el botón «Enviar por WhatsApp» de cada ficha abren WhatsApp (606 888 231) con un resumen de la solicitud ya escrito.
- **Correo**: el formulario de contacto y el botón «Enviar por correo» de las fichas envían los datos a `malexcy@yahoo.es` mediante [FormSubmit](https://formsubmit.co) (gratis, sin servidor).
  - **La primera vez** que alguien envíe el formulario desde la web publicada, FormSubmit manda un correo de activación a malexcy@yahoo.es. Hay que pulsar **«Activate Form»**; hasta entonces no llegan los mensajes. Revisa también la carpeta de spam.
  - Tras activarlo, FormSubmit ofrece un código aleatorio para usar en lugar del correo y así no dejarlo visible en el código. Basta con sustituir `email` en `NEGOCIO` por ese código.

## Compilar los estilos

Solo hace falta si cambias clases de Tailwind:

```bash
cd web
npm install
npm run build
```

## Publicar

Es una web estática: se puede subir tal cual la carpeta `web/` a Netlify, GitHub Pages, Cloudflare Pages o cualquier hosting.
