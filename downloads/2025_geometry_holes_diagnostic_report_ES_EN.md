# Auditoría Diagnóstica de Polígonos Vacíos (NA) en la Geometría 2025 / Diagnostic Audit of Empty (NA) Polygons on the 2025 Geometry

**Contrato / Contract:** `Contract_04` — Misión 1 (Solo lectura, sin resolución ni imputación / Read-only, no resolution or imputation)  
**Fecha / Date:** 2026-12-02  
**Arquitectura auditada / Audited architecture:** `map_2025` (1,892 distritos / districts)  
**Fuentes congeladas verificadas / Frozen baselines verified:** `Outputs/Contract_01/` (2,513 archivos) y `Outputs/Contract_03/` (321 archivos) — **0 modificaciones**.

---

## 1. Resumen Ejecutivo (ES)

En el Contrato 01 se asignó el **100.0% de la población censal disponible** en los 16 cruces censo × mapa (`1993: 22,010,688`; `2007: 27,412,157`; `2017: 29,381,884`; `2025: 32,706,028`) conservando unidades enteras e indivisibles (sin reparto fraccional por área ni imputación de distritos no empadronados).

Sin embargo, asignar el 100% de los registros de origen **no garantiza que todos los 1,892 polígonos de la arquitectura 2025 reciban registros en censos anteriores**. Exactamente:
- **Censo 1993 sobre mapa 2025:** **0** polígonos vacíos (`NA`). (Los microdatos de 1993 incluyeron claves de centros poblados que permitieron poblar los 1,892 polígonos mediante el método `Indivisible1993`.)
- **Censo 2007 sobre mapa 2025:** **5** polígonos vacíos (`NA`), que en el Censo 2025 concentran **375,595 habitantes (1.1484% del total nacional 2025)**:
  - **1 distrito preexistente no empadronado (`CENSUS_NON_COLLECTION_2007`):** **Carmen Alto (`050104`, Huamanga, Ayacucho)**, ausente en los microdatos oficiales del CPV 2007 por no levantamiento censal.
  - **4 distritos creados después de 2007 (`POST_2007_SPLIT_NO_CCPP_2007_INSIDE`):** polígonos escindidos después de 2007 dentro de los cuales no cayó ningún punto de centro poblado (CCPP) de 2007 en la superposición espacial de C01; toda la población del distrito matriz quedó en el polígono matriz sin reparto fraccional.
- **Censo 2017 sobre mapa 2025:** **18** polígonos vacíos (`NA`), que en el Censo 2025 concentran **160,299 habitantes (0.4901% del total nacional 2025)**:
  - **18/18 distritos creados después de 2017 (`POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB`):** `map_2017` tiene **1,874 distritos** y `map_2025` tiene **1,892 distritos** (`1,892 - 1,874 = 18`). Como el archivo personal oficial `CPV2017_POB.sav` no contiene la clave individual `COD_CCPP` (solo `ubigeo` distrital), cada distrito nativo de 2017 se asignó de forma indivisible a un único distrito ganador en 2025 (regla de pluralidad/solapamiento sin reparto por área). Por ello, los 18 distritos escindidos después de 2017 aparecen como `NA` estructural en la onda 2017 sobre el mapa 2025.
- **Censo 2025 sobre mapa 2025:** **0** polígonos vacíos (`NA`). (Los 1,893 distritos de REDATAM 2025 se asignan íntegramente a los 1,892 polígonos — Sangani se integra en Perené según la cartografía oficial de 1,892 polígonos.)

---

## 2. Executive Summary (EN)

Contract 01 assigned **100.0% of available census population** across all 16 census-by-map crossings (`1993: 22,010,688`; `2007: 27,412,157`; `2017: 29,381,884`; `2025: 32,706,028`) using indivisible integer person/district units (no fractional area weights and no imputation of unenumerated districts).

However, 100% assignment of *source records* does not imply that every *destination polygon* on the 2025 map (1,892 districts) receives observations from earlier waves:
- **1993 census on `map_2025`:** **0** empty (`NA`) polygons.
- **2007 census on `map_2025`:** **5** empty (`NA`) polygons, accounting for **375,595 residents in 2025 (1.1484% of national 2025 population)**:
  - **1 pre-existing unenumerated district:** Carmen Alto (`050104`, Ayacucho), omitted from the 2007 CPV microdata due to local non-collection.
  - **4 post-2007 newly carved districts:** zero 2007 CCPP points fell inside these newly carved polygons during C01's point-in-polygon overlay, so 100% of the parent district's 2007 residents remained in the parent polygon.
- **2017 census on `map_2025`:** **18** empty (`NA`) polygons, accounting for **160,299 residents in 2025 (0.4901% of national 2025 population)**:
  - **All 18 are post-2017 districts** (`1,892 - 1,874 = 18`). Because `CPV2017_POB.sav` lacks individual `COD_CCPP` identifiers (district-level `ubigeo` only), each 2017 parent district was routed indivisibly to one winning 2025 polygon without fractional area splitting, leaving all 18 post-2017 daughter polygons as structural `NA`.
- **2025 census on `map_2025`:** **0** empty (`NA`) polygons.

---

## 3. Enumeración Exhaustiva — Censo 2007 sobre Geometría 2025 (5 polígonos NA)

