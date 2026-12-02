# Observatorio Censal del Perú (1993–2025) · Peru Census Observatory

Panel distrital armonizado e interactivo de los Censos Nacionales del Perú (**1993, 2007, 2017 y 2025**) en **cuatro geometrías territoriales fijas** (`1 793`, `1 834`, `1 874` y `1 892` distritos), con **211 indicadores temáticos** (`168` con cobertura CPV2025) desagregados por sexo (**Total · Hombres · Mujeres**).

- **Sitio web / Live Web App:** https://geo4peru2026.netlify.app/
- **Código fuente / Source Code:** https://github.com/Favioleiva/PeruCensusObservatory

---

## Cómo citar este observatorio (APA 7.ª edición)

**Español:**
> Leiva, F. (2026). *Observatorio Censal del Perú (1993–2025): Panel distrital armonizado en cuatro geometrías territoriales* [Aplicación web y conjunto de datos]. https://geo4peru2026.netlify.app/ (Código fuente: https://github.com/Favioleiva/PeruCensusObservatory)

## How to cite this observatory (APA 7th edition)

**English:**
> Leiva, F. (2026). *Peru Census Observatory (1993–2025): Harmonized district panel across four territorial architectures* [Web application and dataset]. https://geo4peru2026.netlify.app/ (Source code: https://github.com/Favioleiva/PeruCensusObservatory)

> GitHub users can also click the **"Cite this repository"** button on the repository sidebar (powered by [`CITATION.cff`](CITATION.cff)) to export APA or BibTeX citations directly.

---

## Características principales / Key Features

- **Cuatro censos en un mismo mapa:** compara `1993`, `2007`, `2017` y `2025` sobre cualquiera de las cuatro arquitecturas distritales sin alterar los totales nacionales ni los valores faltantes (`NA ≠ 0`, p. ej. Carmen Alto 2007).
- **Observatorio temático y de género (`Total | Hombres | Mujeres`):** `211` indicadores (`168/211` con datos CPV2025 de INEI REDATAM), con conteos, porcentajes y razones calculados desde numeradores y denominadores aditivos.
- **Diseño responsivo y accesible:** adaptado para escritorio ultrawide, laptop, tablet y móvil, con rankings Top 10 / Bottom 10 legibles sin superposición, series estadísticas en doble panel cuando difieren los órdenes de magnitud, búsqueda/tabla, exportación CSV y `Panel JPG` multi-censo.
- **100% reproducible y portable:** funciona sin conexión abriendo `index.html` o mediante un servidor HTTP local (`python -m http.server 8765 --bind 127.0.0.1`).

---

## Créditos y licencias / Credits & Attribution

- **Autor / Author:** Favio Leiva (2026).
- **Licencia de código / Code License:** MIT (`downloads/LICENSE_MIT.txt`). Las restricciones de las fuentes censales y cartográficas del INEI/SIGMINAM permanecen vigentes (ver `CREDITS.txt` y `downloads/METHODS.txt`).
- **Desarrollo asistido / Built with:** **Powered by Gemini 4 Neon in Antigravity**.
