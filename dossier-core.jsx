// dossier-core.jsx
// State engine + calc helpers + shared low-level UI bits

// ====== Format helpers ======
const fmt = {
  euros: (n) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(n));
  },
  number: (n) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(n));
  },
  percent: (n, decimals = 1) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: decimals }).format(n) + ' %';
  },
};

// ====== Default empty state ======
const EMPTY_STATE = {
  // Step 01 - Identité
  ident: {
    civilite: '', prenom: '', nom: '', dob: '',
    email: '', tel: '',
    lieuNaissance: '', nationalite: 'FR',
    adresse: '', codePostal: '', ville: '',
    typeLogement: '',
    banque: '',
    pieceRef: '', pieceDebut: '', pieceFin: '',
  },
  // Step 02 - Co-emprunteur
  coEmp: {
    has: null, // null | 'solo' | 'duo'
    sameAddress: true,
    civilite: '', prenom: '', nom: '', dob: '',
    email: '', tel: '',
    lieuNaissance: '', nationalite: 'FR',
  },
  // Step 03 - Bien
  bien: {
    type: '',          // appart, maison, immeuble, terrain, neuf
    usage: '',         // rp, rs, locatif
    stade: '',         // recherche, offre, compromis, vefa
    localisation: '',
    prix: 0, fraisNotaire: 0, travaux: 0,
    surface: 0, pieces: 0,
    duree: 20, mensualiteCible: 0,
    delai: '',
    dpe: '',
    primoAccedant: false, neuf: false,
  },
  // Step 04 - Famille
  famille: {
    situation: '',
    regime: '',
    pensionVersee: 0, pensionRecue: 0,
    enfants: [], // [{ dob, charge: bool }]
  },
  // Step 05 - Profession
  pro: {
    statut: '',         // cdi, cdd, fonctionnaire, indep, retraite
    dateDebut: '', anciennete: '', employeur: '', secteur: '',
    dateFin: '',
    administration: '',
    forme: '', annees: '', revenuNet: '',
    datePension: '', montantPension: '',
    salaireNet: 0, partVariable: 0, primeAnnuelle: 0, autresRevenus: 0,
    // co-emp
    coStatut: '', coSalaireNet: 0, coAutresRevenus: 0,
  },
  // Step 06 - Finances
  fin: {
    apport: 0,
    narratif: '',
    charges: [], // [{ nature, montant, type }]
    credits: [], // [{ nature, mensualite, dureeRestante }]
    biens: [],   // [{ type, valeur, locatif }]
    placements: [], // [{ type, valeur }]
  },
  // Step 07 - Quiz
  quiz: {
    refusBancaire: null, incidents: null, restructuration: null,
    domiciliation: null, fiscaliteHorsFR: null, decouvert: null,
    aversion: 5,
    strategie: '',
  },
  // Step 08 - Documents
  docs: {
    identite: false,
    bulletins: false,
    avis: false,
    releves: false,
    compromis: false,
  },
  // Step 09 - Récap
  engagement: {
    cgu: false,
    contact: false,
  },
};

