PERÚ — OBSERVATORIO DE POBLACIÓN / POPULATION OBSERVATORY

ES: Extraiga todo el ZIP, conservando carpetas. Abra index.html con un navegador
moderno (Chromium validado). No requiere conexión, instalación ni servidor.
No abra el HTML dentro del ZIP sin extraer sus assets y downloads.
Elija censo y mapa por separado. Seleccione un distrito en mapa, ranking o tabla.
La tabla ofrece acceso por teclado a todos los distritos, incluidos los pequeños.
La búsqueda ignora tildes/mayúsculas, no altera el resto de estadísticas.
El botón CSV filtrado descarga todas las páginas de resultados y cuatro censos.
Cambiar año conserva distrito/zoom; cambiar mapa reinicia distrito/zoom/búsqueda.
ES/EN cambia el idioma. La URL conserva mapa/censo/idioma/distrito; Atrás/Adelante
restaura esos estados. Los nombres oficiales y fuentes originales no se traducen.
Los JPG son mapas nacionales completos. NA no es cero. Consulte METHODS.txt.

EN: Extract the complete ZIP, preserving folders. Open index.html in a modern
browser (validated with Chromium). No internet, installation or server required.
Select census year and map independently. Select a district on the map, ranking
or table. All districts have keyboard-accessible table controls. Search ignores
case/accents and only filters the table. Filtered CSV contains every matching
row across all pages and all four censuses. Changing census preserves district
and zoom; changing map resets district, zoom and search. ES/EN changes language.
The URL restores map/census/language/district; Back/Forward restores state.
JPG downloads show the entire country. Missing is not zero. See METHODS.txt.

Optional local HTTP / HTTP local opcional:
From this Site directory / Desde este directorio Site:
python -m http.server 8765 --bind 127.0.0.1
Open / Abrir http://127.0.0.1:8765/ . Stop with Ctrl+C / Detener con Ctrl+C.

REGENERATION AND VERIFICATION (requires the original local workspace)
These commands run from the Peru Observatory project root. They require the
immutable C01 delivery and Python dependencies recorded in Evidence/environment.json.
The portable Site itself has no build dependencies.
python -B Outputs/Contract_02/Evidence/Code/build.py
python -B Outputs/Contract_02/Evidence/Code/validate_data.py
python -B Outputs/Contract_02/Evidence/Code/validate_browser.py
python -B Outputs/Contract_02/Evidence/Code/package.py
python -B Outputs/Contract_01/verify_contract_freeze.py

Rebuild independently / Reconstrucción independiente:
python -B Outputs/Contract_02/Evidence/Code/build.py --output Outputs/Contract_02/Evidence/Rebuild/Site

Reports and checks / Informes y pruebas:
Outputs/Contract_02/90_EXECUTION_REPORT.md
Outputs/Contract_02/91_VALIDATION_REPORT.md
Outputs/Contract_02/Evidence/*_validation.json
Outputs/Contract_02/Deliverables/DELIVERY_MANIFEST_SHA256.json
The delivery manifest lists SHA256 for each Site file and the portable ZIP.
Acceptance is reserved to the human supervisor; local delivery is not publication.

REVISION DE DISTRIBUCION / LAYOUT REVISION — 2026-12-01
ES: Se adopta la composición de Bolivia: mapa a la izquierda; ficha y serie
arriba a la derecha; Top10 y Bottom10 completos debajo. Controles y rankings
caben simultáneamente en escritorio1440x900 y1366x768. Buscar/Tabla, Descargas
 y Método abren ventanas dentro del visor. Escape o Cerrar vuelve al mapa;
seleccionar una fila también cierra la tabla y actualiza la ficha. En móvil
se conserva la lectura vertical y los objetivos táctiles de44px.
EN: Bolivia-style composition: map on the left; detail and series at upper
right; complete Top10 and Bottom10 below. Controls and rankings fit together
at1440x900 and1366x768. Search/Table, Downloads and Methods open in-view dialogs.
Escape or Close returns to the map; choosing a table row closes that dialog
and updates the linked views. Mobile retains vertical flow and44px targets.
Latest layout/interaction regression:
python -B Outputs/Contract_02/Evidence/Code/validate_layout_revision.py

REVISIÓN03 / REVISION03 — INTERFAZ CLARA / LIGHT INTERFACE
Fondos claros, paneles blancos y acentos carmín en la interfaz. Paleta original
del mapa y16JPGv6 restaurados; datos y escala intactos. Textos ES/EN reservan
igual altura para que el mapa conserve tamaño, encuadre y zoom. Bottom10 sigue
sin barras subpíxel. Light interface with white panels and carmine controls;
original map palette and C01v6 JPGs restored. Bilingual notes reserve equal
height, preserving map size and zoom. Bottom10 has no subpixel bars.
Prueba actual / Current test: validate_light_revision.py.

REVISIÓN04 / REVISION04
El recuadro cuadrado sigue la selección desde mapa, ranking y tabla.
Discusión y Fuentes están disponibles en la navegación, en ES/EN.
Bibliografía: downloads/references.bib; catálogo: downloads/references_catalog.json.
Square selection works from map, ranking and table. Discussion and Sources
are available from navigation in ES/EN, with a local source catalog and BibTeX.
Institutional links require a deliberate click; no automatic web requests.