| UBIGEO 2025 | Distrito | Provincia | Departamento | Existió en mapa del censo | Distrito origen (C01) | Solapamiento espacial (%) | Pob. 1993 | Pob. 2007 | Pob. 2017 | Pob. 2025 | Causa raíz |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---|
| `050104` | CARMEN ALTO | HUAMANGA | AYACUCHO | Sí | `050104` CARMEN ALTO | 68.10% | 8,914 | NA | 28,307 | 33,190 | `CENSUS_NON_COLLECTION_2007` |
| `070107` | MI PERU | CALLAO | CALLAO | No | `070106` VENTANILLA | 99.42% | 17,577 | NA | 45,297 | 51,278 | `POST_2007_SPLIT_NO_CCPP_2007_INSIDE` |
| `130112` | ALTO TRUJILLO | TRUJILLO | LA LIBERTAD | No | `130102` EL PORVENIR | 94.48% | 243 | NA | NA | 82,390 | `POST_2007_SPLIT_NO_CCPP_2007_INSIDE` |
| `160405` | SANTA ROSA DE LORETO | MARISCAL RAMON CASTILLA | LORETO | No | `160403` YAVARI | 99.73% | 73 | NA | NA | 4,326 | `POST_2007_SPLIT_NO_CCPP_2007_INSIDE` |
| `200115` | VEINTISEIS DE OCTUBRE | PIURA | PIURA | No | `200805` VICE | 98.53% | 50,407 | NA | 165,779 | 204,411 | `POST_2007_SPLIT_NO_CCPP_2007_INSIDE` |

---

## 4. Enumeración Exhaustiva — Censo 2017 sobre Geometría 2025 (18 polígonos NA)

| UBIGEO 2025 | Distrito | Provincia | Departamento | Existió en mapa del censo | Distrito origen (C01) | Solapamiento espacial (%) | Pob. 1993 | Pob. 2007 | Pob. 2017 | Pob. 2025 | Causa raíz |
|---|---|---|---|---|---|---:|---:|---:|---:|---:|---|
| `030612` | AHUAYRO | CHINCHEROS | APURIMAC | No | `030604` HUACCANA | 97.95% | 702 | 1,181 | NA | 1,467 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `050413` | PUTIS | HUANTA | AYACUCHO | No | `050406` SANTILLANA | 99.92% | 16 | 282 | NA | 304 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `050512` | UNION PROGRESO | LA MAR | AYACUCHO | No | `050502` ANCO | 100.00% | 975 | 2,617 | NA | 2,544 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `050513` | RIO MAGDALENA | LA MAR | AYACUCHO | No | `050509` SAMUGARI | 100.00% | 2,015 | 1,362 | NA | 2,026 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `050514` | NINABAMBA | LA MAR | AYACUCHO | No | `050501` SAN MIGUEL | 100.00% | 1,614 | 1,777 | NA | 2,149 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `050515` | PATIBAMBA | LA MAR | AYACUCHO | No | `050501` SAN MIGUEL | 100.00% | 1,851 | 1,593 | NA | 2,251 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `080915` | KUMPIRUSHIATO | LA CONVENCION | CUSCO | No | `080902` ECHARATE | 100.00% | 4,211 | 6,455 | NA | 6,093 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `080916` | CIELO PUNCO | LA CONVENCION | CUSCO | No | `080907` KIMBIRI | 99.98% | 956 | 1,836 | NA | 2,319 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `080917` | MANITEA | LA CONVENCION | CUSCO | No | `080907` KIMBIRI | 100.00% | 3,184 | 3,542 | NA | 3,668 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `080918` | UNION ASHANINKA | LA CONVENCION | CUSCO | No | `080910` PICHARI | 100.00% | 1,169 | 2,735 | NA | 7,224 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `090724` | LAMBRAS | TAYACAJA | HUANCAVELICA | No | `090707` HUACHOCOLPA | 55.24% | 1,021 | 1,426 | NA | 1,667 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `090725` | COCHABAMBA | TAYACAJA | HUANCAVELICA | No | `090718` TINTAY PUNCU | 99.58% | 696 | 1,958 | NA | 1,000 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `130112` | ALTO TRUJILLO | TRUJILLO | LA LIBERTAD | No | `130102` EL PORVENIR | 94.48% | 243 | NA | NA | 82,390 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `160405` | SANTA ROSA DE LORETO | MARISCAL RAMON CASTILLA | LORETO | No | `160403` YAVARI | 99.73% | 73 | NA | NA | 4,326 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `180107` | SAN ANTONIO | MARISCAL NIETO | MOQUEGUA | No | `180101` MOQUEGUA | 99.98% | 808 | 16,659 | NA | 26,114 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `221006` | SANTA LUCIA | TOCACHE | SAN MARTIN | No | `221005` UCHIZA | 60.48% | 2,602 | 6,461 | NA | 6,005 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `250306` | HUIPOCA | PADRE ABAD | UCAYALI | No | `250301` PADRE ABAD | 99.15% | 2,386 | 4,117 | NA | 4,067 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |
| `250307` | BOQUERON | PADRE ABAD | UCAYALI | No | `250301` PADRE ABAD | 100.00% | 2,922 | 2,647 | NA | 4,685 | `POST_2017_SPLIT_NO_COD_CCPP_IN_CPV2017_POB` |

---

## 5. Nota Metodológica y Límite de Alcance / Methodological Boundary

Esta auditoría es **estrictamente diagnóstica (solo lectura)**. No resuelve, imputa, rellena ni altera ningún polígono, diccionario o conteo poblacional de los Contratos 01–03. Cualquier eventual método de imputación o reparto espacial para estos 5 (2007) y 18 (2017) polígonos requeriría una decisión metodológica explícita del supervisor en un contrato posterior separado.
