// dossier-steps-7to9.jsx — Quiz, Documents (dynamiques), Récapitulatif

// ====== STEP 08 — Quiz bancaire ======
const QUIZ_QUESTIONS = [
  { key: 'refusBancaire', q: 'Avez-vous déjà reçu un refus bancaire sur ce projet ou un projet proche ?', why: "Si oui, on connaît la banque et on évite de retomber dessus." },
  { key: 'incidents', q: 'Avez-vous eu des incidents de paiement déclarés sur les 3 dernières années ?', why: "FCC, FICP… Cela ne disqualifie pas, mais il vaut mieux le savoir." },
  { key: 'restructuration', q: "Un crédit est-il actuellement en restructuration ?", why: "Cela impacte la lecture du dossier — on adapte la stratégie." },
  { key: 'domiciliation', q: "Êtes-vous prêt·e à domicilier vos revenus dans la banque retenue ?", why: "Levier de négociation puissant pour obtenir un meilleur taux." },
  { key: 'fiscaliteHorsFR', q: "Disposez-vous d'une résidence fiscale hors de France ?", why: "Cela restreint le panel de banques mais ne bloque pas." },
  { key: 'decouvert', q: "Le compte a-t-il connu un découvert significatif sur les 12 derniers mois ?", why: "Les banques regardent les 3 derniers relevés. Mieux vaut anticiper." },
];

