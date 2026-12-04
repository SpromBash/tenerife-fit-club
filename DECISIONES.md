# Decisiones · Tenerife Fit Club

## Idea de diseño
- **Lo único que hay que recordar:** aquí no hace falta estar en forma ni conocer a nadie para empezar. "La única cuesta es la de la calle" (el club está en La Cuesta).
- **Recurso propio:** una **cinta inclinada** con el degradado del logo (como la cursiva del logotipo y como la cuesta del barrio) que cruza la página con las frases del club. Una sola, bien hecha.
- **Estilo `fitclub`:** negro cálido, titulares Montserrat 900 itálica en mayúsculas, el degradado del logo solo en el botón principal, la última palabra del H1, la cinta y los números de los pasos (< 10 %).
- **Ritmo:** bg → surface → bg; la cinta separa el hero del resto.
- **Orden:** Hero (apertura) → cinta → Para quién es (romper la vergüenza) → El club → Cómo se entrena → Tu primer día → Horario y precios → Familia FitClub → Preguntas → Dónde. "Para quién es" sube al segundo puesto porque es el miedo principal del público del folleto.

## Decisiones asumidas
- Contenido de EJEMPLO (dirección, teléfono, WhatsApp, horario, clases, precios, fecha de apertura) hasta que llegue el briefing: `fictitious: true`.
- Fotos provisionales de Miami FitClub (permiso de la marca, `briefing/tenerife-fit-club/REFERENCIAS.md`), recortadas para que no se lea "MIAMI FITCLUB". Sustituir por las del local de La Cuesta.
- Sin formulario: la inscripción es WhatsApp con mensaje predefinido (el QR del folleto lleva a esta web).
- Tema único oscuro (la marca es nocturna).
- Sin mencionar batidos ni nutrición hasta confirmar qué ofrece el club (y sin atribuirles efectos).

## Datos de ejemplo pendientes (buscar `EJEMPLO` en `src/`)
- Dirección exacta, teléfono y WhatsApp de la empresa, horario y clases, precios, fecha de apertura, Instagram de Tenerife, titular y NIF.

## Mejoras pendientes
- **Dominio propio (2026-12-04, en espera).** Ahora la web vive en https://sprombash.github.io/tenerife-fit-club/ y el QR del folleto (`briefing/tenerife-fit-club/qr/`) apunta ahí con `?utm_source=folleto`. Cuando el cliente compre el dominio:
  1. `src/site.ts` → `url` con el dominio; en `.github/workflows/pages.yml` quitar `SITE_URL`/`BASE_PATH` (sin subcarpeta) y añadir `public/CNAME` con el dominio.
  2. DNS del dominio hacia GitHub Pages (registros A/AAAA de Pages o CNAME a `sprombash.github.io`) y en Settings → Pages poner el dominio y activar HTTPS.
  3. Rehacer el QR con la URL nueva (`https://<dominio>/?utm_source=folleto`). **Antes de imprimir los folletos definitivos.**
  4. Publicar: `gh workflow run pages.yml -R SpromBash/tenerife-fit-club`.
