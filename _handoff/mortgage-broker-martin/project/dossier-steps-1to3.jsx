// dossier-steps-1to3.jsx — Identité, Co-emprunteur, Bien

// ====== STEP 01 — Identité ======
function StepIdentite({ state, update }) {
  const i = state.ident;
  const set = (key) => (val) => update('ident', { ...i, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 1 · Identité" time="4 min"
        title="Faisons connaissance"
        sub="Quelques informations sur vous pour démarrer votre dossier." />

      <div className="qcard">
        <h3 className="qcard-title">Qui êtes-vous ?</h3>
        <div className="field-grid cols-2">
          <Field label="Civilité">
            <select className="field-select" value={i.civilite} onChange={setEv('civilite')}>
              <option value="">— Choisir —</option>
              <option value="M">Monsieur</option>
              <option value="Mme">Madame</option>
            </select>
          </Field>
          <Field label="Date de naissance">
            <input type="date" className="field-input" value={i.dob} onChange={setEv('dob')} />
          </Field>
          <Field label="Prénom">
            <input className="field-input" value={i.prenom} onChange={setEv('prenom')} placeholder="Marie" />
          </Field>
          <Field label="Nom">
            <input className="field-input" value={i.nom} onChange={setEv('nom')} placeholder="Dupont" />
          </Field>
        </div>
      </div>

      <div className="qcard">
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
        <h3 className="qcard-title">Où vivez-vous aujourd'hui ?</h3>
        <div className="field-grid">
          <Field label="Adresse">
            <input className="field-input" value={i.adresse} onChange={setEv('adresse')} placeholder="14 rue de la République" />
          </Field>
        </div>
        <div className="field-grid cols-3" style={{ marginTop: 16 }}>
          <Field label="Code postal">
            <input className="field-input" value={i.codePostal} onChange={setEv('codePostal')} placeholder="75011" />
          </Field>
          <Field label="Ville">
            <input className="field-input" value={i.ville} onChange={setEv('ville')} placeholder="Paris" />
          </Field>
          <Field label="Statut">
            <select className="field-select" value={i.typeLogement} onChange={setEv('typeLogement')}>
              <option value="">— Choisir —</option>
              <option value="locataire">Locataire</option>
              <option value="proprietaire">Propriétaire</option>
              <option value="heberge">Hébergé</option>
              <option value="fonction">Logement de fonction</option>
            </select>
          </Field>
        </div>
        <div className="field-grid" style={{ marginTop: 16 }}>
          <Field label="Banque actuelle" help="On la connaît, on connaît ses critères, on optimise.">
            <input className="field-input" value={i.banque} onChange={setEv('banque')} placeholder="BNP Paribas, Crédit Agricole, Société Générale…" />
          </Field>
        </div>
      </div>

      <div className="qcard" style={{ background: 'var(--bleu-soft)', borderColor: 'rgba(74,127,214,.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--bleu-dark)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="9" cy="13" r="2"/><path d="M14 11h4M14 15h4"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14.5, color: 'var(--noir)', marginBottom: 2 }}>
              Pièce d'identité
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--ardoise)' }}>
              Vous pourrez uploader le justificatif à l'étape 8 — ou maintenant via <a style={{ color: 'var(--bleu-dark)', fontWeight: 600 }}>📷 Scanner ma pièce d'identité</a>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ====== STEP 02 — Co-emprunteur ======
function StepCoEmprunteur({ state, update }) {
  const c = state.coEmp;
  const set = (key) => (val) => update('coEmp', { ...c, [key]: val });
  const setEv = (key) => (e) => set(key)(e.target.value);

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 2 · Co-emprunteur" time="2 min"
        title="Empruntez-vous seul·e ou à deux ?"
        sub="Les banques évaluent souvent mieux les dossiers à deux revenus, mais ce n'est pas obligatoire." />

      <div className="qcard">
        <div className="tile-grid cols-2">
          <Tile
            icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>}
            label="J'emprunte seul·e"
            sub="Vous pourrez ajouter un co-emprunteur à tout moment."
            selected={c.has === 'solo'}
            onClick={() => set('has')('solo')}
          />
          <Tile
            icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15 21c0-2.5 1.5-4.5 4-4.5"/></svg>}
            label="J'ajoute un co-emprunteur"
            sub="Conjoint, parent, associé… Une deuxième source de revenus."
            selected={c.has === 'duo'}
            onClick={() => set('has')('duo')}
          />
        </div>
      </div>

      {c.has === 'duo' && (
        <>
          <div className="qcard">
            <h3 className="qcard-title">
              <span>Co-emprunteur</span>
              <span className="qcard-title-meta">Emprunteur 2</span>
            </h3>
            <ToggleRow label="Mêmes infos d'adresse que l'emprunteur principal" sub="Vous gagnez 30 secondes."
              value={c.sameAddress} onChange={set('sameAddress')} />
            <div className="field-grid cols-2" style={{ marginTop: 16 }}>
              <Field label="Civilité">
                <select className="field-select" value={c.civilite} onChange={setEv('civilite')}>
                  <option value="">— Choisir —</option>
                  <option value="M">Monsieur</option>
                  <option value="Mme">Madame</option>
                </select>
              </Field>
              <Field label="Date de naissance">
                <input type="date" className="field-input" value={c.dob} onChange={setEv('dob')} />
              </Field>
              <Field label="Prénom">
                <input className="field-input" value={c.prenom} onChange={setEv('prenom')} />
              </Field>
              <Field label="Nom">
                <input className="field-input" value={c.nom} onChange={setEv('nom')} />
              </Field>
              <Field label="Email">
                <input type="email" className="field-input" value={c.email} onChange={setEv('email')} />
              </Field>
              <Field label="Téléphone">
                <input type="tel" className="field-input" value={c.tel} onChange={setEv('tel')} />
              </Field>
            </div>
          </div>
        </>
      )}

      {c.has === 'solo' && (
        <div style={{ padding: 16, background: 'var(--vert-soft)', border: '1px solid rgba(31,166,122,.2)', borderRadius: 12, fontSize: 14, color: 'var(--noir)', maxWidth: 720 }}>
          ✓ Parfait. Vous pourrez ajouter un co-emprunteur à tout moment depuis votre espace.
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
    // Auto-compute frais notaire on prix change
    if (key === 'prix' || key === 'neuf' || key === 'type') {
      const isNeuf = (key === 'neuf' ? val : b.neuf) || (key === 'type' ? val === 'neuf' : b.type === 'neuf');
      const prix = key === 'prix' ? val : b.prix;
      next.fraisNotaire = computeNotaire(prix, isNeuf);
      if (key === 'type' && val === 'neuf') next.neuf = true;
    }
    update('bien', next);
  };
  const setEv = (key) => (e) => set(key)(e.target.value);

  const dpeBenefits = ['F', 'G'].includes(b.dpe);

  return (
    <div className="qcard-enter">
      <StepHeader eyebrow="Étape 3 · Le bien" time="5 min"
        title="Parlons de votre projet"
        sub="Plus c'est précis, mieux on négocie." />

      <div className="qcard">
        <h3 className="qcard-title">Quel type de bien ?</h3>
        <div className="tile-grid cols-5">
          {[
            { v: 'appart', l: 'Appartement', s: 'Existant' },
            { v: 'maison', l: 'Maison', s: 'Existant' },
            { v: 'immeuble', l: 'Immeuble', s: 'Plusieurs lots' },
            { v: 'terrain', l: 'Terrain', s: 'Nu ou viabilisé' },
            { v: 'neuf', l: 'Programme neuf', s: 'VEFA / construction' },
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
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Où en êtes-vous ?</h3>
        <div className="tile-grid cols-4">
          {[
            { v: 'recherche', l: 'En recherche', s: 'On cible une zone' },
            { v: 'offre', l: 'Offre acceptée', s: 'Le vendeur a dit oui' },
            { v: 'compromis', l: 'Compromis signé', s: 'Délai en cours' },
            { v: 'vefa', l: 'Construction / VEFA', s: 'Neuf en cours' },
          ].map(o => (
            <Tile key={o.v} label={o.l} sub={o.s} selected={b.stade === o.v} onClick={() => set('stade')(o.v)} />
          ))}
        </div>
        {b.stade && (
          <div className="field-grid" style={{ marginTop: 18 }}>
            <Field label={['compromis', 'offre', 'vefa'].includes(b.stade) ? "Adresse du bien" : "Zone géographique recherchée"}>
              <input className="field-input" value={b.localisation} onChange={setEv('localisation')}
                placeholder={['compromis', 'offre', 'vefa'].includes(b.stade) ? "12 rue Hoche, 93100 Montreuil" : "Lyon centre, Bordeaux Bastide…"} />
            </Field>
          </div>
        )}
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Le budget</h3>
        <div className="field-grid cols-2">
          <Field label="Prix du bien" help="Le prix net vendeur, hors frais.">
            <MoneyInput value={b.prix} onChange={set('prix')} placeholder="320 000" />
          </Field>
          <Field label="Frais de notaire" help="On a calculé une estimation : ~7,5% ancien, ~2,5% neuf.">
            <MoneyInput value={b.fraisNotaire} onChange={set('fraisNotaire')} placeholder="24 000" />
          </Field>
          <Field label="Budget travaux">
            <MoneyInput value={b.travaux} onChange={set('travaux')} placeholder="0" />
          </Field>
          <Field label="Surface">
            <MoneyInput value={b.surface} onChange={set('surface')} placeholder="56" suffix="m²" />
          </Field>
          <Field label="Nombre de pièces">
            <input type="number" className="field-input" value={b.pieces || ''} onChange={(e) => set('pieces')(Number(e.target.value) || 0)} placeholder="3" />
          </Field>
        </div>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Le financement</h3>
        <Slider value={b.duree} min={7} max={25} step={1}
          onChange={set('duree')}
          format={(v) => `${v} ans`}
          marks={['7 ans', '15 ans', '25 ans']}
        />
        <div style={{ marginTop: 24 }} />
        <Field label="Mensualité cible (optionnel)" hint="Pas obligatoire — on calculera à votre place." >
          <MoneyInput value={b.mensualiteCible} onChange={set('mensualiteCible')} placeholder="0" suffix="€/mois" />
        </Field>
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Performance énergétique du bien</h3>
        <div className="dpe-selector">
          {['A','B','C','D','E','F','G'].map(letter => (
            <button key={letter} type="button" className={`dpe-row-pick ${letter} ${b.dpe === letter ? 'selected' : ''}`}
              onClick={() => set('dpe')(letter)}>
              <span className="dpe-letter">{letter}</span>
              <span>{
                {A: 'Très performant', B: 'Performant', C: 'Assez performant',
                 D: 'Moyen', E: 'Peu performant', F: 'Énergivore', G: 'Très énergivore'}[letter]
              }</span>
              <span className="dpe-tag">≤ {{A:50,B:90,C:150,D:230,E:330,F:450,G:'+'}[letter]} kWh/m²</span>
            </button>
          ))}
        </div>
        {dpeBenefits && (
          <div className="dpe-prime-banner">
            <div style={{ flexShrink: 0, width: 36, height: 36, borderRadius: 10, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--bleu-dark)' }}>
              ✦
            </div>
            <div>
              <b>Bonne nouvelle :</b> avec un DPE {b.dpe}, vous pouvez peut-être bénéficier de
              <b> MaPrimeRénov' jusqu'à 80 000 €</b> pour la rénovation énergétique.
              On en reparle plus loin dans le dossier.
            </div>
          </div>
        )}
      </div>

      <div className="qcard">
        <h3 className="qcard-title">Cas particuliers</h3>
        <ToggleRow
          label="C'est mon premier achat"
          sub="Vous pouvez prétendre au PTZ (Prêt à Taux Zéro) selon vos revenus."
          value={b.primoAccedant} onChange={set('primoAccedant')}
        />
        <ToggleRow
          label="Projet neuf, VEFA ou construction"
          sub="Frais de notaire réduits (~2-3 %), TVA et taxes à part."
          value={b.neuf} onChange={set('neuf')}
        />
      </div>
    </div>
  );
}

Object.assign(window, { StepIdentite, StepCoEmprunteur, StepBien });
