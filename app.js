// Complete Political Strategy & Operations Intelligence System - Sergio Zúñiga (Pitalito)

const dashboardData = {
  problemaCentral: {
    titulo: "Problema Central (Punto de Partida)",
    afectado: "Sergio Zúñiga",
    textoCompleto: "Sergio Zúñiga está siendo arrastrado por la asociación indirecta con la alcaldía de Yider Luna (desinformación electoral + problema de contratación del hospital). Esto está dañando su percepción, aceptación y llamado al voto.",
    impactoClave: "Impacto directo en la intención de voto y desgaste reputacional inmerecido por hechos ajenos a su gestión."
  },
  respuestaEstrategica: {
    titulo: "Respuesta Estratégica",
    enfoqueCompleto: "Ingeniería social ética + desvío sistemático de la atención pública hacia las debilidades y actos de otros actores políticos de Pitalito.",
    mecanismoOperativo: "Redireccionar el foco del electorado hacia las debilidades, fallas comunicacionales y desgaste de los contendientes rivales."
  },
  fasesEspecificas: {
    fase1: {
      titulo: "Fase 1 – Vulnerabilidad (ataque a debilidades)",
      puntos: [
        "Identificar la debilidad principal de cada candidato relevante (José Ricardo Cruz, Sandra Hernández y otros).",
        "Repetirla hasta que se vuelva cotidiana en la conversación de Pitalito.",
        "Usar memes como principal vehículo de viralidad (bajo costo, alta circulación, difícil de desmentir).",
        "Aprovechar la falta de fuentes confiables y la opinión sesgada ya existente."
      ]
    },
    fase2: {
      titulo: "Fase 2 – Distribución",
      puntos: [
        "Enfrentar candidatos entre sí según encuestas percibidas y mitos locales del municipio.",
        "Generar contrastes (rumor Cruz vs rumor Hernández) para que se desgasten mutuamente.",
        "Distribuir a través de 'guerrillas digitales' (perfiles de apoyo, grupos cerrados y voz a voz)."
      ]
    }
  },
  kpis: [
    {
      kpi: "Exposición negativa de adversarios",
      descripcion: "Volumen de menciones negativas a otros candidatos",
      meta: "Superior a la de Sergio"
    },
    {
      kpi: "Opinión dividida",
      descripcion: "Porcentaje de conversación que enfrenta a rivales entre sí",
      meta: "Alta fragmentación"
    },
    {
      kpi: "Desvío de atención",
      descripcion: "Reducción de menciones negativas que vinculen a Sergio con Yider",
      meta: "Disminución progresiva"
    },
    {
      kpi: "Alcance de guerrillas",
      descripcion: "Distribución de contenidos a través de redes propias y semi-propias",
      meta: "100% de la operación digital controlada o influida"
    },
    {
      kpi: "Percepción de Sergio",
      descripcion: "Mejora en aceptación y llamado al voto",
      meta: "Tendencia positiva mes a mes"
    }
  ],
  retroalimentacion: [
    {
      regla: "Regla 1 (Asociación con Yider)",
      condicion: "Si la gente sigue asociando a Sergio con Yider",
      accion: "Reforzar mensajes de desvío + memes de debilidades ajenas (R2 y R3)."
    },
    {
      regla: "Regla 2 (Crecimiento de Rival)",
      condicion: "Si un rival empieza a crecer",
      accion: "Activar su vulnerabilidad principal de forma más agresiva y recurrente."
    },
    {
      regla: "Regla 3 (Falla de Circulación)",
      condicion: "Si un mensaje no circula",
      accion: "Cambiar formato (más meme, más voz a voz, menos texto)."
    }
  ],
  perfilesPoliticos: [
    {
      id: "sergio",
      nombre: "Sergio Zúñiga",
      rol: "Candidato a la Alcaldía de Pitalito",
      avatarTag: "SZ",
      diagnosticoPercepcion: "Arrastrado por la asociación indirecta con la alcaldía de Yider Luna (desinformación electoral + problema de contratación del hospital), dañando su aceptación y llamado al voto.",
      posicionamientoEstrategico: "Reposicionamiento de Independencia",
      narrativaCentral: "“El problema no es Sergio, el problema es el sistema de siempre”.",
      lineaMensaje: "Desvincular a Sergio de los contratos del hospital y reposicionarlo como el líder independiente que rompe con la política tradicional.",
      accionesClave: [
        "Aclaración transparente sobre la falta de vínculo de Sergio con las decisiones del hospital.",
        "Reposicionamiento como perfil técnico y renovador.",
        "Despliegue de blindaje reactivo digital ante noticias falsas."
      ]
    },
    {
      id: "yider",
      nombre: "Yider Luna",
      rol: "Alcalde en Ejercicio de Pitalito",
      avatarTag: "YL",
      diagnosticoPercepcion: "Foco de desgaste por ineficiencia comunicacional y controversias del hospital local.",
      posicionamientoEstrategico: "Exposición de Ineficiencia & Saturación",
      narrativaCentral: "Exposición de la falta de comunicación y fallas de la administración actual.",
      lineaMensaje: "Canalizar el descontento popular hacia la falta de comunicación y fallas contractuales de Yider.",
      accionesClave: [
        "Redireccionar las críticas del electorado hacia los errores comunicacionales de Yider Luna.",
        "Explotar la fatiga del votante con la administración municipal saliente.",
        "Utilizar perfiles de apoyo orgánico para no comprometer la vocería de la campaña oficial."
      ]
    },
    {
      id: "jose",
      nombre: "José Ricardo Cruz",
      rol: "Precandidato Adversario",
      avatarTag: "JC",
      diagnosticoPercepcion: "Adversario con contradicciones en su gestión y vacíos en propuestas técnicas.",
      posicionamientoEstrategico: "Ataque Preventivo a Debilidades",
      narrativaCentral: "Identificar y repetir su debilidad principal hasta volverla cotidiana en Pitalito.",
      lineaMensaje: "Exponer inconsistencias en su discurso y generar contraste con Sandra Hernández.",
      accionesClave: [
        "Diseñar memes y piezas de alto impacto sobre sus contradicciones de gestión.",
        "Generar rumores comparativos para propiciar un desgaste mutuo con Sandra Hernández.",
        "Distribuir a través de guerrillas digitales (WhatsApp, perfiles de apoyo, voz a voz)."
      ]
    },
    {
      id: "sandra",
      nombre: "Sandra Hernández",
      rol: "Precandidata Adversaria",
      avatarTag: "SH",
      diagnosticoPercepcion: "Vínculos directos con las casas y maquinarias políticas tradicionales del Huila.",
      posicionamientoEstrategico: "Exposición de Continuismo Tradicional",
      narrativaCentral: "Identificar su figura como la continuidad de la política tradicional que causa cansancio.",
      lineaMensaje: "Resaltar el desgaste de su propuesta y su arraigo al sistema tradicional.",
      accionesClave: [
        "Usar memes de alta circulación sobre las alianzas tradicionales de su campaña.",
        "Generar desgaste cruzado enfrentándola contra José Ricardo Cruz.",
        "Difundir activamente en grupos cerrados y voz a voz con comerciantes y taxistas."
      ]
    }
  ],
  etapas: [
    {
      id: "01",
      nombreOriginal: "Lectura Territorial",
      adaptacion: "Lectura de Pitalito: barrios, veredas, grupos de WhatsApp, líderes de opinión, redes de poder local y voz a voz.",
      objetivo: "Mapear dónde se habla, quién influye y qué temas duelen.",
      focoOperativo: "Mapeo Territorial",
      prioridad: "Alta",
      tacticasPasoAPaso: [
        "Mapear minuciosamente los barrios urbanos y veredas rurales de Pitalito.",
        "Monitorear los 20 grupos comunitarios de WhatsApp con mayor reenvío de noticias locales.",
        "Identificar los nodos de opinión y líderes de barrio, taxistas y comerciantes.",
        "Detectar los 'temas que duelen': inseguridad, infraestructura inconclusa y hospital."
      ],
      analisisEjecutivo: "Mapea el dolor real del municipio directamente en las calles y grupos comunitarios."
    },
    {
      id: "02",
      nombreOriginal: "Fragmentación Social",
      adaptacion: "Segmentar a la población de Pitalito por nivel de saturación con Yider, por afinidad con otros precandidatos y por sensibilidad a temas de seguridad, infraestructura y corrupción.",
      objetivo: "Identificar grietas aprovechables.",
      focoOperativo: "Segmentación de Audiencia",
      prioridad: "Alta",
      tacticasPasoAPaso: [
        "Segmentar la población por nivel de saturación con la gestión de Yider Luna.",
        "Agrupar votantes según su grado de afinidad con otros precandidatos.",
        "Clasificar micro-audiencias hiper-sensibles a casos de corrupción del hospital.",
        "Identificar zonas preocupadas por el deterioro de la seguridad e infraestructura."
      ],
      analisisEjecutivo: "Encuentra las grietas de opinión aprovechables en cada grupo de votantes."
    },
    {
      id: "03",
      nombreOriginal: "Identificación de Conductas",
      adaptacion: "Analizar comportamientos digitales y voz a voz: qué se comparte, qué se cree sin verificar, qué genera indignación o cansancio.",
      objetivo: "Detectar disparadores emocionales.",
      focoOperativo: "Conducta & Emoción",
      prioridad: "Media",
      tacticasPasoAPaso: [
        "Analizar qué contenidos se comparten masivamente en WhatsApp sin verificar.",
        "Identificar palabras y conceptos que detonan indignación o cansancio.",
        "Mapear los hábitos de consumo de video corto en TikTok y Facebook.",
        "Evaluar la velocidad de respuesta ante rumores sobre la campaña de Sergio."
      ],
      analisisEjecutivo: "Detecta la psicología colectiva e impulsos emocionales de la ciudadanía de Pitalito."
    },
    {
      id: "04",
      nombreOriginal: "Arquitectura Narrativa",
      adaptacion: "Narrativa central: “El problema no es Sergio, el problema es el sistema de siempre”. Desviar el foco de Yider/Sergio hacia las debilidades de los demás.",
      objetivo: "Reposicionar a Sergio como el que “no es más de lo mismo”.",
      focoOperativo: "Relato Marco Central",
      prioridad: "Crítica",
      tacticasPasoAPaso: [
        "Instalar el relato: 'El problema no es Sergio, el problema es el sistema de siempre'.",
        "Demostrar la independencia de Sergio ante la contratación del hospital.",
        "Desviar el foco de atención hacia las debilidades de los demás actores políticos.",
        "Reposicionar a Sergio como el perfil técnico y renovador que rompe con lo tradicional."
      ],
      analisisEjecutivo: "Eje comunicacional que cambia el foco de juzgar a Sergio a juzgar al sistema de siempre."
    },
    {
      id: "05",
      nombreOriginal: "Mensajes Segmentados",
      adaptacion: "Mensajes diferenciados por segmento: unos atacan la falta de comunicación de Yider, otros exponen debilidades de José Ricardo Cruz y Sandra Hernández, otros resaltan el cansancio con la política tradicional.",
      objetivo: "Evitar mensaje único.",
      focoOperativo: "Mensajería Diferenciada",
      prioridad: "Alta",
      tacticasPasoAPaso: [
        "Línea Yider: Atacar la falta de comunicación y fallas de gestión de la alcaldía.",
        "Línea Cruz & Hernández: Exponer debilidades principales mediante memes y guerrillas digitales.",
        "Línea Cansancio: Resaltar el rechazo a la política tradicional.",
        "Línea Sergio: Enfatizar soluciones, transparencia e independencia."
      ],
      analisisEjecutivo: "Garantiza mensajes personalizados a la medida de cada tipo de votante."
    },
    {
      id: "06",
      nombreOriginal: "Militancia Digital",
      adaptacion: "Activación de redes propias + uso controlado de perfiles de apoyo. Defensa reactiva de Sergio + ataque preventivo a adversarios.",
      objetivo: "Mantener presencia constante sin que parezca ataque directo desde la campaña.",
      focoOperativo: "Guerrillas Digitales",
      prioridad: "Alta",
      tacticasPasoAPaso: [
        "Activar 'guerrillas digitales' (perfiles de apoyo, grupos cerrados y voz a voz).",
        "Desplegar defensa reactiva ante noticias falsas sobre la contratación del hospital.",
        "Ejecutar ataque preventivo a adversarios mediante memes de alta viralidad.",
        "Mantener presencia constante de forma que parezca indignación orgánica ciudadana."
      ],
      analisisEjecutivo: "Opera el blindaje defensivo y el desgaste de contrincantes de forma semi-orgánica."
    },
    {
      id: "07",
      nombreOriginal: "Redes de Distribución",
      adaptacion: "Grupos de WhatsApp, Facebook, Instagram, TikTok y voz a voz (líderes de barrio, taxistas, comerciantes, etc.).",
      objetivo: "Lograr circulación orgánica y semi-orgánica.",
      focoOperativo: "Distribución Multicanal",
      prioridad: "Crítica",
      tacticasPasoAPaso: [
        "Difundir memes y audios en grupos comunitarios de WhatsApp de barrios y veredas.",
        "Activar red de taxistas y comerciantes de Pitalito para voz a voz continuo.",
        "Producir contenidos de alta circulación en TikTok e Instagram.",
        "Generar debates y contrastes entre rivales en foros locales de Facebook."
      ],
      analisisEjecutivo: "Asegura una difusión fluida y capilar combinando lo digital con el voz a voz callejero."
    }
  ]
};

