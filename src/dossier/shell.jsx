function TopBar({ savedAt, onExit }) {
  const [t, setT] = React.useState(Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setT(Date.now()), 5000);
    return () => clearInterval(id);
  }, []);
  const ago = savedAt ? Math.max(1, Math.round((t - savedAt) / 1000)) : null;
  return (
    <header className="dossier-topbar">
      <div className="dossier-topbar-inner">
        <a href="index.html" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="assets/martin-logo.png" alt="Martin" className="logo" />
        </a>
        <div className="dossier-save-indicator">
          <span className="dot" />
          {ago != null ? <>Sauvegardé{ago < 60 ? ` il y a ${ago}s` : ` il y a ${Math.round(ago/60)} min`}</> : 'Sauvegarde automatique'}
        </div>
        <a href="index.html" className="dossier-exit">
          Quitter
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </a>
      </div>
    </header>
  );
}

function Stepper({ current, completed, onJump }) {
  return (
    <aside className="dossier-stepper">
      <div className="dossier-stepper-title">Mon dossier</div>
      {STEP_DEFS.map((s, i) => {
        const isActive = i === current;
        const isDone = completed[i];
        return (
          <button key={s.id} type="button"
            className={`step-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
            onClick={() => onJump(i)}>
            <div className="step-item-icon">
              {isDone
                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                : <StepIcon name={s.icon} />}
            </div>
            <div className="step-item-label">
              {s.label}
              <div className="step-item-meta">{isActive ? `Étape ${i + 1} · ${s.time}` : s.time}</div>
            </div>
          </button>
        );
      })}
    </aside>
  );
}

function Dashboard({ state, currentStep }) {
  const besoin = computeBesoin(state);
  const revenus = computeRevenus(state);
  const charges = computeCharges(state);
  const mensu = computeMensualiteEstimee(state);
  const taux = computeTauxEndettement(state);
  const docsCount = computeDocsCount(state);
  const docsTotal = Math.max(1, computeDocsTotal(state));

  // Track previous values to flash
  const [flashKeys, setFlashKeys] = React.useState({});
  const prev = React.useRef({ besoin, revenus, charges, taux });
  React.useEffect(() => {
    const flashing = {};
    if (prev.current.besoin !== besoin && besoin > 0) flashing.besoin = true;
    if (prev.current.revenus !== revenus && revenus > 0) flashing.revenus = true;
    if (prev.current.charges !== charges) flashing.charges = true;
    if (prev.current.taux !== taux) flashing.taux = true;
    setFlashKeys(flashing);
    prev.current = { besoin, revenus, charges, taux };
    const id = setTimeout(() => setFlashKeys({}), 700);
    return () => clearTimeout(id);
  }, [besoin, revenus, charges, taux]);

  const tauxColor = taux == null ? '' : (taux < 33 ? '' : (taux < 40 ? 'warn' : 'danger'));
  const tauxBarPct = Math.min(100, taux || 0) * (100 / 50);

  // 10 encouragements (un par étape)
  const encouragements = [
    "Bien commencé. On garde le rythme.",
    "Le co-emprunteur, c'est rapide.",
    "Le projet prend forme.",
    "Le foyer en deux minutes.",
    "Étape clé : on cale les revenus.",
    "Vos charges sont prises en compte.",
    "On fait le tour de votre patrimoine.",
    "Quelques questions pour le profil bancaire.",
    "Documents : tout ce qui est prêt, c'est ça de pris.",
    "Dernière ligne droite.",
  ];
  const totalSteps = STEP_DEFS.length;

  return (
    <aside className="dossier-dashboard">
      <div className="dash-card">
        <div className="dash-card-title">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
          Synthèse en direct
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Besoin de financement</span>
          <span className={`dash-stat-value ${besoin === 0 ? 'empty' : ''} ${flashKeys.besoin ? 'flash' : ''}`}>
            {besoin > 0 ? fmt.euros(besoin) : '—'}
          </span>
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Revenus du foyer</span>
          <span className={`dash-stat-value ${revenus === 0 ? 'empty' : ''} ${flashKeys.revenus ? 'flash' : ''}`}>
            {revenus > 0 ? fmt.euros(revenus) + ' /mois' : '—'}
          </span>
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Charges mensuelles</span>
          <span className={`dash-stat-value ${charges === 0 ? 'empty' : ''} ${flashKeys.charges ? 'flash' : ''}`}>
            {charges > 0 ? fmt.euros(charges) : '—'}
          </span>
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Mensualité estimée</span>
          <span className={`dash-stat-value ${mensu === 0 ? 'empty' : ''}`}>
            {mensu > 0 ? fmt.euros(mensu) : '—'}
          </span>
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Taux d'endettement</span>
          <span className={`dash-stat-value ${taux == null ? 'empty' : ''} ${flashKeys.taux ? 'flash' : ''}`}
            style={{ color: tauxColor === 'warn' ? 'var(--ambre)' : (tauxColor === 'danger' ? 'var(--rouge)' : (taux != null ? 'var(--vert)' : undefined)) }}>
            {taux != null ? fmt.percent(taux) : '—'}
          </span>
        </div>
        {taux != null && (
          <div className="dash-debt-bar">
            <div className="dash-debt-bar-track">
              <div className="dash-debt-bar-mark" style={{ left: '66%' }} />
              <div className={`dash-debt-bar-fill ${tauxColor}`} style={{ width: `${tauxBarPct}%` }} />
            </div>
          </div>
        )}
      </div>

      <div className="dash-card">
        <div className="dash-card-title">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/></svg>
          Documents
        </div>
        <div className="dash-stat">
          <span className="dash-stat-label">Justificatifs fournis</span>
          <span className="dash-stat-value">{docsCount}/{docsTotal}</span>
        </div>
        <div className="dash-doc-progress">
          {Array.from({ length: docsTotal }).map((_, i) => (
            <div key={i} className={`dash-doc-pip ${i < docsCount ? 'filled' : ''}`} />
          ))}
        </div>
      </div>

      <div className="dash-encouragement">
        <b>Étape {currentStep + 1} sur {totalSteps}.</b> {encouragements[currentStep] || 'On y est presque.'}
      </div>
    </aside>
  );
}

function MobileProgress({ current }) {
  const total = STEP_DEFS.length;
  const pct = ((current + 1) / total) * 100;
  return (
    <div className="dossier-mobile-progress">
      <div className="dossier-mobile-progress-label">Étape {current + 1}/{total}</div>
      <div className="dossier-mobile-progress-bar">
        <div className="dossier-mobile-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function FooterNav({ canBack, canNext, nextLabel = 'Continuer', onBack, onNext }) {
  return (
    <div className="dossier-footer">
      <button type="button" className="dossier-footer-back" disabled={!canBack} onClick={onBack}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Étape précédente
      </button>
      <div className="dossier-footer-meta">
        <span className="dot" /> Vos réponses sont sauvegardées automatiquement.
      </div>
      <button type="button" className="btn btn-primary" disabled={!canNext} onClick={onNext}>
        {nextLabel}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
    </div>
  );
}

function Welcome({ onStart, onResume, hasSaved }) {
  const totalSteps = STEP_DEFS.length;
  return (
    <div className="welcome-shell">
      <div className="welcome-card">
        <span className="eyebrow eyebrow-magenta">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
          Création de dossier
        </span>
        <h1>Construisons votre dossier <em>ensemble.</em></h1>
        <p>
          On a découpé le dossier de courtage en {totalSteps} étapes courtes — environ
          25 à 30 minutes au total. Vous pouvez vous arrêter à tout moment, on garde tout.
        </p>
        <div className="welcome-bullets">
          <div className="welcome-bullet">
            <div className="welcome-bullet-num">01</div>
            <h4>Une question à la fois</h4>
            <p>On affiche uniquement ce qui est utile à votre situation.</p>
          </div>
          <div className="welcome-bullet">
            <div className="welcome-bullet-num">02</div>
            <h4>Synthèse en direct</h4>
            <p>Votre besoin, vos revenus, votre taux d'endettement se calculent en temps réel.</p>
          </div>
          <div className="welcome-bullet">
            <div className="welcome-bullet-num">03</div>
            <h4>Pas de formulaire mur</h4>
            <p>Vous pouvez sauter les documents, le narratif, et y revenir plus tard.</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {hasSaved && (
            <button type="button" className="btn btn-ghost btn-lg" onClick={onResume}>
              Reprendre où je m'étais arrêté
            </button>
          )}
          <button type="button" className="btn btn-primary btn-lg" onClick={onStart}>
            {hasSaved ? 'Recommencer' : 'Démarrer mon dossier'}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div style={{ marginTop: 28, fontSize: 12.5, color: 'var(--ardoise)' }}>
          🔒 Vos données sont chiffrées et hébergées en France.
        </div>
      </div>
    </div>
  );
}

function StepHeader({ eyebrow, time, title, sub }) {
  return (
    <div className="step-header">
      <div className="step-eyebrow">
        {eyebrow}
        {time && <span className="step-eyebrow-time">· environ {time}</span>}
      </div>
      <h1 className="step-title">{title}</h1>
      {sub && <p className="step-sub">{sub}</p>}
    </div>
  );
}

function SuccessOverlay({ onClose }) {
  return (
    <div className="success-overlay">
      <div className="success-card">
        <div className="success-icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2>Bravo. Votre courtier Martin a déjà commencé à travailler.</h2>
        <p>Vous recevrez un email de confirmation dans quelques instants. Votre courtier reprend contact sous 24h ouvrées.</p>
        <button type="button" className="btn btn-primary btn-lg" style={{ marginTop: 28 }} onClick={onClose}>
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { TopBar, Stepper, Dashboard, MobileProgress, FooterNav, Welcome, StepHeader, SuccessOverlay });