function StepQuiz({ state, update }) {
  const q = state.quiz;
  const set = (key) => (val) => update('quiz', { ...q, [key]: val });
  const [showWhy, setShowWhy] = React.useState(null);

  const answered = QUIZ_QUESTIONS.filter(qq => q[qq.key] !== null && q[qq.key] !== undefined).length;

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 8 · Profil bancaire" time="3 min"
        title="Quelques questions pour affiner votre profil"
        sub="Ces réponses nous aident à vous présenter sous le meilleur angle aux banques." />

      <div style={{ maxWidth: 720, marginBottom: 16, fontSize: 13.5, color: 'var(--ardoise)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
        {answered}/{QUIZ_QUESTIONS.length + 2} questions complétées
      </div>

      {QUIZ_QUESTIONS.map((qq, idx) => (
        <div key={qq.key} className={`qcard ${idx % 2 === 1 ? 'qcard--soft' : ''}`}>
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

      <div className="qcard qcard--soft">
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

// ====== STEP 09 — Documents (dynamiques) ======
function docIcon(key) {
  // Sélection d'une icône en fonction du préfixe de clé
  if (key.startsWith('piece')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="9" cy="13" r="2"/><path d="M14 11h4M14 15h4"/></svg>;
  }
  if (key.startsWith('bulletins')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><path d="M9 13h6M9 17h4"/></svg>;
  }
  if (key.startsWith('avis') || key.startsWith('pension') || key.startsWith('kbis')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>;
  }
  if (key.startsWith('releves')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18M3 5v14h18V5M3 9h18M7 13h4"/></svg>;
  }
  if (key.startsWith('quittance') || key.startsWith('taxe_fonciere') || key.startsWith('attestation')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>;
  }
  if (key.startsWith('epargne')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>;
  }
  if (key.startsWith('amortissement')) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>;
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/></svg>;
}

function StepDocuments({ state, update }) {
  const docs = state.docs || {};
  const docList = buildDocList(state);
  const set = (key) => () => update('docs', { ...docs, [key]: !docs[key] });

  const required = docList.filter(d => d.required);
  const optional = docList.filter(d => !d.required);
  const requiredOk = required.filter(d => docs[d.key]).length;

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 9 · Documents" time="5 min"
        title="On finalise avec quelques documents"
        sub="La liste a été personnalisée selon vos réponses. Vous pouvez les déposer maintenant ou plus tard." />

      <div className="docs-progress">
        <div className="docs-progress-label">
          <b>{requiredOk}</b> obligatoire{requiredOk > 1 ? 's' : ''} sur <b>{required.length}</b> {optional.length > 0 && <>· {optional.length} facultatif{optional.length > 1 ? 's' : ''}</>}
        </div>
        <div className="docs-progress-bar">
          <div className="docs-progress-fill" style={{ width: `${required.length ? (requiredOk / required.length) * 100 : 0}%` }} />
        </div>
      </div>

      <div className="doc-grid">
        {docList.map(doc => (
          <div key={doc.key} className={`doc-card ${docs[doc.key] ? 'uploaded' : ''}`}>
            <div className="doc-card-head">
              <div className="doc-card-icon">{docs[doc.key]
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                : docIcon(doc.key)
              }</div>
              <span className={`doc-card-badge ${doc.required ? 'required' : ''}`}>
                {doc.required ? 'Obligatoire' : 'Facultatif'}
              </span>
            </div>
            <div className="doc-card-name">{doc.name}</div>
            <div className="doc-card-formats">{doc.formats}</div>
            <button type="button" className="doc-card-action" onClick={set(doc.key)}>
              {docs[doc.key] ? '✓ Reçu — modifier' : '↑ Déposer ou prendre en photo'}
            </button>
          </div>
        ))}
      </div>

      <div className="info-banner" style={{ marginTop: 16 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        <span>Vos documents sont chiffrés, hébergés en France, et ne sont jamais transmis sans votre accord.</span>
      </div>
    </div>
  );
}

// ====== STEP 10 — Récapitulatif ======
function StepRecap({ state, update, onSubmit, onJump }) {
  const e = state.engagement;
  const set = (key) => (val) => update('engagement', { ...e, [key]: val });

  const besoin = computeBesoin(state);
  const revenus = computeRevenus(state);
  const charges = computeCharges(state);
  const taux = computeTauxEndettement(state);
  const docsTotal = computeDocsTotal(state);
  const docsCount = computeDocsCount(state);
  const tauxLabel = taux == null ? 'À calculer' : (taux < 33 ? 'OK' : (taux < 40 ? 'Limite' : 'Élevé'));
  const tauxClass = taux == null ? '' : (taux < 33 ? 'ok' : (taux < 40 ? 'warn' : 'danger'));

  const i = state.ident;
  const c = state.coEmp;
  const ci = c.ident || {};
  const b = state.bien;
  const f = state.famille;
  const p = state.pro;
  const fin = state.fin;
  const q = state.quiz;

  const canSubmit = e.cgu;

  const fullName = (ident) => {
    const prenoms = (ident.prenoms || []).join(' ');
    return [ident.civilite, prenoms, ident.nomUsage].filter(Boolean).join(' ');
  };

  const TYPE_BIEN_LABEL = {
    appart: 'Appartement', maison: 'Maison', immeuble: 'Immeuble',
    terrain: 'Terrain', vefa: 'VEFA', construction: 'Construction', rachatSoulte: 'Rachat de soulte',
  };
  const USAGE_LABEL = { rp: 'résidence principale', rs: 'résidence secondaire', locatif: 'investissement locatif' };
  const SITUATION_LABEL = {
    celibataire: 'Célibataire', concubinage: 'Concubinage', pacse: 'Pacsé·e',
    marie: 'Marié·e', divorce: 'Divorcé·e', veuf: 'Veuf·ve',
  };
  const STATUT_LABEL = {
    cdi: 'CDI', cdd: 'CDD', contractuel: 'Contractuel fonction publique',
    indep: 'Indépendant', retraite: 'Retraité·e', sansActivite: 'Sans activité',
  };

  const formatRevenus = (pp) => {
    if (!pp || !pp.statut) return null;
    if (pp.statut === 'sansActivite') return 'Sans revenu professionnel';
    if (pp.statut === 'retraite') return `Pension : ${fmt.euros(pp.montantPension)}/mois`;
    if (pp.statut === 'indep') {
      const r = pp.revenus || {};
      const valid = [r.nMoins2, r.nMoins1, r.n].filter(v => v > 0);
      if (valid.length === 0) return 'Revenus à compléter';
      const moy = Math.round(valid.reduce((s, v) => s + v, 0) / valid.length);
      return `Revenus moyens : ${fmt.euros(moy)}/an`;
    }
    return `Salaire net : ${fmt.euros(pp.salaireNet)}/mois`;
  };

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 10 · Récapitulatif" time="2 min"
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
          {(i.prenoms?.length || i.nomUsage) ? (
            <>
              <b>{fullName(i)}</b>
              {i.dob && <>, né{i.civilite === 'Mme' ? 'e' : ''} le {i.dob}</>}
              {i.email && <> · {i.email}</>}
              {i.adresse && <><br/>{i.adresse}, {i.codePostal} {i.ville}</>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        {c.has === 'duo' && (
          <RecapSection title="Co-emprunteur" onEdit={() => onJump(1)}>
            {(ci.prenoms?.length || ci.nomUsage) ? (
              <>
                <b>{fullName(ci)}</b>
                {ci.dob && <>, né{ci.civilite === 'Mme' ? 'e' : ''} le {ci.dob}</>}
                {ci.email && <> · {ci.email}</>}
                {c.viventEnsemble === false && ci.adresse && <><br/>{ci.adresse}, {ci.codePostal} {ci.ville}</>}
                {c.viventEnsemble === true && <><br/><span style={{ color: 'var(--ardoise)' }}>Même adresse que l'emprunteur principal.</span></>}
              </>
            ) : <span className="empty">Co-emprunteur ajouté, à compléter</span>}
          </RecapSection>
        )}

        <RecapSection title="Projet immobilier" onEdit={() => onJump(2)}>
          {b.type ? (
            <>
              <b>{TYPE_BIEN_LABEL[b.type] || b.type}</b>
              {b.usage && <> · {USAGE_LABEL[b.usage]}</>}
              {b.adresse && <> · {b.adresse}, {b.codePostal} {b.ville}</>}
              {b.prix > 0 && <><br/>Prix <b>{fmt.euros(b.prix)}</b>{b.fraisNotaire > 0 && <> + frais notaire {fmt.euros(b.fraisNotaire)}</>}{b.travauxPrevus && b.budgetTravaux > 0 && <> + travaux {fmt.euros(b.budgetTravaux)}</>}</>}
              {b.dpe && <> · DPE <b>{b.dpe}</b></>}
              {b.usage === 'locatif' && b.loyerEstime > 0 && <><br/>Loyer estimé : <b>{fmt.euros(b.loyerEstime)}/mois</b></>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Foyer" onEdit={() => onJump(3)}>
          {f.principal.situation ? (
            <>
              <b>{SITUATION_LABEL[f.principal.situation]}</b>
              {f.principal.regime && f.principal.situation === 'marie' && <> · régime {f.principal.regime.replace(/-/g, ' ')}</>}
              {f.principal.nbEnfants > 0 && <><br/>{f.principal.nbEnfants} enfant{f.principal.nbEnfants > 1 ? 's' : ''} à charge</>}
              {c.has === 'duo' && f.foyerIdentique === false && f.coEmp.situation && (
                <><br/><span style={{ color: 'var(--ardoise)' }}>Co-emprunteur : {SITUATION_LABEL[f.coEmp.situation]}, {f.coEmp.nbEnfants || 0} enfant{(f.coEmp.nbEnfants || 0) > 1 ? 's' : ''}</span></>
              )}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Profession & revenus" onEdit={() => onJump(4)}>
          {p.principal.statut ? (
            <>
              <b>{STATUT_LABEL[p.principal.statut]}</b>
              {p.principal.employeur && <> chez {p.principal.employeur}</>}
              {formatRevenus(p.principal) && <><br/>{formatRevenus(p.principal)}</>}
              {c.has === 'duo' && p.coEmp.statut && (
                <><br/><b>Co-emprunteur :</b> {STATUT_LABEL[p.coEmp.statut]}{p.coEmp.employeur && <> chez {p.coEmp.employeur}</>}{formatRevenus(p.coEmp) && <> · {formatRevenus(p.coEmp)}</>}</>
              )}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title="Charges" onEdit={() => onJump(5)}>
          {(fin.loyer > 0 || fin.credits?.length > 0 || fin.pensionVersee > 0) ? (
            <>
              {fin.loyer > 0 && <>Loyer actuel : <b>{fmt.euros(fin.loyer)}/mois</b><br/></>}
              {fin.credits?.length > 0 && <>{fin.credits.length} crédit{fin.credits.length > 1 ? 's' : ''} en cours · {fmt.euros(fin.credits.reduce((s, c) => s + (Number(c.mensualite) || 0), 0))}/mois<br/></>}
              {fin.pensionVersee > 0 && <>Pension versée : <b>{fmt.euros(fin.pensionVersee)}/mois</b></>}
            </>
          ) : <span className="empty">Aucune charge déclarée.</span>}
        </RecapSection>

        <RecapSection title="Banque & patrimoine" onEdit={() => onJump(6)}>
          {fin.apport > 0 ? <>Apport : <b>{fmt.euros(fin.apport)}</b></> : <span className="empty">Apport à renseigner</span>}
          {fin.banques?.length > 0 && <><br/>{fin.banques.length} banque{fin.banques.length > 1 ? 's' : ''} : {fin.banques.map(b => b.nom).filter(Boolean).join(', ')}</>}
          {fin.epargnes?.length > 0 && <><br/>Épargnes : {fmt.euros(fin.epargnes.reduce((s, x) => s + (x.montant || 0), 0))}</>}
          {fin.patrimoine?.length > 0 && <><br/>Patrimoine immobilier : {fin.patrimoine.length} bien{fin.patrimoine.length > 1 ? 's' : ''} · {fmt.euros(fin.patrimoine.reduce((s, x) => s + (x.valeur || 0), 0))}</>}
        </RecapSection>

        <RecapSection title="Profil bancaire" onEdit={() => onJump(7)}>
          {q.strategie ? (
            <>
              Stratégie : <b>{ {securite:'Priorité sécurité', equilibre:'Équilibre coût / flexibilité', cout:'Optimisation du coût total'}[q.strategie] }</b>
              {q.aversion && <> · Aversion {q.aversion}/10</>}
              {q.domiciliation === true && <><br/>Prêt·e à domicilier les revenus.</>}
            </>
          ) : <span className="empty">À compléter</span>}
        </RecapSection>

        <RecapSection title={`Documents (${docsCount}/${docsTotal})`} onEdit={() => onJump(8)}>
          {docsCount === 0 && <span className="empty">Aucun document déposé pour l'instant.</span>}
          {docsCount > 0 && docsCount < docsTotal && <>{docsCount} document{docsCount > 1 ? 's' : ''} fourni{docsCount > 1 ? 's' : ''} sur {docsTotal}. Vous pourrez compléter plus tard.</>}
          {docsCount >= docsTotal && docsTotal > 0 && <>Tous les documents ont été déposés. ✓</>}
        </RecapSection>

        {fin.narratif && (
          <RecapSection title="Présentation du projet" onEdit={() => onJump(6)}>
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
