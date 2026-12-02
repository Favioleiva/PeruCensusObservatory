'use strict';
(() => {
const D=window.PERU_DATA,G=window.PERU_GEOMETRY,C=window.PERU_CATALOG,Y=D.years,$=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const IND_MAP=new Map(C.indicators.map(i=>[i.id,i]));
const SEXES=['total','male','female'];
const copy={
es:{skip:'Ir al explorador',observatory:'Observatorio censal y de género',explore:'Explorar',downloads:'Descargas',method:'Método y fuentes',heroEyebrow:'PERÚ / TERRITORIO, CENSOS Y GÉNERO',heroTitle:'Cuatro censos.',compactTitle:'Un mismo mapa.',compactIntro:'Elige indicador, sexo, censo y geometría. Compara mapas, evolución y rankings en una sola vista.',openTable:'Buscar / Tabla',closeDialog:'Cerrar',population:'Población asignada',geometry:'Geometría distrital',census:'Año del censo',districts:'distritos en el mapa',jpg:'Descargar JPG',jpgPop:'Mapa de población · JPG',focus:'Enfocar',reset:'Restaurar',clear:'Limpiar',people:'Habitantes',maximum:'Máximo',minimum:'Mínimo',panelMean:'Media del panel',naKey:'Sin dato ≠ cero',mapCaption:'Escala fija para los cuatro censos de este mapa. La media aritmética del panel ocupa el centro amarillo; el logaritmo solo define el color. Cian: selección.',mapCaptionPct:'Escala lineal empírica por tramos fija para los censos de este mapa (mínimo–media del panel–máximo). Cian: selección.',mapCaptionRatio:'Escala lineal empírica por tramos fija para los censos de este mapa (mínimo–media del panel–máximo). Cian: selección.',mapCaptionCount:'Escala log1p por tramos fija para este indicador, sexo y mapa (mínimo–media del panel–máximo). Cian: selección.',available:'Con dato',missing:'Sin dato',annualMean:'Media distrital',median:'Mediana distrital',assigned:'100% asignado',assignmentNote:'de la población de fuentes disponibles. No mide precisión geográfica ni cobertura censal completa.',evolution:'Evolución en esta geometría',seriesNote:'Los intervalos corresponden a los años transcurridos. Los faltantes interrumpen la línea.',rankNote:'Empates: código ascendente. Sin datos excluidos.',top:'Mayor población · Top 10',bottom:'Menor población · Bottom 10',topVal:'Mayor valor · Top 10',bottomVal:'Menor valor · Bottom 10',allDistricts:'TODOS LOS DISTRITOS',table:'Explorar los datos',filteredCsv:'CSV filtrado · 4 censos',search:'Buscar por nombre, código, provincia o departamento',sort:'Ordenar por',code:'Código',district:'Distrito',province:'Provincia',department:'Departamento',previous:'Anterior',next:'Siguiente',downloadEyebrow:'DATOS PARA TU INVESTIGACIÓN',downloadsNote:'Archivos completos de la geometría elegida. Los códigos deben importarse como texto de seis dígitos.',longCsv:'CSV largo población · 4 censos',wideCsv:'CSV ancho población · 4 censos',gpkg:'Geometría original · GPKG',geojson:'Geometría completa · GeoJSON (4326)',consolidated:'Panel consolidado',provinceCsv:'Población provincial · CSV',departmentCsv:'Población departamental · CSV',jpgZip:'16 mapas JPG · ZIP',documentation:'Documentación',catalog:'Catálogo geográfico',metadata:'Metadatos',coverageMatrix:'Matriz de asignación',guide:'Guía de uso',credits:'Créditos y licencias',methodEyebrow:'LEER LOS DATOS CON CONTEXTO',sourcesTitle:'Qué estamos contando',sourcesText:'1993, 2007 y 2017: registros personales armonizados sin expansión desagregados por sexo. 2025: tabulados Redatam auditados por sexo (edad, alfabetismo 15+, logro educativo 15+, lengua materna y etnicidad). Población total: 22 010 688, 27 412 157, 29 381 884 y 32 706 028.',missingText:'Sin dato no significa cero. Carmen Alto (050104) conserva el faltante de 2007. Los indicadores no levantados en un censo o sin desagregación por sexo muestran NA estructural sin cambiar año ni geometría.',boundariesTitle:'Un mapa, cuatro observaciones',boundariesText:'El censo identifica cuándo se observó el indicador. La geometría identifica los límites sobre los que se presenta. Cambiar de mapa reinicia la selección.',inferenceText:'Se conservan las asignaciones aceptadas del Contrato 1 (PERSON_DICTIONARIES_CURRENT.json y crosswalk 2025). Las tasas por sexo se recalculan desde numeradores y denominadores aditivos de cada sexo, nunca promediando tasas distritales.',vintageTitle:'Versiones geográficas y límites conocidos',santaRosa:'Auditoría futura documentada: el enlace Santa Rosa 2025 al mapa 1993 apunta a Ramón Castilla (160401), mientras una referencia administrativa apunta a Yavarí (160403). Este visor conserva la asignación aceptada.',licenseNote:'La referencia 2007 conserva un aviso SIGMINAM de uso interno. Entrega local; las fuentes mantienen sus restricciones.',calculationTitle:'Cálculos, colores y archivos',calculationText:'Población total conserva escala log10 v6; población por sexo usa log10 empírico por tramos; nuevos conteos usan log1p por tramos; porcentajes y razones usan dominio empírico lineal por tramos (mín–media del panel–máx) fijo entre censos por indicador, mapa y sexo.',csvNote:'CSV: códigos de seis dígitos entre comillas, estrato de sexo, componentes aditivos (numerador/denominador), unidad, censo y mapa.',screenNote:'Pantalla: simplificación topológica de 25 m preservada de C02.',baselineNote:'Fuente: entregas aceptadas C01/C02/C03 y Observatorio de Género C04 (2026).',footer:'Observatorio censal y de género del Perú. Edición local · 2026',map:'Mapa',censusShort:'Censo',national:'TOTAL NACIONAL DISPONIBLE',selected:'DISTRITO SELECCIONADO',sourcePeople:'Registros personales armonizados (sin expansión)',sourceTables:'Tabulados Redatam · No microdatos',rank:'Posición',of:'de',universe:'Estadísticas sobre distritos con dato; NA excluidos.',nationalNote:'Fuente censal disponible',total:'Total nacional',natRate:'Referencia nacional (N/D)',reference:'Media distrital anual',results:'resultados',page:'Página',selectedHidden:'La selección sigue activa aunque la búsqueda o página oculte su fila.',noSelection:'Sin distrito seleccionado.',selectedLabel:'Seleccionado',invalid:'La URL contiene parámetros no válidos. Se aplicaron valores válidos por defecto.',noResults:'No hay distritos que coincidan.',zoomIn:'Acercar mapa',zoomOut:'Alejar mapa',reverse:'Invertir orden',sortAsc:'Ascendente',sortDesc:'Descendente',chartLabel:'Serie temporal y referencia',nationalMeta:'Cuatro censos sobre una misma geometría',searchHint:'Ej.: Ayacucho, 050104, Junín',groupLabel:'Grupo',moduleLabel:'Tema',indicatorLabel:'Indicador',measureLabel:'Medida',sexLabel:'Sexo',groupAll:'Todos',groupCore:'Núcleo Bolivia–Perú',groupExt:'Extensión Perú',modeCount:'Conteo',modePct:'%',modeRatio:'Razón',sexTotal:'Total',sexMale:'Hombres',sexFemale:'Mujeres',noDataWave:'Indicador sin dato para este censo/sexo (ausencia estructural).',constScale:'Valor constante',noObs:'Sin datos',activeIndCsv:'Indicador activo · CSV',panelJpg:'Panel JPG',panelJpgFull:'Descargar panel de mapas · JPG',tipFemaleOnly:'Indicador exclusivo de población femenina (NA estructural para hombres).',tipSexComp:'Indicador de composición por sexo (solo Total). Usa Población total + Hombres/Mujeres.'},
en:{skip:'Skip to explorer',observatory:'Census & gender observatory',explore:'Explore',downloads:'Downloads',method:'Methods & sources',heroEyebrow:'PERU / TERRITORY, CENSUSES & GENDER',heroTitle:'Four censuses.',compactTitle:'One common map.',compactIntro:'Choose indicator, sex, census and boundaries. Compare maps, trends and rankings in one view.',openTable:'Search / Table',closeDialog:'Close',population:'Assigned population',geometry:'District boundaries',census:'Census year',districts:'districts on the map',jpg:'Download JPG',jpgPop:'Population map · JPG',focus:'Focus',reset:'Reset',clear:'Clear',people:'Residents',maximum:'Maximum',minimum:'Minimum',panelMean:'Panel mean',naKey:'No data ≠ zero',mapCaption:'Fixed scale across all four censuses on this map. The arithmetic panel mean is the yellow midpoint; logarithms affect color only. Cyan: selection.',mapCaptionPct:'Fixed empirical piecewise linear scale across censuses on this map (min–panel mean–max). Cyan: selection.',mapCaptionRatio:'Fixed empirical piecewise linear scale across censuses on this map (min–panel mean–max). Cyan: selection.',mapCaptionCount:'Fixed piecewise log1p scale for this indicator, sex and map (min–panel mean–max). Cyan: selection.',available:'With data',missing:'No data',annualMean:'District mean',median:'District median',assigned:'100% assigned',assignmentNote:'of population in available sources. This does not measure geographic accuracy or complete census coverage.',evolution:'Change within these boundaries',seriesNote:'Spacing reflects elapsed years. Missing observations interrupt the line.',rankNote:'Ties: ascending district code. Missing data excluded.',top:'Largest population · Top 10',bottom:'Smallest population · Bottom 10',topVal:'Highest values · Top 10',bottomVal:'Lowest values · Bottom 10',allDistricts:'ALL DISTRICTS',table:'Explore the data',filteredCsv:'Filtered CSV · 4 censuses',search:'Search name, code, province or department',sort:'Sort by',code:'Code',district:'District',province:'Province',department:'Department',previous:'Previous',next:'Next',downloadEyebrow:'DATA FOR YOUR RESEARCH',downloadsNote:'Complete files for the chosen boundaries. Import district codes as six-character text.',longCsv:'Population long CSV · 4 censuses',wideCsv:'Population wide CSV · 4 censuses',gpkg:'Original geometry · GPKG',geojson:'Full geometry · GeoJSON (4326)',consolidated:'Consolidated panel',provinceCsv:'Province population · CSV',departmentCsv:'Department population · CSV',jpgZip:'16 JPG maps · ZIP',documentation:'Documentation',catalog:'Geographic catalog',metadata:'Metadata',coverageMatrix:'Assignment matrix',guide:'User guide',credits:'Credits & licenses',methodEyebrow:'READING DATA IN CONTEXT',sourcesTitle:'What we are counting',sourcesText:'1993, 2007 and 2017: unweighted harmonized person records disaggregated by sex. 2025: audited sex-disaggregated Redatam tabulations (age, 15+ literacy, 15+ educational attainment, mother tongue, and ethnicity). Total population: 22,010,688, 27,412,157, 29,381,884 and 32,706,028.',missingText:'No data does not mean zero. Carmen Alto (050104) retains its missing 2007 observation. Indicators not asked in a census or lacking sex splits show structural NA without changing year or map.',boundariesTitle:'One map, four observations',boundariesText:'The census year identifies when the indicator was observed. The map identifies the boundaries used to display it. Changing the map resets selection.',inferenceText:'Accepted Contract 1 assignments are preserved (PERSON_DICTIONARIES_CURRENT.json and 2025 crosswalk). Sex-specific rates are computed from summed sex-specific numerators and denominators, never by averaging district rates.',vintageTitle:'Geographic versions and known limitations',santaRosa:'Documented future audit: the Santa Rosa 2025 assignment to the 1993 map points to Ramón Castilla (160401), while an administrative reference points to Yavarí (160403). This viewer preserves the accepted assignment.',licenseNote:'The 2007 reference retains a SIGMINAM internal-use notice. Local delivery; source restrictions remain applicable.',calculationTitle:'Calculations, colors and files',calculationText:'Total population retains exact v6 log10 scaling; male/female population uses piecewise log10; other counts use piecewise log1p; percentages and ratios use empirical piecewise linear scaling (min–panel mean–max) fixed across waves per indicator, map and sex.',csvNote:'CSV exports include quoted six-digit codes, sex stratum, numerator/denominator components, unit, census and map.',screenNote:'Display: 25m topology-preserving simplification preserved from C02.',baselineNote:'Source: accepted C01/C02/C03 baselines and C04 Gender Observatory (2026).',footer:'Peru Census & Gender Observatory. Local edition · 2026',map:'Map',censusShort:'Census',national:'AVAILABLE NATIONAL TOTAL',selected:'SELECTED DISTRICT',sourcePeople:'Harmonized person records (unweighted)',sourceTables:'Redatam tabulations · Not microdata',rank:'Rank',of:'of',universe:'Statistics cover districts with data; NA excluded.',nationalNote:'Available census source',total:'National total',natRate:'National reference (N/D)',reference:'Annual district mean',results:'results',page:'Page',selectedHidden:'Selection remains active even when search or pagination hides its row.',noSelection:'No district selected.',selectedLabel:'Selected',invalid:'The URL contains invalid parameters. Valid defaults were applied.',noResults:'No matching districts.',zoomIn:'Zoom in',zoomOut:'Zoom out',reverse:'Reverse sort order',sortAsc:'Ascending',sortDesc:'Descending',chartLabel:'Time series and reference',nationalMeta:'Four censuses on a common geography',searchHint:'E.g. Ayacucho, 050104, Junín',groupLabel:'Group',moduleLabel:'Theme',indicatorLabel:'Indicator',measureLabel:'Measure',sexLabel:'Sex',groupAll:'All',groupCore:'Bolivia–Peru Core',groupExt:'Peru Extension',modeCount:'Count',modePct:'%',modeRatio:'Ratio',sexTotal:'Total',sexMale:'Men',sexFemale:'Women',noDataWave:'Indicator not available for this census/sex (structural absence).',constScale:'Constant value',noObs:'No data',activeIndCsv:'Active indicator · CSV',panelJpg:'Panel JPG',panelJpgFull:'Download multi-census panel · JPG',tipFemaleOnly:'Female-only indicator (structural NA for men).',tipSexComp:'Sex composition indicator (Total only). Use Total population + Men/Women.'}
};
const vintage={es:{1993:'1993 · 1 793 distritos. Referencia local Peru1793; la derivación original de límites históricos no fue certificada independientemente.',2007:'2007 · 1 834 distritos. La metadata dice INEI 2007, pero Bagua incluye fecha 25/04/2008. Aviso SIGMINAM de uso interno.',2017:'2017 · 1 874 distritos. Referencia local de 2017; el título QMD interno dice censoDistritos2007. Discrepancia conservada.',2025:'2025 · 1 892 distritos. Registro INEI 2025; los tabulados usan 1 893 unidades y documentación territorial del 15/07/2026.'},en:{1993:'1993 · 1,793 districts. Local Peru1793 reference; the original historical boundary derivation was not independently certified.',2007:'2007 · 1,834 districts. Metadata states INEI 2007, but Bagua includes April 25, 2008. SIGMINAM internal-use notice.',2017:'2017 · 1,874 districts. Local 2017 reference; the embedded QMD title states censoDistritos2007. Discrepancy preserved.',2025:'2025 · 1,892 districts. INEI 2025 registration; tabulations use 1,893 units with territorial documentation dated July 15, 2026.'}};

let state={map:1993,year:2025,lang:'es',district:null,group:'all',module:'M00',indicator:'pop_total',measure:'count',sex:'total',search:'',sort:'code',desc:false,page:0};
let invalid=false,view=null,ranked=[],filtered=[],paths=new Map(),drag=null,loadedChunks=new Set();
const t=k=>copy[state.lang][k]||k;
const sexLabel=(s=state.sex,lang=state.lang)=>s==='male'?copy[lang].sexMale:(s==='female'?copy[lang].sexFemale:copy[lang].sexTotal);
const fmt=(v,d=0)=>v==null?t('missing'):new Intl.NumberFormat(state.lang==='es'?'es-PE':'en-US',{maximumFractionDigits:d}).format(v);
const fmtVal=(v,m=state.measure)=>{if(v==null)return t('missing');if(m==='pct')return fmt(v,1)+'%';if(m==='ratio')return fmt(v,2);return fmt(v,0);};
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function sexAllowed(meta,s){
  if(s==='total')return true;
  if(meta.gclass==='sex_composition_total_only')return false;
  if(meta.gclass==='female_only')return s==='female';
  return (meta.years_by_sex?.[s]?.length||0)>0;
}

function loadChunk(modId,sex){
  if(state.indicator==='pop_total'&&sex==='total'&&modId==='M00'&&!window.PERU_THEMES?.['M00_total'])return Promise.resolve();
  const key=`${modId}_${sex}`;
  if(window.PERU_THEMES&&window.PERU_THEMES[key])return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=`assets/themes/mod_${key}.js`;
    s.onload=()=>{loadedChunks.add(key);resolve();};
    s.onerror=()=>reject(new Error('Failed to load chunk '+key));
    document.head.appendChild(s);
  });
}

