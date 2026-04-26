// sections1.jsx — Header, Hero, Stats, Manifesto, How it works

function Header() {
  return (
    <header className="header" data-screen-label="Header">
      <div className="header-inner">
        <a href="#" aria-label="Martin" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="assets/martin-logo.png" alt="Martin" className="logo" />
        </a>
        <nav className="nav">
          <a href="#comment">Comment ça marche</a>
          <a href="#economies">Économies</a>
          <a href="#features">Fonctionnalités</a>
          <a href="#faq">Questions fréquentes</a>
        </nav>
        <div className="header-cta">
          <a href="#" className="btn btn-ghost btn-sm">Mon espace</a>
          <a href="Cr%C3%A9er%20mon%20dossier.html" className="btn btn-primary btn-sm">Simuler mon prêt</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ heroTitle, oriasNumber, tone }) {
  // heroTitle is one of the variants — find the keyword to highlight in magenta
  const renderTitle = () => {
    const variants = {
      'juste-prix': <>Le courtage immobilier <em>au juste prix.</em></>,
      'humain': <>Un courtier <em>humain</em>, des frais repensés.</>,
      'mieux': <>Le même courtier, <em>vraiment moins cher.</em></>,
      'sans-compromis': <>Moins de frais. <em>Pas moins d'expertise.</em></>,
    };
    return variants[heroTitle] || variants['juste-prix'];
  };

  return (
    <section className="hero" id="hero" data-screen-label="Hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow eyebrow-magenta">
              <Icon.Tie size={11} />
              Courtage en prêt immobilier
            </span>
            <h1 className="hero-title">{renderTitle()}</h1>
            <p className="hero-sub">
              Un courtier humain à vos côtés, du premier rendez-vous à la signature.
              Des frais parmi les plus bas du marché — sans compromis sur l'accompagnement.
            </p>

            <div className="hero-ctas">
              <a href="Cr%C3%A9er%20mon%20dossier.html" className="btn btn-primary btn-lg">
                Simuler mon prêt
                <Icon.Arrow />
              </a>
              <a href="Cr%C3%A9er%20mon%20dossier.html" className="btn btn-ghost btn-lg">
                Créer mon dossier
              </a>
            </div>

            <div className="hero-cta-meta">
              <span><b>2 minutes</b> · sans inscription</span>
              <span><b>Sans engagement</b></span>
            </div>

            <div className="orias-strip">
              <Icon.Shield size={18} />
              <span>Immatriculé à l'<b>ORIAS n° {oriasNumber}</b> · registre vérifiable</span>
            </div>

            <div className="save-strip">
              <span className="dot" />
              Pas le temps de finir maintenant ? Martin retient tout. Vous reprenez quand vous voulez.
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <Simulator tone={tone} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: <>−<span className="accent">50%</span></>, label: 'de frais de courtage en moyenne' },
    { value: '4 200', label: 'dossiers accompagnés en 2025' },
    { value: '23 j', label: 'pour décrocher une offre de prêt' },
    { value: '4,8/5', label: 'de satisfaction client (Trustpilot)' },
  ];
  return (
    <section className="stats" data-screen-label="Stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  const pillars = [
    {
      icon: <Icon.User size={24} />,
      iconClass: 'magenta',
      title: 'Un vrai courtier, pas un robot.',
      body: "Chez Martin, vous avez un courtier humain certifié, dédié à votre dossier, joignable, qui négocie réellement avec les banques. La technologie travaille en coulisses pour aller plus vite. Votre courtier, lui, vous parle.",
    },
    {
      icon: <Icon.Eye size={24} />,
      iconClass: '',
      title: 'Des frais transparents, parmi les plus bas du marché.',
      body: "Nous avons revu le modèle : moins d'agences, plus d'efficacité, et des frais qui reflètent enfin la valeur réelle du service. Vous voyez nos frais avant de commencer. Aucune surprise, aucune marge cachée.",
    },
    {
      icon: <Icon.Bolt size={24} />,
      iconClass: 'vert',
      title: 'Un dossier qui ne vous épuise pas.',
      body: "On ne vous demande que ce qui est strictement nécessaire pour faire avancer votre projet. Pas de paperasse défensive, pas de relances inutiles. Le temps que vous gagnez, c'est aussi de l'argent économisé.",
    },
  ];
  return (
    <section className="section" data-screen-label="Manifeste">
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <span className="eyebrow">Le manifeste Martin</span>
          <h2 style={{ marginTop: 18 }}>Trois engagements. Pas un de plus, pas un de moins.</h2>
          <p style={{ marginTop: 18, color: 'var(--ardoise)', fontSize: 17.5, maxWidth: 640 }}>
            Le courtage repensé, ce n'est pas une promesse marketing. C'est une façon de travailler — voici la nôtre.
          </p>
        </div>
        <div className="manifesto-grid">
          {pillars.map((p, i) => (
            <div className="pillar" key={i}>
              <div className={`pillar-icon ${p.iconClass}`}>{p.icon}</div>
              <div className="pillar-num">0{i + 1}</div>
              <h3>{p.title}</h3>
              <p style={{ marginTop: 10 }}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: 'Vous simulez votre projet', body: 'En 2 minutes, sans inscription. Vous obtenez une première estimation claire.' },
    { title: 'Votre courtier prend le relais', body: 'Un interlocuteur humain dédié, qui comprend votre situation et négocie pour vous.' },
    { title: 'Vous comparez les offres', body: 'Taux, conditions, frais : tout est posé clairement. Vous choisissez en connaissance de cause.' },
    { title: 'Vous signez sereinement', body: 'Martin vous accompagne jusqu\u2019à la signature chez le notaire.' },
  ];
  return (
    <section className="section" id="comment" data-screen-label="Comment ça marche" style={{ background: 'var(--blanc-pur)', borderTop: '1px solid var(--brume)', borderBottom: '1px solid var(--brume)' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div style={{ maxWidth: 600 }}>
            <span className="eyebrow">Comment ça marche</span>
            <h2 style={{ marginTop: 18 }}>Quatre étapes. C'est tout.</h2>
          </div>
          <p style={{ color: 'var(--ardoise)', fontSize: 16, maxWidth: 380 }}>
            On a passé du temps à raboter le superflu. Vous, vous voyez juste un parcours fluide.
          </p>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={i}>
              <div className="step-num">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Header, Hero, Stats, Manifesto, HowItWorks });
