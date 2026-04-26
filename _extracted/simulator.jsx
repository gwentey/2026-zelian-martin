// simulator.jsx — interactive loan simulator card

function Simulator({ tone }) {
  const [tab, setTab] = React.useState('achat');
  const [amount, setAmount] = React.useState(280000);
  const [years, setYears] = React.useState(20);
  const [rate, setRate] = React.useState(3.45);
  const [income, setIncome] = React.useState(4500);

  // Loan amount range depends on tab
  const cfg = tab === 'achat'
    ? { aMin: 80000, aMax: 800000, aStep: 5000, yMin: 7, yMax: 25 }
    : tab === 'reno'
    ? { aMin: 10000, aMax: 200000, aStep: 1000, yMin: 5, yMax: 20 }
    : { aMin: 50000, aMax: 600000, aStep: 5000, yMin: 5, yMax: 25 };

  const monthly = React.useMemo(() => {
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return amount / n;
    return (amount * r) / (1 - Math.pow(1 + r, -n));
  }, [amount, years, rate]);

  const totalCost = monthly * years * 12;
  const totalInterest = totalCost - amount;

  // Estimate broker fees: market avg ~1% of amount or 4500€ floor cap; Martin = ~50%
  const marketFee = Math.max(2500, Math.min(amount * 0.01, 7000));
  const martinFee = Math.round(marketFee * 0.55 / 100) * 100;
  const savings = Math.round((marketFee - martinFee) / 50) * 50;

  const fmt = (v, d = 0) =>
    new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d }).format(v);

  const fillPct = (v, min, max) => ((v - min) / (max - min)) * 100;

  const tabs = [
    { id: 'achat', label: 'Achat' },
    { id: 'reno', label: 'Rénovation' },
    { id: 'rachat', label: 'Rachat' },
  ];

  return (
    <div className="sim-card">
      <div className="sim-tabs">
        {tabs.map(t => (
          <button
            key={t.id}
            className={`sim-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="sim-row">
        <div className="sim-row-head">
          <span className="sim-label">Montant emprunté</span>
          <span className="sim-value">{fmt(amount)} €</span>
        </div>
        <input
          type="range"
          className="sim-slider"
          min={cfg.aMin} max={cfg.aMax} step={cfg.aStep}
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value))}
          style={{ '--fill': fillPct(amount, cfg.aMin, cfg.aMax) + '%' }}
        />
      </div>

      <div className="sim-row">
        <div className="sim-row-head">
          <span className="sim-label">Durée</span>
          <span className="sim-value">{years} ans <span className="sim-value-sub">({years * 12} mois)</span></span>
        </div>
        <input
          type="range"
          className="sim-slider"
          min={cfg.yMin} max={cfg.yMax} step={1}
          value={years}
          onChange={(e) => setYears(parseInt(e.target.value))}
          style={{ '--fill': fillPct(years, cfg.yMin, cfg.yMax) + '%' }}
        />
      </div>

      <div className="sim-row">
        <div className="sim-row-head">
          <span className="sim-label">Taux estimé</span>
          <span className="sim-value">{rate.toFixed(2)} %</span>
        </div>
        <input
          type="range"
          className="sim-slider"
          min={2.5} max={5} step={0.05}
          value={rate}
          onChange={(e) => setRate(parseFloat(e.target.value))}
          style={{ '--fill': fillPct(rate, 2.5, 5) + '%' }}
        />
      </div>

      <div className="sim-result">
        <div className="sim-result-label">Mensualité estimée hors assurance</div>
        <div className="sim-result-value">
          {fmt(monthly, 0)} <small>€/mois</small>
        </div>

        <div className="sim-result-meta">
          <div>
            <span>Coût total du crédit</span>
            <b>{fmt(totalCost, 0)} €</b>
          </div>
          <div>
            <span>Intérêts cumulés</span>
            <b>{fmt(totalInterest, 0)} €</b>
          </div>
        </div>

        <div className="sim-savings">
          <Icon.Sparkle size={18} style={{ color: '#67E5B4' }} />
          <span>
            Avec Martin, vous économisez <b>~{fmt(savings)} €</b> de frais de courtage
          </span>
        </div>
      </div>

      <button className="btn btn-primary sim-cta">
        Continuer ma simulation
        <Icon.Arrow />
      </button>
    </div>
  );
}

window.Simulator = Simulator;