function getActiveIndicatorData(){
  if(state.indicator==='pop_total'&&state.sex==='total'){
    const map=D.maps[state.map];
    return {
      isPop:true,
      getVal:(code,yi)=>map.districts[code]?.values[yi]??null,
      getComp:(code,yi)=>({n:map.districts[code]?.values[yi]??null,d:null}),
      getStats:yi=>{const s=map.stats[yi];return {avail:s.count,miss:s.missing,nat:s.total,mean:s.mean,med:s.median,ref:s.mean};},
      getScale:()=>{const s=D.scales[state.map];return {type:'log10_piecewise_c01_v6',min:s.minimum_population,mid:s.arithmetic_mean_population,max:s.maximum_population};}
    };
  }
  const meta=IND_MAP.get(state.indicator);
  const key=`${meta.module_id}_${state.sex}`;
  const mod=window.PERU_THEMES?.[key];
  const indData=mod?.indicators?.[state.indicator]?.maps?.[String(state.map)];
  const order=C.district_order[String(state.map)];
  const idxMap=new Map(order.map((c,i)=>[c,i]));
  const m=state.measure;
  const sc=C.scales[state.indicator]?.[String(state.map)]?.[state.sex]?.[m]||{type:'empty',min:null,mid:null,max:null};
  return {
    isPop:state.indicator==='pop_total',
    getComp:(code,yi)=>{
      if(!indData||!indData.n[yi])return {n:null,d:null};
      const i=idxMap.get(code);
      if(i===undefined)return {n:null,d:null};
      return {n:indData.n[yi][i],d:indData.d[yi]?indData.d[yi][i]:null};
    },
    getVal:(code,yi)=>{
      if(!indData||!indData.n[yi])return null;
      const i=idxMap.get(code);
      if(i===undefined)return null;
      const n=indData.n[yi][i];
      if(n==null)return null;
      if(m==='count')return n;
      const d=indData.d[yi]?indData.d[yi][i]:null;
      if(d==null||d<=0)return null;
      return m==='pct'?(100.0*n/d):(n/d);
    },
    getStats:yi=>{
      if(!indData)return {avail:0,miss:D.maps[state.map].count,nat:null,mean:null,med:null,ref:null};
      const s=indData.s[yi];
      if(m==='count')return {avail:s.avail,miss:s.miss,nat:s.nat_n,mean:s.mean_c,med:s.med_c,ref:s.mean_c};
      if(m==='pct')return {avail:s.avail,miss:s.miss,nat:s.nat_pct,mean:s.mean_p,med:s.med_p,ref:s.nat_pct};
      return {avail:s.avail,miss:s.miss,nat:s.nat_ratio,mean:s.mean_r,med:s.med_r,ref:s.nat_ratio};
    },
    getScale:()=>sc
  };
}

