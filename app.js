/* ==========================================================================
   Asistencia ICVS · Iglesia Cristiana Visión Salvadora Inc.
   Motor de cálculo (compatible con Excel), UI móvil, Export/Import & Print
   ========================================================================== */

const STORAGE_KEY = 'vision_salvadora_asistencia_2027_v1';
const THEME_KEY = 'vision_salvadora_theme_v1';
const ADMIN_PASSWORD = 'jesusteama';
const MIN_SUMMARY_YEAR = 2026;

const INITIAL_PEOPLE = [
  { id: 'p-5', name: 'Alamna', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-6', name: 'Alexandra', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-7', name: 'Ana', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-8', name: 'Anderson', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-9', name: 'Basilia', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-10', name: 'Belkis', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-11', name: 'Benjamín', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-12', name: 'Edith Julenny', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-13', name: 'Francia', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-14', name: 'Jeremy', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-15', name: 'Jeslainy', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-16', name: 'Johanny', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-17', name: 'Leidy', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-18', name: 'María', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-19', name: 'Mariluz', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-20', name: 'Máxima', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-21', name: 'Nena', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-22', name: 'Pastor Luis Friman', grupo: 'Adulto', tipo: 'Miembro', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-23', name: 'Pastora Judith', grupo: 'Adulto', tipo: 'Miembro', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-24', name: 'Rosa', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-25', name: 'Solangi', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-26', name: 'Vianney', grupo: 'Joven', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} },
  { id: 'p-27', name: 'Xiomara', grupo: '', tipo: '', hermanoMayorId: '', whatsapp: '', sector: '', firstVisit: '', invitedBy: '', notes: '', marks: {} }
];

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

function getGoalsConfig(year) {
  return [
    { key: 'avgSunday', title: 'Promedio del domingo', target: '45 a 50', desc: `Domingos de ${year}` },
    { key: 'avgWednesday', title: 'Promedio del miércoles', target: '25', desc: `Miércoles de ${year}` },
    { key: 'newAtLeast1', title: 'Nuevas con ≥ 1 culto', target: '15', desc: `Primera vez en ${year}` },
    { key: 'newAtLeast3', title: 'Nuevas con ≥ 3 asistencias', target: '8', desc: `Nuevas de ${year}` },
    { key: 'ivisParents', title: 'Padres Ivis Kids (≥ 1)', target: '4', desc: `Familia Ivis Kids · Adulto (${year})` },
    { key: 'callCount', title: 'Para llamar esta semana', target: '—', desc: 'Lista en Llamar' }
  ];
}

function inferSessionTypeFromDate(isoDate, isActivity) {
  if (isActivity) return 'Actividad';
  if (!isoDate) return 'Culto';
  const [y, m, d] = isoDate.split('-').map(Number);
  const wd = new Date(y, m - 1, d).getDay();
  if (wd === 0) return 'Domingo';
  if (wd === 3) return 'Miércoles';
  return 'Culto';
}

function buildDefaultSessions2027() {
  const sessions = [];
  const start = new Date(2027, 0, 1);
  const end = new Date(2027, 11, 31);
  let idx = 0;

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const wd = d.getDay(); // 0 = Domingo, 3 = Miércoles
    if (wd === 0 || wd === 3) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const iso = `${y}-${m}-${day}`;
      sessions.push({
        key: `S_${idx++}`,
        date: iso,
        type: wd === 0 ? 'Domingo' : 'Miércoles',
        isActivity: false,
        label: ''
      });
    }
  }

  for (let i = 1; i <= 20; i++) {
    sessions.push({
      key: `ACT_${i}`,
      date: '',
      type: 'Actividad',
      isActivity: true,
      label: `Actividad ${i}`
    });
  }
  return sessions;
}

function cloneInitialState() {
  return {
    church: 'Iglesia Cristiana Visión Salvadora Inc.',
    year: 2027,
    people: INITIAL_PEOPLE.map(p => ({ ...p, marks: {} })),
    sessions: buildDefaultSessions2027(),
    lockedSessions: {},
    activeSessionKey: null
  };
}

let state = loadState();
let currentView = 'lista';
let listaFilter = 'todos';
let personasFilter = 'activos';
let llamarFilter = 'todos';
let cultosFilter = 'con-datos';
let editorModeEnabled = false;
let selectedSummaryYear = Number(state.year || 2027);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const def = cloneInitialState();
      def.activeSessionKey = findClosestSessionKey(def.sessions);
      return def;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.people) || !Array.isArray(parsed.sessions)) {
      throw new Error('Estructura inválida');
    }
    parsed.people = parsed.people.map(p => ({
      hermanoMayorId: '',
      ...p,
      marks: p.marks || {}
    }));
    parsed.lockedSessions = parsed.lockedSessions && typeof parsed.lockedSessions === 'object'
      ? parsed.lockedSessions
      : {};
    return parsed;
  } catch {
    const def = cloneInitialState();
    def.activeSessionKey = findClosestSessionKey(def.sessions);
    return def;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error(err);
    showToast('Error al guardar en el dispositivo');
  }
}

function isSessionLocked(sessionKey) {
  return Boolean(state.lockedSessions && state.lockedSessions[sessionKey]);
}

function getAvailableSummaryYears() {
  const years = new Set([MIN_SUMMARY_YEAR, 2027, new Date().getFullYear()]);
  if (state.year) years.add(Number(state.year));
  for (const s of state.sessions) {
    if (s.date && /^\d{4}-/.test(s.date)) {
      const y = Number(s.date.slice(0, 4));
      if (y >= MIN_SUMMARY_YEAR) years.add(y);
    }
  }
  for (const p of state.people) {
    if (p.firstVisit && /^\d{4}-/.test(p.firstVisit)) {
      const y = Number(p.firstVisit.slice(0, 4));
      if (y >= MIN_SUMMARY_YEAR) years.add(y);
    }
  }
  return Array.from(years).filter(y => !Number.isNaN(y) && y >= MIN_SUMMARY_YEAR).sort((a, b) => a - b);
}

function findClosestSessionKey(sessions) {
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const upcoming = sessions.find(s => !s.isActivity && s.date >= todayIso);
  return upcoming ? upcoming.key : sessions[0].key;
}