// Render Logic
document.addEventListener('DOMContentLoaded', () => {
  renderFasesEspecificas();
  renderKPIs();
  renderRetroalimentacion();
  renderProfiles();
  renderStages(dashboardData.etapas);
  setupEvents();
});

function renderFasesEspecificas() {
  const f1Container = document.getElementById('fase1-list');
  const f2Container = document.getElementById('fase2-list');

  if (f1Container) {
    f1Container.innerHTML = dashboardData.fasesEspecificas.fase1.puntos.map(p => `
      <li class="phase-list-item">${highlightText(p)}</li>
    `).join('');
  }

  if (f2Container) {
    f2Container.innerHTML = dashboardData.fasesEspecificas.fase2.puntos.map(p => `
      <li class="phase-list-item">${highlightText(p)}</li>
    `).join('');
  }
}

function highlightText(text) {
  return text
    .replace('debilidad principal', '<strong>debilidad principal</strong>')
    .replace('cotidiana', '<strong>cotidiana</strong>')
    .replace('memes', '<strong>memes</strong>')
    .replace('encuestas percibidas', '<strong>encuestas percibidas</strong>')
    .replace('mitos locales', '<strong>mitos locales</strong>')
    .replace('“guerrillas digitales”', '<strong>“guerrillas digitales”</strong>');
}