const palette=[[43,92,159],[116,173,209],[254,224,144],[244,109,67],[215,48,39]];
function rgbAt(tVal){const z=Math.min(4,Math.max(0,tVal*4)),i=Math.min(3,Math.floor(z)),f=z-i;return palette[i].map((v,j)=>Math.round(v+(palette[i+1][j]-v)*f));}
function colorPosition(v,sc){
  if(v==null||!sc||sc.type==='empty')return null;
  if(sc.type==='constant')return 0.5;
  const a=sc.min,m=sc.mid,b=sc.max;
  if(sc.type==='log10_piecewise_c01_v6'){
    return v<=m?.5*(Math.log10(v)-Math.log10(a))/(Math.log10(m)-Math.log10(a)):.5+.5*(Math.log10(v)-Math.log10(m))/(Math.log10(b)-Math.log10(m));
  }
  if(sc.type==='log1p_piecewise'){
    const la=Math.log1p(Math.max(0,a)),lm=Math.log1p(Math.max(0,m)),lb=Math.log1p(Math.max(0,b)),lv=Math.log1p(Math.max(0,v));
    if(lv<=lm)return lm===la?0.5:0.5*(lv-la)/(lm-la);
    return lb===lm?0.5:0.5+0.5*(lv-lm)/(lb-lm);
  }
  if(sc.type==='linear_piecewise_empirical'){
    if(v<=m)return m===a?0.5:Math.max(0,0.5*(v-a)/(m-a));
    return b===m?0.5:Math.min(1,0.5+0.5*(v-m)/(b-m));
  }
  return b===a?0.5:Math.min(1,Math.max(0,(v-a)/(b-a)));
}
function color(v,sc){if(v==null)return 'rgb(130,139,147)';const pos=colorPosition(v,sc);return pos==null?'rgb(130,139,147)':`rgb(${rgbAt(pos).join(',')})`;}

function readURL(){
  const p=new URL(location.href).searchParams;invalid=false;
  const get=(k,allowed,def)=>{const v=p.get(k);if(v!==null&&!allowed.includes(v)){invalid=true;return def;}return v??def;};
  const map=+get('map',Y.map(String),'1993'),year=+get('census',Y.map(String),'2025'),lang=get('lang',['es','en'],'es');
  let ind=p.get('ind')??'pop_total';
  if(!IND_MAP.has(ind)){invalid=true;ind='pop_total';}
  const meta=IND_MAP.get(ind);
  let measure=p.get('measure')??(ind==='pop_total'?'count':meta.default_mode);
  if(!meta.modes.includes(measure)){invalid=true;measure=meta.modes.includes('count')?'count':meta.modes[0];}
  let sex=get('sex',SEXES,'total');
  if(!sexAllowed(meta,sex)){invalid=true;sex='total';}
  let district=p.get('district');
  if(district!==null&&!Object.hasOwn(D.maps[map].districts,district)){invalid=true;district=null;}
  return {map,year,lang,district,indicator:ind,module:meta.module_id,group:'all',measure,sex};
}
function url(push){
  const u=new URL(location.href);
  const params={
    map:state.map,census:state.year,lang:state.lang,district:state.district,
    ind:state.indicator==='pop_total'?null:state.indicator,
    measure:state.indicator==='pop_total'?null:state.measure,
    sex:state.sex==='total'?null:state.sex
  };
  for(const [k,v] of Object.entries(params)){if(v===null)u.searchParams.delete(k);else u.searchParams.set(k,v);}
  history[push?'pushState':'replaceState'](null,'',u);
}
async function transition(changes,push=true){
  const oldMap=state.map;
  Object.assign(state,changes);
  const meta=IND_MAP.get(state.indicator);
  state.module=meta.module_id;
  if(!meta.modes.includes(state.measure))state.measure=meta.default_mode;
  if(!sexAllowed(meta,state.sex))state.sex='total';
  if(state.map!==oldMap){Object.assign(state,{district:null,search:'',sort:'code',desc:false,page:0});view=null;$('search').value='';}
  invalid=false;
  await loadChunk(meta.module_id,state.sex);
  url(push);
  render(state.map!==oldMap);
}