function shiftIsoDate(isoDate, deltaDays) {
  const base = isoDate || '2027-01-03';
  const [y, m, d] = base.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function ensureSessionForDate(isoDate, mode = 'Culto') {
  const isActivity = mode === 'Actividad';
  const existing = state.sessions.find(s => s.date === isoDate && Boolean(s.isActivity) === isActivity);
  if (existing) return existing;

  const key = isActivity ? `ACT_DATE_${isoDate}` : `DATE_${isoDate}`;
  const newSession = {
    key,
    date: isoDate,
    type: inferSessionTypeFromDate(isoDate, isActivity),
    isActivity,
    label: isActivity ? `Actividad (${formatDateShort(isoDate)})` : ''
  };
  state.sessions.push(newSession);
  state.sessions.sort((a, b) => {
    if (!a.date && !b.date) return a.key.localeCompare(b.key);
    if (!a.date) return 1;
    if (!b.date) return -1;
    return a.date.localeCompare(b.date);
  });
  return newSession;
}

function formatSessionTitle(s) {
  if (s.isActivity) {
    return s.date ? `${s.label || 'Actividad'} · ${formatDateShort(s.date)}` : (s.label || 'Actividad');
  }
  if (!s.date) return 'Culto';
  const [y, m, d] = s.date.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const short = dt.toLocaleDateString('es-DO', { weekday: 'short', day: '2-digit', month: 'short' });
  return `${short.charAt(0).toUpperCase() + short.slice(1)} · ${y}`;
}

function formatDateShort(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

function buildWhatsAppUrl(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits.length === 10 ? '1' + digits : digits}`;
}

function getHermanoMayor(person) {
  if (!person || person.tipo !== 'Nuevo' || !person.hermanoMayorId) return null;
  const mentor = state.people.find(x => x.id === person.hermanoMayorId);
  if (!mentor || mentor.tipo !== 'Miembro') return null;
  return mentor;
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/* ==========================================================================
   MOTOR DE CÁLCULO (Réplica Excel + racha consecutiva de ausencias)
   ========================================================================== */
function computeEngine(summaryYear = selectedSummaryYear) {
  const regularSessions = state.sessions.filter(s => !s.isActivity);
  const yearPrefix = `${summaryYear}-`;

  const orderedSessions = [...state.sessions].sort((a, b) => {
    if (!a.date && !b.date) return a.key.localeCompare(b.key);
    if (!a.date) return 1;
    if (!b.date) return -1;
    const cmp = a.date.localeCompare(b.date);
    if (cmp !== 0) return cmp;
    return Number(Boolean(a.isActivity)) - Number(Boolean(b.isActivity));
  });

  const bySession = state.sessions.map(s => {
    let presentes = 0, adultos = 0, jovenes = 0, ninos = 0, visitantes = 0, excusas = 0, ausentes = 0, sinMarcar = 0;

    for (const p of state.people) {
      if (!p.name.trim()) continue;
      const mark = p.marks[s.key] || '';
      if (mark === 'P') {
        presentes++;
        if (p.grupo === 'Adulto') adultos++;
        else if (p.grupo === 'Joven') jovenes++;
        else if (p.grupo === 'Niño') ninos++;
        if (p.tipo === 'Visitante' || p.tipo === 'Familia Ivis Kids') visitantes++;
      } else if (mark === 'E') {
        excusas++;
      } else if (mark === 'A') {
        ausentes++;
      } else {
        sinMarcar++;
      }
    }

    return {
      key: s.key,
      date: s.date,
      type: s.type,
      isActivity: s.isActivity,
      label: s.label,
      presentes,
      adultos,
      jovenes,
      ninos,
      visitantes,
      excusas,
      ausentes,
      sinMarcar
    };
  });

  const sessionMap = Object.fromEntries(bySession.map(x => [x.key, x]));

  let lastSundayDate = '';
  for (const s of regularSessions) {
    if (s.type === 'Domingo' && sessionMap[s.key].presentes > 0) {
      if (!lastSundayDate || s.date > lastSundayDate) lastSundayDate = s.date;
    }
  }
  const lastSundayMonth = lastSundayDate ? lastSundayDate.slice(0, 7) : '';

  const trackedSundayKeys = new Set(
    regularSessions
      .filter(s => s.type === 'Domingo' && sessionMap[s.key].presentes > 0 && lastSundayMonth && s.date.startsWith(lastSundayMonth))
      .map(s => s.key)
  );

  const personMetrics = {};
  const callList = [];

  for (const p of state.people) {
    let asistencias = 0;
    let asistenciasYear = 0;
    let ultimaVez = '';

    for (const s of state.sessions) {
      const mark = p.marks[s.key] || '';
      if (!s.isActivity && mark === 'P') {
        asistencias++;
        if (s.date && s.date.startsWith(yearPrefix)) asistenciasYear++;
        if (!ultimaVez || s.date > ultimaVez) ultimaVez = s.date;
      }
    }

    let consecutiveAbsences = 0;
    let streakBrokenByPresent = false;
    for (let i = orderedSessions.length - 1; i >= 0; i--) {
      const s = orderedSessions[i];
      const mark = p.marks[s.key] || '';
      if (!mark) continue; // días sin pasar lista no rompen ni suman
      if (mark === 'P') {
        streakBrokenByPresent = true;
        break;
      }
      if (mark === 'E') continue; // excusa no cuenta como falta
      if (mark === 'A') consecutiveAbsences++;
    }

    const absentCount = consecutiveAbsences;

    let missedSundays = 0;
    const isEmpty = !p.name.trim();
    const isInactive = p.tipo === 'Inactivo';
    const isVisitor = p.tipo === 'Visitante';
    const isNuevo = p.tipo === 'Nuevo';

    if (!isEmpty && !isInactive && trackedSundayKeys.size > 0) {
      for (const s of regularSessions) {
        if (!trackedSundayKeys.has(s.key)) continue;
        if (p.firstVisit && s.date < p.firstVisit) continue;
        const mark = p.marks[s.key] || '';
        if (mark !== 'P' && mark !== 'E') missedSundays++;
      }
    }

    const hasTwoOrMoreAbsences = !isEmpty && !isInactive && !streakBrokenByPresent && consecutiveAbsences >= 2;
    const categories = [];
    if (!isEmpty && !isInactive) {
      if (isNuevo) categories.push('Nuevo');
      if (hasTwoOrMoreAbsences) categories.push('Ausencias');
      if (isVisitor) categories.push('Visitante');
    }

    const seguimiento = hasTwoOrMoreAbsences
      ? 'Llamar'
      : (isNuevo ? 'Nuevo' : (isVisitor && !isEmpty ? 'Visitante' : ''));

    const metric = {
      asistencias,
      asistenciasYear,
      ultimaVez,
      seguimiento,
      missedSundays,
      absentCount,
      categories,
      isNuevo,
      isVisitorOnly: isVisitor && !hasTwoOrMoreAbsences && !isNuevo
    };
    personMetrics[p.id] = metric;

    if (categories.length > 0) {
      callList.push({ person: p, ...metric });
    }
  }

  const sundaysWithData = bySession.filter(x => x.type === 'Domingo' && x.presentes > 0 && x.date && x.date.startsWith(yearPrefix));
  const wednesdaysWithData = bySession.filter(x => x.type === 'Miércoles' && x.presentes > 0 && x.date && x.date.startsWith(yearPrefix));

  const avgSunday = sundaysWithData.length
    ? Math.round(sundaysWithData.reduce((a, b) => a + b.presentes, 0) / sundaysWithData.length)
    : null;

  const avgWednesday = wednesdaysWithData.length
    ? Math.round(wednesdaysWithData.reduce((a, b) => a + b.presentes, 0) / wednesdaysWithData.length)
    : null;

  const newAtLeast1 = state.people.filter(p => p.firstVisit && p.firstVisit.startsWith(yearPrefix) && (personMetrics[p.id]?.asistenciasYear || 0) >= 1).length;
  const newAtLeast3 = state.people.filter(p => p.firstVisit && p.firstVisit.startsWith(yearPrefix) && (personMetrics[p.id]?.asistenciasYear || 0) >= 3).length;
  const ivisParents = state.people.filter(p => p.tipo === 'Familia Ivis Kids' && p.grupo === 'Adulto' && (personMetrics[p.id]?.asistenciasYear || 0) >= 1).length;

  const monthly = MONTHS_ES.map((name, i) => {
    const mm = String(i + 1).padStart(2, '0');
    const prefix = `${summaryYear}-${mm}-`;
    const doms = bySession.filter(x => x.type === 'Domingo' && x.presentes > 0 && x.date && x.date.startsWith(prefix));
    const miers = bySession.filter(x => x.type === 'Miércoles' && x.presentes > 0 && x.date && x.date.startsWith(prefix));
    const nuevas = state.people.filter(p => p.firstVisit && p.firstVisit.startsWith(prefix)).length;

    return {
      month: name,
      domCount: doms.length,
      domAvg: doms.length ? Math.round(doms.reduce((a, b) => a + b.presentes, 0) / doms.length) : null,
      mierCount: miers.length,
      mierAvg: miers.length ? Math.round(miers.reduce((a, b) => a + b.presentes, 0) / miers.length) : null,
      nuevas
    };
  });

  return {
    summaryYear,
    bySession,
    sessionMap,
    lastSundayDate,
    lastSundayMonth,
    trackedSundayKeys,
    personMetrics,
    callList,
    goals: {
      avgSunday: avgSunday === null ? '—' : avgSunday,
      avgWednesday: avgWednesday === null ? '—' : avgWednesday,
      newAtLeast1,
      newAtLeast3,
      ivisParents,
      callCount: callList.length
    },
    monthly
  };
}

/* ==========================================================================
   RENDERIZADO
   ========================================================================== */
function renderAll() {
  const engine = computeEngine(selectedSummaryYear);
  renderSessionPicker(engine);
  renderListaView(engine);
  renderPersonasView(engine);
  renderLlamarView(engine);
  renderCultosView(engine);
  renderResumenView(engine);
  renderEditorMenuState();
  updateBadges(engine);
}

function renderEditorMenuState() {
  const btn = document.getElementById('btnToggleEditorMode');
  const title = document.getElementById('editorModeTitle');
  const desc = document.getElementById('editorModeDesc');
  if (!btn || !title || !desc) return;

  btn.classList.toggle('editor-active', editorModeEnabled);
  title.textContent = editorModeEnabled ? 'Modo Editor (Activado)' : 'Modo Editor (Desactivado)';
  desc.textContent = editorModeEnabled
    ? 'Puedes borrar personas y editar días guardados · Toca para desactivar'
    : 'Requiere contraseña para habilitar el borrado y edición de días guardados';
}

function updateBadges(engine) {
  const count = engine.callList.length;
  const navBadge = document.getElementById('navLlamarBadge');
  const headerBadge = document.getElementById('llamarHeaderBadge');
  navBadge.textContent = count;
  navBadge.classList.toggle('hidden', count === 0);
  headerBadge.textContent = count;
}

function syncListaFilterControls() {
  document.querySelectorAll('#listaStatFilters [data-stat-filter]').forEach(btn => {
    const isActive = listaFilter === btn.dataset.statFilter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('#listaFilterChips .chip').forEach(chip => {
    const isActive = listaFilter === chip.dataset.filter;
    chip.classList.toggle('active', isActive);
  });
}

function renderSessionPicker(engine) {
  if (!state.activeSessionKey || !engine.sessionMap[state.activeSessionKey]) {
    state.activeSessionKey = state.sessions[0].key;
  }

  const current = state.sessions.find(s => s.key === state.activeSessionKey) || state.sessions[0];
  const stat = engine.sessionMap[current.key];
  const locked = isSessionLocked(current.key);

  const dateInput = document.getElementById('sessionDateInput');
  const typeSelect = document.getElementById('sessionTypeSelect');
  if (dateInput && current.date) dateInput.value = current.date;
  if (typeSelect) typeSelect.value = current.isActivity ? 'Actividad' : 'Culto';

  const badge = document.getElementById('sessionTypeBadge');
  badge.textContent = current.isActivity ? 'Actividad' : inferSessionTypeFromDate(current.date, false);
  badge.className = `pill ${current.isActivity ? 'pill-purple' : (badge.textContent === 'Domingo' ? 'pill-blue' : 'pill-neutral')}`;

  const actName = document.getElementById('sessionActivityName');
  if (current.isActivity) {
    actName.textContent = current.label || 'Actividad especial';
    actName.classList.remove('hidden');
  } else {
    actName.classList.add('hidden');
  }

  const dot = document.getElementById('sessionMonthDot');
  dot.classList.toggle('hidden', !engine.trackedSundayKeys.has(current.key));

  const lockBadge = document.getElementById('sessionLockBadge');
  if (lockBadge) {
    lockBadge.classList.toggle('hidden', !locked);
    lockBadge.className = `pill ${locked ? 'pill-success' : 'pill-neutral'}`;
    lockBadge.textContent = locked ? 'Guardado' : 'Abierto';
  }

  document.getElementById('btnRenameActivity').classList.toggle('hidden', !current.isActivity);

  document.getElementById('statPresentes').textContent = stat.presentes;
  document.getElementById('statAusentes').textContent = stat.ausentes;
  document.getElementById('statExcusas').textContent = stat.excusas;
  document.getElementById('statSinMarcar').textContent = stat.sinMarcar;
  syncListaFilterControls();
}

function renderSessionSaveBar(sessionKey) {
  const bar = document.getElementById('sessionSaveBar');
  const title = document.getElementById('sessionSaveTitle');
  const hint = document.getElementById('sessionSaveHint');
  const btnSave = document.getElementById('btnSaveSessionDay');
  const btnEdit = document.getElementById('btnEditSessionDay');
  if (!bar || !title || !hint || !btnSave || !btnEdit) return;

  const locked = isSessionLocked(sessionKey);
  bar.classList.toggle('is-locked', locked);

  if (locked) {
    title.textContent = 'Día guardado y bloqueado';
    hint.textContent = editorModeEnabled
      ? 'Modo Editor activo: pulsa Editar para desbloquear y cambiar marcas.'
      : 'Las marcas de este día están protegidas. Activa Modo Editor para editar.';
    btnSave.textContent = 'Guardado';
    btnSave.classList.add('saved-state');
    btnSave.disabled = true;
    btnEdit.classList.toggle('hidden', !editorModeEnabled);
  } else {
    title.textContent = 'Lista abierta';
    hint.textContent = 'Al guardar, se bloquean Presente, Ausente y Excusa de este día.';
    btnSave.textContent = 'Guardar';
    btnSave.classList.remove('saved-state');
    btnSave.disabled = false;
    btnEdit.classList.add('hidden');
  }
}

function renderListaView(engine) {
  syncListaFilterControls();
  const q = document.getElementById('searchLista').value.trim().toLowerCase();
  const key = state.activeSessionKey;
  const locked = isSessionLocked(key);

  const filtered = state.people.filter(p => {
    if (!p.name.trim()) return false;
    const mark = p.marks[key] || '';
    if (q) {
      const hay = `${p.name} ${p.sector} ${p.grupo} ${p.tipo}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (listaFilter === 'sin-marcar') return mark === '';
    if (listaFilter === 'P' || listaFilter === 'A' || listaFilter === 'E') return mark === listaFilter;
    if (listaFilter === 'Adulto' || listaFilter === 'Joven' || listaFilter === 'Niño') return p.grupo === listaFilter;
    if (listaFilter === 'Nuevo' || listaFilter === 'Visitante' || listaFilter === 'Familia Ivis Kids') return p.tipo === listaFilter;
    return p.tipo !== 'Inactivo';
  });

  const listEl = document.getElementById('attendanceList');
  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">No hay personas que coincidan con este filtro.</div>`;
    renderSessionSaveBar(key);
    return;
  }

  listEl.innerHTML = filtered.map(p => {
    const mark = p.marks[key] || '';
    const m = engine.personMetrics[p.id];
    const callTag = m.seguimiento === 'Llamar' ? `<span class="pill pill-danger">Llamar</span>` : '';
    const groupTag = p.grupo ? `<span class="pill pill-neutral">${escapeHtml(p.grupo)}</span>` : '';
    const typeClass = p.tipo === 'Visitante' ? 'pill-visitor' : (p.tipo === 'Nuevo' ? 'pill-nuevo' : 'pill-blue');
    const typeTag = p.tipo ? `<span class="pill ${typeClass}">${escapeHtml(p.tipo)}</span>` : '';
    const mentor = getHermanoMayor(p);
    const disabledAttr = locked ? 'disabled' : '';

    return `
      <article class="person-card status-${mark} ${locked ? 'locked' : ''}">
        <div class="person-top">
          <div>
            <h3 class="person-name">${escapeHtml(p.name)} ${callTag}</h3>
            <div class="person-meta">
              ${groupTag}${typeTag}
              <span>${m.asistencias} asist.</span>
              ${mentor ? `<span>· Hno/a Mayor: ${escapeHtml(mentor.name)}</span>` : ''}
              ${p.sector ? `<span>· ${escapeHtml(p.sector)}</span>` : ''}
            </div>
          </div>
          <button type="button" class="icon-btn" onclick="openPersonModal('${p.id}')" title="Editar persona" aria-label="Editar ${escapeHtml(p.name)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
        </div>
        <div class="mark-group" role="group" aria-label="Marcar asistencia de ${escapeHtml(p.name)}">
          <button type="button" class="mark-btn ${mark === 'P' ? 'active' : ''}" data-mark="P" ${disabledAttr} onclick="setMark('${p.id}', 'P')">P · Presente</button>
          <button type="button" class="mark-btn ${mark === 'A' ? 'active' : ''}" data-mark="A" ${disabledAttr} onclick="setMark('${p.id}', 'A')">A · Ausente</button>
          <button type="button" class="mark-btn ${mark === 'E' ? 'active' : ''}" data-mark="E" ${disabledAttr} onclick="setMark('${p.id}', 'E')">E · Excusa</button>
        </div>
      </article>
    `;
  }).join('');

  renderSessionSaveBar(key);
}

