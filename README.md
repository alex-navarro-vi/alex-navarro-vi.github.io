# Portfolio — Alex Navarro

Portfoli personal de cinc pàgines per presentar el meu perfil, els projectes de desenvolupament i automatització, una galeria de captures i les dades de contacte.

## Idiomes

El lloc s'obre per defecte en **català** i incorpora un selector per canviar entre **català (CA)**, **castellà (ES)** i **anglès (EN)**. La preferència escollida es desa al navegador.

## Descripció

El portfolio està construït amb HTML5, CSS3 i JavaScript sense frameworks ni dependències externes. Utilitza un únic full d'estils compartit (`css/styles.css`), estructura semàntica, maquetació amb Flexbox, una galeria amb visor ampliat, una taula de projectes i un formulari amb validació HTML5.

## Pàgines

| Pàgina | Contingut |
| --- | --- |
| `index.html` | Presentació, estadístiques i projectes destacats. |
| `proyectos.html` | Targetes de projectes amb filtres i taula resum. |
| `galeria.html` | Galeria de captures amb visor modal. |
| `sobre-mi.html` | Perfil, formació, habilitats, idiomes i objectius. |
| `contacto.html` | Dades de contacte i formulari validat. |

## Lloc publicat

**https://alex-navarro-vi.github.io/**

Repositori: **https://github.com/alex-navarro-vi/alex-navarro-vi.github.io**

## Accés local

No cal instal·lar cap dependència. Es pot obrir `index.html` directament en un navegador o iniciar un servidor local:

```bash
python -m http.server 8000
```

Després, obre `http://localhost:8000`.

## Estructura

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
│   ├── main.js
│   ├── gallery.js
│   ├── form.js
│   └── i18n.js
├── imagenes/
├── docs/
└── README.md
```

## Tecnologies

- HTML5 semàntic i accessible.
- CSS3: variables, Flexbox, Grid, transicions i media queries.
- JavaScript: menú responsive, filtres, visor de galeria, validació del formulari i internacionalització CA/ES/EN.
- GitHub Pages.

## Formulari

El formulari valida les dades al navegador amb atributs HTML5 i JavaScript. **L'enviament real no està connectat a cap servidor**; per contactar, utilitza `alnavi2904@gmail.com`.

## Autor

**Alex Navarro Viñals** — Estudiant de Desenvolupament d'Aplicacions Multiplataforma (DAM).

- GitHub: https://github.com/alex-navarro-vi
- Correu: alnavi2904@gmail.com

Projecte del mòdul M0373 (RA2) — 2026.