// ====== Scenario presets (for tweaks) ======
const SCENARIOS = {
  empty: EMPTY_STATE,
  primo: {
    ...EMPTY_STATE,
    ident: { ...EMPTY_STATE.ident, civilite: 'M', prenom: 'Thomas', nom: 'Vidal', dob: '1992-04-15', email: 'thomas.vidal@email.fr', tel: '06 12 34 56 78', adresse: '14 rue de Belleville', codePostal: '75020', ville: 'Paris', typeLogement: 'locataire', banque: 'BNP Paribas', lieuNaissance: 'Lyon' },
    coEmp: { ...EMPTY_STATE.coEmp, has: 'duo', sameAddress: true, civilite: 'Mme', prenom: 'Camille', nom: 'Vidal', dob: '1993-08-22', email: 'camille.vidal@email.fr', tel: '06 87 65 43 21', lieuNaissance: 'Nantes', nationalite: 'FR' },
    bien: { ...EMPTY_STATE.bien, type: 'appart', usage: 'rp', stade: 'compromis', localisation: 'Montreuil (93100)', prix: 320000, fraisNotaire: 24000, travaux: 0, surface: 56, pieces: 3, duree: 22, dpe: 'D', primoAccedant: true, neuf: false },
    famille: { ...EMPTY_STATE.famille, situation: 'pacse', regime: '', enfants: [] },
    pro: { ...EMPTY_STATE.pro, statut: 'cdi', dateDebut: '2019-09-01', employeur: 'Capgemini', secteur: 'Tech', salaireNet: 3200, primeAnnuelle: 1800, partVariable: 0, autresRevenus: 0, coStatut: 'cdi', coSalaireNet: 2750, coAutresRevenus: 0 },
    fin: { ...EMPTY_STATE.fin, apport: 45000, narratif: 'Couple en couple depuis 4 ans, on souhaite acheter notre premier appartement à Montreuil. Tous les deux en CDI dans la tech, comptes sains, pas de crédit en cours.', charges: [{ nature: 'Loyer', montant: 1250, type: 'loyer' }], credits: [], biens: [], placements: [{ type: 'Livret A', valeur: 8000 }, { type: 'Assurance-vie', valeur: 12000 }] },
    quiz: { ...EMPTY_STATE.quiz, refusBancaire: false, incidents: false, restructuration: false, domiciliation: true, fiscaliteHorsFR: false, decouvert: false, aversion: 4, strategie: 'equilibre' },
    docs: { identite: true, bulletins: true, avis: true, releves: false, compromis: true },
    engagement: { cgu: false, contact: false },
  },
  renov: {
    ...EMPTY_STATE,
    ident: { ...EMPTY_STATE.ident, civilite: 'Mme', prenom: 'Sophie', nom: 'Garnier', dob: '1985-11-03', email: 'sophie.garnier@email.fr', tel: '06 22 11 33 44', adresse: '8 rue Lakanal', codePostal: '38000', ville: 'Grenoble', typeLogement: 'proprietaire', banque: 'Crédit Agricole' },
    coEmp: { ...EMPTY_STATE.coEmp, has: 'solo' },
    bien: { ...EMPTY_STATE.bien, type: 'maison', usage: 'rp', stade: 'compromis', localisation: 'Voiron (38500)', prix: 245000, fraisNotaire: 19000, travaux: 65000, surface: 110, pieces: 5, duree: 25, dpe: 'F', primoAccedant: false, neuf: false },
    famille: { ...EMPTY_STATE.famille, situation: 'divorce', enfants: [{ dob: '2014-03-12', charge: true }, { dob: '2017-09-01', charge: true }] },
    pro: { ...EMPTY_STATE.pro, statut: 'cdi', dateDebut: '2015-01-01', employeur: 'CHU Grenoble', secteur: 'Santé', salaireNet: 3850, primeAnnuelle: 0, partVariable: 0, autresRevenus: 0 },
    fin: { ...EMPTY_STATE.fin, apport: 70000, narratif: 'Maison de famille à rénover. DPE F, gros chantier énergétique éligible MaPrimeRénov\'.', charges: [], credits: [{ nature: 'Auto', mensualite: 280, dureeRestante: 18 }], biens: [], placements: [{ type: 'PEA', valeur: 25000 }] },
    quiz: { ...EMPTY_STATE.quiz, refusBancaire: false, incidents: false, restructuration: false, domiciliation: false, fiscaliteHorsFR: false, decouvert: false, aversion: 6, strategie: 'cout' },
    docs: { identite: true, bulletins: true, avis: false, releves: false, compromis: false },
    engagement: { cgu: false, contact: false },
  },
};

// ====== Calculations ======
function computeNotaire(prix, neuf) {
  if (!prix) return 0;
  return Math.round(prix * (neuf ? 0.025 : 0.075));
}

