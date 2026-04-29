// dossier-steps-4to6.jsx — Foyer, Profession (par emprunteur), Charges, Banque & Patrimoine

// ====== Composant partagé : FoyerForm ======
function FoyerForm({ value, onChange, label }) {
  const f = value;
  const set = (key) => (val) => onChange({ ...f, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const isMariePacse = f.situation === 'marie' || f.situation === 'pacse';

  return (
    <>
      {label && <div className="step-section-title">{label}</div>}
      <div className="qcard">
        <h3 className="qcard-title">Situation maritale</h3>
        <div className="tile-grid cols-3">
          {[
            { v: 'celibataire', l: 'Célibataire' },
            { v: 'concubinage', l: 'Concubinage' },
            { v: 'pacse',       l: 'Pacsé·e' },
            { v: 'marie',       l: 'Marié·e' },
            { v: 'divorce',     l: 'Divorcé·e' },
            { v: 'veuf',        l: 'Veuf·ve' },
          ].map(o => (
            <Tile key={o.v} label={o.l} selected={f.situation === o.v} onClick={() => set('situation')(o.v)} />
          ))}
        </div>
      </div>

      {f.situation === 'marie' && (
        <div className="qcard qcard--soft">
          <h3 className="qcard-title">Régime matrimonial</h3>
          <Field label="">
            <select className="field-select" value={f.regime} onChange={setEv('regime')}>
              <option value="">— Choisir —</option>
              <option value="communaute-reduite">Communauté réduite aux acquêts (régime par défaut)</option>
              <option value="separation">Séparation de biens</option>
              <option value="communaute-universelle">Communauté universelle</option>
              <option value="participation">Participation aux acquêts</option>
              <option value="separation-acquets">Séparation de biens avec société d'acquêts</option>
            </select>
          </Field>
        </div>
      )}

      <div className="qcard">
        <h3 className="qcard-title">Enfants à charge</h3>
        <div className="incr-row">
          <span className="incr-row-label">Combien d'enfants à votre charge ?</span>
          <IncrementInput value={f.nbEnfants || 0} onChange={set('nbEnfants')} min={0} max={15} />
        </div>
      </div>
    </>
  );
}

// ====== STEP 04 — Foyer ======
function StepFoyer({ state, update }) {
  const f = state.famille;
  const isDuo = state.coEmp.has === 'duo';
  const setIdentique = (val) => update('famille', { ...f, foyerIdentique: val });
  const setPrincipal = (val) => update('famille', { ...f, principal: val });
  const setCoEmp = (val) => update('famille', { ...f, coEmp: val });

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 4 · Foyer" time="2 min"
        title="Votre foyer"
        sub="Cela permet aux banques d'évaluer correctement votre capacité d'emprunt." />

      {isDuo && (
        <div className="qcard qcard--soft">
          <h3 className="qcard-title">Foyer commun avec le co-emprunteur ?</h3>
          <p className="qcard-sub">Si c'est le cas, on vous évite de tout retaper.</p>
          <div className="tile-grid cols-2" style={{ marginTop: 14 }}>
            <Tile label="Oui, foyer identique" sub="Mêmes situation, régime, enfants."
              selected={f.foyerIdentique === true} onClick={() => setIdentique(true)} />
            <Tile label="Non, foyers différents" sub="On vous demande les infos du co-emprunteur."
              selected={f.foyerIdentique === false} onClick={() => setIdentique(false)} />
          </div>
        </div>
      )}

      <FoyerForm value={f.principal} onChange={setPrincipal} label={isDuo && !f.foyerIdentique ? 'Emprunteur principal' : null} />

      {isDuo && f.foyerIdentique === false && (
        <FoyerForm value={f.coEmp} onChange={setCoEmp} label="Co-emprunteur" />
      )}
    </div>
  );
}

// ====== Composant partagé : ProfessionForm ======
function ProfessionForm({ value, onChange, label }) {
  const p = value;
  const set = (key) => (val) => onChange({ ...p, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);
  const setRevenu = (key) => (val) => onChange({ ...p, revenus: { ...(p.revenus || {}), [key]: val } });

  return (
    <>
      {label && <div className="step-section-title">{label}</div>}
      <div className="qcard">
        <h3 className="qcard-title">Statut d'emploi</h3>
        <div className="tile-grid cols-3">
          {[
            { v: 'cdi',         l: 'CDI' },
            { v: 'cdd',         l: 'CDD' },
            { v: 'contractuel', l: 'Contractuel fonction publique' },
            { v: 'indep',       l: 'Indépendant' },
            { v: 'retraite',    l: 'Retraité·e' },
            { v: 'sansActivite', l: 'Sans activité' },
          ].map(o => (
            <Tile key={o.v} label={o.l} selected={p.statut === o.v} onClick={() => set('statut')(o.v)} />
          ))}
        </div>
      </div>

      {(p.statut === 'cdi' || p.statut === 'cdd' || p.statut === 'contractuel') && (
        <div className="qcard qcard--soft">
          <h3 className="qcard-title">Votre emploi</h3>
          <div className="field-grid cols-2">
            <Field label="Intitulé du poste">
              <input className="field-input" value={p.posteIntitule} onChange={setEv('posteIntitule')} placeholder="Développeur, infirmière…" />
            </Field>
            <Field label="Employeur">
              <input className="field-input" value={p.employeur} onChange={setEv('employeur')} placeholder="Nom de l'entreprise" />
            </Field>
            <Field label="Date de début de contrat">
              <input type="date" className="field-input" value={p.dateDebut} onChange={setEv('dateDebut')} />
            </Field>
            <Field label="Salaire net mensuel" help="Le montant qui tombe sur votre compte.">
              <MoneyInput value={p.salaireNet} onChange={set('salaireNet')} placeholder="3 200" />
            </Field>
            <Field label="Êtes-vous en période d'essai ?">
              <YnButton value={p.periodeEssai} onChange={set('periodeEssai')} />
            </Field>
          </div>
        </div>
      )}

      {p.statut === 'indep' && (
        <>
          <div className="qcard qcard--soft">
            <h3 className="qcard-title">Votre activité</h3>
            <div className="field-grid cols-2">
              <Field label="Nom de l'entreprise">
                <input className="field-input" value={p.employeur} onChange={setEv('employeur')} placeholder="Raison sociale" />
              </Field>
              <Field label="Numéro de SIRET" hint="14 chiffres, sans espaces.">
                <input className="field-input" value={p.siret} onChange={setEv('siret')} placeholder="123 456 789 00012" maxLength="17" />
              </Field>
              <Field label="Date de début d'activité">
                <input type="date" className="field-input" value={p.dateDebutActivite} onChange={setEv('dateDebutActivite')} />
              </Field>
            </div>
          </div>

          <div className="qcard">
            <h3 className="qcard-title">Revenus annuels (sur avis d'imposition)</h3>
            <p className="qcard-sub">Si vous n'avez pas commencé depuis 3 ans, laissez les années précédentes à 0.</p>
            <div className="field-grid cols-3" style={{ marginTop: 14 }}>
              <Field label="Année N-2">
                <MoneyInput value={p.revenus?.nMoins2 || 0} onChange={setRevenu('nMoins2')} placeholder="0" suffix="€/an" />
              </Field>
              <Field label="Année N-1">
                <MoneyInput value={p.revenus?.nMoins1 || 0} onChange={setRevenu('nMoins1')} placeholder="0" suffix="€/an" />
              </Field>
              <Field label="Année N">
                <MoneyInput value={p.revenus?.n || 0} onChange={setRevenu('n')} placeholder="42 000" suffix="€/an" />
              </Field>
            </div>
          </div>
        </>
      )}

      {p.statut === 'retraite' && (
        <div className="qcard qcard--soft">
          <h3 className="qcard-title">Votre retraite</h3>
          <Field label="Montant de la pension de retraite (mensuel)">
            <MoneyInput value={p.montantPension} onChange={set('montantPension')} placeholder="1 800" />
          </Field>
        </div>
      )}

      {p.statut === 'sansActivite' && (
        <div className="info-banner">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>
          <span>Aucune information professionnelle supplémentaire requise.</span>
        </div>
      )}
    </>
  );
}

// ====== STEP 05 — Profession ======
function StepProfession({ state, update }) {
  const p = state.pro;
  const isDuo = state.coEmp.has === 'duo';
  const setPrincipal = (val) => update('pro', { ...p, principal: val });
  const setCoEmp = (val) => update('pro', { ...p, coEmp: val });

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 5 · Profession" time="4 min"
        title="Votre activité professionnelle"
        sub="Les banques aiment savoir d'où viennent vos revenus." />

      <ProfessionForm value={p.principal} onChange={setPrincipal} label={isDuo ? 'Emprunteur principal' : null} />

      {isDuo && (
        <ProfessionForm value={p.coEmp} onChange={setCoEmp} label="Co-emprunteur" />
      )}
    </div>
  );
}

// ====== STEP 06 — Charges ======
function StepCharges({ state, update }) {
  const f = state.fin;
  const set = (key) => (val) => update('fin', { ...f, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const isLocataire = state.ident.typeLogement === 'locataire';
  const totalEnfants = (state.famille.principal.nbEnfants || 0) +
    (state.famille.foyerIdentique === false ? (state.famille.coEmp.nbEnfants || 0) : 0);

  const updateCredit = (idx, key, val) => {
    const next = (f.credits || []).map((c, i) => i === idx ? { ...c, [key]: val } : c);
    set('credits')(next);
  };
  const addCredit = () => set('credits')([...(f.credits || []), emptyCredit()]);
  const removeCredit = (idx) => set('credits')((f.credits || []).filter((_, i) => i !== idx));

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 6 · Charges" time="3 min"
        title="Vos charges récurrentes"
        sub="On a besoin du loyer (si vous en payez un), de vos crédits en cours et des pensions versées." />

      {isLocataire && (
        <div className="qcard">
          <h3 className="qcard-title">Loyer actuel</h3>
          <Field label="Montant du loyer (charges comprises)" hint="On reprend le statut de logement de l'étape 1 (Locataire).">
            <MoneyInput value={f.loyer} onChange={set('loyer')} placeholder="1 250" />
          </Field>
        </div>
      )}

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">
          <span>Crédits en cours</span>
          <span className="qcard-title-meta">{f.credits?.length || 0} déclaré{(f.credits?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.credits || f.credits.length === 0) ? (
          <div className="empty-block">Aucun crédit en cours déclaré.</div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.credits.map((c, idx) => (
              <div key={idx} className="line-item">
                <Field label="Nature">
                  <select className="field-select" value={c.nature || ''} onChange={(e) => updateCredit(idx, 'nature', e.target.value)}>
                    <option value="">— Choisir —</option>
                    <option value="conso">Crédit conso</option>
                    <option value="immo">Crédit immobilier</option>
                    <option value="renouvelable">Crédit renouvelable</option>
                    <option value="etudiant">Prêt étudiant</option>
                  </select>
                </Field>
                <Field label="Mensualité">
                  <MoneyInput value={c.mensualite} onChange={(v) => updateCredit(idx, 'mensualite', v)} />
                </Field>
                <div />
                <button type="button" className="line-item-remove" onClick={() => removeCredit(idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={addCredit}>
          <span className="add-row-plus">+</span> Ajouter un crédit
        </button>
      </div>

      {totalEnfants > 0 && (
        <div className="qcard">
          <h3 className="qcard-title">Pension versée</h3>
          <Field label="Montant mensuel de la pension versée" hint="Pension alimentaire, prestation compensatoire…">
            <MoneyInput value={f.pensionVersee} onChange={set('pensionVersee')} placeholder="0" />
          </Field>
        </div>
      )}
    </div>
  );
}

// ====== STEP 07 — Banque & Patrimoine ======
function StepBanquePatrimoine({ state, update }) {
  const f = state.fin;
  const set = (key) => (val) => update('fin', { ...f, [key]: val });

  const isProprio = state.ident.typeLogement === 'proprietaire';
  const isDuo = state.coEmp.has === 'duo';

  // Banques
  const updateBanque = (idx, val) => set('banques')((f.banques || []).map((b, i) => i === idx ? { ...b, nom: val } : b));
  const addBanque = () => set('banques')([...(f.banques || []), emptyBanque()]);
  const removeBanque = (idx) => set('banques')((f.banques || []).filter((_, i) => i !== idx));

  // Épargnes
  const updateEpargne = (idx, key, val) => {
    const next = (f.epargnes || []).map((e, i) => i === idx ? { ...e, [key]: val } : e);
    set('epargnes')(next);
  };
  const addEpargne = () => set('epargnes')([...(f.epargnes || []), emptyEpargne()]);
  const removeEpargne = (idx) => set('epargnes')((f.epargnes || []).filter((_, i) => i !== idx));

  // Patrimoine
  const updatePatrimoine = (idx, key, val) => {
    const next = (f.patrimoine || []).map((p, i) => i === idx ? { ...p, [key]: val } : p);
    set('patrimoine')(next);
  };
  const addPatrimoine = () => set('patrimoine')([...(f.patrimoine || []), emptyPatrimoine()]);
  const removePatrimoine = (idx) => set('patrimoine')((f.patrimoine || []).filter((_, i) => i !== idx));

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 7 · Banque & patrimoine" time="4 min"
        title="Vos comptes, vos épargnes, vos biens"
        sub="C'est la photographie de ce que vous possédez." />

      <div className="qcard">
        <h3 className="qcard-title">Votre apport personnel</h3>
        <Field label="" hint="Indiquez ce qui est mobilisable à court terme.">
          <MoneyInput value={f.apport} onChange={set('apport')} placeholder="35 000" />
        </Field>
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">
          <span>Vos banques</span>
          <span className="qcard-title-meta">{f.banques?.length || 0} déclarée{(f.banques?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.banques || f.banques.length === 0) ? (
          <div className="empty-block">Aucune banque déclarée pour le moment.</div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.banques.map((b, idx) => (
              <div key={idx} className="line-item line-item-2">
                <Field label={`Banque ${idx + 1}`}>
                  <BanqueAutocomplete value={b.nom} onChange={(v) => updateBanque(idx, v)} />
                </Field>
                <button type="button" className="line-item-remove" onClick={() => removeBanque(idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={addBanque}>
          <span className="add-row-plus">+</span> Ajouter une banque
        </button>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Épargnes et placements</span>
          <span className="qcard-title-meta">{f.epargnes?.length || 0} déclaré{(f.epargnes?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {(!f.epargnes || f.epargnes.length === 0) ? (
          <div className="empty-block">Aucune épargne déclarée pour le moment.</div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.epargnes.map((e, idx) => (
              <div key={idx} className="line-item line-item-4">
                <Field label="Type">
                  <select className="field-select" value={e.type || ''} onChange={(ev) => updateEpargne(idx, 'type', ev.target.value)}>
                    <option value="">— Choisir —</option>
                    {Object.entries(EPARGNE_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Montant">
                  <MoneyInput value={e.montant} onChange={(v) => updateEpargne(idx, 'montant', v)} />
                </Field>
                <Field label="Banque">
                  <select className="field-select" value={e.banqueIdx ?? -1} onChange={(ev) => updateEpargne(idx, 'banqueIdx', Number(ev.target.value))}>
                    <option value={-1}>— Choisir —</option>
                    {(f.banques || []).map((b, i) => (
                      <option key={i} value={i}>{b.nom || `Banque ${i + 1}`}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Détenteur">
                  <select className="field-select" value={e.emprunteur || 'principal'} onChange={(ev) => updateEpargne(idx, 'emprunteur', ev.target.value)}>
                    <option value="principal">Emprunteur</option>
                    {isDuo && <option value="coemp">Co-emprunteur</option>}
                    {isDuo && <option value="commun">Commun</option>}
                  </select>
                </Field>
                <button type="button" className="line-item-remove" onClick={() => removeEpargne(idx)}>Retirer</button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={addEpargne}>
          <span className="add-row-plus">+</span> Ajouter une épargne
        </button>
        <div className="qcard-note" style={{ marginTop: 12 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>
          <span>Un justificatif sera demandé pour chaque livret/produit dans la section Documents.</span>
        </div>
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">
          <span>Patrimoine immobilier</span>
          <span className="qcard-title-meta">{f.patrimoine?.length || 0} bien{(f.patrimoine?.length || 0) > 1 ? 's' : ''}</span>
        </h3>
        {isProprio && (!f.patrimoine || f.patrimoine.length === 0) && (
          <div className="info-banner info-banner--warn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>
            <span>Vous avez indiqué être propriétaire à l'étape 1 — merci de déclarer au moins un bien.</span>
          </div>
        )}
        {(!f.patrimoine || f.patrimoine.length === 0) ? (
          <div className="empty-block">Aucun bien immobilier déclaré.</div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            {f.patrimoine.map((p, idx) => (
              <div key={idx} className="patri-item">
                <div className="field-grid cols-3">
                  <Field label="Type de bien">
                    <select className="field-select" value={p.typeBien || ''} onChange={(ev) => updatePatrimoine(idx, 'typeBien', ev.target.value)}>
                      <option value="">— Choisir —</option>
                      {Object.entries(PATRIMOINE_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Valeur estimée">
                    <MoneyInput value={p.valeur} onChange={(v) => updatePatrimoine(idx, 'valeur', v)} />
                  </Field>
                  <Field label="Prêt lié" hint="Si ce bien est financé par l'un de vos crédits.">
                    <select className="field-select" value={p.pretLieIdx ?? -1} onChange={(ev) => updatePatrimoine(idx, 'pretLieIdx', Number(ev.target.value))}>
                      <option value={-1}>Aucun</option>
                      {(f.credits || []).map((c, i) => (
                        <option key={i} value={i}>{CREDIT_LABELS[c.nature] || `Crédit ${i + 1}`} — {fmt.euros(c.mensualite)}/mois</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Type de possession">
                    <select className="field-select" value={p.possession || 'pleine'} onChange={(ev) => updatePatrimoine(idx, 'possession', ev.target.value)}>
                      <option value="pleine">Pleine propriété</option>
                      <option value="usufruit">Usufruit</option>
                      <option value="nue">Nue-propriété</option>
                    </select>
                  </Field>
                  <Field label="Pourcentage de détention">
                    <div style={{ position: 'relative' }}>
                      <input type="number" className="field-input has-suffix" min="0" max="100"
                        value={p.pourcentage ?? 100}
                        onChange={(ev) => updatePatrimoine(idx, 'pourcentage', Math.min(100, Math.max(0, Number(ev.target.value) || 0)))} />
                      <span className="field-suffix">%</span>
                    </div>
                  </Field>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button type="button" className="line-item-remove" onClick={() => removePatrimoine(idx)}>Retirer ce bien</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="add-row" onClick={addPatrimoine}>
          <span className="add-row-plus">+</span> Ajouter un bien
        </button>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">
          <span>Présentation de votre projet</span>
          <span className="qcard-title-meta">Optionnel</span>
        </h3>
        <Field label="" hint={`En quelques phrases, racontez-nous votre projet. C'est ce qu'on transmettra aux banques. (${(f.narratif || '').length}/600)`}>
          <textarea className="field-input" rows="5" maxLength="600"
            style={{ resize: 'vertical', fontFamily: 'var(--font-body)' }}
            value={f.narratif} onChange={(e) => set('narratif')(e.target.value)}
            placeholder="Couple en CDI, projet de premier achat à Montreuil pour s'installer durablement. Comptes sains, pas de crédit en cours, apport constitué via épargne salariale et donation parentale." />
        </Field>
      </div>
    </div>
  );
}

Object.assign(window, {
  FoyerForm, ProfessionForm,
  StepFoyer, StepProfession, StepCharges, StepBanquePatrimoine,
});
