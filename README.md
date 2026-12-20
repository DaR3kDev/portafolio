# Portafolio · Kevin Villegas

Mi portafolio profesional como desarrollador backend .NET. Muestra mi experiencia, proyectos, habilidades y formación, en español e inglés.

**Sitio:** https://portafolio-opal-beta-55.vercel.app/

<p align="center">
  <img
    src="https://github.com/user-attachments/assets/cc24fc15-ab57-4656-beb5-61f2b168317c"
    alt="Vista de escritorio del portafolio"
    width="900"
  />
</p>

<p align="center">
  <img
    src="https://github.com/user-attachments/assets/bc2b0624-71f6-410d-9c28-47c6c487dd12"
    alt="Vista móvil del portafolio"
    width="300"
  />
</p>

## Qué tiene

- **Bilingüe:** español en `/` e inglés en `/en/`, con un CV descargable para cada idioma.
- **Tema claro y oscuro:** sigue la preferencia del sistema y recuerda la elección del visitante.
- **Secciones:** datos clave, experiencia, habilidades con logos, proyectos con filtro, diplomas con visor, sobre mí y contacto.
- **Liviano:** unos 17 KB de JavaScript comprimido. Los filtros y el visor de diplomas solo cargan su código cuando el visitante llega a esa sección.
- **Accesible:** botones de al menos 44 px, navegación con teclado, foco visible y respeto por "reducir movimiento" y "reducir transparencia".
- **Seguro:** Content-Security-Policy con hashes y cabeceras de seguridad en Vercel.

## Tecnologías

