# 09 — Female Household Care Proxy (`labor_female_inactive_nonstud_14plus`) Methodology & 2025 Status

**Contract:** `Contract_06` — Peru CPV2025 REDATAM Acquisition, Harmonization and Census Panel Completion  
**Canonical Indicator ID:** `labor_female_inactive_nonstud_14plus` (`c22_alias`: `female_inactive_nonstudent_14plus`, Module `P11`)  
**2025 Extraction Status:** **`BLOCKED`** *(economic activity / labor force questions `S5_P17–S5_P24` were collected on the CPV2025 questionnaire but are absent from INEI's published `CPV2025DI` REDATAM database as of 2026-12-02)*

---

## 1. Frozen Historical Definition (`HC01 — PASS`)

Verified directly from frozen `Outputs/Contract_03/Deliverables/Catalogs/conceptual_dictionary.csv` and `Outputs/Contract_05/Deliverables/Catalogs/indicator_catalog_c05.csv`:

- **Canonical ID:** `labor_female_inactive_nonstud_14plus` (`gender_applicability`: `female_only`, `valid_modes`: `count,pct`, `default_mode`: `pct`, `unit`: `persons`).
- **Numerator:** Resident persons aged **`14+`** simultaneously satisfying three person-level conditions:
  1. **Female** (`sex == 2`)
  2. **Economically inactive** (outside PEA — neither employed nor actively seeking work)
  3. **Not attending an educational institution**
  - Historical rules:
    - **1993:** `P02_SEXO = 2 & P13A in {0, 6, 8, 9}`
    - **2007:** `P02 = 2 & inactive & P15 != 3`
    - **2017:** `c5_p2 = 2 & inactive & c5_p14 != 1`
- **Denominator:** **`pop_14plus`** (total population aged `14+`, preserving exact intercensal comparability across `1993–2007–2017–2025`; `female_14plus` is preserved only as a supporting diagnostic).
- **Non-negotiable construction rule:** Numerator MUST be extracted via **joint person-level simultaneous conditions**. Marginal-frequency multiplication, independence assumptions, synthetic microdata, or imputations are **strictly prohibited**.

---

## 2. Audit of CPV2025 Questionnaire vs. Published `CPV2025DI` Database (`HC02 — PASS`, `HC03 — BLOCKED`)

### 2.1 Variables Present in `CPV2025DI` (Verified & Extracted)
| Component | CPV2025DI Variable | Status in `CPV2025DI` | 2025 National Total (Verified) |
|---|---|---|---|
| **Sex (Female)** | `POBLACION.S5_P2 = 2` | **PUBLISHED** | `16,585,473` (exact `0` diff vs C05) |
| **Age 14+ (`pop_14plus`)** | `POBLACION.S5_P3 >= 14` | **PUBLISHED** | `25,835,532` (exact `0` diff vs C05) |
| **Female 14+ (diagnostic)** | `S5_P2 = 2 AND S5_P3 >= 14` | **PUBLISHED** | `13,221,294` |
| **Educational attendance (Not attending)** | `POBLACION.S5_P11 = 2` | **PUBLISHED** | `10,945,137` female 14+ non-students (`82.78%` of female 14+, diagnostic ONLY) |
| **Economic Activity / Inactivity (PEA vs. PEI)** | **`S5_P17–S5_P19`** | **ABSENT FROM `CPV2025DI`** | **BLOCKED — NOT PUBLISHED YET BY INEI** |

### 2.2 Primary Documentary Proof of Omission
1. **Official Binary Dictionary (`02_REDATAM_Dictionary/PERU2025.dic`, `421,843 bytes`, SHA-256 `4c88d17f9cc3d99a...`)** and **`DICALL.html` (236 rows)**: `POBLACION` variables jump directly from `S5_P16_54` (mother tongue) to `S5_P25_H` (fertility). Questions `S5_P17` through `S5_P24` do **not exist** in `CPV2025DI`.
2. **Official INEI Censos 2025 Interactive Portal API** (`censos2025.inei.gob.pe/api/v1/catalogo/arbol-tematico/pagina/947`): Section `973` (*Población en edad de trabajar*) contains only age `14+` by sex (`974/1094`) and age groups (`1097`), with zero PEA/employment/inactivity tables.
3. **Official CPV2025 Questionnaire (`05_Raw_2025/official_docs/Cedula_Censal_CPV2025.pdf`, Page 6)**: Confirms that INEI **did collect** labor force questions `S5_P17–S5_P24` in the field (including `P17` worked last week, `P18` secondary/occasional work, `P19` activity in last 4 weeks, `P20` CIUO occupation, `P21` CIIU economic activity, `P22` occupational category, `P23` workplace size, `P24` workplace location), and has not yet published them in the current `CPV2025DI` REDATAM release.

---

## 3. Complementary Direct Unpaid Care Category in CPV2025 (`HC07 — PASS [Questionnaire Audited] / BLOCKED [Data Pending]`)

Inspection of Page 6 of `Cedula_Censal_CPV2025.pdf` (verbatim extract archived at `05_Raw_2025/official_docs/cedula_pp6_7_labor_extract.txt`) reveals an important methodological advance in CPV2025:

- Question `17` explicitly excludes unpaid domestic work from paid employment: *«(No considere los quehaceres del hogar)»*.
- Question **`19`** (*«EN LAS ÚLTIMAS 4 SEMANAS ESTUVO:»*, single-select for non-workers) includes an **explicit direct household-care category**:
  1. *¿Buscando trabajo activamente y disponible para trabajar?* (Unemployed / PEA)
  2. *¿Viviendo de su jubilación y no trabajó?* (Inactive — retired)
  3. *¿Viviendo de sus rentas o alquileres y no trabajó?* (Inactive — rentier)
  4. *¿Estudiando y no trabajó?* (Inactive — student)
  5. ***¿Al cuidado de su hogar y no trabajó?*** (**Direct unpaid household care category!**)
  6. *¿Otra situación? (Especifique)* (Inactive — other)

Thus, once INEI publishes `S5_P17–S5_P24` in `CPV2025DI`, the Observatory can extract **both**:
1. The **canonical historical proxy** (`labor_female_inactive_nonstud_14plus`: `S5_P2 = 2 AND S5_P3 >= 14 AND S5_P19 IN {2..6} AND S5_P11 = 2`, divided by `pop_14plus`), preserving 1993–2025 comparability; AND
2. A **complementary direct unpaid care indicator** (`S5_P2 = 2 AND S5_P3 >= 14 AND S5_P19 = 5`, *«Al cuidado de su hogar y no trabajó»*) as a validation benchmark without replacing the historical series.

---

## 4. Conceptual Limitation

As mandated by `Contract_06.txt` §2.6, **inactive non-student women aged 14+ (`labor_female_inactive_nonstud_14plus`) is a statistical proxy and NOT a direct measurement of unpaid care work**:
- It includes retired women, rentiers, women with severe disabilities unable to work, and non-student inactive women not performing care tasks.
- Conversely, it excludes employed women and female students who also perform substantial unpaid domestic and care work (double shift).
- In `08_Household_Care_Proxy_2025.parquet`, the numerator and `pct_value` are explicitly stored as **`NaN`** (`status = BLOCKED_S5_P17_P24_ABSENT_IN_CPV2025DI`), while the validated `pop_14plus` denominator (`25,835,532`, harmonized across all 4 architectures) and supporting diagnostics (`female_14plus`, `female_14plus_nonstud`) are archived separately so no user can mistake a diagnostic for the blocked proxy.

---

## 5. Ready-to-Run `PROGRED` SPC Query (Upon Future INEI Publication of `S5_P17–S5_P24`)

Once INEI releases `S5_P17–S5_P24` in `CPV2025DI`, the following single 15-second `PROGRED` query retrieves **both** the exact joint proxy and the direct household-care category across all `1,893` districts:

```redatam
RUNDEF Job
  UNIVERSE POBLACION.S5_P3 >= 14
DEFINE POBLACION.HC_PROXY
  AS (POBLACION.S5_P2 = 2 AND POBLACION.S5_P19 >= 2 AND POBLACION.S5_P19 <= 6 AND POBLACION.S5_P11 = 2)
  RANGE 0 - 1
DEFINE POBLACION.HC_DIRECT_CARE
  AS (POBLACION.S5_P2 = 2 AND POBLACION.S5_P19 = 5)
  RANGE 0 - 1
TABLE T1
  AS AREALIST OF DISTRITO,
     POBLACION.HC_PROXY,
     POBLACION.HC_DIRECT_CARE
```