function resetView(){const g=G[state.map];view=[-g.width*.055,-55,g.width*1.11,1110];applyView();}
function updateSelectionBox(){
  const box=$('selectionBox'),path=state.district?paths.get(state.district):null;
  box.style.display=path?'':'none';box.dataset.code=path?state.district:'';if(!path)return;
  const b=path.getBBox(),scale=Math.max(.0001,$('map').getScreenCTM()?.a||1);
  const side=Math.max(28/scale,Math.max(b.width,b.height)+12/scale);
  const bounds={x:b.x+b.width/2-side/2,y:b.y+b.height/2-side/2,width:side,height:side};
  for(const rect of box.children)for(const [name,value] of Object.entries(bounds))rect.setAttribute(name,value);
}
function applyView(){$('map').setAttribute('viewBox',view.join(' '));updateSelectionBox();}
function zoom(f,center){const [x,y,w,h]=view;const cx=center?.x??x+w/2,cy=center?.y??y+h/2;const factor=Math.max(.012,Math.min(1.3,w*f/G[state.map].width))/(w/G[state.map].width);view=[cx-(cx-x)*factor,cy-(cy-y)*factor,w*factor,h*factor];applyView();}
function focus(){if(!state.district)return;const b=G[state.map].bounds[state.district],ratio=G[state.map].width/1000;let h=Math.max(b[3]*1.6,b[2]/ratio*1.6,12),w=h*ratio;view=[b[0]+b[2]/2-w/2,b[1]+b[3]/2-h/2,w,h];applyView();}
function choose(code){transition({district:code});}
function buildMap(){const layer=$('mapLayer');layer.replaceChildren();paths=new Map();const frag=document.createDocumentFragment();for(const [code,d] of Object.entries(G[state.map].paths)){const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.dataset.code=code;frag.append(p);paths.set(code,p);}layer.append(frag);resetView();}

function populateThemeControls(){
  const lang=state.lang;
  $('groupSelect').innerHTML=[['all',t('groupAll')],['core',t('groupCore')],['extension',t('groupExt')]].map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('');
  $('groupSelect').value=state.group;
  const gInds=C.indicators.filter(i=>state.group==='all'||i.group===state.group);
  const mods=[];const seen=new Set();
  for(const i of gInds){if(!seen.has(i.module_id)){seen.add(i.module_id);mods.push([i.module_id,lang==='es'?i.module_es:i.module_en]);}}
  if(!seen.has(state.module))state.module=mods[0][0];
  $('moduleSelect').innerHTML=mods.map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('');
  $('moduleSelect').value=state.module;
  const mInds=gInds.filter(i=>i.module_id===state.module);
  if(!mInds.some(i=>i.id===state.indicator))state.indicator=mInds[0].id;
  $('indicatorSelect').innerHTML=mInds.map(i=>`<option value="${i.id}">${esc(lang==='es'?i.label_es:i.label_en)}</option>`).join('');
  $('indicatorSelect').value=state.indicator;
  const meta=IND_MAP.get(state.indicator);
  $('measureButtons').innerHTML=[['count',t('modeCount')],['pct',t('modePct')],['ratio',t('modeRatio')]].map(([m,lbl])=>{
    const ok=meta.modes.includes(m);
    const disTitle=ok?'':(lang==='es'?`Modo ${lbl} no definido para este indicador`:`${lbl} mode not defined for this indicator`);
    return `<button data-measure="${m}" aria-pressed="${state.measure===m}" ${ok?'':'disabled'} title="${esc(disTitle)}">${esc(lbl)}</button>`;
  }).join('');
  $('sexButtons').innerHTML=[['total',t('sexTotal')],['male',t('sexMale')],['female',t('sexFemale')]].map(([s,lbl])=>{
    const ok=sexAllowed(meta,s);
    let disTitle='';
    if(!ok){
      disTitle=meta.gclass==='female_only'?t('tipFemaleOnly'):t('tipSexComp');
    }
    return `<button data-sex="${s}" aria-pressed="${state.sex===s}" ${ok?'':'disabled'} title="${esc(disTitle)}">${esc(lbl)}</button>`;
  }).join('');
  const yrsActive=meta.years_by_sex?.[state.sex]||meta.years;
  const grpTag=lang==='es'?meta.group_es:meta.group_en;
  $('indicatorBadge').textContent=`${sexLabel()} · ${yrsActive.join(' / ')}`;
  $('indicatorBadge').title=`${grpTag}${meta.notes?' · '+meta.notes:''}`;
}

function language(){
  for(const l of ['es','en'])if(window.PERU_CONTEXT?.[l])Object.assign(copy[l],window.PERU_CONTEXT[l]);
  document.documentElement.lang=state.lang;
  document.title=state.lang==='es'?'Perú · Observatorio censal y de género':'Peru · Census & gender observatory';
  document.querySelectorAll('[data-i]').forEach(e=>{if(copy[state.lang][e.dataset.i])e.textContent=t(e.dataset.i);});
  $('geometry').innerHTML=Y.map(y=>`<option value="${y}">${t('map')} ${y} · ${fmt(D.maps[y].count)} ${t('district').toLowerCase()}s</option>`).join('');
  $('geometry').value=state.map;
  $('years').innerHTML=Y.map(y=>`<button data-year="${y}" aria-pressed="${y===state.year}">${y}</button>`).join('');
  $('es').setAttribute('aria-pressed',state.lang==='es');
  $('en').setAttribute('aria-pressed',state.lang==='en');
  populateThemeControls();
  const meta=IND_MAP.get(state.indicator),indLbl=state.lang==='es'?meta.label_es:meta.label_en;
  $('sort').innerHTML=[['code',t('code')],['name',t('district')],...Y.map(y=>['v'+y,indLbl+' '+y])].map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('');
  $('sort').value=state.sort;
  $('search').placeholder=t('searchHint');
  $('zoomIn').ariaLabel=t('zoomIn');$('zoomOut').ariaLabel=t('zoomOut');
  $('direction').ariaLabel=t('reverse');$('direction').title=state.desc?t('sortDesc'):t('sortAsc');
  $('series').ariaLabel=t('chartLabel');
  document.querySelector('nav').ariaLabel=state.lang==='es'?'Navegación principal':'Main navigation';
}

function reserveBilingualSpace(){
  const idx=Y.indexOf(state.year),meta=IND_MAP.get(state.indicator),A=getActiveIndicatorData(),stats=A.getStats(idx);
  const yrsActive=meta.years_by_sex?.[state.sex]||meta.years,waveAvail=yrsActive.includes(state.year);
  const content=lang=>{
    const c=copy[lang],n=new Intl.NumberFormat(lang==='es'?'es-PE':'en-US').format(stats.avail);
    const indLbl=lang==='es'?meta.label_es:meta.label_en,sLbl=sexLabel(state.sex,lang);
    const cap=state.indicator==='pop_total'&&state.sex==='total'?c.mapCaption:(state.measure==='pct'?c.mapCaptionPct:(state.measure==='ratio'?c.mapCaptionRatio:c.mapCaptionCount));
    const src=waveAvail
      ?`${indLbl} (${sLbl}) · ${c.censusShort} ${state.year}: ${state.year===2025?c.sourceTables:c.sourcePeople}. ${c.map} ${state.map}.${meta.notes?' '+meta.notes:''}`
      :`${indLbl} (${sLbl}) · ${c.censusShort} ${state.year}: ${c.noDataWave} (${c.map} ${state.map}).`;
    return {
      '#sourceNote':src,
      '.map-caption':cap,
      '.coverage':`<b>${esc(c.assigned)}</b> <span>${esc(c.assignmentNote)}</span>`,
      '.map-vintage':vintage[lang][state.map],
      '#statUniverse':`${c.universe} n = ${n}.`
    };
  };
  const texts={es:content('es'),en:content('en')};
  for(const selector of Object.keys(texts.es)){
    const el=document.querySelector(selector);if(!el)continue;
    const clone=el.cloneNode(false),width=el.getBoundingClientRect().width;
    clone.removeAttribute('id');clone.removeAttribute('data-i');clone.setAttribute('aria-hidden','true');
    const cs=getComputedStyle(el);for(const prop of ['font','lineHeight','letterSpacing','padding','border','boxSizing'])clone.style[prop]=cs[prop];
    Object.assign(clone.style,{position:'fixed',left:'-10000px',top:'0',visibility:'hidden',width:width+'px',height:'auto',minHeight:'0',maxHeight:'none',margin:'0',flex:'none'});
    el.parentElement.append(clone);let max=0;
    for(const lang of ['es','en']){clone.lang=lang;if(selector==='.coverage')clone.innerHTML=texts[lang][selector];else clone.textContent=texts[lang][selector];max=Math.max(max,clone.getBoundingClientRect().height);}
    clone.remove();el.style.minHeight=Math.ceil(max)+'px';
  }
}