| Uso                      | Herramienta                                                                 |
| ------------------------ | --------------------------------------------------------------------------- |
| Framework                | [Astro](https://astro.build) 7                                              |
| Componentes interactivos | [Preact](https://preactjs.com) con compatibilidad de React                  |
| Estilos                  | [Tailwind CSS](https://tailwindcss.com) 4                                   |
| Estado                   | [nanostores](https://github.com/nanostores/nanostores)                      |
| Íconos                   | [Tabler Icons](https://tabler.io/icons) y logos de [svgl](https://svgl.app) |
| Lint y formato           | [Biome](https://biomejs.dev)                                                |
| Git hooks                | [Lefthook](https://lefthook.dev)                                            |
| Gestor de paquetes       | [bun](https://bun.sh)                                                       |
| Despliegue               | [Vercel](https://vercel.com) con GitHub Actions                             |

## Empezar

Necesitas [bun](https://bun.sh) en la versión indicada en `.bun-version` (1.5.0).

```bash
git clone https://github.com/DaR3kDev/portafolio.git
cd portafolio
bun install
bun run dev
```

El sitio queda en http://localhost:4321. `bun install` también instala los git hooks.

## Comandos

| Comando           | Qué hace                                                            |
| ----------------- | ------------------------------------------------------------------- |
| `bun run dev`     | Servidor de desarrollo                                              |
| `bun run build`   | Genera el sitio en `dist/`                                          |
| `bun run preview` | Sirve el build para revisarlo antes de desplegar                    |
| `bun run lint`    | Revisa el código con Biome, sin cambiar nada                        |
| `bun run format`  | Formatea el código                                                  |
| `bun run check`   | Formatea, ordena imports y corrige lo que Biome pueda arreglar solo |

## Editar el contenido

Todo el texto vive en `src/content/`, con una carpeta por idioma (`es/` y `en/`). Al cambiar algo, edita los dos idiomas.

| Carpeta       | Contenido                                                                               |
| ------------- | --------------------------------------------------------------------------------------- |
| `blog/`       | Nombre, cargo y presentación del inicio                                                 |
| `experience/` | Trabajos. En los logros, `**texto**` se muestra en negrita                              |
| `aboutme/`    | Sobre mí, ubicación, idiomas y habilidades por grupo                                    |
| `projects/`   | Proyectos. Las capturas van en `public/img/` (1280 px de ancho, en WebP)                |
| `education/`  | Diplomas. Las imágenes van en `src/shared/assets/education/` y los PDF en `public/pdf/` |
| `footer/`     | Enlaces del pie de página                                                               |
| `404/`        | Textos de la página de error                                                            |

Otros archivos útiles:

- **CV:** `public/pdf/cv/CVKevin.pdf` (español) y `public/pdf/cv/CVKevin-English.pdf` (inglés).
- **Logos de habilidades:** descárgalos de [svgl.app](https://svgl.app) a `public/img/skills/` y regístralos en `src/_pages/home/config/skillLogos.ts` con el mismo nombre que usas en `aboutme/`. Las habilidades sin logo muestran un ícono genérico.
- **Textos de interfaz** (botones, paginación, etiquetas): `src/_pages/home/config/labels.ts`.
- **Datos clave del inicio:** se calculan solos a partir de la experiencia, las habilidades y los diplomas.

> Biome no formatea los archivos `.md`: su formateador de Markdown rompe la sangría del frontmatter YAML.

## Estructura

El código sigue [Feature-Sliced Design](https://feature-sliced.design). Cada capa solo importa de las que están debajo, y cada módulo expone lo público en su `index.ts`.

```text
src/
├── pages/        Rutas de Astro (solo componen la página)
├── app/          Layout global y estilos (tokens de diseño)
├── _pages/       Páginas: home (con sus secciones) y not-found
├── widgets/      Bloques compartidos: navbar, footer, background
├── features/     Acciones del usuario: toggle-theme, switch-language
├── entities/     Modelos de negocio: project
├── shared/       Utilidades: api, i18n, lib, ui y assets
└── content/      Contenido en Markdown (es / en)
```

La capa de páginas se llama `_pages` porque Astro reserva `src/pages` para las rutas.

## Calidad y CI/CD

**Git hooks (Lefthook):**

- **pre-commit:** Biome corrige los archivos modificados y los vuelve a agregar al commit.
- **pre-push:** Biome revisa los cambios sin modificarlos y bloquea el push si hay errores.

**Flujo de ramas:**

```text
rama de trabajo ──PR──▶ developer ──PR──▶ main
                         │                 │
                    vista previa       producción
```

Crea las ramas de trabajo desde `developer` (por ejemplo `feat/...`, `fix/...`, `ci/...`) y abre el PR contra `developer`. Cuando la vista previa se vea bien, abre un PR de `developer` a `main`.

**GitHub Actions:**

- **`ci.yml`:** en cada pull request y en cada push a `developer` o `main`, instala con el lockfile congelado, corre `biome ci` y compila.
- **`deploy.yml`:** cuando el CI pasa, despliega a Vercel: `developer` como vista previa y `main` en producción. También se puede lanzar a mano desde la pestaña Actions.

El despliegue necesita estos secretos en el repositorio: `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID`.

**Dependabot:** revisa las dependencias los lunes y las GitHub Actions una vez al mes, y abre sus PR contra `developer`. Agrupa los paquetes relacionados (Astro, Preact, Tailwind) para abrir menos pull requests.

## Seguridad

- **Content-Security-Policy:** Astro calcula un hash de cada script y estilo, así que solo se ejecuta lo que genera el build.
- **Cabeceras en `vercel.json`:** HSTS, bloqueo de incrustación en otros sitios, aislamiento entre orígenes y permisos del navegador desactivados.
- **PDF con `noindex`:** el CV y los diplomas no aparecen en buscadores.
- **Diplomas sin modificar:** tienen firma digital del SENA, que se invalida si el archivo se modifica.
- **Dependencias:** `bun audit` sin vulnerabilidades. El `overrides` de `package.json` fuerza `css-what` 8.1 hasta que Astro y Preact lo actualicen por su cuenta.

## Contacto

- **GitHub:** https://github.com/DaR3kDev
- **LinkedIn:** https://www.linkedin.com/in/kevin-villegas-666bb61ab/

## Licencia

El código se puede consultar como referencia para aprender. El contenido personal (textos, experiencia, imágenes, CV y diplomas) no se puede reutilizar ni presentar como propio sin autorización.

Desarrollado por **Kevin Andrés Villegas Pérez**.
