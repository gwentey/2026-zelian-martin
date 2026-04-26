// dossier-steps-7to9.jsx — Quiz, Documents, Récapitulatif

// ====== STEP 07 — Quiz bancaire ======
const QUIZ_QUESTIONS = [
  { key: 'refusBancaire', q: 'Avez-vous déjà reçu un refus bancaire sur ce projet ou un projet proche ?', why: "Si oui, on connaît la banque et on évite de retomber dessus." },
  { key: 'incidents', q: 'Avez-vous eu des incidents de paiement déclarés sur les 3 dernières années ?', why: "FCC, FICP… Cela ne disqualifie pas, mais il vaut mieux le savoir." },
  { key: 'restructuration', q: "Un crédit est-il actuellement en restructuration ?", why: "Cela impacte la lecture du dossier — on adapte la stratégie." },
  { key: 'domiciliation', q: "Êtes-vous prêt·e à domicilier vos revenus dans la banque retenue ?", why: "Levier de négociation puissant pour obtenir un meilleur taux." },
  { key: 'fiscaliteHorsFR', q: 'Disposez-vous d\u2019une résidence fiscale hors de France ?', why: "Cela restreint le panel de banques mais ne bloque pas." },
  { key: 'decouvert', q: "Le compte a-t-il connu un découvert significatif sur les 12 derniers mois ?", why: "Les banques regardent les 3 derniers relevés. Mieux vaut anticiper." },
];