function render(newMap=false){
  const scroll=window.scrollY;
  language();
  const map=D.maps[state.map],idx=Y.indexOf(state.year),sel=state.district?map.districts[state.district]:null;
  const meta=IND_MAP.get(state.indicator),indLbl=state.lang==='es'?meta.label_es:meta.label_en,unitLbl=state.lang==='es'?meta.unit_es:meta.unit_en;
  const sLbl=sexLabel(),A=getActiveIndicatorData(),stats=A.getStats(idx),sc=A.getScale();
  if(newMap||!paths.size)buildMap();
  $('tooltip').hidden=true;
  for(const [code,p] of paths)p.setAttribute('fill',color(A.getVal(code,idx),sc));
  $('selectionOutline').setAttribute('d',state.district?G[state.map].paths[state.district]:'');
  ranked=Object.entries(map.districts).map(([c,r])=>[c,r,A.getVal(c,idx)]).filter(([, ,v])=>v!==null).sort((a,b)=>b[2]-a[2]||a[0].localeCompare(b[0]));

  $('unitCount').textContent=fmt(map.count);
  const yrsActive=meta.years_by_sex?.[state.sex]||meta.years,waveAvail=yrsActive.includes(state.year);
  $('sourceNote').textContent=waveAvail
    ?`${indLbl} (${sLbl}) · ${t('censusShort')} ${state.year}: ${state.year===2025?t('sourceTables'):t('sourcePeople')}. ${t('map')} ${state.map}.${meta.notes?' '+meta.notes:''}`
    :`${indLbl} (${sLbl}) · ${t('censusShort')} ${state.year}: ${t('noDataWave')} (${t('map')} ${state.map}).`;
  $('urlNotice').hidden=!invalid;$('urlNotice').textContent=t('invalid');
  $('mapTitle').textContent=`${indLbl} (${sLbl}) · ${state.year} · ${t('map')} ${state.map}`;
  $('mapVintage').textContent=vintage[state.lang][state.map];

  // Legend
  const uEl=document.querySelector('.legend-unit');
  if(state.measure==='pct')uEl.textContent='%';
  else if(state.measure==='ratio')uEl.textContent=unitLbl;
  else uEl.textContent=state.indicator==='pop_total'?t('people'):unitLbl;
  if(sc.type==='empty'){
    $('legendMax').textContent=t('noObs');$('legendMean').textContent='—';$('legendMin').textContent='—';
  }else if(sc.type==='constant'){
    $('legendMax').textContent=fmtVal(sc.max);$('legendMean').textContent=t('constScale');$('legendMin').textContent=fmtVal(sc.min);
  }else{
    $('legendMax').textContent=fmtVal(sc.max);
    $('legendMean').textContent=state.measure==='pct'?fmt(sc.mid,1)+'%':(state.measure==='ratio'?fmt(sc.mid,2):fmt(sc.mid,2));
    $('legendMin').textContent=fmtVal(sc.min);
  }
  const capEl=document.querySelector('.map-caption');
  capEl.textContent=state.indicator==='pop_total'&&state.sex==='total'?t('mapCaption'):(state.measure==='pct'?t('mapCaptionPct'):(state.measure==='ratio'?t('mapCaptionRatio'):t('mapCaptionCount')));

  // Detail summary
  $('detailKicker').textContent=t(sel?'selected':'national');
  $('detailName').textContent=sel?sel.name:'Perú';
  $('detailMeta').textContent=sel?`${state.district} · ${sel.province} · ${sel.department} · ${sLbl} · ${t('censusShort')} ${state.year} / ${t('map')} ${state.map}`:`${indLbl} (${sLbl}) · ${t('censusShort')} ${state.year} · ${t('map')} ${state.map}`;
  const selVal=sel?A.getVal(state.district,idx):stats.nat;
  $('detailValue').textContent=fmtVal(selVal);
  const rank=sel?ranked.findIndex(([c])=>c===state.district)+1:0;
  $('detailRank').textContent=sel?(rank?`${t('rank')} ${fmt(rank)} ${t('of')} ${fmt(stats.avail)}`:t('missing')):(waveAvail?t('nationalNote'):t('noDataWave'));

  $('available').textContent=fmt(stats.avail);
  $('missing').textContent=fmt(stats.miss);
  $('annualMean').textContent=stats.mean==null?t('missing'):(state.measure==='pct'?fmt(stats.mean,1)+'%':(state.measure==='ratio'?fmt(stats.mean,2):fmt(stats.mean,1)));
  $('median').textContent=stats.med==null?t('missing'):(state.measure==='pct'?fmt(stats.med,1)+'%':(state.measure==='ratio'?fmt(stats.med,2):fmt(stats.med,1)));
  $('statUniverse').textContent=`${t('universe')} n = ${fmt(stats.avail)}.`;
  $('focus').disabled=!sel;$('clear').disabled=!sel;

  // Rankings labels
  const isPop=state.indicator==='pop_total';
  document.querySelector('.ranking-grid>div:first-child h4').textContent=isPop?t('top'):t('topVal');
  document.querySelector('.ranking-grid>div:last-child h4').textContent=isPop?t('bottom'):t('bottomVal');

  renderSeries(A,indLbl);renderRankings(indLbl,sLbl);renderTable(A);downloads();
  $('vintageNotes').innerHTML=Y.map(y=>`<p>${esc(vintage[state.lang][y])}</p>`).join('');
  reserveBilingualSpace();updateSelectionBox();
  window.scrollTo({top:scroll,behavior:'instant'});
  window.PERU_READY=true;
}

