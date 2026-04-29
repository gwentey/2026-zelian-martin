// dossier-steps-1to3.jsx — Identité, Co-emprunteur, Bien

// ====== Composant partagé : IdentiteForm ======
// Utilisé pour l'emprunteur principal (Étape 1) et le co-emprunteur (Étape 2 si !viventEnsemble)
// Props : value (objet ident), onChange (val) => void, includeAddress (bool), includeIdentityDoc (bool)
function IdentiteForm({ value, onChange, includeAddress = true, includeIdentityDoc = true }) {
  const i = value;
  const set = (key) => (val) => onChange({ ...i, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  const showNomNaissance = i.civilite === 'Mme';
  const isFR = i.paysNaissance === 'FR';
  const pieceLabel = i.pieceType === 'passeport' ? 'passeport' : 'carte d\'identité';

  return (
    <>
      <div className="qcard">
        <h3 className="qcard-title">Qui êtes-vous ?</h3>
        <div className="field-grid cols-2">
          <Field label="Civilité" hint="Telle qu'indiquée sur votre pièce d'identité.">
            <select className="field-select" value={i.civilite} onChange={setEv('civilite')}>
              <option value="">— Choisir —</option>
              <option value="M">Monsieur</option>
              <option value="Mme">Madame</option>
            </select>
          </Field>
          <Field label="Date de naissance">
            <input type="date" className="field-input" value={i.dob} onChange={setEv('dob')} />
          </Field>
          <Field label="Prénom(s)" hint="Tous les prénoms de votre carte d'identité, dans l'ordre.">
            <PrenomsInput value={i.prenoms || []} onChange={set('prenoms')} />
          </Field>
          <Field label="Nom d'usage">
            <input className="field-input" value={i.nomUsage} onChange={setEv('nomUsage')} placeholder="Dupont" />
          </Field>
          {showNomNaissance && (
            <Field label="Nom de naissance" hint="Si différent du nom d'usage.">
              <input className="field-input" value={i.nomNaissance} onChange={setEv('nomNaissance')} placeholder="Si différent" />
            </Field>
          )}
        </div>
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">Comment vous joindre ?</h3>
        <div className="field-grid cols-2">
          <Field label="Email">
            <input type="email" className="field-input" value={i.email} onChange={setEv('email')} placeholder="vous@email.fr" />
          </Field>
          <Field label="Téléphone">
            <input type="tel" className="field-input" value={i.tel} onChange={setEv('tel')} placeholder="06 12 34 56 78" />
          </Field>
        </div>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Lieu de naissance</h3>
        <div className="field-grid cols-2">
          <Field label="Pays de naissance">
            <PaysSelect value={i.paysNaissance} onChange={set('paysNaissance')} />
          </Field>
          {isFR ? (
            <>
              <Field label="Département">
                <DepartementSelect value={i.deptNaissance} onChange={(v) => onChange({ ...i, deptNaissance: v, communeNaissance: '' })} />
              </Field>
              <Field label="Commune de naissance">
                <CommuneSelect dept={i.deptNaissance} value={i.communeNaissance} onChange={set('communeNaissance')} />
              </Field>
            </>
          ) : (
            <Field label="Ville de naissance">
              <input className="field-input" value={i.villeNaissanceLibre} onChange={setEv('villeNaissanceLibre')} placeholder="Bruxelles, Genève, Montréal…" />
            </Field>
          )}
          <Field label="Nationalité" hint="La française est proposée en premier. Tapez pour filtrer.">
            <NationaliteSelect value={i.nationalite} onChange={set('nationalite')} />
          </Field>
        </div>
      </div>

      {includeAddress && (
        <div className="qcard qcard--soft">
          <h3 className="qcard-title">Où vivez-vous aujourd'hui ?</h3>
          <Field label="Adresse" hint="Tapez les premières lettres, on vous propose la suite.">
            <AddressAutocompleteBAN
              value={i.adresse}
              onSelect={(picked) => onChange({ ...i, adresse: picked.adresse, codePostal: picked.codePostal, ville: picked.ville })}
            />
          </Field>
          <div className="field-grid cols-3" style={{ marginTop: 16 }}>
            <Field label="Code postal">
              <input className="field-input" value={i.codePostal} onChange={setEv('codePostal')} placeholder="75011" />
            </Field>
            <Field label="Ville">
              <input className="field-input" value={i.ville} onChange={setEv('ville')} placeholder="Paris" />
            </Field>
            <Field label="Type de logement">
              <select className="field-select" value={i.typeLogement} onChange={setEv('typeLogement')}>
                <option value="">— Choisir —</option>
                <option value="locataire">Locataire</option>
                <option value="proprietaire">Propriétaire</option>
                <option value="heberge">Hébergé</option>
              </select>
            </Field>
          </div>
          {i.typeLogement === 'heberge' && (
            <div className="field-grid" style={{ marginTop: 16 }}>
              <Field label="Hébergé par">
                <div className="seg-group">
                  <button type="button" className={`seg-btn ${i.hebergePar === 'parents' ? 'selected' : ''}`}
                    onClick={() => set('hebergePar')('parents')}>Mes parents</button>
                  <button type="button" className={`seg-btn ${i.hebergePar === 'autre' ? 'selected' : ''}`}
                    onClick={() => set('hebergePar')('autre')}>Autre</button>
                </div>
              </Field>
            </div>
          )}
        </div>
      )}

      {includeIdentityDoc && (
        <div className="qcard">
          <h3 className="qcard-title">Pièce d'identité</h3>
          <div className="field-grid">
            <Field label="Type de pièce">
              <div className="seg-group">
                <button type="button" className={`seg-btn ${i.pieceType === 'ci' ? 'selected' : ''}`}
                  onClick={() => set('pieceType')('ci')}>Carte d'identité</button>
                <button type="button" className={`seg-btn ${i.pieceType === 'passeport' ? 'selected' : ''}`}
                  onClick={() => set('pieceType')('passeport')}>Passeport</button>
              </div>
            </Field>
          </div>
          <div className="field-grid cols-3" style={{ marginTop: 16 }}>
            <Field label={`Numéro de ${pieceLabel}`}>
              <input className="field-input" value={i.pieceNumero} onChange={setEv('pieceNumero')} placeholder={i.pieceType === 'passeport' ? '15AA12345' : '123456789012'} />
            </Field>
            <Field label="Date de délivrance">
              <input type="date" className="field-input" value={i.pieceDelivrance} onChange={setEv('pieceDelivrance')} />
            </Field>
            <Field label="Date d'expiration">
              <input type="date" className="field-input" value={i.pieceExpiration} onChange={setEv('pieceExpiration')} />
            </Field>
          </div>
          <div className="qcard-note" style={{ marginTop: 14 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>
            <span>Vous pourrez télécharger la pièce à l'étape Documents.</span>
          </div>
        </div>
      )}
    </>
  );
}

// ====== STEP 01 — Identité ======
function StepIdentite({ state, update }) {
  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 1 · Identité" time="4 min"
        title="Faisons connaissance"
        sub="Quelques informations sur vous pour démarrer votre dossier." />
      <IdentiteForm
        value={state.ident}
        onChange={(v) => update('ident', v)}
        includeAddress={true}
        includeIdentityDoc={true}
      />
    </div>
  );
}

// ====== STEP 02 — Co-emprunteur ======
function StepCoEmprunteur({ state, update }) {
  const c = state.coEmp;
  const setHas = (val) => update('coEmp', { ...c, has: val });
  const setVivent = (val) => {
    // Si oui, on duplique l'adresse, type de logement, hébergé-par depuis le principal
    if (val === true) {
      const principal = state.ident;
      update('coEmp', {
        ...c,
        viventEnsemble: true,
        ident: {
          ...c.ident,
          adresse: principal.adresse,
          codePostal: principal.codePostal,
          ville: principal.ville,
          typeLogement: principal.typeLogement,
          hebergePar: principal.hebergePar,
        },
      });
    } else {
      update('coEmp', { ...c, viventEnsemble: false });
    }
  };
  const setIdent = (newIdent) => update('coEmp', { ...c, ident: newIdent });

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 2 · Co-emprunteur" time="3 min"
        title="Empruntez-vous seul·e ou à deux ?"
        sub="Les banques évaluent souvent mieux les dossiers à deux revenus, mais ce n'est pas obligatoire." />

      <div className="qcard">
        <div className="tile-grid cols-2">
          <Tile
            icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>}
            label="J'emprunte seul·e"
            sub="Vous pourrez ajouter un co-emprunteur à tout moment."
            selected={c.has === 'solo'}
            onClick={() => setHas('solo')}
          />
          <Tile
            icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15 21c0-2.5 1.5-4.5 4-4.5"/></svg>}
            label="J'ajoute un co-emprunteur"
            sub="Conjoint, parent, associé… Une deuxième source de revenus."
            selected={c.has === 'duo'}
            onClick={() => setHas('duo')}
          />
        </div>
      </div>

      {c.has === 'duo' && (
        <>
          <div className="qcard qcard--soft">
            <h3 className="qcard-title">Vivez-vous ensemble ?</h3>
            <p className="qcard-sub">On vous évite de retaper l'adresse si vous partagez le même foyer.</p>
            <div className="tile-grid cols-2" style={{ marginTop: 14 }}>
              <Tile label="Oui, même adresse" sub="On reprend votre adresse de l'étape 1."
                selected={c.viventEnsemble === true} onClick={() => setVivent(true)} />
              <Tile label="Non, adresses séparées" sub="On vous demande l'adresse du co-emprunteur."
                selected={c.viventEnsemble === false} onClick={() => setVivent(false)} />
            </div>
          </div>

          {c.viventEnsemble != null && (
            <div className="step-section-title">Identité du co-emprunteur</div>
          )}

          {c.viventEnsemble != null && (
            <IdentiteForm
              value={c.ident}
              onChange={setIdent}
              includeAddress={c.viventEnsemble === false}
              includeIdentityDoc={true}
            />
          )}
        </>
      )}

      {c.has === 'solo' && (
        <div className="info-banner info-banner--ok">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Parfait. Vous pourrez ajouter un co-emprunteur à tout moment depuis votre espace.</span>
        </div>
      )}
    </div>
  );
}

// ====== STEP 03 — Le bien ======
function StepBien({ state, update }) {
  const b = state.bien;
  const set = (key) => (val) => {
    const next = { ...b, [key]: val };
    if (key === 'prix' || key === 'type') {
      const t = key === 'type' ? val : b.type;
      const isNeuf = ['vefa', 'construction'].includes(t);
      const prix = key === 'prix' ? val : b.prix;
      next.fraisNotaire = computeNotaire(prix, isNeuf);
    }
    update('bien', next);
  };
  const setEv = (key) => (e) => set(key)(e.target.value);

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 3 · Le bien" time="4 min"
        title="Parlons de votre projet"
        sub="Plus c'est précis, mieux on négocie." />

      <div className="qcard">
        <h3 className="qcard-title">Adresse du bien</h3>
        <Field label="" hint="Tapez les premières lettres, on vous propose la suite.">
          <AddressAutocompleteBAN
            value={b.adresse}
            onSelect={(picked) => update('bien', { ...b, adresse: picked.adresse, codePostal: picked.codePostal, ville: picked.ville })}
            placeholder="12 rue Hoche, 93100 Montreuil…"
          />
        </Field>
        <div className="field-grid cols-3" style={{ marginTop: 16 }}>
          <Field label="Code postal">
            <input className="field-input" value={b.codePostal} onChange={setEv('codePostal')} placeholder="93100" />
          </Field>
          <Field label="Ville">
            <input className="field-input" value={b.ville} onChange={setEv('ville')} placeholder="Montreuil" />
          </Field>
          <div />
        </div>
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">Quel type de bien ?</h3>
        <div className="tile-grid cols-4">
          {[
            { v: 'appart', l: 'Appartement', s: 'Existant' },
            { v: 'maison', l: 'Maison', s: 'Existante' },
            { v: 'immeuble', l: 'Immeuble', s: 'Plusieurs lots' },
            { v: 'terrain', l: 'Terrain', s: 'Nu ou viabilisé' },
            { v: 'vefa', l: 'VEFA', s: 'Vente en l\'état futur' },
            { v: 'construction', l: 'Construction', s: 'Maison à construire' },
            { v: 'rachatSoulte', l: 'Rachat de soulte', s: 'Reprise de part' },
          ].map(o => (
            <Tile key={o.v} label={o.l} sub={o.s} selected={b.type === o.v} onClick={() => set('type')(o.v)} />
          ))}
        </div>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">C'est pour quoi faire ?</h3>
        <div className="tile-grid cols-3">
          {[
            { v: 'rp', l: 'Résidence principale', s: 'On y vit au quotidien' },
            { v: 'rs', l: 'Résidence secondaire', s: 'Week-ends, vacances' },
            { v: 'locatif', l: 'Investissement locatif', s: 'Pour louer' },
          ].map(o => (
            <Tile key={o.v} label={o.l} sub={o.s} selected={b.usage === o.v} onClick={() => set('usage')(o.v)} />
          ))}
        </div>
        {b.usage === 'locatif' && (
          <div className="field-grid" style={{ marginTop: 18 }}>
            <Field label="Loyer estimé" hint="Loyer mensuel hors charges que vous comptez percevoir.">
              <MoneyInput value={b.loyerEstime} onChange={set('loyerEstime')} placeholder="850" suffix="€/mois" />
            </Field>
          </div>
        )}
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">Caractéristiques du bien</h3>
        <div className="field-grid cols-3">
          <Field label="Surface">
            <MoneyInput value={b.surface} onChange={set('surface')} placeholder="56" suffix="m²" />
          </Field>
          <Field label="Nombre de pièces">
            <input type="number" className="field-input" value={b.pieces || ''} onChange={(e) => set('pieces')(Number(e.target.value) || 0)} placeholder="3" />
          </Field>
          <Field label="Performance énergétique (DPE)">
            <div className="dpe-letters">
              {['A','B','C','D','E','F','G'].map(letter => (
                <button key={letter} type="button" className={`dpe-pill ${letter} ${b.dpe === letter ? 'selected' : ''}`}
                  onClick={() => set('dpe')(letter)}>{letter}</button>
              ))}
            </div>
          </Field>
        </div>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Travaux prévus ?</h3>
        <div className="tile-grid cols-2">
          <Tile label="Oui, des travaux à prévoir" sub="On les intègre au plan de financement."
            selected={b.travauxPrevus === true} onClick={() => set('travauxPrevus')(true)} />
          <Tile label="Non, le bien est prêt à habiter" sub="Pas de chantier prévu."
            selected={b.travauxPrevus === false} onClick={() => set('travauxPrevus')(false)} />
        </div>
      </div>

      <div className="qcard qcard--soft">
        <h3 className="qcard-title">Plan de financement</h3>
        <div className="field-grid cols-2">
          <Field label="Prix du bien" help="Le prix net vendeur, hors frais.">
            <MoneyInput value={b.prix} onChange={set('prix')} placeholder="320 000" />
          </Field>
          <Field label="Frais de notaire" help="On a calculé une estimation : ~7,5% ancien, ~2,5% neuf.">
            <MoneyInput value={b.fraisNotaire} onChange={set('fraisNotaire')} placeholder="24 000" />
          </Field>
          {b.travauxPrevus && (
            <Field label="Budget travaux">
              <MoneyInput value={b.budgetTravaux} onChange={set('budgetTravaux')} placeholder="30 000" />
            </Field>
          )}
          <Field label="Fin des conditions suspensives" hint="Date limite figurant sur l'offre ou le compromis.">
            <input type="date" className="field-input" value={b.finCondSuspensives} onChange={setEv('finCondSuspensives')} />
          </Field>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { IdentiteForm, StepIdentite, StepCoEmprunteur, StepBien });
