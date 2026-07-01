# Industrial CDM Landing Page

Landing page estatica de produccion para Industrial CDM.

## Publicacion en GitHub Pages

Repositorio: `vigolomarketing-tech/industrial-cdm`

Publicar desde:

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

URL sugerida:

`https://vigolomarketing-tech.github.io/industrial-cdm/`

## Portfolio de videos

La seccion **Trabajos reales** (`#galeria`) muestra videos reales de trabajos como
cards verticales (formato 9:16) que abren en un reproductor modal:

- `videos/service-cabezal.mp4` — Service de cabezal laser.
- `videos/limpieza-laser.mp4` — Limpieza tecnica de maquina laser.
- `videos/capacitacion-operadores.mp4` — Capacitacion tecnica para operadores.
- `videos/extractor-gases.mp4` — Instalacion de extractor de gases (trabajo especial).

Los posters de cada card estan en `assets/posters/`. Los videos usan
`preload="metadata"` y solo se descargan al abrir el modal.

Para agregar nuevos trabajos: sumar el `.mp4` optimizado en `videos/`, su poster en
`assets/posters/` y una nueva `.reel-card` en la seccion galeria de `index.html`.

## Contenido pendiente

- Casos de exito en `cases/` con problema, intervencion, resultado y metricas.
- Email comercial definitivo, si se quiere mostrar en el footer.
