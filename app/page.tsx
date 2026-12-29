"use client";

import { useMemo, useState } from "react";
import { Activity, BarChart3, BookOpen, Building2, Calculator, FileSearch, Leaf, MapPin, ShieldCheck, Users } from "lucide-react";

const puestos = [
  { nombre: "Cabecera Municipal", mesas: 21, sufragantes: 5024, porcentaje: 74.83, detalle: "Escuela Central #01", lat: "2.023301", lon: "-75.996184" },
  { nombre: "El Carmen", mesas: 3, sufragantes: 864, porcentaje: 12.87, detalle: "Escuela El Carmen", lat: "2.025171", lon: "-76.017030" },
  { nombre: "San Roque", mesas: 3, sufragantes: 826, porcentaje: 12.30, detalle: "Colegio San Roque", lat: "2.060015", lon: "-76.005934" },
];

const resultados = [
  ["Marco Antonio Molina Mazabel", 3039, "45,72 %"],
  ["Alexander Chavarro Mendoza", 1401, "21,08 %"],
  ["Joan Manuel Muñoz Motta", 1020, "15,34 %"],
  ["Wilmer Castillo Cruz", 680, "10,23 %"],
  ["Robinso Sánchez Motta", 359, "5,40 %"],
  ["Harol Humberto Horta Motta", 76, "1,14 %"],
  ["John Fredy Perdomo Molina", 7, "0,10 %"],
] as const;

const dofa = [
  { titulo: "Fortalezas documentadas", color: "green", items: ["Programa 2023 con propuestas sobre economía cafetera, vías rurales, asistencia agropecuaria y protección hídrica.", "Se presentó como comerciante de Oporapa en su programa de gobierno.", "Resultado electoral de 2023 verificable: 680 votos (10,23 % de votos válidos)."] },
  { titulo: "Debilidades / vacíos de información", color: "amber", items: ["Falta consolidar soportes independientes sobre generación de empleo y actividad empresarial.", "La experiencia contractual requiere expedientes SECOP individualizados y verificación de obligaciones y productos.", "No se dispone aquí de una evaluación independiente de ejecución de propuestas o resultados de gestión."] },
  { titulo: "Oportunidades territoriales", color: "blue", items: ["El Plan de Desarrollo 2024–2027 contempla ordenamiento ambiental, seguridad humana, alimentación, transformación productiva y convergencia regional.", "Los diagnósticos municipales permiten documentar necesidades rurales de saneamiento, conectividad, educación y economía campesina.", "Existe información electoral oficial descargable por mesa para análisis histórico y transparencia."] },
  { titulo: "Amenazas / desafíos externos", color: "rose", items: ["La financiación y competencia institucional pueden limitar la ejecución de propuestas de alto costo.", "La contratación pública exige trazabilidad, pluralidad, cumplimiento y publicación de soportes.", "Los datos publicados por puesto presentan una diferencia de un sufragante frente al consolidado municipal; debe conciliarse con E-14/E-24/E-26."] },
];

type Section = "resumen" | "territorio" | "historial" | "perfil" | "dofa" | "calculadora";