function computeBesoin(state) {
  const { prix, fraisNotaire, travaux } = state.bien;
  const apport = state.fin.apport || 0;
  const total = (prix || 0) + (fraisNotaire || 0) + (travaux || 0);
  return Math.max(0, total - apport);
}

function computeRevenus(state) {
  const p = state.pro;
  const main = (p.salaireNet || 0) + (p.partVariable || 0) + ((p.primeAnnuelle || 0) / 12) + (p.autresRevenus || 0);
  const co = (state.coEmp.has === 'duo')
    ? (p.coSalaireNet || 0) + (p.coAutresRevenus || 0)
    : 0;
  const pension = (state.famille.pensionRecue || 0);
  return Math.round(main + co + pension);
}

function computeCharges(state) {
  const ch = (state.fin.charges || []).reduce((s, c) => s + (Number(c.montant) || 0), 0);
  // Note: ne pas inclure le loyer s'il est destiné à disparaître (logique courtage)
  // Mais pour le ratio bancaire, on retient les autres charges récurrentes (pension, etc.)
  // Simplification: on prend tout sauf le loyer si type === 'loyer'
  const chSansLoyer = (state.fin.charges || []).filter(c => c.type !== 'loyer').reduce((s, c) => s + (Number(c.montant) || 0), 0);
  const credits = (state.fin.credits || []).reduce((s, c) => s + (Number(c.mensualite) || 0), 0);
  const pensionVersee = state.famille.pensionVersee || 0;
  return Math.round(chSansLoyer + credits + pensionVersee);
}

// Future mensualité estimée à partir du besoin et durée (taux moyen ~3.5%)
function computeMensualiteEstimee(state) {
  const besoin = computeBesoin(state);
  const dureeMois = (state.bien.duree || 20) * 12;
  const tauxMensuel = 0.035 / 12;
  if (!besoin || !dureeMois) return 0;
  const m = besoin * tauxMensuel / (1 - Math.pow(1 + tauxMensuel, -dureeMois));
  // + assurance ~0.34% du capital / 12
  const assurance = besoin * 0.0034 / 12;
  return Math.round(m + assurance);
}

function computeTauxEndettement(state) {
  const revenus = computeRevenus(state);
  if (!revenus) return null;
  const charges = computeCharges(state);
  const mensuFutur = computeMensualiteEstimee(state);
  return ((charges + mensuFutur) / revenus) * 100;
}

function computeDocsCount(state) {
  return Object.values(state.docs).filter(Boolean).length;
}

// ====== Localstorage persistence ======
const STORAGE_KEY = 'martin_dossier_v1';
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}
function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

// ====== Step definitions ======
const STEP_DEFS = [
  { id: 'identite',   label: 'Identité',       time: '4 min', icon: 'user' },
  { id: 'coemp',      label: 'Co-emprunteur',  time: '2 min', icon: 'users' },
  { id: 'bien',       label: 'Le bien',        time: '5 min', icon: 'home' },
  { id: 'famille',    label: 'Famille',        time: '2 min', icon: 'family' },
  { id: 'pro',        label: 'Profession',     time: '4 min', icon: 'briefcase' },
  { id: 'finances',   label: 'Finances',       time: '5 min', icon: 'euro' },
  { id: 'quiz',       label: 'Profil bancaire', time: '3 min', icon: 'check' },
  { id: 'documents',  label: 'Documents',      time: '5 min', icon: 'file' },
  { id: 'recap',      label: 'Récapitulatif',  time: '2 min', icon: 'flag' },
];