function renderKPIs() {
  const tbody = document.getElementById('kpis-tbody');
  if (!tbody) return;

  tbody.innerHTML = dashboardData.kpis.map(k => `
    <tr>
      <td><strong>${k.kpi}</strong></td>
      <td>${k.descripcion}</td>
      <td><span class="kpi-target-badge">${k.meta}</span></td>
    </tr>
  `).join('');
}

function renderRetroalimentacion() {
  const container = document.getElementById('feedback-container');
  if (!container) return;

  container.innerHTML = dashboardData.retroalimentacion.map(r => `
    <div class="feedback-card">
      <div class="feedback-condition">${r.regla}</div>
      <div class="feedback-text">⚡ <strong>${r.condicion}</strong></div>
      <div class="feedback-action"><strong>Acción de Ajuste:</strong> ${r.accion}</div>
    </div>
  `).join('');
}

function renderProfiles() {
  const container = document.getElementById('profiles-container');
  if (!container) return;

  container.innerHTML = dashboardData.perfilesPoliticos.map(p => `
    <div class="profile-card-exec">
      <div class="profile-header">
        <div class="avatar-badge">${p.avatarTag}</div>
        <div class="profile-title-block">
          <h3>${p.nombre}</h3>
          <p>${p.rol}</p>
        </div>
      </div>

      <div class="profile-subhead">Diagnóstico de Percepción</div>
      <div class="profile-info-box">${p.diagnosticoPercepcion}</div>

      <div class="profile-subhead">Narrativa Central / Desvío</div>
      <div class="profile-info-box" style="font-weight: 600; color: #090d16;">${p.narrativaCentral}</div>

      <div class="profile-subhead">Línea de Mensaje Segmentado</div>
      <div class="profile-info-box">${p.lineaMensaje}</div>

      <div class="profile-subhead">Acciones Operativas Clave</div>
      <ul style="padding-left: 18px; font-size: 13px; color: #344054; margin-top: 4px; line-height: 1.55;">
        ${p.accionesClave.map(a => `<li style="margin-bottom: 3px;">${a}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function renderStages(stages) {
  const container = document.getElementById('stages-container');
  if (!container) return;

  container.innerHTML = stages.map(s => `
    <div class="stage-card-exec" onclick="openDrawer('${s.id}')">
      <div>
        <div class="stage-card-top">
          <span class="stage-number-tag">ETAPA ${s.id}</span>
          <span style="font-size: 11px; font-weight: 700; color: #344054; text-transform: uppercase;">${s.prioridad}</span>
        </div>

        <h3 class="stage-name-exec">${s.nombreOriginal}</h3>

        <div class="stage-objective-exec">
          <div class="stage-objective-exec-label">Objetivo Específico Clarificado</div>
          <div class="stage-objective-exec-text">${s.objetivo}</div>
        </div>

        <div class="stage-body-exec">
          <strong>Adaptación a "Dinámica Sergio":</strong><br>
          ${s.adaptacion}
        </div>
      </div>

      <div class="stage-footer-exec">
        <span style="font-size: 12px; color: #667085;">${s.focoOperativo}</span>
        <button class="btn-stage-detail" onclick="event.stopPropagation(); openDrawer('${s.id}')">
          Desglose Técnico →
        </button>
      </div>
    </div>
  `).join('');
}

function setupEvents() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = dashboardData.etapas.filter(s => 
        s.nombreOriginal.toLowerCase().includes(q) ||
        s.adaptacion.toLowerCase().includes(q) ||
        s.objetivo.toLowerCase().includes(q) ||
        s.id.includes(q)
      );
      renderStages(filtered);
    });
  }
}