function updatePersonasCounts() {
  const counts = {
    activos: state.people.filter(p => p.tipo !== 'Inactivo').length,
    todos: state.people.length,
    Miembro: state.people.filter(p => p.tipo === 'Miembro').length,
    Nuevo: state.people.filter(p => p.tipo === 'Nuevo').length,
    Visitante: state.people.filter(p => p.tipo === 'Visitante').length,
    'Familia Ivis Kids': state.people.filter(p => p.tipo === 'Familia Ivis Kids').length,
    Inactivo: state.people.filter(p => p.tipo === 'Inactivo').length,
    'sin-tipo': state.people.filter(p => !p.tipo).length
  };

  const map = {
    'pCount-activos': counts.activos,
    'pCount-todos': counts.todos,
    'pCount-Miembro': counts.Miembro,
    'pCount-Nuevo': counts.Nuevo,
    'pCount-Visitante': counts.Visitante,
    'pCount-Ivis': counts['Familia Ivis Kids'],
    'pCount-Inactivo': counts.Inactivo,
    'pCount-sin-tipo': counts['sin-tipo']
  };

  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

function renderPersonasView(engine) {
  updatePersonasCounts();
  const q = document.getElementById('searchPersonas').value.trim().toLowerCase();
  document.getElementById('totalPersonasCount').textContent = state.people.length;

  const filtered = state.people.filter(p => {
    if (q) {
      const mentor = getHermanoMayor(p);
      const hay = `${p.name} ${p.whatsapp} ${p.sector} ${p.invitedBy} ${p.notes} ${mentor?.name || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (personasFilter === 'activos') return p.tipo !== 'Inactivo';
    if (personasFilter === 'sin-tipo') return !p.tipo;
    if (personasFilter === 'todos') return true;
    return p.tipo === personasFilter;
  });

  const el = document.getElementById('peopleList');
  if (!filtered.length) {
    el.innerHTML = `<div class="empty-state">No hay personas en este filtro.</div>`;
    return;
  }

  el.innerHTML = filtered.map(p => {
    const m = engine.personMetrics[p.id];
    const tipoBadge = p.tipo
      ? `<span class="pill ${p.tipo === 'Inactivo' ? 'pill-neutral' : (p.tipo === 'Visitante' ? 'pill-visitor' : (p.tipo === 'Nuevo' ? 'pill-nuevo' : 'pill-blue'))}">${escapeHtml(p.tipo)}</span>`
      : `<span class="pill pill-neutral">Sin tipo</span>`;
    const grupoBadge = p.grupo ? `<span class="pill pill-purple">${escapeHtml(p.grupo)}</span>` : '';
    const callBadge = m.seguimiento === 'Llamar' ? `<span class="pill pill-danger">Llamar</span>` : '';
    const mentor = getHermanoMayor(p);
    const mentorWa = mentor ? buildWhatsAppUrl(mentor.whatsapp) : '';
    const waHref = buildWhatsAppUrl(p.whatsapp);
    const hasPhone = Boolean((p.whatsapp || '').trim());

    const actions = [];
    if (hasPhone) {
      actions.push(`<button type="button" class="action-link copy" onclick="copyPhoneNumber('${escapeAttr(p.whatsapp)}')">Copiar número</button>`);
    }
    if (waHref) {
      actions.push(`<a class="action-link whatsapp" href="${waHref}" target="_blank" rel="noopener">WhatsApp</a>`);
    }
    if (p.tipo === 'Nuevo' && mentor) {
      if (mentorWa) {
        actions.push(`<a class="action-link mentor" href="${mentorWa}" target="_blank" rel="noopener">Hno/a Mayor · WhatsApp</a>`);
      } else {
        actions.push(`<button type="button" class="action-link mentor" onclick="openPersonModal('${mentor.id}')">Hno/a Mayor: ${escapeHtml(mentor.name)}</button>`);
      }
    }
    if (editorModeEnabled) {
      actions.push(`<button type="button" class="action-link delete" onclick="deletePerson('${p.id}')">Borrar</button>`);
    }

    return `
      <article class="person-card" onclick="openPersonModal('${p.id}')" style="cursor:pointer;">
        <div class="person-top">
          <div>
            <h3 class="person-name">${escapeHtml(p.name)} ${callBadge}</h3>
            <div class="person-meta">
              ${grupoBadge}${tipoBadge}
              <span>${m.asistencias} asist.</span>
              <span>· Última: ${formatDateShort(m.ultimaVez)}</span>
              ${mentor ? `<span>· Hno/a Mayor: ${escapeHtml(mentor.name)}</span>` : ''}
              ${p.whatsapp ? `<span>· ${escapeHtml(p.whatsapp)}</span>` : ''}
            </div>
          </div>
        </div>
        ${actions.length ? `
          <div class="card-actions" onclick="event.stopPropagation();">
            ${actions.join('')}
          </div>
        ` : ''}
      </article>
    `;
  }).join('');
}

function updateLlamarCounts(engine) {
  const counts = {
    todos: engine.callList.length,
    Nuevo: engine.callList.filter(x => x.categories.includes('Nuevo')).length,
    Ausencias: engine.callList.filter(x => x.categories.includes('Ausencias')).length,
    Visitante: engine.callList.filter(x => x.categories.includes('Visitante')).length
  };

  Object.entries(counts).forEach(([key, val]) => {
    const el = document.getElementById(`lCount-${key}`);
    if (el) el.textContent = val;
  });
}

function renderLlamarView(engine) {
  updateLlamarCounts(engine);

  const ctx = document.getElementById('llamarContextText');
  ctx.innerHTML = `Se listan quienes tienen <strong>2+ ausencias consecutivas (A)</strong>, los <strong>Nuevos</strong> (verde azulado) y los <strong>Visitantes</strong> (morado). La excusa (<strong>E</strong>) no cuenta como falta y venir (<strong>P</strong>) limpia la racha.`;

  const q = (document.getElementById('searchLlamar')?.value || '').trim().toLowerCase();

  const filtered = engine.callList.filter(({ person: p, categories }) => {
    if (llamarFilter !== 'todos' && !categories.includes(llamarFilter)) {
      return false;
    }
    if (q) {
      const mentor = getHermanoMayor(p);
      const hay = `${p.name} ${p.sector} ${p.invitedBy} ${p.notes} ${mentor?.name || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const listEl = document.getElementById('llamarList');
  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">No hay personas en Llamar con este filtro o búsqueda.</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(({ person: p, ultimaVez, absentCount, categories }) => {
    const waHref = buildWhatsAppUrl(p.whatsapp);
    const hasAusencias = categories.includes('Ausencias');
    const isNuevo = categories.includes('Nuevo');
    const isVisitor = categories.includes('Visitante');

    const cardClass = hasAusencias ? 'status-A' : (isNuevo ? 'status-nuevo' : 'status-visitor');
    const badges = [];
    if (isNuevo) badges.push(`<span class="pill pill-nuevo">Nuevo</span>`);
    if (hasAusencias) badges.push(`<span class="pill pill-danger">${absentCount} ausencias</span>`);
    if (isVisitor) badges.push(`<span class="pill pill-visitor">Visitante</span>`);

    const mentor = getHermanoMayor(p);
    const mentorWa = mentor ? buildWhatsAppUrl(mentor.whatsapp) : '';

    return `
      <article class="person-card ${cardClass}">
        <div class="person-top">
          <div>
            <h3 class="person-name">${escapeHtml(p.name)} ${badges.join(' ')}</h3>
            <div class="person-meta">
              ${p.sector ? `<span>Sector: ${escapeHtml(p.sector)}</span>` : ''}
              <span>· Última vez: ${formatDateShort(ultimaVez)}</span>
              ${mentor ? `<span>· Hno/a Mayor: ${escapeHtml(mentor.name)}</span>` : ''}
              ${p.invitedBy ? `· Invitado por: ${escapeHtml(p.invitedBy)}` : ''}
            </div>
            ${p.notes ? `<div class="person-meta"><em>${escapeHtml(p.notes)}</em></div>` : ''}
          </div>
          <button type="button" class="icon-btn" onclick="openPersonModal('${p.id}')" aria-label="Editar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
        </div>
        <div class="card-actions">
          ${p.whatsapp ? `<button type="button" class="action-link copy" onclick="copyPhoneNumber('${escapeAttr(p.whatsapp)}')">Copiar número</button>` : ''}
          ${waHref ? `<a class="action-link whatsapp" href="${waHref}" target="_blank" rel="noopener">WhatsApp</a>` : `<button type="button" class="action-link" onclick="openPersonModal('${p.id}')">Agregar WhatsApp</button>`}
          ${isNuevo && mentor ? (
            mentorWa
              ? `<a class="action-link mentor" href="${mentorWa}" target="_blank" rel="noopener">Contactar Hno/a Mayor</a>`
              : `<button type="button" class="action-link mentor" onclick="openPersonModal('${mentor.id}')">Hno/a Mayor sin WA</button>`
          ) : ''}
          <button type="button" class="action-link" onclick="jumpToSessionAndEdit('${p.id}')">Ver / Editar</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderCultosView(engine) {
  const items = engine.bySession.filter(s => {
    if (cultosFilter === 'con-datos') return s.presentes > 0 || s.excusas > 0 || s.ausentes > 0;
    if (cultosFilter === 'todos') return true;
    return s.type === cultosFilter;
  });

  const el = document.getElementById('cultosList');
  if (!items.length) {
    el.innerHTML = `<div class="empty-state">Todavía no hay cultos registrados con este filtro.</div>`;
    return;
  }

  el.innerHTML = items.map(s => `
    <article class="culto-card" onclick="selectSessionAndGoLista('${s.key}')" style="cursor:pointer;">
      <div class="culto-head">
        <div>
          <span class="culto-date">${escapeHtml(formatSessionTitle(s))}</span>
          <span class="pill pill-neutral" style="margin-left:6px;">${escapeHtml(s.type)}</span>
          ${isSessionLocked(s.key) ? `<span class="pill pill-success" style="margin-left:4px;">Guardado</span>` : ''}
        </div>
        <span class="culto-total">${s.presentes} P</span>
      </div>
      <div class="culto-breakdown">
        <div><strong>${s.adultos}</strong><span>Adultos</span></div>
        <div><strong>${s.jovenes}</strong><span>Jóvenes</span></div>
        <div><strong>${s.ninos}</strong><span>Niños</span></div>
        <div><strong>${s.visitantes}</strong><span>Visit.</span></div>
        <div><strong>${s.excusas}</strong><span>Excusas</span></div>
        <div><strong>${s.ausentes}</strong><span>Ausent.</span></div>
      </div>
    </article>
  `).join('');
}

function renderSummaryYearOptions() {
  const select = document.getElementById('summaryYearSelect');
  if (!select) return;
  const years = getAvailableSummaryYears();
  if (!years.includes(selectedSummaryYear)) {
    selectedSummaryYear = years[years.length - 1] || MIN_SUMMARY_YEAR;
  }
  select.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
  select.value = String(selectedSummaryYear);
}

function renderResumenView(engine) {
  renderSummaryYearOptions();
  const titleEl = document.getElementById('summaryTitle');
  const headingEl = document.getElementById('monthlyHeading');
  if (titleEl) titleEl.textContent = `Resumen ${engine.summaryYear}`;
  if (headingEl) headingEl.textContent = `Mes por mes · ${engine.summaryYear}`;

  const goalsGrid = document.getElementById('goalsGrid');
  goalsGrid.innerHTML = getGoalsConfig(engine.summaryYear).map(g => `
    <div class="goal-card">
      <p class="goal-title">${escapeHtml(g.title)}</p>
      <div class="goal-value">${engine.goals[g.key]}</div>
      <div class="goal-target">Meta ${engine.summaryYear}: ${escapeHtml(g.target)} · ${escapeHtml(g.desc)}</div>
    </div>
  `).join('');

  const tbody = document.getElementById('monthlyTableBody');
  tbody.innerHTML = engine.monthly.map(m => `
    <tr>
      <td><strong>${m.month}</strong></td>
      <td class="num">${m.domCount}</td>
      <td class="num">${m.domAvg === null ? '—' : m.domAvg}</td>
      <td class="num">${m.mierCount}</td>
      <td class="num">${m.mierAvg === null ? '—' : m.mierAvg}</td>
      <td class="num">${m.nuevas}</td>
    </tr>
  `).join('');
}

/* ==========================================================================
   ACCIONES E INTERACCIONES
   ========================================================================== */
function setMark(personId, mark) {
  const key = state.activeSessionKey;
  if (isSessionLocked(key)) {
    showToast('Día guardado · Activa Modo Editor y pulsa Editar');
    return;
  }
  const person = state.people.find(p => p.id === personId);
  if (!person) return;
  if (person.marks[key] === mark) {
    delete person.marks[key];
  } else {
    person.marks[key] = mark;
  }
  saveState();
  renderAll();
}

function lockCurrentSessionDay() {
  const key = state.activeSessionKey;
  if (!key) return;
  state.lockedSessions = state.lockedSessions || {};
  state.lockedSessions[key] = true;
  saveState();
  renderAll();
  showToast('Día guardado y bloqueado');
}

function unlockCurrentSessionDay() {
  if (!editorModeEnabled) {
    showToast('Activa el Modo Editor para editar días guardados');
    return;
  }
  const key = state.activeSessionKey;
  if (!key || !state.lockedSessions) return;
  delete state.lockedSessions[key];
  saveState();
  renderAll();
  showToast('Edición habilitada para este día');
}

function copyPhoneNumber(phone) {
  const clean = String(phone || '').trim();
  if (!clean) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(clean)
      .then(() => showToast(`Número copiado: ${clean}`))
      .catch(() => fallbackCopy(clean));
  } else {
    fallbackCopy(clean);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`Número copiado: ${text}`);
  } catch {
    showToast('No se pudo copiar el número');
  }
  document.body.removeChild(ta);
}

function selectSessionAndGoLista(key) {
  state.activeSessionKey = key;
  saveState();
  switchView('lista');
  renderAll();
}

function jumpToSessionAndEdit(personId) {
  openPersonModal(personId);
}

function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function populateHermanoMayorOptions(currentPersonId = '', selectedId = '', searchQuery = '') {
  const select = document.getElementById('personHermanoMayor');
  const hint = document.getElementById('hermanoMayorCountHint');
  if (!select) return;

  const normalizedQuery = normalizeText(searchQuery);

  const menteeCounts = {};
  for (const person of state.people) {
    if (person.tipo === 'Nuevo' && person.hermanoMayorId) {
      menteeCounts[person.hermanoMayorId] = (menteeCounts[person.hermanoMayorId] || 0) + 1;
    }
  }

  const allMembers = state.people
    .filter(p => p.tipo === 'Miembro' && p.id !== currentPersonId && p.name.trim())
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));

  const filteredMembers = normalizedQuery
    ? allMembers.filter(m => {
        const hay = normalizeText(`${m.name} ${m.whatsapp || ''} ${m.sector || ''}`);
        return hay.includes(normalizedQuery) || m.id === selectedId;
      })
    : allMembers;

  if (hint) {
    hint.textContent = normalizedQuery
      ? `${filteredMembers.length} de ${allMembers.length} miembros`
      : `${allMembers.length} miembros`;
  }

  const options = [`<option value="">${filteredMembers.length ? '— Sin asignar —' : '— Sin coincidencias —'}</option>`];

  for (const m of filteredMembers) {
    const parts = [m.name];
    if (m.whatsapp) parts.push(m.whatsapp);
    const assigned = menteeCounts[m.id] || 0;
    if (assigned > 0) parts.push(`${assigned} ${assigned === 1 ? 'nuevo' : 'nuevos'}`);
    options.push(`<option value="${escapeHtml(m.id)}">${escapeHtml(parts.join(' · '))}</option>`);
  }

  select.innerHTML = options.join('');
  select.value = selectedId && allMembers.some(m => m.id === selectedId) ? selectedId : '';
}

function syncHermanoMayorField(currentPersonId = '', selectedId = '', resetSearch = false) {
  const typeVal = document.getElementById('personType').value;
  const wrap = document.getElementById('hermanoMayorGroup');
  const select = document.getElementById('personHermanoMayor');
  const searchInput = document.getElementById('personHermanoMayorSearch');
  if (!wrap || !select) return;

  if (typeVal === 'Nuevo') {
    if (resetSearch && searchInput) searchInput.value = '';
    const query = searchInput ? searchInput.value : '';
    populateHermanoMayorOptions(currentPersonId, selectedId, query);
    wrap.classList.remove('hidden');
  } else {
    wrap.classList.add('hidden');
    if (searchInput) searchInput.value = '';
    select.value = '';
  }
}

function openPersonModal(personId = null) {
  const form = document.getElementById('personForm');
  form.reset();
  const preview = document.getElementById('personStatsPreview');

  if (personId) {
    const p = state.people.find(x => x.id === personId);
    if (!p) return;
    document.getElementById('personModalTitle').textContent = 'Editar persona';
    document.getElementById('personId').value = p.id;
    document.getElementById('personName').value = p.name;
    document.getElementById('personGroup').value = p.grupo || '';
    document.getElementById('personType').value = p.tipo || '';
    syncHermanoMayorField(p.id, p.hermanoMayorId || '', true);
    document.getElementById('personWhatsapp').value = p.whatsapp || '';
    document.getElementById('personFirstVisit').value = p.firstVisit || '';
    document.getElementById('personSector').value = p.sector || '';
    document.getElementById('personInvitedBy').value = p.invitedBy || '';
    document.getElementById('personNotes').value = p.notes || '';

    const engine = computeEngine(selectedSummaryYear);
    const m = engine.personMetrics[p.id];
    document.getElementById('previewAsistencias').textContent = m.asistencias;
    document.getElementById('previewUltima').textContent = formatDateShort(m.ultimaVez);
    document.getElementById('previewEstado').textContent = m.seguimiento || 'Al día';
    preview.classList.remove('hidden');
  } else {
    document.getElementById('personModalTitle').textContent = 'Nueva persona';
    document.getElementById('personId').value = '';
    document.getElementById('personType').value = 'Visitante';
    syncHermanoMayorField('', '', true);
    preview.classList.add('hidden');
  }

  openModal('personModal');
}

function verifyAdminPassword(actionLabel) {
  const input = prompt(`Contraseña requerida para ${actionLabel}:`);
  if (input === null) return false;
  if (input !== ADMIN_PASSWORD) {
    showToast('Contraseña incorrecta');
    return false;
  }
  return true;
}

function deletePerson(personId) {
  if (!editorModeEnabled) {
    showToast('Activa el Modo Editor primero');
    return;
  }
  const person = state.people.find(p => p.id === personId);
  if (!person) return;
  if (!confirm(`¿Borrar permanentemente a "${person.name}" y su historial de asistencia?`)) return;

  state.people = state.people.filter(p => p.id !== personId);
  state.people.forEach(p => {
    if (p.hermanoMayorId === personId) p.hermanoMayorId = '';
  });

  saveState();
  renderAll();
  showToast(`"${person.name}" eliminada`);
}

/* ==========================================================================
   EXPORTAR / IMPORTAR
   ========================================================================== */
function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  downloadBlob(blob, 'asistencia-icvs-2027.json');
  showToast('Respaldo JSON exportado');
}

function exportCsv() {
  const engine = computeEngine(selectedSummaryYear);
  const headers = ['Nombre', 'Grupo', 'Tipo', 'Hermano/a Mayor', 'WhatsApp', 'Sector', 'Primera vez', 'Invitado por', 'Notas', 'Asistencias', 'Última vez', 'Ausencias (A)', 'Seguimiento'];
  const sessionHeaders = state.sessions.map(s => s.isActivity ? s.label : s.date);
  const rows = [headers.concat(sessionHeaders)];

  for (const p of state.people) {
    const m = engine.personMetrics[p.id];
    const mentor = getHermanoMayor(p);
    const base = [
      p.name, p.grupo, p.tipo, mentor ? mentor.name : '', p.whatsapp, p.sector, p.firstVisit, p.invitedBy, p.notes,
      m.asistencias, m.ultimaVez, m.absentCount, m.seguimiento
    ];
    const marks = state.sessions.map(s => p.marks[s.key] || '');
    rows.push(base.concat(marks));
  }

  const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, 'registro-asistencia-icvs-2027.csv');
  showToast('CSV listo para Excel');
}

function isApkBuilderWebView() {
  const ua = navigator.userAgent || '';
  return /wv|WebView/i.test(ua) && /Android/i.test(ua);
}

async function downloadBlob(blob, filename) {
  if (!isApkBuilderWebView()) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return;
  }

  try {
    const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: filename });
      showToast(`Listo para guardar: ${filename}`);
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }

  try {
    const text = await blob.text();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    showToast(`APK Builder bloquea blob: · ${filename} copiado al portapapeles`);
  } catch {
    showToast('En la APK no se puede descargar directo; usa el navegador para exportar');
  }
}

/* ==========================================================================
   IMPRESIÓN LIMPIA (@media print)
   ========================================================================== */
function printReport(type) {
  const engine = computeEngine(selectedSummaryYear);
  const area = document.getElementById('printArea');
  const today = new Date().toLocaleDateString('es-DO');

  let title = '';
  let subtitle = state.church;
  let summaryBar = '';
  let tableHtml = '';

  if (type === 'session') {
    const s = state.sessions.find(x => x.key === state.activeSessionKey) || state.sessions[0];
    const stat = engine.sessionMap[s.key] || { presentes: 0, ausentes: 0, excusas: 0 };
    title = `Lista de asistencia · ${formatSessionTitle(s)}`;
    summaryBar = `<span>Presentes: <strong>${stat.presentes}</strong></span><span>Ausentes: <strong>${stat.ausentes}</strong></span><span>Excusas: <strong>${stat.excusas}</strong></span>`;
    tableHtml = `
      <table class="print-table">
        <thead><tr><th>#</th><th>Nombre</th><th>Grupo</th><th>Tipo</th><th>Sector</th><th>Marca</th></tr></thead>
        <tbody>
          ${state.people.filter(p => p.name.trim() && p.tipo !== 'Inactivo').map((p, i) => `
            <tr>
              <td>${i + 1}</td>
              <td>${escapeHtml(p.name)}</td>
              <td>${escapeHtml(p.grupo || '—')}</td>
              <td>${escapeHtml(p.tipo || '—')}</td>
              <td>${escapeHtml(p.sector || '—')}</td>
              <td><strong>${p.marks[s.key] || '—'}</strong></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'llamar') {
    title = 'Equipo de visitas · Personas para llamar, nuevos y visitantes';
    summaryBar = `<span>Total en lista: <strong>${engine.callList.length}</strong></span>`;
    tableHtml = `
      <table class="print-table">
        <thead><tr><th>Nombre</th><th>Tipo / Motivo</th><th>Hno/a Mayor</th><th>WhatsApp</th><th>Sector</th><th>Notas</th></tr></thead>
        <tbody>
          ${engine.callList.length ? engine.callList.map(({ person: p, absentCount, categories }) => {
            const mentor = getHermanoMayor(p);
            const motivos = categories.map(c => c === 'Ausencias' ? `${absentCount} ausencias (A)` : c).join(', ');
            return `
              <tr>
                <td>${escapeHtml(p.name)}</td>
                <td>${escapeHtml(motivos)}</td>
                <td>${escapeHtml(mentor?.name || '—')}</td>
                <td>${escapeHtml(p.whatsapp || '—')}</td>
                <td>${escapeHtml(p.sector || '—')}</td>
                <td>${escapeHtml(p.notes || '—')}</td>
              </tr>
            `;
          }).join('') : `<tr><td colspan="6">Sin personas pendientes de llamar.</td></tr>`}
        </tbody>
      </table>
    `;
  } else if (type === 'resumen') {
    title = `Resumen anual de asistencia ${engine.summaryYear}`;
    summaryBar = `
      <span>Prom. Domingo: <strong>${engine.goals.avgSunday}</strong> (Meta 45-50)</span>
      <span>Prom. Miércoles: <strong>${engine.goals.avgWednesday}</strong> (Meta 25)</span>
      <span>Nuevas ≥1: <strong>${engine.goals.newAtLeast1}</strong> (Meta 15)</span>
    `;
    tableHtml = `
      <table class="print-table">
        <thead><tr><th>Mes</th><th>Dom.</th><th>Prom. D</th><th>Miér.</th><th>Prom. M</th><th>Nuevas</th></tr></thead>
        <tbody>
          ${engine.monthly.map(m => `
            <tr>
              <td>${m.month}</td>
              <td>${m.domCount}</td>
              <td>${m.domAvg ?? '—'}</td>
              <td>${m.mierCount}</td>
              <td>${m.mierAvg ?? '—'}</td>
              <td>${m.nuevas}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else {
    title = `Historial por culto · ${engine.summaryYear}`;
    const rows = engine.bySession.filter(s => s.presentes > 0 || s.excusas > 0 || s.ausentes > 0);
    tableHtml = `
      <table class="print-table">
        <thead><tr><th>Fecha / Actividad</th><th>Tipo</th><th>Presentes</th><th>Adultos</th><th>Jóvenes</th><th>Niños</th><th>Visit.</th><th>Excusas</th><th>Ausentes</th></tr></thead>
        <tbody>
          ${rows.length ? rows.map(s => `
            <tr>
              <td>${escapeHtml(formatSessionTitle(s))}</td>
              <td>${escapeHtml(s.type)}</td>
              <td><strong>${s.presentes}</strong></td>
              <td>${s.adultos}</td>
              <td>${s.jovenes}</td>
              <td>${s.ninos}</td>
              <td>${s.visitantes}</td>
              <td>${s.excusas}</td>
              <td>${s.ausentes}</td>
            </tr>
          `).join('') : `<tr><td colspan="9">Sin cultos marcados todavía.</td></tr>`}
        </tbody>
      </table>
    `;
  }

  area.innerHTML = `
    <div class="print-header">
      <div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
      <div class="print-meta">Emitido: ${today}</div>
    </div>
    ${summaryBar ? `<div class="print-summary-bar">${summaryBar}</div>` : ''}
    ${tableHtml}
  `;

  closeModal('printModal');

  if (isApkBuilderWebView()) {
    const plainText = area.innerText.trim();
    if (navigator.share) {
      navigator.share({ title, text: plainText }).catch(() => {
        fallbackCopy(plainText);
        showToast('Reporte copiado al portapapeles');
      });
    } else {
      fallbackCopy(plainText);
      showToast('Reporte copiado al portapapeles para imprimir/enviar');
    }
    return;
  }

  setTimeout(() => window.print(), 120);
}

/* ==========================================================================
   EVENTOS & UTILIDADES
   ========================================================================== */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}

function bindEvents() {
  // Navegación inferior
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Tema
  document.getElementById('btnToggleTheme').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  // Modales
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  document.getElementById('btnOpenMenu').addEventListener('click', () => openModal('menuModal'));
  document.getElementById('btnOpenPrint').addEventListener('click', () => openModal('printModal'));
  document.getElementById('btnPrintFromSummary').addEventListener('click', () => openModal('printModal'));
  document.getElementById('btnOpenGuide').addEventListener('click', () => {
    closeModal('menuModal');
    openModal('guideModal');
  });

  // Selector de año en Resumen
  const summaryYearSelect = document.getElementById('summaryYearSelect');
  if (summaryYearSelect) {
    summaryYearSelect.addEventListener('change', () => {
      const nextYear = Number(summaryYearSelect.value);
      if (!Number.isNaN(nextYear) && nextYear >= MIN_SUMMARY_YEAR) {
        selectedSummaryYear = nextYear;
        renderResumenView(computeEngine(selectedSummaryYear));
      }
    });
  }

  // Botones Guardar / Editar día al final de Lista
  const btnSaveDay = document.getElementById('btnSaveSessionDay');
  if (btnSaveDay) btnSaveDay.addEventListener('click', lockCurrentSessionDay);

  const btnEditDay = document.getElementById('btnEditSessionDay');
  if (btnEditDay) btnEditDay.addEventListener('click', unlockCurrentSessionDay);

  // Selector de calendario libre + tipo
  const dateInput = document.getElementById('sessionDateInput');
  const typeSelect = document.getElementById('sessionTypeSelect');

  dateInput.addEventListener('change', () => {
    const iso = dateInput.value;
    if (!iso) return;
    const mode = typeSelect.value || 'Culto';
    const session = ensureSessionForDate(iso, mode);
    state.activeSessionKey = session.key;
    saveState();
    renderAll();
  });

  typeSelect.addEventListener('change', () => {
    const current = state.sessions.find(s => s.key === state.activeSessionKey);
    const iso = dateInput.value || current?.date || '2027-01-03';
    const mode = typeSelect.value;
    const session = ensureSessionForDate(iso, mode);
    state.activeSessionKey = session.key;
    saveState();
    renderAll();
  });

  document.getElementById('btnPrevSession').addEventListener('click', () => {
    const current = state.sessions.find(s => s.key === state.activeSessionKey);
    const prevIso = shiftIsoDate(current?.date || '2027-01-03', -1);
    const session = ensureSessionForDate(prevIso, current?.isActivity ? 'Actividad' : 'Culto');
    state.activeSessionKey = session.key;
    saveState();
    renderAll();
  });

  document.getElementById('btnNextSession').addEventListener('click', () => {
    const current = state.sessions.find(s => s.key === state.activeSessionKey);
    const nextIso = shiftIsoDate(current?.date || '2027-01-03', 1);
    const session = ensureSessionForDate(nextIso, current?.isActivity ? 'Actividad' : 'Culto');
    state.activeSessionKey = session.key;
    saveState();
    renderAll();
  });

  document.getElementById('btnRenameActivity').addEventListener('click', () => {
    const s = state.sessions.find(x => x.key === state.activeSessionKey);
    if (!s || !s.isActivity) return;
    const nextName = prompt('Nombre de la actividad especial:', s.label || '');
    if (nextName && nextName.trim()) {
      s.label = nextName.trim();
      saveState();
      renderAll();
      showToast('Actividad actualizada');
    }
  });

  // Agregar / Editar persona
  document.getElementById('btnQuickAdd').addEventListener('click', () => openPersonModal(null));
  document.getElementById('btnAddPerson').addEventListener('click', () => openPersonModal(null));

  document.getElementById('personType').addEventListener('change', () => {
    const currentId = document.getElementById('personId').value;
    const existing = currentId ? state.people.find(x => x.id === currentId) : null;
    syncHermanoMayorField(currentId, existing?.hermanoMayorId || '', true);
  });

  const hermanoMayorSearch = document.getElementById('personHermanoMayorSearch');
  if (hermanoMayorSearch) {
    hermanoMayorSearch.addEventListener('input', () => {
      const currentId = document.getElementById('personId').value;
      const select = document.getElementById('personHermanoMayor');
      const selectedId = select ? select.value : '';
      populateHermanoMayorOptions(currentId, selectedId, hermanoMayorSearch.value);
    });
  }

  document.getElementById('personForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('personId').value;
    const tipoVal = document.getElementById('personType').value;
    const payload = {
      name: document.getElementById('personName').value.trim(),
      grupo: document.getElementById('personGroup').value,
      tipo: tipoVal,
      hermanoMayorId: tipoVal === 'Nuevo' ? document.getElementById('personHermanoMayor').value : '',
      whatsapp: document.getElementById('personWhatsapp').value.trim(),
      firstVisit: document.getElementById('personFirstVisit').value,
      sector: document.getElementById('personSector').value.trim(),
      invitedBy: document.getElementById('personInvitedBy').value.trim(),
      notes: document.getElementById('personNotes').value.trim()
    };
    if (!payload.name) return;

    if (id) {
      const target = state.people.find(p => p.id === id);
      if (target) Object.assign(target, payload);
      showToast('Persona actualizada');
    } else {
      state.people.push({ id: 'p-' + Date.now(), ...payload, marks: {} });
      showToast('Persona agregada');
    }

    saveState();
    closeModal('personModal');
    renderAll();
  });

  // Búsquedas
  document.getElementById('searchLista').addEventListener('input', () => renderListaView(computeEngine(selectedSummaryYear)));
  document.getElementById('searchPersonas').addEventListener('input', () => renderPersonasView(computeEngine(selectedSummaryYear)));
  document.getElementById('searchLlamar').addEventListener('input', () => renderLlamarView(computeEngine(selectedSummaryYear)));

  // Filtros directos desde los 4 cuadros de estadísticas (toggle P / A / E / sin-marcar)
  const statFiltersEl = document.getElementById('listaStatFilters');
  if (statFiltersEl) {
    statFiltersEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-stat-filter]');
      if (!btn) return;
      const targetFilter = btn.dataset.statFilter;
      listaFilter = listaFilter === targetFilter ? 'todos' : targetFilter;
      renderListaView(computeEngine(selectedSummaryYear));
    });
  }

  // Chips de filtro
  document.getElementById('listaFilterChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    listaFilter = chip.dataset.filter;
    renderListaView(computeEngine(selectedSummaryYear));
  });

  document.getElementById('personasFilterChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    personasFilter = chip.dataset.pfilter;
    document.querySelectorAll('#personasFilterChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    renderPersonasView(computeEngine(selectedSummaryYear));
  });

  document.getElementById('llamarFilterChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    llamarFilter = chip.dataset.lfilter;
    document.querySelectorAll('#llamarFilterChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    renderLlamarView(computeEngine(selectedSummaryYear));
  });

  document.getElementById('cultosFilterChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    cultosFilter = chip.dataset.cfilter;
    document.querySelectorAll('#cultosFilterChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    renderCultosView(computeEngine(selectedSummaryYear));
  });

  // Exportar / Importar / Modo Editor / Reset
  document.getElementById('btnExportJson').addEventListener('click', exportJson);
  document.getElementById('btnExportCsv').addEventListener('click', exportCsv);

  document.getElementById('inputImportJson').addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!Array.isArray(imported.people) || !Array.isArray(imported.sessions)) {
          throw new Error('Archivo no compatible');
        }
        imported.people = imported.people.map(p => ({
          hermanoMayorId: '',
          ...p,
          marks: p.marks || {}
        }));
        imported.lockedSessions = imported.lockedSessions && typeof imported.lockedSessions === 'object'
          ? imported.lockedSessions
          : {};
        state = imported;
        saveState();
        closeModal('menuModal');
        renderAll();
        showToast('Respaldo importado correctamente');
      } catch {
        showToast('Archivo JSON no válido');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('btnToggleEditorMode').addEventListener('click', () => {
    if (editorModeEnabled) {
      editorModeEnabled = false;
      renderAll();
      showToast('Modo Editor desactivado');
      return;
    }
    if (!verifyAdminPassword('activar el Modo Editor')) return;
    editorModeEnabled = true;
    closeModal('menuModal');
    renderAll();
    showToast('Modo Editor activado');
  });

  document.getElementById('btnResetData').addEventListener('click', () => {
    if (!verifyAdminPassword('restablecer los datos iniciales')) return;
    if (!confirm('¿Restablecer a las 23 personas iniciales del Excel 2027? Se borrarán los cambios actuales.')) return;
    state = cloneInitialState();
    state.activeSessionKey = findClosestSessionKey(state.sessions);
    selectedSummaryYear = state.year;
    saveState();
    closeModal('menuModal');
    renderAll();
    showToast('Datos restablecidos');
  });

  // Opciones de impresión
  document.querySelectorAll('[data-print-type]').forEach(btn => {
    btn.addEventListener('click', () => printReport(btn.dataset.printType));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  bindEvents();
  renderAll();
});

/* ==========================================================================
   SYNC EN TIEMPO REAL · FIREBASE REALTIME DATABASE (REST + SSE)
   ========================================================================== */
const FIREBASE_DB_URL = 'https://asistencia-icvs-default-rtdb.firebaseio.com';
const FIREBASE_PATH = '/icvs_2027';

let isApplyingRemote = false;
let lastRemoteJson = '';
let firebasePushTimer = null;
let firebaseEventSource = null;
let firebasePollTimer = null;

function getFirebaseUrl(suffix = '') {
  const base = FIREBASE_DB_URL.replace(/\/+$/, '');
  return `${base}${FIREBASE_PATH}${suffix}.json`;
}

function normalizeRemoteState(remote) {
  if (!remote || !Array.isArray(remote.people) || !Array.isArray(remote.sessions)) {
    return null;
  }
  return {
    church: remote.church || state.church,
    year: remote.year || state.year,
    people: remote.people.map(p => ({
      hermanoMayorId: '',
      ...p,
      marks: p.marks || {}
    })),
    sessions: remote.sessions,
    lockedSessions: remote.lockedSessions && typeof remote.lockedSessions === 'object'
      ? remote.lockedSessions
      : {},
    activeSessionKey: remote.activeSessionKey || state.activeSessionKey,
    updatedAt: Number(remote.updatedAt || 0)
  };
}

function applyRemoteState(remote) {
  const normalized = normalizeRemoteState(remote);
  if (!normalized) return;

  const serialized = JSON.stringify({
    church: normalized.church,
    year: normalized.year,
    people: normalized.people,
    sessions: normalized.sessions,
    lockedSessions: normalized.lockedSessions
  });

  if (serialized === lastRemoteJson) return;

  const localUpdatedAt = Number(state.updatedAt || 0);
  if (normalized.updatedAt && localUpdatedAt > normalized.updatedAt) {
    pushStateToFirebase();
    return;
  }

  isApplyingRemote = true;
  const keepSessionKey =
    state.activeSessionKey && normalized.sessions.some(s => s.key === state.activeSessionKey)
      ? state.activeSessionKey
      : normalized.activeSessionKey || findClosestSessionKey(normalized.sessions);

  state = {
    ...normalized,
    activeSessionKey: keepSessionKey
  };
  lastRemoteJson = serialized;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error(err);
  }

  renderAll();
  setTimeout(() => {
    isApplyingRemote = false;
  }, 50);
}

async function pullStateFromFirebase(notify = false) {
  if (!FIREBASE_DB_URL || FIREBASE_DB_URL.includes('TU-PROYECTO')) return;
  try {
    const res = await fetch(getFirebaseUrl(), { cache: 'no-store' });
    if (!res.ok) return;
    const remote = await res.json();
    if (!remote) {
      await pushStateToFirebase();
      return;
    }
    applyRemoteState(remote);
    if (notify) showToast('Sincronizado con la nube');
  } catch (err) {
    console.warn('Firebase sin conexión, usando caché local:', err);
  }
}

async function pushStateToFirebase() {
  if (!FIREBASE_DB_URL || FIREBASE_DB_URL.includes('TU-PROYECTO')) return;
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}

  const payload = {
    church: state.church,
    year: state.year,
    people: state.people,
    sessions: state.sessions,
    lockedSessions: state.lockedSessions || {},
    updatedAt: state.updatedAt
  };

  try {
    const res = await fetch(getFirebaseUrl(), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      lastRemoteJson = JSON.stringify({
        church: payload.church,
        year: payload.year,
        people: payload.people,
        sessions: payload.sessions,
        lockedSessions: payload.lockedSessions
      });
    }
  } catch (err) {
    console.warn('No se pudo subir a Firebase (guardado local):', err);
  }
}

function scheduleFirebasePush() {
  if (isApplyingRemote) return;
  clearTimeout(firebasePushTimer);
  firebasePushTimer = setTimeout(pushStateToFirebase, 350);
}

function startFirebaseStream() {
  if (!FIREBASE_DB_URL || FIREBASE_DB_URL.includes('TU-PROYECTO')) return;

  if (firebaseEventSource) {
    firebaseEventSource.close();
    firebaseEventSource = null;
  }

  try {
    const es = new EventSource(getFirebaseUrl());
    firebaseEventSource = es;

    es.addEventListener('put', event => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.path === '/' && msg.data) {
          applyRemoteState(msg.data);
        } else if (msg.path && msg.path !== '/') {
          pullStateFromFirebase(false);
        }
      } catch (err) {
        console.warn('Error leyendo evento Firebase:', err);
      }
    });

    es.addEventListener('patch', () => {
      pullStateFromFirebase(false);
    });

    es.onerror = () => {
      pullStateFromFirebase(false);
    };
  } catch {
    // Si el navegador bloquea SSE, el polling de respaldo sigue activo
  }

  clearInterval(firebasePollTimer);
  firebasePollTimer = setInterval(() => {
    if (!document.hidden) pullStateFromFirebase(false);
  }, 15000);
}

// Enganchar saveState() existente sin reescribir el resto del archivo
const _baseSaveState = saveState;
saveState = function () {
  _baseSaveState();
  scheduleFirebasePush();
};

document.addEventListener('DOMContentLoaded', () => {
  pullStateFromFirebase(false).then(() => startFirebaseStream());
});