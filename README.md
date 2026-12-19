# Don Cuesco — sitio web

Sitio de Don Cuesco (palta y frutos secos para restoranes, cafés, hoteles, picás, locales y casas de la V Región).
Se publica con GitHub Pages en https://doncuesco.cl (HTTPS forzado en Settings → Pages).

- `index.html`: la página principal. El número de WhatsApp está en la constante `WA` al final del archivo.
- `assets/analitica.js`: aviso de cookies y Google Analytics 4. El ID de medición (G-9NDVRDGPSJ) va en `GA_ID`
  (es público por diseño, no es un secreto). Mientras esté vacío no se carga analítica.
- `privacidad.html`, `terminos.html`, `404.html`: páginas legales y de error, con estilos en `assets/paginas.css`.
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `favicon.ico`: SEO e íconos.
- Este repositorio es público: aquí no van claves, contraseñas ni tokens. La web no los necesita.