function seriesValues(A=getActiveIndicatorData()){
  return Y.map((_,i)=>state.district?A.getVal(state.district,i):A.getStats(i).nat);
}
function segments(vals,x,y){let seg=[],all=[];vals.forEach((v,i)=>{if(v===null||v===undefined){if(seg.length)all.push(seg);seg=[];}else seg.push([x(i),y(v)]);});if(seg.length)all.push(seg);return all;}
function renderSeries(A,indLbl){
  const map=D.maps[state.map],vals=seriesValues(A),ref=Y.map((_,i)=>A.getStats(i).ref);
  const obsNums=vals.filter(v=>v!==null&&v!==undefined);
  const refNums=ref.filter(v=>v!==null&&v!==undefined);
  const maxObs=obsNums.length?Math.max(1e-6,Math.max(...obsNums)*1.12):1;
  const maxRef=refNums.length?Math.max(1e-6,Math.max(...refNums)*1.12):1;
  const ratio=Math.max(maxObs,maxRef)/Math.max(1e-9,Math.min(maxObs,maxRef));
  const useDual=(obsNums.length>0&&refNums.length>0&&ratio>=3.0);
  const x=i=>58+(Y[i]-1993)/(2025-1993)*456;
  const fmtAxis=v=>state.measure==='pct'?Math.round(v)+'%':new Intl.NumberFormat(state.lang,{notation:'compact',maximumFractionDigits:1}).format(v);
  const active=Y.indexOf(state.year);
  const obsTitle=state.district?map.districts[state.district].name:t('total');
  const refLabel=(state.measure==='count')?t('reference'):t('natRate');
  let svg='';
  if(useDual){
    $('series').setAttribute('viewBox','0 0 540 212');
    const y1=v=>88-(v/maxObs)*62;
    const y2=v=>182-(v/maxRef)*62;
    svg+=`<g class="series-panel-obs"><text x="58" y="15" style="font-size:11px;font-weight:700;fill:#C8102E">${esc(obsTitle)} (${esc(sexLabel())})</text>`;
    for(const f of [0,.5,1]){const yy=y1(maxObs*f);svg+=`<line x1="58" y1="${yy}" x2="514" y2="${yy}" stroke="#DCE2E8" stroke-dasharray="3 4"/><text x="52" y="${yy+4}" text-anchor="end" style="font-size:11px">${esc(fmtAxis(maxObs*f))}</text>`;}
    svg+=`<line x1="${x(active)}" y1="22" x2="${x(active)}" y2="92" stroke="#A3AFBD"/>`;
    for(const seg of segments(vals,x,y1)){if(seg.length>1)svg+=`<polyline class="observed" points="${seg.map(p=>p.join(',')).join(' ')}" stroke="#C8102E" stroke-width="2.2" fill="none"/>`;}
    vals.forEach((n,i)=>{if(n!==null&&n!==undefined)svg+=`<circle class="obs-pt" cx="${x(i)}" cy="${y1(n)}" r="${i===active?5:3.5}" fill="#C8102E"><title>${Y[i]}: ${fmtVal(n)}</title></circle>`;});
    svg+=`</g><line x1="12" y1="102" x2="528" y2="102" stroke="#DCE2E8"/><g class="series-panel-ref"><text x="58" y="114" style="font-size:11px;font-weight:700;fill:#525C6C">${esc(refLabel)}</text>`;
    for(const f of [0,.5,1]){const yy=y2(maxRef*f);svg+=`<line x1="58" y1="${yy}" x2="514" y2="${yy}" stroke="#DCE2E8" stroke-dasharray="3 4"/><text x="52" y="${yy+4}" text-anchor="end" style="font-size:11px">${esc(fmtAxis(maxRef*f))}</text>`;}
    svg+=`<line x1="${x(active)}" y1="118" x2="${x(active)}" y2="186" stroke="#A3AFBD"/>`;
    for(const seg of segments(ref,x,y2)){if(seg.length>1)svg+=`<polyline class="reference" points="${seg.map(p=>p.join(',')).join(' ')}" stroke="#525C6C" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`;}
    ref.forEach((n,i)=>{if(n!==null&&n!==undefined)svg+=`<circle class="ref-pt" cx="${x(i)}" cy="${y2(n)}" r="${i===active?5:3.5}" fill="#525C6C"><title>${Y[i]}: ${fmtVal(n)}</title></circle>`;});
    svg+=`</g>`;
    Y.forEach((yr,i)=>{svg+=`<text x="${x(i)}" y="204" text-anchor="middle" style="font-size:12px;${i===active?'fill:#C8102E;font-weight:700':''}">${yr}</text>`;});
  }else{
    $('series').setAttribute('viewBox','0 0 540 140');
    const allNums=[...obsNums,...refNums];
    const max=allNums.length?Math.max(1e-6,Math.max(...allNums)*1.12):1;
    const y=v=>100-v/max*75;
    for(const f of [0,.5,1]){const yy=y(max*f);svg+=`<line x1="58" y1="${yy}" x2="514" y2="${yy}" stroke="#DCE2E8" stroke-dasharray="3 4"/><text x="52" y="${yy+4}" text-anchor="end" style="font-size:11px">${esc(fmtAxis(max*f))}</text>`;}
    svg+=`<line x1="${x(active)}" y1="20" x2="${x(active)}" y2="108" stroke="#A3AFBD"/>`;
    [ref,vals].forEach((v,j)=>{const col=j?'#C8102E':'#525C6C';for(const seg of segments(v,x,y)){if(seg.length>1)svg+=`<polyline class="${j?'observed':'reference'}" points="${seg.map(p=>p.join(',')).join(' ')}" stroke="${col}" stroke-width="2" fill="none" ${j?'':'stroke-dasharray="4 4"'}/>`;}v.forEach((n,i)=>{if(n!==null&&n!==undefined)svg+=`<circle class="${j?'obs-pt':'ref-pt'}" cx="${x(i)}" cy="${y(n)}" r="${i===active?5:3.5}" fill="${col}"><title>${Y[i]}: ${fmtVal(n)}</title></circle>`;});});
    Y.forEach((yr,i)=>{svg+=`<text x="${x(i)}" y="130" text-anchor="middle" style="font-size:12px;${i===active?'fill:#C8102E;font-weight:700':''}">${yr}</text>`;});
  }
  $('series').innerHTML=svg;
  $('seriesLegend').innerHTML=`<span>${esc(obsTitle)} (${esc(sexLabel())})</span><span class="reference">${esc(refLabel)}</span>`;
  $('seriesHead').innerHTML='<tr><th>'+t('censusShort')+'</th>'+Y.map(yr=>`<th class="${yr===state.year?'active':''}">${yr}</th>`).join('')+'</tr>';
  $('seriesBody').innerHTML=[vals,ref].map((v,j)=>`<tr><th>${esc(j?refLabel:(state.district?t('district'):t('total')))}</th>${v.map((n,i)=>`<td class="${Y[i]===state.year?'active':''}" data-value="${n===null?'null':n}">${fmtVal(n)}</td>`).join('')}</tr>`).join('');
}

function renderRankings(indLbl,sLbl){
  $('rankingTitle').textContent=`${indLbl} (${sLbl}) · ${state.year} · ${t('map')} ${state.map}`;
  if(!ranked.length){$('top').innerHTML=`<li style="padding:8px;color:var(--muted)">${t('noObs')}</li>`;$('bottom').innerHTML=`<li style="padding:8px;color:var(--muted)">${t('noObs')}</li>`;return;}
  const topMax=Math.max(1e-9,ranked[0][2]);
  for(const [id,rows] of [['top',ranked.slice(0,10)],['bottom',[...ranked].sort((a,b)=>a[2]-b[2]||a[0].localeCompare(b[0])).slice(0,10)]]){
    $(id).innerHTML=rows.map(([code,r,val])=>`<li><button data-code="${code}" aria-pressed="${state.district===code}" title="${esc(r.name+' · '+code)}"><span class="rank-index">${ranked.findIndex(([c])=>c===code)+1}</span><span class="rank-name">${esc(r.name)}</span><span class="rank-value">${fmtVal(val)}</span>${id==='top'&&val>0?`<span class="rank-bar" style="width:${Math.min(85,val/topMax*85)}%"></span>`:''}</button></li>`).join('');
  }
}

