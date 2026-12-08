# GAME//PORTAL — Portfolio personal de Alex Navarro

Sitio web estático de cinco páginas que reúne mi perfil, mis proyectos de desarrollo y automatización, una galería de capturas reales y un formulario de contacto.

## Descripción

El portfolio está construido con HTML5, CSS3 y JavaScript sin frameworks ni dependencias externas. Usa una única hoja de estilos compartida (`css/styles.css`), una estructura semántica (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), maquetación con Flexbox, una galería con visor ampliado, una tabla de proyectos con estilos propios y un formulario con validación HTML5.

### Páginas

| Página | Contenido |
| --- | --- |
| `index.html` | Presentación, estadísticas y proyectos destacados. |
| `proyectos.html` | Tarjetas de proyectos con filtros y tabla resumen. |
| `galeria.html` | Galería de capturas con efecto de zoom y visor modal. |
| `sobre-mi.html` | Perfil, formación, habilidades, idiomas y objetivos. |
| `contacto.html` | Datos de contacto y formulario validado. |

## Enlace al sitio publicado

**https://alex-navarro-vi.github.io/**

Repositorio: **https://github.com/alex-navarro-vi/alex-navarro-vi.github.io**

## Instrucciones de acceso

No requiere instalación ni servidor: al ser un sitio estático, basta con abrir `index.html` en un navegador moderno.

Para servirlo en local con un servidor HTTP sencillo:

```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve .
```

Después, abre `http://localhost:8000` en el navegador.

También puedes visitar directamente la versión publicada en GitHub Pages:

**https://alex-navarro-vi.github.io/**

## Estructura del proyecto

```text
PORTFOLIO/
├── index.html
├── proyectos.html
├── galeria.html
├── sobre-mi.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js       (menú móvil y filtros de proyectos)
│   ├── gallery.js    (visor ampliado de la galería)
│   └── form.js       (validación y confirmación del formulario)
├── imagenes/
│   ├── avatar/
│   ├── fondos/
│   └── galeria/      (capturas de On The Go y del Bot Moodle)
├── docs/
│   └── CV_Alex_Navarro_Vinals.pdf
├── informe/
│   └── informe.pdf
└── README.md
```

## Tecnologías

- HTML5 semántico y accesible (textos alternativos, `aria-*`, enlace de salto, foco visible).
- CSS3: variables, Flexbox, Grid, `clamp()`, transiciones, `:focus`, `:user-invalid` y media queries para móvil (480 px), tableta (768 px) y escritorio.
- JavaScript: menú responsive, filtros de proyectos, visor de galería con `<dialog>` y validación del formulario.
- Publicación en GitHub Pages.

## Formulario de contacto

El formulario valida los datos en el navegador con atributos HTML5 (`required`, `type="email"`, `minlength`, `maxlength`, `pattern`) y JavaScript. El envío real no está conectado a ningún servidor: para contactar, usa el correo `alnavi2904@gmail.com`.

## Autor

**Alex Navarro Viñals** — Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM).

- GitHub: https://github.com/alex-navarro-vi
- Correo: alnavi2904@gmail.com

Proyecto realizado para el módulo M0373 (RA2) — curso 2026.