export default function Home() {
  const [section, setSection] = useState<Section>("resumen");
  const [censo, setCenso] = useState(8797);
  const [participacion, setParticipacion] = useState(76.33);
  const [votosValidos, setVotosValidos] = useState(6646);
  const [abiertos, setAbiertos] = useState(true);
  const sufragantes = useMemo(() => Math.round(Math.max(0,censo) * participacion / 100), [censo, participacion]);
  const abstenciones = Math.max(0,censo-sufragantes);
  const nav = [
    ["resumen","Resumen",Activity],["territorio","Territorio",MapPin],["historial","Histórico electoral",BarChart3],["perfil","Perfil público",Users],["dofa","DOFA documental",BookOpen],["calculadora","Calculadora",Calculator],
  ] as const;

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brandIcon">WO</div><div><b>WAR ROOM</b><span>OPORAPA · HUILA</span></div></div>
      <div className="sideLabel">OBSERVATORIO</div>
      <nav>{nav.map(([id,label,Icon])=><button key={id} className={section===id?"navItem active":"navItem"} onClick={()=>setSection(id)}><Icon size={17}/>{label}</button>)}</nav>
      <div className="sideBottom"><ShieldCheck size={17}/><span>Información pública<br/>y análisis verificable</span></div>
    </aside>
    <section className="main">
      <header className="topbar"><div><div className="eyebrow">OBSERVATORIO PÚBLICO · 2027</div><h1>Oporapa, Huila</h1></div><div className="topPill"><span/> Datos históricos 2023</div></header>
      {section==="resumen" && <>
        <div className="hero"><div><div className="eyebrow light">PLATAFORMA DE INFORMACIÓN TERRITORIAL</div><h2>Datos para comprender<br/>el territorio.</h2><p>Información electoral histórica, documentación pública y necesidades de desarrollo municipal.</p><button className="heroButton" onClick={()=>setSection("territorio")}>Explorar el observatorio <span>→</span></button></div><div className="heroArt"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="heroDot"><MapPin size={30}/></div><span className="artCaption">OPORAPA · HUILA</span></div></div>
        <div className="stats"><Stat label="Censo electoral 2023" value="8.797" sub="Personas habilitadas"/><Stat label="Sufragantes" value="6.715" sub="Consolidado municipal"/><Stat label="Participación" value="76,33%" sub="Elección de Alcaldía 2023"/><Stat label="Puestos de votación" value="3" sub="27 mesas reportadas"/></div>
        <div className="sectionHead"><div><div className="eyebrow">LECTURA TERRITORIAL</div><h3>Distribución de sufragantes por puesto</h3></div><button className="textButton" onClick={()=>setSection("territorio")}>Ver detalle →</button></div>
        <div className="panel"><div className="barList">{puestos.map(p=><div className="barRow" key={p.nombre}><div className="barTitle"><b>{p.nombre}</b><span>{p.sufragantes.toLocaleString("es-CO")} · {p.porcentaje}%</span></div><div className="track"><div className="fill" style={{width:p.porcentaje+"%"}}/></div></div>)}</div><p className="note">La distribución representa concentración de sufragantes reportados por puesto; no mide preferencias ni apoyo a candidaturas.</p></div>
        <div className="notice"><FileSearch size={19}/><div><b>Nota de calidad de datos</b><p>El consolidado municipal reporta 6.715 sufragantes; la suma de los tres puestos publicados es 6.714. La diferencia queda marcada como pendiente de conciliación con los formularios oficiales.</p></div></div>
      </>}
      {section==="territorio" && <><SectionTitle eyebrow="MAPA Y PUESTOS" title="Distribución territorial" desc="Puestos de votación reportados para la elección territorial de 2023."/><div className="mapPanel"><div className="mapGrid">{puestos.map((p,i)=><div className="mapPin" key={p.nombre} style={{top:[ "47%","66%","22%"][i],left:["49%","22%","72%"][i]}}><span>{i+1}</span><b>{p.nombre}</b></div>)}</div><div className="mapLegend">Esquema referencial de ubicación; no sustituye cartografía catastral ni límites veredales.</div></div><div className="threeCards">{puestos.map(p=><div className="panel" key={p.nombre}><div className="eyebrow">PUESTO DE VOTACIÓN</div><h3>{p.nombre}</h3><p className="muted">{p.detalle}</p><div className="bigNumber">{p.sufragantes.toLocaleString("es-CO")}</div><p className="muted">Sufragantes reportados · {p.mesas} mesas</p><div className="coords">{p.lat}, {p.lon}</div><a href={`https://www.google.com/maps?q=${p.lat},${p.lon}`} target="_blank" rel="noreferrer">Abrir ubicación ↗</a></div>)}</div></>}
      {section==="historial" && <><SectionTitle eyebrow="RESULTADOS 2023" title="Histórico electoral" desc="Resultados publicados para la elección de Alcaldía de Oporapa, 29 de octubre de 2023."/><div className="stats"><Stat label="Votos válidos" value="6.646" sub="Consolidado municipal"/><Stat label="Mesas informadas" value="27 / 27" sub="Cobertura reportada"/><Stat label="Censo" value="8.797" sub="Elección 2023"/><Stat label="Sufragantes" value="6.715" sub="Consolidado municipal"/></div><div className="panel"><div className="tableHead"><b>Resultados por candidatura</b><span>Votos y porcentaje de votos válidos</span></div>{resultados.map(([nombre,votos,pct])=><div className="resultRow" key={nombre}><div className="resultName">{nombre}<span>{pct}</span></div><div className="track"><div className="fill" style={{width:(votos/3039*100)+"%"}}/></div><b>{votos.toLocaleString("es-CO")}</b></div>)}</div><p className="note">Datos de resultados publicados; para auditoría definitiva se deben contrastar E-14, E-24 y E-26 de Registraduría.</p></>}
      {section==="perfil" && <><SectionTitle eyebrow="PERFIL DOCUMENTAL" title="Wilmer Castillo Cruz" desc="Información pública e hitos verificables asociados a su participación electoral y programa de gobierno."/><div className="profileHero"><div className="profileMonogram">WC</div><div><div className="eyebrow light">CANDIDATURA ALCALDÍA · 2023</div><h2>Wilmer Castillo Cruz</h2><p>Oporapa Participativa · “El pesebre que queremos”</p></div></div><div className="stats"><Stat label="Votos 2023" value="680" sub="Resultado publicado"/><Stat label="Votos válidos" value="10,23%" sub="Participación en el total válido"/><Stat label="Ejes programáticos" value="13" sub="Según programa de gobierno"/></div><div className="twoCards"><div className="panel"><h3>Temas del programa 2023</h3><ul className="cleanList"><li>Economía cafetera y desarrollo productivo.</li><li>Mantenimiento de vías rurales y asistencia agropecuaria.</li><li>Educación, formación juvenil y empleo.</li><li>Protección de fuentes hídricas y conservación ambiental.</li><li>Participación ciudadana, veedurías y ordenamiento territorial.</li></ul></div><div className="panel"><h3>Documentación por verificar</h3><ul className="cleanList"><li>Programa de gobierno original y anexos.</li><li>Soportes de trayectoria empresarial y generación de empleo.</li><li>Expedientes SECOP: contratos, cuantías, obligaciones y productos.</li><li>Soportes verificables de actividades ambientales.</li></ul></div></div><div className="notice"><ShieldCheck size={19}/><div><b>Criterio de publicación</b><p>Las afirmaciones sobre empleo, actividad empresarial, contratación o activismo ambiental deben vincularse a documentos verificables. La información aún no corroborada se identifica como pendiente, no como hecho probado.</p></div></div></>}
      {section==="dofa" && <><SectionTitle eyebrow="ANÁLISIS DOCUMENTAL" title="Matriz DOFA" desc="Inventario preliminar de evidencias, vacíos de información y factores territoriales. No es una calificación de idoneidad ni una predicción electoral."/><div className="dofaGrid">{dofa.map(d=><div className={`dofaCard ${d.color}`} key={d.titulo}><h3>{d.titulo}</h3><ul>{d.items.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div><div className="panel"><h3>Registro de evidencias</h3><p className="muted">Cada elemento debe tener fuente, fecha, entidad emisora, enlace y estado de verificación antes de considerarse confirmado.</p><div className="evidenceRow"><span className="status confirmed"/>Programa de gobierno 2023 <b>Base documental</b></div><div className="evidenceRow"><span className="status pending"/>Contratación SECOP <b>Requiere expedientes</b></div><div className="evidenceRow"><span className="status pending"/>Actividad empresarial y empleo <b>Requiere soportes</b></div><div className="evidenceRow"><span className="status pending"/>Actividad ambiental <b>Requiere soportes</b></div></div></>}
      {section==="calculadora" && <><SectionTitle eyebrow="HERRAMIENTA ESTADÍSTICA" title="Calculadora de participación" desc="Simula niveles agregados de participación y abstención. No estima votos por candidato ni asigna metas de captación."/><div className="calcLayout"><div className="panel"><h3>Parámetros de simulación</h3><label>Censo electoral hipotético</label><input type="number" value={censo} onChange={e=>setCenso(Math.max(0,Number(e.target.value)||0))}/><div className="labelLine"><label>Participación estimada</label><b>{participacion.toFixed(2)}%</b></div><input className="range" type="range" min="40" max="95" step=".5" value={participacion} onChange={e=>setParticipacion(Number(e.target.value))}/><label>Votos válidos de referencia (dato independiente)</label><input type="number" value={votosValidos} onChange={e=>setVotosValidos(Math.max(0,Number(e.target.value)||0))}/><button className="reset" onClick={()=>{setCenso(8797);setParticipacion(76.33);setVotosValidos(6646)}}>Restablecer datos 2023</button></div><div className="panel calcOutput"><div className="eyebrow">RESULTADO DE LA SIMULACIÓN</div><div className="calcBig">{sufragantes.toLocaleString("es-CO")}</div><p className="muted">Sufragantes estimados</p><div className="calcMetric"><span>Abstenciones estimadas</span><b>{abstenciones.toLocaleString("es-CO")}</b></div><div className="calcMetric"><span>Votos válidos de referencia</span><b>{Math.min(votosValidos,sufragantes).toLocaleString("es-CO")}</b></div><div className="calcMetric"><span>Participación</span><b>{participacion.toFixed(2)}%</b></div><p className="note">Los votos válidos reales dependen de votos nulos y no marcados. El valor de referencia no se recalcula como resultado electoral.</p></div></div></>}
      <footer><span>WAR ROOM OPORAPA · OBSERVATORIO PÚBLICO</span><span>Datos históricos sujetos a conciliación y actualización.</span></footer>
    </section>
  </main>;
}

function Stat({label,value,sub}:{label:string,value:string,sub:string}){return <div className="stat"><span>{label}</span><b>{value}</b><small>{sub}</small></div>}
function SectionTitle({eyebrow,title,desc}:{eyebrow:string,title:string,desc:string}){return <div className="sectionTitle"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{desc}</p></div>}