// ====== Stepper icons (small, simple) ======
function StepIcon({ name, size = 16 }) {
  const s = { width: size, height: size, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch(name) {
    case 'user':      return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case 'users':     return <svg viewBox="0 0 24 24" {...s}><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15 21c0-2.5 1.5-4.5 4-4.5s2.5 0 2.5 0"/></svg>;
    case 'home':      return <svg viewBox="0 0 24 24" {...s}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>;
    case 'family':    return <svg viewBox="0 0 24 24" {...s}><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><circle cx="12" cy="14" r="2"/><path d="M3 18c0-2.2 1.8-4 4-4M21 18c0-2.2-1.8-4-4-4M9 21c0-1.7 1.3-3 3-3s3 1.3 3 3"/></svg>;
    case 'briefcase': return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>;
    case 'euro':      return <svg viewBox="0 0 24 24" {...s}><path d="M18 6.5A7 7 0 0 0 7 12a7 7 0 0 0 11 5.5"/><path d="M4 10h9M4 14h9"/></svg>;
    case 'check':     return <svg viewBox="0 0 24 24" {...s}><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>;
    case 'file':      return <svg viewBox="0 0 24 24" {...s}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/></svg>;
    case 'flag':      return <svg viewBox="0 0 24 24" {...s}><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>;
    default: return null;
  }
}

// ====== Reusable form atoms ======

function Field({ label, help, children, error, hint }) {
  return (
    <div className="field">
      {label && (
        <label className="field-label">
          <span>{label}</span>
          {help && <span className="field-label-help" title={help}>Pourquoi ?</span>}
        </label>
      )}
      {children}
      {hint && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">⚠ {error}</span>}
    </div>
  );
}

function Tile({ icon, label, sub, selected, onClick }) {
  return (
    <button type="button" className={`tile ${selected ? 'selected' : ''}`} onClick={onClick}>
      {icon && <div className="tile-icon">{icon}</div>}
      <div className="tile-label">{label}</div>
      {sub && <div className="tile-sub">{sub}</div>}
      <div className="tile-check">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
    </button>
  );
}

function YnButton({ value, onChange }) {
  return (
    <div className="yn-grid">
      <button type="button" className={`yn-btn yes ${value === true ? 'selected' : ''}`} onClick={() => onChange(true)}>
        <span className="yn-btn-icon">✓</span> Oui
      </button>
      <button type="button" className={`yn-btn no ${value === false ? 'selected' : ''}`} onClick={() => onChange(false)}>
        <span className="yn-btn-icon">✕</span> Non
      </button>
    </div>
  );
}

function Slider({ value, min, max, step = 1, onChange, format, marks }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-row">
      <div className="slider-head">
        <span className="slider-value">{format ? format(value) : value}</span>
      </div>
      <input
        type="range" className="qslider"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${fill}%` }}
      />
      {marks && (
        <div className="slider-marks">
          {marks.map((m, i) => <span key={i}>{m}</span>)}
        </div>
      )}
    </div>
  );
}

function ToggleRow({ label, sub, value, onChange }) {
  return (
    <div className="toggle-row" onClick={() => onChange(!value)}>
      <div>
        <div className="toggle-row-text">{label}</div>
        {sub && <div className="toggle-row-sub">{sub}</div>}
      </div>
      <div className={`toggle ${value ? 'on' : ''}`} />
    </div>
  );
}

function MoneyInput({ value, onChange, placeholder = '0', suffix = '€' }) {
  return (
    <div style={{ position: 'relative' }}>
      <input
        type="number"
        className="field-input has-suffix"
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder={placeholder}
        min="0"
      />
      <span className="field-suffix">{suffix}</span>
    </div>
  );
}

// ====== State context / hook ======
const DossierContext = React.createContext(null);

function useDossier() {
  return React.useContext(DossierContext);
}

Object.assign(window, {
  fmt, EMPTY_STATE, SCENARIOS, STEP_DEFS,
  computeNotaire, computeBesoin, computeRevenus, computeCharges,
  computeMensualiteEstimee, computeTauxEndettement, computeDocsCount,
  loadState, saveState, STORAGE_KEY,
  StepIcon, Field, Tile, YnButton, Slider, ToggleRow, MoneyInput,
  DossierContext, useDossier,
});