function filterRows(A=getActiveIndicatorData()){
  const query=norm(state.search.trim());
  let rows=Object.entries(D.maps[state.map].districts).filter(([c,r])=>norm([c,r.name,r.province,r.department,r.province_code,r.department_code].join(' ')).includes(query));
  rows.sort((a,b)=>{
    let c;
    if(state.sort==='code')c=a[0].localeCompare(b[0]);
    else if(state.sort==='name')c=norm(a[1].name).localeCompare(norm(b[1].name));
    else{const i=Y.indexOf(+state.sort.slice(1)),av=A.getVal(a[0],i),bv=A.getVal(b[0],i);if(av===null||bv===null)return av===bv?a[0].localeCompare(b[0]):av===null?1:-1;c=av-bv;}
    return (state.desc?-c:c)||a[0].localeCompare(b[0]);
  });
  return rows;
}
function renderTable(A=getActiveIndicatorData()){
  filtered=filterRows(A);
  const pages=Math.max(1,Math.ceil(filtered.length/30));
  state.page=Math.min(state.page,pages-1);
  const rows=filtered.slice(state.page*30,(state.page+1)*30);
  $('districtRows').innerHTML=rows.length?rows.map(([c,r])=>`<tr data-code="${c}" aria-selected="${state.district===c}"><td>${c}</td><td><button data-code="${c}" aria-label="${esc(t('selectedLabel')+' '+r.name+' '+c)}">${esc(r.name)}</button></td><td>${esc(r.province)}</td><td>${esc(r.department)}</td>${Y.map((_,yi)=>`<td>${fmtVal(A.getVal(c,yi))}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="8">${t('noResults')}</td></tr>`;
  $('resultCount').textContent=`${fmt(filtered.length)} ${t('results')} · ${sexLabel()} · ${t('map')} ${state.map}`;
  $('selectionStatus').textContent=state.district?`${t('selectedLabel')}: ${D.maps[state.map].districts[state.district].name} (${state.district}). ${rows.some(([c])=>c===state.district)?'':t('selectedHidden')}`:t('noSelection');
  $('pageNumber').textContent=`${t('page')} ${state.page+1} / ${pages}`;
  $('previous').disabled=state.page===0;$('next').disabled=state.page>=pages-1;$('direction').textContent=state.desc?'Z–A':'A–Z';
}
function downloads(){
  const m=state.map,y=state.year,jpg=`downloads/mapa_${m}_censo_${y}_log10.jpg`;
  const jpgLbl=state.indicator==='pop_total'&&state.sex==='total'?t('jpg'):t('jpgPop');
  for(const id of ['activeJpg','jpgDownload']){$(id).href=jpg;$(id).textContent=jpgLbl;}
  for(const [id,file] of [['longCsv',`population_${m}_long.csv`],['wideCsv',`population_${m}_wide.csv`],['gpkg',`map_${m}.gpkg`],['geojson',`map_${m}.geojson`]])$(id).href='downloads/'+file;
  $('downloadMapTitle').textContent=`${t('map')} ${m} · ${fmt(D.maps[m].count)}`;
}
function filteredCSV(allRows=false){
  const A=getActiveIndicatorData(),meta=IND_MAP.get(state.indicator);
  const src=allRows?Object.entries(D.maps[state.map].districts):filtered;
  const head=['target_architecture','indicator_id','sex','measure','unit','district_code','district_name','province_code','province_name','department_code','department_name',...Y.flatMap(y=>[`value_${y}`,`num_${y}`,`den_${y}`])];
  const quote=v=>typeof v==='number'?String(v):v===null||v===undefined?'':'"'+String(v).replaceAll('"','""')+'"';
  const rows=src.map(([c,r])=>[state.map,state.indicator,state.sex,state.measure,meta.unit_es,c,r.name,r.province_code,r.province,r.department_code,r.department,...Y.flatMap((_,yi)=>{const cp=A.getComp(c,yi);return [A.getVal(c,yi),cp.n,cp.d];})]);
  return '\ufeff'+[head,...rows].map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n';
}

// Event listeners
$('groupSelect').addEventListener('change',e=>{
  state.group=e.target.value;
  const gInds=C.indicators.filter(i=>state.group==='all'||i.group===state.group);
  const first=gInds[0];
  transition({group:state.group,module:first.module_id,indicator:first.id,measure:first.default_mode});
});
$('moduleSelect').addEventListener('change',e=>{
  const mod=e.target.value;
  const gInds=C.indicators.filter(i=>(state.group==='all'||i.group===state.group)&&i.module_id===mod);
  const first=gInds[0];
  transition({module:mod,indicator:first.id,measure:first.default_mode});
});
$('indicatorSelect').addEventListener('change',e=>{
  const ind=e.target.value,meta=IND_MAP.get(ind);
  transition({indicator:ind,measure:meta.default_mode});
});
$('measureButtons').addEventListener('click',e=>{
  const b=e.target.closest('[data-measure]');
  if(b&&!b.disabled)transition({measure:b.dataset.measure});
});
$('sexButtons').addEventListener('click',e=>{
  const b=e.target.closest('[data-sex]');
  if(b&&!b.disabled)transition({sex:b.dataset.sex});
});
$('geometry').addEventListener('change',e=>transition({map:+e.target.value}));
$('years').addEventListener('click',e=>{const b=e.target.closest('[data-year]');if(b)transition({year:+b.dataset.year});});
for(const l of ['es','en'])$(l).addEventListener('click',()=>transition({lang:l}));
$('search').addEventListener('input',e=>{state.search=e.target.value;state.page=0;renderTable();});
$('sort').addEventListener('change',e=>{state.sort=e.target.value;state.page=0;renderTable();});
$('direction').addEventListener('click',()=>{state.desc=!state.desc;renderTable();});
$('previous').addEventListener('click',()=>{state.page--;renderTable();});
$('next').addEventListener('click',()=>{state.page++;renderTable();});
for(const id of ['top','bottom','districtRows'])$(id).addEventListener('click',e=>{const row=e.target.closest('[data-code]');if(row){choose(row.dataset.code);if(id==='districtRows')$('tableDialog').close();}});
$('clear').addEventListener('click',()=>transition({district:null}));
$('reset').addEventListener('click',resetView);
$('focus').addEventListener('click',focus);
$('zoomIn').addEventListener('click',()=>zoom(.75));
$('zoomOut').addEventListener('click',()=>zoom(1.333333));

function pointerPoint(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform($('map').getScreenCTM().inverse());}
$('map').addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.12:.89,pointerPoint(e));},{passive:false});
$('map').addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,point:pointerPoint(e),view:[...view],code:e.target.dataset.code,moved:false};$('map').setPointerCapture(e.pointerId);$('tooltip').hidden=true;});
$('map').addEventListener('pointermove',e=>{
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved ||= Math.hypot(dx,dy)>5;const matrix=$('map').getScreenCTM(),sx=matrix.a,sy=matrix.d;view=[drag.view[0]-dx/sx,drag.view[1]-dy/sy,drag.view[2],drag.view[3]];applyView();return;}
  const code=e.target.dataset.code;if(!code||e.pointerType==='touch'){$('tooltip').hidden=true;return;}
  const r=D.maps[state.map].districts[code],rect=$('map').getBoundingClientRect(),A=getActiveIndicatorData();
  $('tooltip').textContent=`${r.name} · ${code} | ${sexLabel()} · ${t('censusShort')} ${state.year} / ${t('map')} ${state.map}: ${fmtVal(A.getVal(code,Y.indexOf(state.year)))}`;
  $('tooltip').hidden=false;
  $('tooltip').style.left=Math.max(6,Math.min(rect.width-240,e.clientX-rect.left+15))+'px';
  $('tooltip').style.top=Math.max(6,Math.min(rect.height-90,e.clientY-rect.top+15))+'px';
});
$('map').addEventListener('pointerup',e=>{if(drag){const d=drag;drag=null;if(!d.moved&&d.code)choose(d.code);if($('map').hasPointerCapture(e.pointerId))$('map').releasePointerCapture(e.pointerId);}});
$('map').addEventListener('pointercancel',()=>drag=null);
$('map').addEventListener('pointerleave',()=>$('tooltip').hidden=true);

function triggerDownload(csvText,filename){
  const blob=new Blob([csvText],{type:'text/csv;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
function renderPanelJpgDataURL(){
  const meta=IND_MAP.get(state.indicator),A=getActiveIndicatorData(),sc=A.getScale(),g=G[state.map];
  const yrsActive=meta.years_by_sex?.[state.sex]||meta.years;
  const availYrs=Y.filter((yr,yi)=>yrsActive.includes(yr)&&A.getStats(yi).avail>0);
  if(!availYrs.length)return null;
  const n=availYrs.length,cols=n===4?2:n,rows=n===4?2:1;
  const pad=48,hdrH=124,ftrH=58,legW=230,gap=28;
  const cellW=n===4?760:(n===3?680:(n===2?760:920));
  const cellH=Math.round(cellW*1.18);
  const W=pad*2+cols*cellW+(cols-1)*gap+gap+legW;
  const H=pad+hdrH+rows*cellH+(rows-1)*gap+ftrH+pad;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#C8102E';ctx.fillRect(pad,pad,W-pad*2,5);
  const indLbl=state.lang==='es'?meta.label_es:meta.label_en;
  const sLbl=sexLabel();
  const unitLbl=state.measure==='pct'?'%':(state.measure==='ratio'?(state.lang==='es'?meta.unit_es:meta.unit_en):(state.indicator==='pop_total'?t('people'):(state.lang==='es'?meta.unit_es:meta.unit_en)));
  const modeLbl=state.measure==='pct'?'%':(state.measure==='ratio'?t('modeRatio'):t('modeCount'));
  ctx.fillStyle='#27313D';ctx.font='700 32px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(`${indLbl} — ${sLbl}`,pad,pad+48,W-pad*2);
  ctx.fillStyle='#667085';ctx.font='500 20px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(`${t('map')} ${state.map} (${fmt(D.maps[state.map].count)} ${t('districts')}) · ${t('sexLabel')}: ${sLbl} · ${modeLbl} (${unitLbl}) · ${t('censusShort')}: ${availYrs.join(', ')}`,pad,pad+82,W-pad*2);
  const mapEntries=Object.entries(g.paths);
  availYrs.forEach((yr,k)=>{
    const yi=Y.indexOf(yr),st=A.getStats(yi);
    const col=k%cols,row=Math.floor(k/cols);
    const x0=pad+col*(cellW+gap),y0=pad+hdrH+row*(cellH+gap);
    ctx.fillStyle='#F5F7FA';ctx.fillRect(x0,y0,cellW,cellH);
    ctx.strokeStyle='#DCE2E8';ctx.lineWidth=2;ctx.strokeRect(x0,y0,cellW,cellH);
    ctx.fillStyle='#C8102E';ctx.font='700 26px system-ui,-apple-system,Segoe UI,sans-serif';
    ctx.fillText(`${yr}`,x0+18,y0+36);
    ctx.fillStyle='#27313D';ctx.font='600 18px system-ui,-apple-system,Segoe UI,sans-serif';
    const natTxt=`Perú (${sLbl}): ${fmtVal(st.nat)}  ·  n = ${fmt(st.avail)}`;
    ctx.fillText(natTxt,x0+96,y0+34,cellW-114);
    const innerPad=18,topBar=48,iw=cellW-innerPad*2,ih=cellH-topBar-innerPad;
    const scale=Math.min(iw/g.width,ih/1000);
    const ox=x0+innerPad+(iw-g.width*scale)/2,oy=y0+topBar+(ih-1000*scale)/2;
    ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
    ctx.lineWidth=0.6/scale;ctx.strokeStyle='#536171';
    for(const [code,d] of mapEntries){
      const path=new Path2D(d);
      ctx.fillStyle=color(A.getVal(code,yi),sc);
      ctx.fill(path);ctx.stroke(path);
    }
    ctx.restore();
  });
  const lx=pad+cols*cellW+(cols-1)*gap+gap,ly=pad+hdrH;
  const lh=rows*cellH+(rows-1)*gap;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(lx,ly,legW,lh);
  ctx.strokeStyle='#DCE2E8';ctx.lineWidth=2;ctx.strokeRect(lx,ly,legW,lh);
  ctx.fillStyle='#27313D';ctx.font='700 18px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(unitLbl,lx+18,ly+36,legW-36);
  const barX=lx+22,barY=ly+60,barW=26,barH=Math.min(460,lh-180);
  const grad=ctx.createLinearGradient(0,barY+barH,0,barY);
  grad.addColorStop(0,'rgb(43,92,159)');grad.addColorStop(0.25,'rgb(116,173,209)');grad.addColorStop(0.5,'rgb(254,224,144)');grad.addColorStop(0.75,'rgb(244,109,67)');grad.addColorStop(1,'rgb(215,48,39)');
  ctx.fillStyle=grad;ctx.fillRect(barX,barY,barW,barH);
  ctx.strokeStyle='#536171';ctx.lineWidth=1;ctx.strokeRect(barX,barY,barW,barH);
  const lblX=barX+barW+14;
  ctx.fillStyle='#27313D';ctx.font='700 17px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(sc.type==='empty'?t('noObs'):fmtVal(sc.max),lblX,barY+14,legW-72);
  ctx.fillStyle='#667085';ctx.font='500 14px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(t('maximum'),lblX,barY+34);
  ctx.fillStyle='#27313D';ctx.font='700 17px system-ui,-apple-system,Segoe UI,sans-serif';
  const midTxt=sc.type==='constant'?t('constScale'):(state.measure==='pct'?fmt(sc.mid,1)+'%':(state.measure==='ratio'?fmt(sc.mid,2):fmt(sc.mid,2)));
  ctx.fillText(sc.type==='empty'?'—':midTxt,lblX,barY+barH/2+4,legW-72);
  ctx.fillStyle='#667085';ctx.font='500 14px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(t('panelMean'),lblX,barY+barH/2+24);
  ctx.fillStyle='#27313D';ctx.font='700 17px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(sc.type==='empty'?'—':fmtVal(sc.min),lblX,barY+barH-12,legW-72);
  ctx.fillStyle='#667085';ctx.font='500 14px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(t('minimum'),lblX,barY+barH+8);
  const naY=barY+barH+42;
  ctx.fillStyle='rgb(130,139,147)';ctx.fillRect(barX,naY,20,20);
  ctx.fillStyle='#27313D';ctx.font='500 15px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(t('naKey'),barX+28,naY+15,legW-58);
  const fy=H-pad-18;
  ctx.fillStyle='#667085';ctx.font='500 15px system-ui,-apple-system,Segoe UI,sans-serif';
  ctx.fillText(`Perú · Observatorio Censal y de Género · Favio Leiva · INEI (${availYrs.join('–')})`,pad,fy);
  return {dataUrl:cv.toDataURL('image/jpeg',0.94),filename:`${state.indicator}_${state.sex}_${state.measure}_mapa_${state.map}_panel_${availYrs.join('_')}.jpg`,width:W,height:H,years:availYrs,sex:state.sex};
}
function exportPanelJpg(){
  const res=renderPanelJpgDataURL();
  if(!res)return;
  const a=document.createElement('a');a.href=res.dataUrl;a.download=res.filename;a.click();
}
$('filteredDownload').addEventListener('click',()=>triggerDownload(filteredCSV(false),`${state.indicator}_${state.sex}_map_${state.map}_filtered.csv`));
$('activeIndicatorCsv')?.addEventListener('click',()=>triggerDownload(filteredCSV(true),`${state.indicator}_${state.sex}_map_${state.map}_all_censuses.csv`));
$('panelJpgBtn')?.addEventListener('click',exportPanelJpg);
$('dialogPanelJpgBtn')?.addEventListener('click',exportPanelJpg);

addEventListener('popstate',async()=>{const prev=state.map;Object.assign(state,readURL());await loadChunk(IND_MAP.get(state.indicator).module_id,state.sex);if(prev!==state.map){state.search='';state.page=0;state.sort='code';state.desc=false;$('search').value='';}render(prev!==state.map);});
function openDialog(id){const dialog=$(id);dialog.showModal();if(id==='tableDialog')$('search').focus();dialog.scrollTop=0;}
$('openTable').addEventListener('click',()=>openDialog('tableDialog'));
$('openDownloads').addEventListener('click',()=>openDialog('downloadsDialog'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
document.querySelectorAll('a[href="#downloads"],a[href="#method"],a[href="#discussion"],a[href="#references"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openDialog(a.hash.slice(1)+'Dialog');}));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();d.close();}}));
addEventListener('resize',()=>{if(window.PERU_READY){reserveBilingualSpace();updateSelectionBox();}});
if(typeof ResizeObserver!=='undefined'){
  const stageEl=document.querySelector('.map-stage');
  if(stageEl){
    let rTimer=null;
    new ResizeObserver(()=>{
      if(!window.PERU_READY)return;
      clearTimeout(rTimer);
      rTimer=setTimeout(()=>{updateSelectionBox();},40);
    }).observe(stageEl);
  }
}
function bindApaCopy(btnId,textId,statusId){
  $(btnId)?.addEventListener('click',async()=>{
    const txt=$(textId)?.textContent?.trim()||'';
    const st=$(statusId);
    if(!txt)return;
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        await navigator.clipboard.writeText(txt);
      }else{
        const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
        document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
      }
      if(st){st.textContent=t('copiedApa');setTimeout(()=>{if(st.textContent===t('copiedApa'))st.textContent='';},3000);}
    }catch(_){
      if(st)st.textContent=t('copyApaFail');
    }
  });
}
bindApaCopy('copyApaBtn','apaCitationText','copyApaStatus');
bindApaCopy('copyApaMainBtn','apaMainText','copyApaMainStatus');
document.querySelectorAll('[data-reference]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.closest('dialog')?.close();openDialog('referencesDialog');const ref=$('ref-'+a.dataset.reference);ref.focus({preventScroll:true});ref.scrollIntoView({block:'center',behavior:'instant'});}));
document.querySelectorAll('#referencesDialog a[download]').forEach(link=>{const name=link.getAttribute('href').split('/').pop();if(!window.PERU_REFERENCE_EXPORTS?.[name])return;link.addEventListener('click',e=>{e.preventDefault();const data=window.PERU_REFERENCE_EXPORTS[name],blob=new Blob([data],{type:name.endsWith('.json')?'application/json;charset=utf-8':'application/x-bibtex;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});});

(async()=>{
  Object.assign(state,readURL());
  await loadChunk(IND_MAP.get(state.indicator).module_id,state.sex);
  url(false);
  render(true);
})();
window.PERU_TEST={getState:()=>({...state}),getView:()=>[...view],transition,loadChunk,getActiveIndicatorData,color,colorPosition,rgbAt,seriesValues,filteredCSV,renderPanelJpgDataURL,filterCodes:()=>filtered.map(([c])=>c),rankingCodes:()=>ranked.map(([c])=>c),translations:copy,segmentsForValues:vals=>segments(vals,i=>Y[i],v=>v)};
})();