function StepQuiz({ state, update }) {
  const q = state.quiz;
  const set = (key) => (val) => update('quiz', { ...q, [key]: val });
  const [showWhy, setShowWhy] = React.useState(null);

  // Find next unanswered question to focus visually
  const answered = QUIZ_QUESTIONS.filter(qq => q[qq.key] !== null && q[qq.key] !== undefined).length;

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 7 · Profil bancaire" time="3 min"
        title="Quelques questions pour affiner votre profil"
        sub="Ces réponses nous aident à vous présenter sous le meilleur angle possible aux banques." />

      <div style={{ maxWidth: 720, marginBottom: 16, fontSize: 13.5, color: 'var(--ardoise)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        {answered}/{QUIZ_QUESTIONS.length + 2} questions complétées
      </div>

      {QUIZ_QUESTIONS.map((qq, idx) => (
        <div key={qq.key} className="qcard">
          <h3 className="qcard-title">
            <span>{idx + 1}. {qq.q}</span>
            <button type="button" className="qcard-title-help" onClick={() => setShowWhy(showWhy === qq.key ? null : qq.key)}>
              Pourquoi cette question ?
            </button>
          </h3>
          {showWhy === qq.key && (
            <div style={{ fontSize: 13.5, color: 'var(--ardoise)', marginBottom: 14, padding: 12, background: 'var(--bleu-soft)', borderRadius: 10, lineHeight: 1.5 }}>
              {qq.why}
            </div>
          )}
          <YnButton value={q[qq.key]} onChange={set(qq.key)} />
        </div>
      ))}

      <div className="qcard">
        <h3 className="qcard-title">7. Aversion au risque</h3>
        <Slider value={q.aversion} min={1} max={10}
          onChange={set('aversion')}
          format={(v) => `${v}/10`}
          marks={['Je préfère la sécurité', '', "J'optimise au maximum"]}
        />
      </div>

      <div className="qcard">
        <h3 className="qcard-title">8. Stratégie de financement</h3>
        <div className="tile-grid cols-3">
          <Tile label="Priorité à la sécurité" sub="Taux fixe, mensualités lisibles." selected={q.strategie === 'securite'} onClick={() => set('strategie')('securite')} />
          <Tile label="Équilibre coût / flexibilité" sub="Le bon compromis pour la majorité." selected={q.strategie === 'equilibre'} onClick={() => set('strategie')('equilibre')} />
          <Tile label="Optimisation du coût total" sub="On joue sur tous les leviers." selected={q.strategie === 'cout'} onClick={() => set('strategie')('cout')} />
        </div>
      </div>
    </div>
  );
}

// ====== STEP 08 — Documents ======
const DOC_DEFS = [
  { key: 'identite', name: "Pièce d'identité", formats: 'PDF, JPG, PNG · recto-verso', required: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="9" cy="13" r="2"/><path d="M14 11h4M14 15h4"/></svg> },
  { key: 'bulletins', name: "3 derniers bulletins de salaire", formats: 'PDF · 1 fichier ou 3 séparés', required: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><path d="M9 13h6M9 17h4"/></svg> },
  { key: 'avis', name: "Avis d'imposition", formats: 'PDF · le dernier reçu', required: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11H5a2 2 0 0 0-2 2v6h18v-6a2 2 0 0 0-2-2h-4M9 11V5a3 3 0 0 1 6 0v6"/></svg> },
  { key: 'releves', name: "Relevés bancaires (3 mois)", formats: 'PDF · tous comptes courants', required: true,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18M3 5v14h18V5M3 9h18M7 13h4"/></svg> },
  { key: 'compromis', name: "Compromis ou descriptif du projet", formats: 'PDF · si signé · facultatif', required: false,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg> },
];

function StepDocuments({ state, update }) {
  const d = state.docs;
  const set = (key) => () => update('docs', { ...d, [key]: !d[key] });

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 8 · Documents" time="5 min"
        title="On finalise avec quelques documents"
        sub="Vous pouvez les déposer maintenant, ou plus tard depuis votre espace. Votre courtier Martin vous aidera si besoin." />

      <div className="doc-grid" style={{ maxWidth: 720, marginBottom: 16 }}>
        {DOC_DEFS.map(doc => (
          <div key={doc.key} className={`doc-card ${d[doc.key] ? 'uploaded' : ''}`}>
            <div className="doc-card-head">
              <div className="doc-card-icon">{d[doc.key]
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                : doc.icon
              }</div>
              <span className={`doc-card-badge ${doc.required ? 'required' : ''}`}>
                {doc.required ? 'Obligatoire' : 'Facultatif'}
              </span>
            </div>
            <div className="doc-card-name">{doc.name}</div>
            <div className="doc-card-formats">{doc.formats}</div>
            <button type="button" className="doc-card-action" onClick={set(doc.key)}>
              {d[doc.key] ? '✓ Reçu — modifier' : '↑ Déposer ou prendre en photo'}
            </button>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: 720, padding: '14px 18px', background: 'var(--brume-light)', borderRadius: 12, fontSize: 13.5, color: 'var(--ardoise)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--bleu-dark)', flexShrink: 0 }}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        <span>Vos documents sont chiffrés, hébergés en France, et ne sont jamais transmis sans votre accord.</span>
      </div>
    </div>
  );
}

// ====== STEP 09 — Récapitulatif ======
function StepRecap({ state, update, onSubmit, onJump }) {
  const e = state.engagement;
  const set = (key) => (val) => update('engagement', { ...e, [key]: val });

  const besoin = computeBesoin(state);
  const revenus = computeRevenus(state);
  const charges = computeCharges(state);
  const taux = computeTauxEndettement(state);
  const docsCount = computeDocsCount(state);
  const tauxLabel = taux == null ? 'À calculer' : (taux < 33 ? 'OK' : (taux < 40 ? 'Limite' : 'Élevé'));
  const tauxClass = taux == null ? '' : (taux < 33 ? 'ok' : (taux < 40 ? 'warn' : 'danger'));

  const i = state.ident;
  const c = state.coEmp;
  const b = state.bien;
  const f = state.famille;
  const p = state.pro;
  const fin = state.fin;
  const q = state.quiz;

  const canSubmit = e.cgu;

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 9 · Récapitulatif" time="2 min"
        title="Votre dossier est prêt"
        sub="Voici la synthèse. Vérifiez tout, ajustez si besoin, puis lancez la négociation." />

      <div style={{ maxWidth: 720 }}>
        <div className="recap-hero">
          <h3>Synthèse financière</h3>
          <div className="recap-stats">
            <div>
              <div className="recap-stat-label">Besoin de financement</div>
              <div className="recap-stat-value">{besoin > 0 ? fmt.euros(besoin) : '—'}</div>
            </div>
            <div>
              <div className="recap-stat-label">Revenus du foyer</div>
              <div className="recap-stat-value">{revenus > 0 ? fmt.euros(revenus) + ' /mois' : '—'}</div>
            </div>
            <div>
              <div className="recap-stat-label">Charges mensuelles</div>
              <div className="recap-stat-value">{charges > 0 ? fmt.euros(charges) : '—'}</div>
            </div>
            <div>
              <div className="recap-stat-label">Taux d'endettement estimé</div>
              <div className="recap-stat-value">{taux != null ? fmt.percent(taux) : '—'}</div>
              {taux != null && <span className={`recap-stat-badge ${tauxClass}`}>{tauxLabel}</span>}
            </div>
          </div>
        </div>

        <RecapSection title="Emprunteur" onEdit={() => onJump(0)}>
          {i.prenom || i.nom ? (
            <>
              <b>{i.civilite} {i.prenom} {i.nom}</b>
              {i.dob && <>, né{i.civilite === 'Mme' ? 'e' : ''} le {i.dob}</>}
              {i.email && <> · {i.email}</>}
              {i.adresse && <><br/>{i.adresse}, {i.codePostal} {i.ville}</>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        {c.has === 'duo' && (
          <RecapSection title="Co-emprunteur" onEdit={() => onJump(1)}>
            {c.prenom || c.nom ? (
              <><b>{c.civilite} {c.prenom} {c.nom}</b>{c.dob && <>, né{c.civilite === 'Mme' ? 'e' : ''} le {c.dob}</>}{c.email && <> · {c.email}</>}</>
            ) : <span className="empty">Co-emprunteur ajouté, à compléter</span>}
          </RecapSection>
        )}

        <RecapSection title="Projet immobilier" onEdit={() => onJump(2)}>
          {b.type ? (
            <>
              <b>{ {appart:'Appartement', maison:'Maison', immeuble:'Immeuble', terrain:'Terrain', neuf:'Programme neuf'}[b.type] }</b>
              {b.usage && <> · {{rp:'résidence principale', rs:'résidence secondaire', locatif:'investissement locatif'}[b.usage]}</>}
              {b.localisation && <> · {b.localisation}</>}
              {b.prix > 0 && <><br/>Prix <b>{fmt.euros(b.prix)}</b>{b.fraisNotaire > 0 && <> + frais notaire {fmt.euros(b.fraisNotaire)}</>}{b.travaux > 0 && <> + travaux {fmt.euros(b.travaux)}</>}</>}
              {b.duree && <><br/>Durée souhaitée : <b>{b.duree} ans</b></>}
              {b.dpe && <> · DPE <b>{b.dpe}</b></>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Famille" onEdit={() => onJump(3)}>
          {f.situation ? (
            <>
              <b>{ {celibataire:'Célibataire', marie:'Marié·e', pacse:'Pacsé·e', divorce:'Divorcé·e', veuf:'Veuf·ve'}[f.situation] }</b>
              {f.regime && <> · {f.regime.replace(/-/g, ' ')}</>}
              {f.enfants?.length > 0 && <><br/>{f.enfants.length} enfant{f.enfants.length > 1 ? 's' : ''} à charge</>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Profession & revenus" onEdit={() => onJump(4)}>
          {p.statut ? (
            <>
              <b>{ {cdi:'CDI', cdd:'CDD', fonctionnaire:'Fonctionnaire', indep:'Indépendant', retraite:'Retraité'}[p.statut] }</b>
              {p.employeur && <> chez {p.employeur}</>}
              {p.salaireNet > 0 && <><br/>Revenus emprunteur 1 : <b>{fmt.euros((p.salaireNet || 0) + (p.partVariable || 0) + (p.autresRevenus || 0))}/mois</b></>}
              {c.has === 'duo' && (p.coSalaireNet > 0) && <><br/>Revenus emprunteur 2 : <b>{fmt.euros(p.coSalaireNet + (p.coAutresRevenus || 0))}/mois</b></>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Finances" onEdit={() => onJump(5)}>
          {fin.apport > 0 ? <>Apport : <b>{fmt.euros(fin.apport)}</b></> : <span className="empty">Apport à renseigner</span>}
          {fin.charges?.length > 0 && <><br/>{fin.charges.length} charge{fin.charges.length > 1 ? 's' : ''} déclarée{fin.charges.length > 1 ? 's' : ''}</>}
          {fin.credits?.length > 0 && <> · {fin.credits.length} crédit{fin.credits.length > 1 ? 's' : ''} en cours</>}
          {fin.placements?.length > 0 && <><br/>Placements : {fmt.euros(fin.placements.reduce((s, x) => s + (x.valeur || 0), 0))}</>}
        </RecapSection>

        <RecapSection title="Profil bancaire" onEdit={() => onJump(6)}>
          {q.strategie ? (
            <>
              Stratégie : <b>{ {securite:'Priorité sécurité', equilibre:'Équilibre coût / flexibilité', cout:'Optimisation du coût total'}[q.strategie] }</b>
              {q.aversion && <> · Aversion {q.aversion}/10</>}
              {q.domiciliation === true && <><br/>Prêt·e à domicilier les revenus.</>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title={`Documents (${docsCount}/5)`} onEdit={() => onJump(7)}>
          {docsCount === 0 && <span className="empty">Aucun document déposé pour l'instant.</span>}
          {docsCount > 0 && docsCount < 5 && <>{docsCount} document{docsCount > 1 ? 's' : ''} fourni{docsCount > 1 ? 's' : ''} sur 5. Vous pourrez compléter plus tard.</>}
          {docsCount === 5 && <>Tous les documents ont été déposés. ✓</>}
        </RecapSection>

        {fin.narratif && (
          <RecapSection title="Présentation du projet" onEdit={() => onJump(5)}>
            <span style={{ fontStyle: 'italic' }}>« {fin.narratif} »</span>
          </RecapSection>
        )}

        <div className="recap-engagement">
          <label className="recap-checkbox">
            <input type="checkbox" checked={e.cgu} onChange={(ev) => set('cgu')(ev.target.checked)} />
            <span>J'accepte les <a style={{ color: 'var(--bleu-dark)', textDecoration: 'underline' }}>CGU</a> et la <a style={{ color: 'var(--bleu-dark)', textDecoration: 'underline' }}>politique de confidentialité</a> de Martin.</span>
          </label>
          <label className="recap-checkbox">
            <input type="checkbox" checked={e.contact} onChange={(ev) => set('contact')(ev.target.checked)} />
            <span>J'autorise Martin à me recontacter par email et SMS pour faire avancer mon dossier.</span>
          </label>
          <div style={{ fontSize: 13, color: 'var(--ardoise)', marginTop: 14, padding: '12px 14px', background: 'var(--brume-light)', borderRadius: 10, lineHeight: 1.5 }}>
            En validant, vous mandatez Martin pour démarcher les banques en votre nom. <b>Aucun frais ne vous sera prélevé avant l'obtention de votre prêt.</b>
          </div>
          <button type="button" className="recap-cta-final" disabled={!canSubmit} onClick={onSubmit}>
            Lancer la négociation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <div className="recap-cta-meta">
            Votre courtier Martin prendra contact sous 24h ouvrées pour faire le point.
          </div>
        </div>
      </div>
    </div>
  );
}

function RecapSection({ title, children, onEdit }) {
  return (
    <div className="recap-section">
      <div className="recap-section-head">
        <div className="recap-section-title">{title}</div>
        <button type="button" className="recap-section-edit" onClick={onEdit}>
          Modifier
        </button>
      </div>
      <div className="recap-section-body">{children}</div>
    </div>
  );
}

Object.assign(window, { StepQuiz, StepDocuments, StepRecap });
