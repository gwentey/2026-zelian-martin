// sections2.jsx — Savings, Features, Banks, Testimonials, Reassure, FAQ, FinalCTA, Footer

function Savings() {
  return (
    <section className="section savings-section" id="economies" data-screen-label="Économies">
      <div className="container">
        <div className="savings-grid">
          <div>
            <span className="eyebrow eyebrow-magenta">Combien vous économisez</span>
            <h2 style={{ marginTop: 18 }}>
              Jusqu'à <span style={{ color: 'var(--magenta)' }}>−50 %</span> sur les frais de courtage.
            </h2>
            <p style={{ marginTop: 22, color: 'var(--ardoise)', fontSize: 17, lineHeight: 1.6, maxWidth: 480 }}>
              Comparé aux frais moyens pratiqués par les courtiers traditionnels, à dossier équivalent.
              Pas de petits caractères, pas de marges cachées — juste un modèle plus efficace, dont vous récupérez le bénéfice.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Frais affichés en clair avant de commencer',
                'Aucun versement avant l\u2019obtention de votre prêt',
                'Le même réseau de banques que les courtiers traditionnels',
              ].map((t, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--noir)', fontSize: 15.5 }}>
                  <span style={{
                    width: 24, height: 24, borderRadius: '50%', background: 'var(--vert-soft)',
                    color: 'var(--vert)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon.Check size={14} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="savings-bars">
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ardoise)', letterSpacing: 0.4 }}>
                Exemple sur un prêt de 280 000 €
              </span>
            </div>

            <div className="savings-bar">
              <div className="savings-bar-head">
                <span className="savings-bar-name">Courtier traditionnel</span>
                <span className="savings-bar-amount" style={{ color: 'var(--ardoise)' }}>2 800 €</span>
              </div>
              <div className="savings-bar-track">
                <div className="savings-bar-fill" style={{ width: '95%' }} />
              </div>
            </div>

            <div className="savings-bar">
              <div className="savings-bar-head">
                <span className="savings-bar-name">Courtier avec agences</span>
                <span className="savings-bar-amount" style={{ color: 'var(--ardoise)' }}>3 200 €</span>
              </div>
              <div className="savings-bar-track">
                <div className="savings-bar-fill" style={{ width: '100%' }} />
              </div>
            </div>

            <div className="savings-bar">
              <div className="savings-bar-head">
                <span className="savings-bar-name you">
                  <span style={{ color: 'var(--magenta)', marginRight: 6 }}>●</span>
                  Avec Martin
                </span>
                <span className="savings-bar-amount">1 540 €</span>
              </div>
              <div className="savings-bar-track">
                <div className="savings-bar-fill you" style={{ width: '48%' }} />
              </div>
            </div>

            <div className="savings-economy">
              <span style={{
                width: 32, height: 32, borderRadius: '50%', background: 'white',
                color: 'var(--vert)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                boxShadow: '0 2px 6px rgba(31,166,122,.18)'
              }}>
                <Icon.Check size={16} />
              </span>
              <span>
                Vous économisez <b>environ 1 660 €</b> sur ce dossier-type.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" id="features" data-screen-label="Features">
      <div className="container">
        <div style={{ maxWidth: 680 }}>
          <span className="eyebrow">Fonctionnalités intelligentes</span>
          <h2 style={{ marginTop: 18 }}>La techno reste en coulisses. Vous, vous récupérez le résultat.</h2>
        </div>

        <div className="features-grid">
          <div className="feature">
            <span className="feature-tag">Détection DPE</span>
            <h3>Votre logement est classé F ou G ?</h3>
            <p>
              Martin identifie automatiquement les prêts travaux adaptés et les aides comme MaPrimeRénov',
              jusqu'à <b>80 000 €</b> pour les primo-accédants. Vous récupérez l'information, on s'occupe du reste.
            </p>
            <div className="feature-visual">
              <div className="dpe-ladder">
                <div className="dpe-row A"><span className="dpe-letter">A</span><span>Très peu énergivore</span></div>
                <div className="dpe-row B"><span className="dpe-letter">B</span></div>
                <div className="dpe-row C"><span className="dpe-letter">C</span></div>
                <div className="dpe-row D"><span className="dpe-letter">D</span></div>
                <div className="dpe-row E"><span className="dpe-letter">E</span></div>
                <div className="dpe-row F highlight">
                  <span className="dpe-letter">F</span>
                  <span>Aides détectées</span>
                  <span className="dpe-tag">+ 32 000 €</span>
                </div>
                <div className="dpe-row G"><span className="dpe-letter">G</span></div>
              </div>
            </div>
          </div>

          <div className="feature">
            <span className="feature-tag" style={{ background: 'var(--magenta-soft)', color: 'var(--magenta-dark)' }}>
              Profil sur-mesure
            </span>
            <h3>Une plateforme qui comprend votre situation.</h3>
            <p>
              Primo-accédant, projet de rénovation, achat dans l'ancien : Martin adapte les recommandations à votre profil réel —
              pas à un profil moyen. Vous voyez ce qui s'applique à <b>vous</b>, pas une liste de cases.
            </p>
            <div className="feature-visual">
              <div className="profile-chips">
                <span className="chip active">Primo-accédant</span>
                <span className="chip">Investisseur</span>
                <span className="chip match">+ PTZ éligible</span>
                <span className="chip">Rachat de crédit</span>
                <span className="chip match">+ Bonus DPE</span>
                <span className="chip">Résidence secondaire</span>
                <span className="chip match">+ Aide locale</span>
              </div>
              <div style={{ marginTop: 18, fontSize: 13.5, color: 'var(--ardoise)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%', background: 'var(--magenta-soft)',
                  color: 'var(--magenta-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon.Sparkle size={12} />
                </span>
                3 dispositifs détectés à partir de votre situation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Banks() {
  // Stylized bank wordmarks — placeholder text logos
  const banks = [
    { name: 'BNP Paribas', short: 'BNP' },
    { name: 'Crédit Agricole', short: 'CA' },
    { name: 'Société Générale', short: 'SG' },
    { name: 'Crédit Mutuel', short: 'CM' },
    { name: 'LCL', short: 'LCL' },
    { name: 'Banque Populaire', short: 'BP' },
    { name: 'CIC', short: 'CIC' },
    { name: 'Caisse d\u2019Épargne', short: 'CE' },
    { name: 'La Banque Postale', short: 'LBP' },
    { name: 'Boursorama', short: 'BRS' },
    { name: 'Hello bank!', short: 'HB!' },
    { name: 'Fortuneo', short: 'FTN' },
  ];
  return (
    <section className="banks-section" data-screen-label="Banques partenaires">
      <div className="container">
        <div className="banks-head">
          <p>Martin négocie avec <b style={{ color: 'var(--noir)' }}>+ de 30 banques partenaires</b> pour vous proposer la meilleure offre.</p>
        </div>
        <div className="banks-grid">
          {banks.map((b, i) => (
            <div className="bank-logo" key={i} title={b.name}>
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      stars: 5,
      quote: "Sophie a négocié 0,15 % de moins que ce que ma banque me proposait. Et la facture finale était exactement celle annoncée le premier jour.",
      name: 'Camille L.',
      role: 'Primo-accédante · Lyon',
      color: 'var(--magenta)',
      initials: 'CL',
    },
    {
      stars: 5,
      quote: "J'avais peur que 'frais bas' veuille dire 'tu te débrouilles'. Pas du tout. J'ai eu un vrai courtier qui m'a rappelé tous les deux jours.",
      name: 'Karim B.',
      role: 'Achat T3 · Bordeaux',
      color: 'var(--bleu)',
      initials: 'KB',
    },
    {
      stars: 5,
      quote: "Le simulateur est honnête : la mensualité finale était à 11 € près. Aucun courtier traditionnel ne m'avait fait ça.",
      name: 'Élise & Tom',
      role: 'Rénovation · Nantes',
      color: 'var(--vert)',
      initials: 'ÉT',
    },
  ];
  return (
    <section className="section" data-screen-label="Témoignages">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <span className="eyebrow">Avis clients vérifiés</span>
            <h2 style={{ marginTop: 18 }}>4,8 / 5 sur Trustpilot.</h2>
          </div>
          <p style={{ color: 'var(--ardoise)', fontSize: 16, maxWidth: 420 }}>
            Quelques retours, parmi les 1 240 avis vérifiés laissés par nos clients en 2025.
          </p>
        </div>
        <div className="testi-grid">
          {items.map((t, i) => (
            <div className="testi" key={i}>
              <div className="testi-stars">
                {Array.from({ length: t.stars }).map((_, j) => <Icon.Star key={j} size={16} />)}
              </div>
              <p className="testi-quote">« {t.quote} »</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color }}>{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reassure({ oriasNumber }) {
  const cards = [
    {
      iconClass: '',
      icon: <Icon.Shield size={20} />,
      title: 'Certifié ORIAS',
      body: <>Immatriculé sous le n° <b>{oriasNumber}</b>, registre unique des intermédiaires en banque et finance.</>,
    },
    {
      iconClass: 'magenta',
      icon: <Icon.Lock size={20} />,
      title: 'Vos données protégées',
      body: <>Conformité <b>RGPD</b>, hébergement sécurisé en France, aucune donnée revendue.</>,
    },
    {
      iconClass: '',
      icon: <Icon.Building size={20} />,
      title: '+ 30 banques partenaires',
      body: <>Toutes les <b>grandes banques françaises</b> et néobanques pour comparer sans biais.</>,
    },
    {
      iconClass: 'vert',
      icon: <Icon.Heart size={20} />,
      title: 'Avis vérifiés',
      body: <><b>4,8 / 5</b> sur Trustpilot · 1 240 avis collectés et vérifiés en 2025.</>,
    },
  ];
  return (
    <section className="section reassure" data-screen-label="Réassurance">
      <div className="container" style={{ position: 'relative' }}>
        <span className="eyebrow" style={{ background: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.85)' }}>
          Pourquoi nous faire confiance
        </span>
        <h2 style={{ marginTop: 18 }}>Plus bas en frais. Pas plus bas en sérieux.</h2>
        <p className="lead">
          Martin est un courtier en opérations de banque et services de paiement, soumis aux mêmes exigences réglementaires que tous les acteurs du marché.
        </p>
        <div className="reassure-grid">
          {cards.map((c, i) => (
            <div className="reassure-card" key={i}>
              <div className={`reassure-icon ${c.iconClass}`}>{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ oriasNumber }) {
  const items = [
    {
      q: 'Pourquoi vos frais sont-ils plus bas que la concurrence ?',
      a: "Parce que nous avons repensé le modèle : moins d'agences physiques, plus d'efficacité opérationnelle, et une technologie qui décharge nos courtiers des tâches sans valeur ajoutée. Le temps que nos courtiers gagnent, c'est vous qui en bénéficiez.",
    },
    {
      q: 'Aurai-je vraiment un courtier humain ?',
      a: "Oui. Chaque dossier Martin est suivi par un courtier certifié, dédié, joignable. La technologie nous aide à aller plus vite, mais c'est un humain qui négocie, qui répond à vos questions, et qui vous accompagne jusqu'à la signature.",
    },
    {
      q: 'Martin est-il un acteur fiable ?',
      a: `Martin est immatriculé à l'ORIAS sous le n° ${oriasNumber}, la certification obligatoire pour exercer le courtage en prêt immobilier en France. Vous pouvez vérifier notre immatriculation directement sur le site de l'ORIAS.`,
    },
    {
      q: "Que se passe-t-il si je n'ai pas le temps de finir mon dossier ?",
      a: "Martin sauvegarde automatiquement vos informations. Vous pouvez reprendre votre dossier quand vous voulez, exactement là où vous l'aviez laissé.",
    },
    {
      q: 'Mes données sont-elles protégées ?',
      a: "Vos données sont hébergées en France, traitées en conformité avec le RGPD, et ne sont jamais revendues. Elles ne servent qu'à faire avancer votre dossier.",
    },
    {
      q: 'Quand dois-je payer les frais de courtage ?',
      a: "Jamais avant l'obtention de votre prêt. La loi l'interdit, et notre modèle aussi : aucun versement n'est demandé tant que vous n'avez pas reçu une offre de prêt acceptable.",
    },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section faq-section" id="faq" data-screen-label="FAQ">
      <div className="container" style={{ textAlign: 'center' }}>
        <span className="eyebrow">Questions fréquentes</span>
        <h2 style={{ marginTop: 18 }}>Les objections, on les anticipe.</h2>
      </div>
      <div className="container faq-wrap">
        {items.map((it, i) => (
          <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              {it.q}
              <span className="faq-q-toggle"><Icon.Plus /></span>
            </button>
            <div className="faq-a">
              <div className="faq-a-inner">{it.a}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" data-screen-label="CTA final">
      <span className="eyebrow eyebrow-magenta">2 minutes, sans engagement</span>
      <h2 style={{ marginTop: 18 }}>Voyons ce que Martin peut faire pour votre projet.</h2>
      <p>
        Une simulation claire, un courtier humain dédié, des frais affichés d'avance.
        Vous reprenez la main quand vous voulez.
      </p>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="#hero" className="btn btn-primary btn-lg">Simuler mon prêt<Icon.Arrow /></a>
        <a href="dossier.html" className="btn btn-ghost btn-lg">Créer mon dossier</a>
      </div>
    </section>
  );
}

function Footer({ oriasNumber }) {
  return (
    <footer className="footer" data-screen-label="Footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="assets/martin-logo.png" alt="Martin" />
            <p>Le courtage en prêt immobilier repensé : humain, transparent, au juste prix. Certifié ORIAS, basé en France.</p>
            <div style={{ marginTop: 16 }}>
              <span className="footer-orias">
                <Icon.Shield size={14} />
                ORIAS n° {oriasNumber}
              </span>
            </div>
          </div>
          <div className="footer-col">
            <h5>Produit</h5>
            <ul>
              <li><a href="#hero">Simuler mon prêt</a></li>
              <li><a href="dossier.html">Créer mon dossier</a></li>
              <li><a href="#economies">Nos frais</a></li>
              <li><a href="#features">Détection DPE</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Entreprise</h5>
            <ul>
              <li><a href="#">À propos</a></li>
              <li><a href="#">Nos engagements</a></li>
              <li><a href="#">Presse</a></li>
              <li><a href="#">Recrutement</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Légal & support</h5>
            <ul>
              <li><a href="#">Mentions légales</a></li>
              <li><a href="#">CGU</a></li>
              <li><a href="#">Politique de confidentialité</a></li>
              <li><a href="#">Médiateur de la consommation</a></li>
              <li><a href="#">Aide & contact</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <p>
            <b style={{ color: 'rgba(255,255,255,.85)' }}>Martin SAS</b> — Société par actions simplifiée au capital de 100 000 €.
            Siège social : 14 rue de la Cravate, 75002 Paris. RCS Paris 902 345 678.
            Courtier en opérations de banque et en services de paiement, immatriculé à l'ORIAS sous le n° {oriasNumber}
            (<a href="https://orias.fr" style={{ color: 'rgba(255,255,255,.7)', textDecoration: 'underline' }}>orias.fr</a>),
            soumis au contrôle de l'ACPR (4 place de Budapest, 75009 Paris).
          </p>
          <p style={{ marginTop: 14 }}>
            « Aucun versement, de quelque nature que ce soit, ne peut être exigé d'un particulier, avant l'obtention d'un ou plusieurs prêts d'argent.
            L'emprunteur dispose d'un délai de réflexion de 10 jours pour accepter l'offre de prêt. La vente est subordonnée à l'obtention du prêt.
            Si celui-ci n'est pas obtenu, le vendeur doit rembourser les sommes versées. »
          </p>
          <p style={{ marginTop: 14 }}>
            En cas de litige non résolu avec notre service client, vous pouvez saisir gratuitement le médiateur de la consommation ANM
            (62 rue Tiquetonne, 75002 Paris — anm-conso.com).
          </p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Martin SAS — Tous droits réservés.</span>
          <span>
            Designé avec <span style={{ color: '#e0245e' }}>♥</span> par{' '}
            <a href="https://zelian.fr" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,.85)', textDecoration: 'underline' }}>zelian.fr</a>
          </span>
        </div>

        <div style={{ textAlign: 'center', marginTop: 16, fontStyle: 'italic', color: 'rgba(255,255,255,.6)', fontSize: 13 }}>
          Fait à Paris, avec une cravate.
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Savings, Features, Banks, Testimonials, Reassure, FAQ, FinalCTA, Footer });
