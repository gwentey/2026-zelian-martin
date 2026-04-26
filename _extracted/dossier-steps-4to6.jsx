// dossier-steps-4to6.jsx — Famille, Profession, Finances

// ====== STEP 04 — Famille ======
function StepFamille({ state, update }) {
  const f = state.famille;
  const set = (key) => (val) => update('famille', { ...f, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const isMariePacse = ['marie', 'pacse'].includes(f.situation);
  const showPension = ['divorce', 'veuf'].includes(f.situation) || (f.enfants && f.enfants.length > 0);

  const addEnfant = () => set('enfants')([...(f.enfants || []), { dob: '', charge: true }]);
  const removeEnfant = (i) => set('enfants')(f.enfants.filter((_, idx) => idx !== i));
  const updateEnfant = (i, key, val) => set('enfants')(f.enfants.map((e, idx) => idx === i ? { ...e, [key]: val } : e));

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 4 · Famille" time="2 min"
        title="Votre situation familiale"
        sub="Cela permet aux banques d'évaluer correctement votre capacité d'emprunt." />

      <div className="qcard">
        <h3 className="qcard-title">Situation familiale</h3>
        <div className="tile-grid cols-5">
          {[
            { v: 'celibataire', l: 'Célibataire' },
            { v: 'marie', l: 'Marié·e' },
            { v: 'pacse', l: 'Pacsé·e' },
            { v: 'divorce', l: 'Divorcé·e' },
            { v: 'veuf', l: 'Veuf·ve' },
          ].map(o => (
            <Tile key={o.v} label={o.l} selected={f.situation === o.v} onClick={() => set('situation')(o.v)} />
          ))}
        </div>
      </div>

      {isMariePacse && (
        <div className="qcard">
          <h3 className="qcard-title">Régime matrimonial</h3>
          <Field label="">
            <select className="field-select" value={f.regime} onChange={setEv('regime')}>
              <option value="">— Choisir —</option>
              <option value="communaute-reduite">Communauté réduite aux acquêts (régime par défaut)</option>
              <option value="separation">Séparation de biens</option>
              <option value="participation">Participation aux acquêts</option>
              <option value="communaute-universelle">Communauté universelle</option>
            </select>
          </Field>
        </div>
      )}

      {showPension && (
        <div className="qcard">
          <h3 className="qcard-title">Pensions</h3>
          <div className="field-grid cols-2">
            <Field label="Pension versée (mensuel)" help="Pension alimentaire, prestation compensatoire…">
              <MoneyInput value={f.pensionVersee} onChange={set('pensionVersee')} placeholder="0" />
            </Field>
            <Field label="Pension reçue (mensuel)">
              <MoneyInput value={f.pensionRecue} onChange={set('pensionRecue')} placeholder="0" />
            </Field>
          </div>
        </div>
      )}

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Enfants à charge</span>
          <span className="qcard-title-meta">{f.enfants?.length || 0} déclaré{(f.enfants?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.enfants || f.enfants.length === 0) ? (
          <div style={{ fontSize: 14, color: 'var(--ardoise)', marginBottom: 14, padding: 12, background: 'var(--brume-light)', borderRadius: 10 }}>
            Aucun enfant déclaré.
          </div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.enfants.map((e, idx) => (
              <div key={idx} className="line-item">
                <Field label={`Enfant ${idx + 1} — date de naissance`}>
                  <input type="date" className="field-input" value={e.dob} onChange={(ev) => updateEnfant(idx, 'dob', ev.target.value)} />
                </Field>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <ToggleRow label="À charge fiscalement" value={e.charge} onChange={(v) => updateEnfant(idx, 'charge', v)} />
                </div>
                <div />
                <button type="button" className="line-item-remove" onClick={() => removeEnfant(idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={addEnfant}>
          <span className="add-row-plus">+</span>
          Ajouter un enfant
        </button>
      </div>
    </div>
  );
}

// ====== STEP 05 — Profession ======
function StepProfession({ state, update }) {
  const p = state.pro;
  const hasCoemp = state.coEmp.has === 'duo';
  const set = (key) => (val) => update('pro', { ...p, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const renderConditional = (statut) => {
    switch (statut) {
      case 'cdi': return (
        <div className="field-grid cols-2" style={{ marginTop: 16 }}>
          <Field label="Date d'entrée">
            <input type="date" className="field-input" value={p.dateDebut} onChange={setEv('dateDebut')} />
          </Field>
          <Field label="Employeur">
            <input className="field-input" value={p.employeur} onChange={setEv('employeur')} placeholder="Nom de l'entreprise" />
          </Field>
          <Field label="Secteur">
            <input className="field-input" value={p.secteur} onChange={setEv('secteur')} placeholder="Tech, santé, finance…" />
          </Field>
        </div>
      );
      case 'cdd': return (
        <div className="field-grid cols-2" style={{ marginTop: 16 }}>
          <Field label="Date de fin de contrat">
            <input type="date" className="field-input" value={p.dateFin} onChange={setEv('dateFin')} />
          </Field>
          <Field label="Secteur">
            <input className="field-input" value={p.secteur} onChange={setEv('secteur')} />
          </Field>
        </div>
      );
      case 'fonctionnaire': return (
        <div className="field-grid cols-2" style={{ marginTop: 16 }}>
          <Field label="Administration">
            <input className="field-input" value={p.administration} onChange={setEv('administration')} placeholder="Éducation nationale, hospitalière…" />
          </Field>
          <Field label="Ancienneté (années)">
            <input type="number" className="field-input" value={p.anciennete} onChange={setEv('anciennete')} />
          </Field>
        </div>
      );
      case 'indep': return (
        <div className="field-grid cols-2" style={{ marginTop: 16 }}>
          <Field label="Forme juridique">
            <select className="field-select" value={p.forme} onChange={setEv('forme')}>
              <option value="">— Choisir —</option>
              <option value="ei">Entreprise individuelle</option>
              <option value="micro">Micro-entreprise</option>
              <option value="eurl">EURL</option>
              <option value="sasu">SASU</option>
              <option value="autre">Autre</option>
            </select>
          </Field>
          <Field label="Années d'activité">
            <input type="number" className="field-input" value={p.annees} onChange={setEv('annees')} />
          </Field>
          <Field label="Dernier revenu net annuel déclaré">
            <MoneyInput value={p.revenuNet} onChange={set('revenuNet')} placeholder="42 000" suffix="€/an" />
          </Field>
        </div>
      );
      case 'retraite': return (
        <div className="field-grid cols-2" style={{ marginTop: 16 }}>
          <Field label="Date de départ à la retraite">
            <input type="date" className="field-input" value={p.datePension} onChange={setEv('datePension')} />
          </Field>
          <Field label="Pension mensuelle">
            <MoneyInput value={p.montantPension} onChange={set('montantPension')} />
          </Field>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 5 · Profession" time="4 min"
        title="Votre activité professionnelle"
        sub="Les banques aiment savoir d'où viennent vos revenus." />

      <div className="qcard">
        <h3 className="qcard-title">Quel est votre statut ?</h3>
        <div className="tile-grid cols-5">
          {[
            { v: 'cdi', l: 'CDI' },
            { v: 'cdd', l: 'CDD / Intérim' },
            { v: 'fonctionnaire', l: 'Fonctionnaire' },
            { v: 'indep', l: 'Indépendant' },
            { v: 'retraite', l: 'Retraité·e' },
          ].map(o => (
            <Tile key={o.v} label={o.l} selected={p.statut === o.v} onClick={() => set('statut')(o.v)} />
          ))}
        </div>
        {renderConditional(p.statut)}
      </div>

      {p.statut && (
        <div className="qcard">
          <h3 className="qcard-title">Vos revenus mensuels</h3>
          <div className="field-grid cols-2">
            <Field label="Salaire net mensuel" help="Le montant qui tombe sur votre compte chaque mois.">
              <MoneyInput value={p.salaireNet} onChange={set('salaireNet')} placeholder="3 200" />
            </Field>
            <Field label="Part variable mensuelle (commissions)">
              <MoneyInput value={p.partVariable} onChange={set('partVariable')} placeholder="0" />
            </Field>
            <Field label="Prime annuelle (13e mois, bonus)">
              <MoneyInput value={p.primeAnnuelle} onChange={set('primeAnnuelle')} placeholder="0" suffix="€/an" />
            </Field>
            <Field label="Autres revenus mensuels" help="Loyers reçus, dividendes réguliers, allocations…">
              <MoneyInput value={p.autresRevenus} onChange={set('autresRevenus')} placeholder="0" />
            </Field>
          </div>
        </div>
      )}

      {hasCoemp && p.statut && (
        <div className="qcard">
          <h3 className="qcard-title">
            <span>Co-emprunteur — situation pro</span>
            <span className="qcard-title-meta">Emprunteur 2</span>
          </h3>
          <div className="tile-grid cols-5">
            {[
              { v: 'cdi', l: 'CDI' },
              { v: 'cdd', l: 'CDD' },
              { v: 'fonctionnaire', l: 'Fonctionnaire' },
              { v: 'indep', l: 'Indépendant' },
              { v: 'retraite', l: 'Retraité' },
            ].map(o => (
              <Tile key={o.v} label={o.l} selected={p.coStatut === o.v} onClick={() => set('coStatut')(o.v)} />
            ))}
          </div>
          <div className="field-grid cols-2" style={{ marginTop: 16 }}>
            <Field label="Salaire net mensuel">
              <MoneyInput value={p.coSalaireNet} onChange={set('coSalaireNet')} />
            </Field>
            <Field label="Autres revenus mensuels">
              <MoneyInput value={p.coAutresRevenus} onChange={set('coAutresRevenus')} />
            </Field>
          </div>
        </div>
      )}
    </div>
  );
}

// ====== STEP 06 — Finances ======
function StepFinances({ state, update }) {
  const f = state.fin;
  const set = (key) => (val) => update('fin', { ...f, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const updateList = (key, idx, fieldKey, val) => {
    const list = (f[key] || []).map((item, i) => i === idx ? { ...item, [fieldKey]: val } : item);
    set(key)(list);
  };
  const addItem = (key, template) => set(key)([...(f[key] || []), template]);
  const removeItem = (key, idx) => set(key)((f[key] || []).filter((_, i) => i !== idx));

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 6 · Finances" time="5 min"
        title="La photo de vos finances"
        sub="C'est ici qu'on construit la force de votre dossier." />

      <div className="qcard">
        <h3 className="qcard-title">Votre apport personnel</h3>
        <Field label="" hint="Indiquez ce qui est mobilisable à court terme. Le reste viendra plus loin.">
          <MoneyInput value={f.apport} onChange={set('apport')} placeholder="35 000" />
        </Field>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Présentation de votre projet</span>
          <span className="qcard-title-meta">Optionnel</span>
        </h3>
        <Field label="" hint={`En quelques phrases, racontez-nous votre projet. C'est ce qu'on transmettra aux banques. (${(f.narratif || '').length}/600)`}>
          <textarea className="field-input" rows="5" maxLength="600"
            style={{ resize: 'vertical', fontFamily: 'var(--font-body)' }}
            value={f.narratif} onChange={setEv('narratif')}
            placeholder="Couple en CDI, projet de premier achat à Montreuil pour s'installer durablement. Comptes sains, pas de crédit en cours, apport constitué via épargne salariale et donation parentale." />
        </Field>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Charges récurrentes</span>
          <span className="qcard-title-meta">{f.charges?.length || 0} déclarée{(f.charges?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.charges || f.charges.length === 0) ? (
          <div style={{ fontSize: 14, color: 'var(--ardoise)', marginBottom: 14, padding: 12, background: 'var(--brume-light)', borderRadius: 10 }}>
            Aucune charge récurrente déclarée.
          </div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.charges.map((c, idx) => (
              <div key={idx} className="line-item">
                <Field label="Nature">
                  <select className="field-select" value={c.type || ''} onChange={(e) => updateList('charges', idx, 'type', e.target.value)}>
                    <option value="">— Choisir —</option>
                    <option value="loyer">Loyer</option>
                    <option value="pension">Pension</option>
                    <option value="assurance">Assurance</option>
                    <option value="autre">Autre</option>
                  </select>
                </Field>
                <Field label="Description">
                  <input className="field-input" value={c.nature || ''} onChange={(e) => updateList('charges', idx, 'nature', e.target.value)} />
                </Field>
                <Field label="Montant mensuel">
                  <MoneyInput value={c.montant} onChange={(v) => updateList('charges', idx, 'montant', v)} />
                </Field>
                <button type="button" className="line-item-remove" onClick={() => removeItem('charges', idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={() => addItem('charges', { nature: '', montant: 0, type: '' })}>
          <span className="add-row-plus">+</span> Ajouter une charge
        </button>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Crédits en cours</span>
          <span className="qcard-title-meta">{f.credits?.length || 0} déclaré{(f.credits?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.credits || f.credits.length === 0) ? (
          <div style={{ fontSize: 14, color: 'var(--ardoise)', marginBottom: 14, padding: 12, background: 'var(--brume-light)', borderRadius: 10 }}>
            Aucun crédit en cours déclaré.
          </div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.credits.map((c, idx) => (
              <div key={idx} className="line-item">
                <Field label="Nature">
                  <select className="field-select" value={c.nature || ''} onChange={(e) => updateList('credits', idx, 'nature', e.target.value)}>
                    <option value="">— Choisir —</option>
                    <option value="conso">Crédit conso</option>
                    <option value="auto">Crédit auto</option>
                    <option value="immo">Crédit immobilier</option>
                    <option value="renouvelable">Crédit renouvelable</option>
                    <option value="etudiant">Prêt étudiant</option>
                  </select>
                </Field>
                <Field label="Mensualité">
                  <MoneyInput value={c.mensualite} onChange={(v) => updateList('credits', idx, 'mensualite', v)} />
                </Field>
                <Field label="Durée restante (mois)">
                  <input type="number" className="field-input" value={c.dureeRestante || ''} onChange={(e) => updateList('credits', idx, 'dureeRestante', Number(e.target.value) || 0)} />
                </Field>
                <button type="button" className="line-item-remove" onClick={() => removeItem('credits', idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={() => addItem('credits', { nature: '', mensualite: 0, dureeRestante: 0 })}>
          <span className="add-row-plus">+</span> Ajouter un crédit
        </button>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Patrimoine immobilier</span>
          <span className="qcard-title-meta">{f.biens?.length || 0} bien{(f.biens?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {f.biens && f.biens.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            {f.biens.map((b, idx) => (
              <div key={idx} className="line-item">
                <Field label="Type">
                  <input className="field-input" value={b.type || ''} onChange={(e) => updateList('biens', idx, 'type', e.target.value)} placeholder="Appartement Lyon" />
                </Field>
                <Field label="Valeur estimée">
                  <MoneyInput value={b.valeur} onChange={(v) => updateList('biens', idx, 'valeur', v)} />
                </Field>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <ToggleRow label="Loué" value={b.locatif || false} onChange={(v) => updateList('biens', idx, 'locatif', v)} />
                </div>
                <button type="button" className="line-item-remove" onClick={() => removeItem('biens', idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={() => addItem('biens', { type: '', valeur: 0, locatif: false })}>
          <span className="add-row-plus">+</span> Ajouter un bien détenu
        </button>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Placements</span>
          <span className="qcard-title-meta">{f.placements?.length || 0} déclaré{(f.placements?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {f.placements && f.placements.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            {f.placements.map((p, idx) => (
              <div key={idx} className="line-item">
                <Field label="Type">
                  <select className="field-select" value={p.type || ''} onChange={(e) => updateList('placements', idx, 'type', e.target.value)}>
                    <option value="">— Choisir —</option>
                    <option value="livret-a">Livret A</option>
                    <option value="ldds">LDDS</option>
                    <option value="pel">PEL / CEL</option>
                    <option value="assurance-vie">Assurance-vie</option>
                    <option value="pea">PEA</option>
                    <option value="cto">Compte-titres</option>
                    <option value="autre">Autre</option>
                  </select>
                </Field>
                <Field label="Valeur actuelle">
                  <MoneyInput value={p.valeur} onChange={(v) => updateList('placements', idx, 'valeur', v)} />
                </Field>
                <div />
                <button type="button" className="line-item-remove" onClick={() => removeItem('placements', idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={() => addItem('placements', { type: '', valeur: 0 })}>
          <span className="add-row-plus">+</span> Ajouter un placement
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { StepFamille, StepProfession, StepFinances });