function openDrawer(stageId) {
  const stage = dashboardData.etapas.find(s => s.id === stageId);
  if (!stage) return;

  const content = document.getElementById('modal-drawer-content');
  content.innerHTML = `
    <div class="modal-header">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="stage-number-tag" style="font-size: 14px; padding: 4px 10px;">ETAPA ${stage.id}</span>
        <h2 style="font-size: 18px; font-weight: 700; color: #090d16;">${stage.nombreOriginal}</h2>
      </div>
      <button class="modal-close" onclick="closeDrawer()">✕</button>
    </div>

    <div style="margin-bottom: 20px;">
      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #667085; margin-bottom: 4px;">Adaptación Integral a "Dinámica Sergio"</div>
      <p style="font-size: 14px; color: #344054; line-height: 1.6; background: #f8fafc; padding: 14px; border-radius: 6px; border: 1px solid #eaecf0;">
        ${stage.adaptacion}
      </p>
    </div>

    <div class="stage-objective-exec" style="margin-bottom: 20px;">
      <div class="stage-objective-exec-label">Objetivo Específico Clarificado</div>
      <div class="stage-objective-exec-text" style="font-size: 14px; font-weight: 700; color: #090d16; margin-top: 2px;">${stage.objetivo}</div>
    </div>

    <div style="margin-bottom: 20px; background: #eff6ff; border: 1px solid #bfdbfe; padding: 14px; border-radius: 6px;">
      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #1d4ed8; margin-bottom: 4px;">Análisis & Contenido Crucial</div>
      <p style="font-size: 13px; color: #1e40af; line-height: 1.55;">${stage.analisisEjecutivo}</p>
    </div>

    <div style="margin-bottom: 20px;">
      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #667085; margin-bottom: 10px;">Tácticas Operativas Paso a Paso</div>
      <ul style="list-style: none; padding: 0;">
        ${stage.tacticasPasoAPaso.map(t => `
          <li style="font-size: 13px; color: #344054; margin-bottom: 8px; background: #ffffff; padding: 10px 12px; border-radius: 6px; border: 1px solid #eaecf0; display: flex; align-items: flex-start; gap: 8px;">
            <span style="color: #0f172a; font-weight: bold;">•</span>
            <span>${t}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  document.getElementById('modal-overlay').classList.add('open');
}

function closeDrawer() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function exportReport() {
  window.print();
}
