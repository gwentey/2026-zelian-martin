// dossier-core.jsx
// State engine + calc helpers + shared low-level UI bits + datasets

// ====== Format helpers ======
const fmt = {
  euros: (n) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Math.round(n));
  },
  number: (n) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(n));
  },
  percent: (n, decimals = 1) => {
    if (n == null || isNaN(n)) return '—';
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: decimals }).format(n) + ' %';
  },
};

// ====== Datasets (statiques bundlés) ======

// Départements français (code → nom)
const DEPARTEMENTS_FR = [
  ['01', 'Ain'], ['02', 'Aisne'], ['03', 'Allier'], ['04', 'Alpes-de-Haute-Provence'],
  ['05', 'Hautes-Alpes'], ['06', 'Alpes-Maritimes'], ['07', 'Ardèche'], ['08', 'Ardennes'],
  ['09', 'Ariège'], ['10', 'Aube'], ['11', 'Aude'], ['12', 'Aveyron'],
  ['13', 'Bouches-du-Rhône'], ['14', 'Calvados'], ['15', 'Cantal'], ['16', 'Charente'],
  ['17', 'Charente-Maritime'], ['18', 'Cher'], ['19', 'Corrèze'], ['2A', 'Corse-du-Sud'],
  ['2B', 'Haute-Corse'], ['21', 'Côte-d\'Or'], ['22', 'Côtes-d\'Armor'], ['23', 'Creuse'],
  ['24', 'Dordogne'], ['25', 'Doubs'], ['26', 'Drôme'], ['27', 'Eure'],
  ['28', 'Eure-et-Loir'], ['29', 'Finistère'], ['30', 'Gard'], ['31', 'Haute-Garonne'],
  ['32', 'Gers'], ['33', 'Gironde'], ['34', 'Hérault'], ['35', 'Ille-et-Vilaine'],
  ['36', 'Indre'], ['37', 'Indre-et-Loire'], ['38', 'Isère'], ['39', 'Jura'],
  ['40', 'Landes'], ['41', 'Loir-et-Cher'], ['42', 'Loire'], ['43', 'Haute-Loire'],
  ['44', 'Loire-Atlantique'], ['45', 'Loiret'], ['46', 'Lot'], ['47', 'Lot-et-Garonne'],
  ['48', 'Lozère'], ['49', 'Maine-et-Loire'], ['50', 'Manche'], ['51', 'Marne'],
  ['52', 'Haute-Marne'], ['53', 'Mayenne'], ['54', 'Meurthe-et-Moselle'], ['55', 'Meuse'],
  ['56', 'Morbihan'], ['57', 'Moselle'], ['58', 'Nièvre'], ['59', 'Nord'],
  ['60', 'Oise'], ['61', 'Orne'], ['62', 'Pas-de-Calais'], ['63', 'Puy-de-Dôme'],
  ['64', 'Pyrénées-Atlantiques'], ['65', 'Hautes-Pyrénées'], ['66', 'Pyrénées-Orientales'], ['67', 'Bas-Rhin'],
  ['68', 'Haut-Rhin'], ['69', 'Rhône'], ['70', 'Haute-Saône'], ['71', 'Saône-et-Loire'],
  ['72', 'Sarthe'], ['73', 'Savoie'], ['74', 'Haute-Savoie'], ['75', 'Paris'],
  ['76', 'Seine-Maritime'], ['77', 'Seine-et-Marne'], ['78', 'Yvelines'], ['79', 'Deux-Sèvres'],
  ['80', 'Somme'], ['81', 'Tarn'], ['82', 'Tarn-et-Garonne'], ['83', 'Var'],
  ['84', 'Vaucluse'], ['85', 'Vendée'], ['86', 'Vienne'], ['87', 'Haute-Vienne'],
  ['88', 'Vosges'], ['89', 'Yonne'], ['90', 'Territoire de Belfort'], ['91', 'Essonne'],
  ['92', 'Hauts-de-Seine'], ['93', 'Seine-Saint-Denis'], ['94', 'Val-de-Marne'], ['95', 'Val-d\'Oise'],
  ['971', 'Guadeloupe'], ['972', 'Martinique'], ['973', 'Guyane'], ['974', 'La Réunion'], ['976', 'Mayotte'],
];

// Pays (FR pinned at top, then alphabétique)
const PAYS = [
  { code: 'FR', nom: 'France' },
  { code: 'DE', nom: 'Allemagne' }, { code: 'AD', nom: 'Andorre' }, { code: 'AR', nom: 'Argentine' },
  { code: 'AU', nom: 'Australie' }, { code: 'AT', nom: 'Autriche' }, { code: 'BE', nom: 'Belgique' },
  { code: 'BR', nom: 'Brésil' }, { code: 'BG', nom: 'Bulgarie' }, { code: 'CA', nom: 'Canada' },
  { code: 'CL', nom: 'Chili' }, { code: 'CN', nom: 'Chine' }, { code: 'CO', nom: 'Colombie' },
  { code: 'KR', nom: 'Corée du Sud' }, { code: 'CI', nom: 'Côte d\'Ivoire' }, { code: 'HR', nom: 'Croatie' },
  { code: 'DK', nom: 'Danemark' }, { code: 'EG', nom: 'Égypte' }, { code: 'ES', nom: 'Espagne' },
  { code: 'EE', nom: 'Estonie' }, { code: 'US', nom: 'États-Unis' }, { code: 'FI', nom: 'Finlande' },
  { code: 'GR', nom: 'Grèce' }, { code: 'HU', nom: 'Hongrie' }, { code: 'IN', nom: 'Inde' },
  { code: 'ID', nom: 'Indonésie' }, { code: 'IE', nom: 'Irlande' }, { code: 'IS', nom: 'Islande' },
  { code: 'IL', nom: 'Israël' }, { code: 'IT', nom: 'Italie' }, { code: 'JP', nom: 'Japon' },
  { code: 'LV', nom: 'Lettonie' }, { code: 'LB', nom: 'Liban' }, { code: 'LT', nom: 'Lituanie' },
  { code: 'LU', nom: 'Luxembourg' }, { code: 'MG', nom: 'Madagascar' }, { code: 'MY', nom: 'Malaisie' },
  { code: 'MA', nom: 'Maroc' }, { code: 'MU', nom: 'Maurice' }, { code: 'MX', nom: 'Mexique' },
  { code: 'MC', nom: 'Monaco' }, { code: 'NO', nom: 'Norvège' }, { code: 'NZ', nom: 'Nouvelle-Zélande' },
  { code: 'NL', nom: 'Pays-Bas' }, { code: 'PE', nom: 'Pérou' }, { code: 'PH', nom: 'Philippines' },
  { code: 'PL', nom: 'Pologne' }, { code: 'PT', nom: 'Portugal' }, { code: 'CZ', nom: 'République tchèque' },
  { code: 'RO', nom: 'Roumanie' }, { code: 'GB', nom: 'Royaume-Uni' }, { code: 'RU', nom: 'Russie' },
  { code: 'SN', nom: 'Sénégal' }, { code: 'RS', nom: 'Serbie' }, { code: 'SG', nom: 'Singapour' },
  { code: 'SK', nom: 'Slovaquie' }, { code: 'SI', nom: 'Slovénie' }, { code: 'SE', nom: 'Suède' },
  { code: 'CH', nom: 'Suisse' }, { code: 'TH', nom: 'Thaïlande' }, { code: 'TN', nom: 'Tunisie' },
  { code: 'TR', nom: 'Turquie' }, { code: 'UA', nom: 'Ukraine' }, { code: 'VN', nom: 'Vietnam' },
];

// Nationalités (FR épinglée en haut, puis alphabétique)
const NATIONALITES = [
  { code: 'FR', nom: 'Française' },
  { code: 'DE', nom: 'Allemande' }, { code: 'AR', nom: 'Argentine' }, { code: 'AU', nom: 'Australienne' },
  { code: 'AT', nom: 'Autrichienne' }, { code: 'BE', nom: 'Belge' }, { code: 'BR', nom: 'Brésilienne' },
  { code: 'BG', nom: 'Bulgare' }, { code: 'CA', nom: 'Canadienne' }, { code: 'CL', nom: 'Chilienne' },
  { code: 'CN', nom: 'Chinoise' }, { code: 'CO', nom: 'Colombienne' }, { code: 'KR', nom: 'Coréenne' },
  { code: 'CI', nom: 'Ivoirienne' }, { code: 'HR', nom: 'Croate' }, { code: 'DK', nom: 'Danoise' },
  { code: 'EG', nom: 'Égyptienne' }, { code: 'ES', nom: 'Espagnole' }, { code: 'EE', nom: 'Estonienne' },
  { code: 'US', nom: 'Américaine' }, { code: 'FI', nom: 'Finlandaise' }, { code: 'GR', nom: 'Grecque' },
  { code: 'HU', nom: 'Hongroise' }, { code: 'IN', nom: 'Indienne' }, { code: 'ID', nom: 'Indonésienne' },
  { code: 'IE', nom: 'Irlandaise' }, { code: 'IS', nom: 'Islandaise' }, { code: 'IL', nom: 'Israélienne' },
  { code: 'IT', nom: 'Italienne' }, { code: 'JP', nom: 'Japonaise' }, { code: 'LV', nom: 'Lettone' },
  { code: 'LB', nom: 'Libanaise' }, { code: 'LT', nom: 'Lituanienne' }, { code: 'LU', nom: 'Luxembourgeoise' },
  { code: 'MG', nom: 'Malgache' }, { code: 'MY', nom: 'Malaisienne' }, { code: 'MA', nom: 'Marocaine' },
  { code: 'MU', nom: 'Mauricienne' }, { code: 'MX', nom: 'Mexicaine' }, { code: 'MC', nom: 'Monégasque' },
  { code: 'NO', nom: 'Norvégienne' }, { code: 'NZ', nom: 'Néo-zélandaise' }, { code: 'NL', nom: 'Néerlandaise' },
  { code: 'PE', nom: 'Péruvienne' }, { code: 'PH', nom: 'Philippine' }, { code: 'PL', nom: 'Polonaise' },
  { code: 'PT', nom: 'Portugaise' }, { code: 'CZ', nom: 'Tchèque' }, { code: 'RO', nom: 'Roumaine' },
  { code: 'GB', nom: 'Britannique' }, { code: 'RU', nom: 'Russe' }, { code: 'SN', nom: 'Sénégalaise' },
  { code: 'RS', nom: 'Serbe' }, { code: 'SG', nom: 'Singapourienne' }, { code: 'SK', nom: 'Slovaque' },
  { code: 'SI', nom: 'Slovène' }, { code: 'SE', nom: 'Suédoise' }, { code: 'CH', nom: 'Suisse' },
  { code: 'TH', nom: 'Thaïlandaise' }, { code: 'TN', nom: 'Tunisienne' }, { code: 'TR', nom: 'Turque' },
  { code: 'UA', nom: 'Ukrainienne' }, { code: 'VN', nom: 'Vietnamienne' },
];

// Banques principales en France (autocomplete)
const BANQUES_FR = [
  'BNP Paribas', 'Crédit Agricole', 'Société Générale', 'LCL', 'Crédit Mutuel',
  'CIC', 'Banque Populaire', 'Caisse d\'Épargne', 'La Banque Postale', 'Crédit du Nord',
  'HSBC France', 'ING Direct', 'Boursorama Banque', 'Fortuneo', 'Hello Bank!',
  'Monabanq', 'BforBank', 'N26', 'Revolut', 'Orange Bank',
  'Crédit Coopératif', 'Banque Palatine', 'Milleis Banque', 'AXA Banque',
  'Crédit Foncier', 'Banque de Savoie', 'Crédit Maritime', 'Allianz Banque',
  'Banque Chalus', 'Banque Courtois', 'Banque Kolb', 'Banque Laydernier',
];

// ====== Default empty state ======
const EMPTY_STATE = {
  // Step 01 - Identité
  ident: {
    civilite: '',
    prenoms: [],                  // ['Marie', 'Anne']
    nomUsage: '',                 // nom d'usage
    nomNaissance: '',             // si Mme + nom différent
    dob: '',
    email: '', tel: '',
    paysNaissance: 'FR',
    deptNaissance: '',            // code dept (ex '75')
    communeNaissance: '',         // libellé commune
    villeNaissanceLibre: '',      // si pays != FR
    nationalite: 'FR',
    adresse: '', codePostal: '', ville: '',
    typeLogement: '',             // locataire | proprietaire | heberge
    hebergePar: '',               // parents | autre (si typeLogement='heberge')
    pieceType: 'ci',              // ci | passeport
    pieceNumero: '',
    pieceDelivrance: '',
    pieceExpiration: '',
  },
  // Step 02 - Co-emprunteur
  coEmp: {
    has: null,                    // null | 'solo' | 'duo'
    viventEnsemble: null,         // null | true | false (si has='duo')
    ident: {
      civilite: '', prenoms: [], nomUsage: '', nomNaissance: '', dob: '',
      email: '', tel: '',
      paysNaissance: 'FR', deptNaissance: '', communeNaissance: '', villeNaissanceLibre: '',
      nationalite: 'FR',
      adresse: '', codePostal: '', ville: '',
      typeLogement: '', hebergePar: '',
      pieceType: 'ci', pieceNumero: '', pieceDelivrance: '', pieceExpiration: '',
    },
  },
  // Step 03 - Bien
  bien: {
    type: '',          // appart, maison, immeuble, terrain, vefa, construction, rachatSoulte
    usage: '',         // rp, rs, locatif
    loyerEstime: 0,    // si usage='locatif'
    adresse: '', codePostal: '', ville: '',
    prix: 0, fraisNotaire: 0,
    travauxPrevus: false,
    budgetTravaux: 0,
    surface: 0, pieces: 0,
    finCondSuspensives: '',  // date
    dpe: '',
  },
  // Step 04 - Foyer
  famille: {
    foyerIdentique: true,
    principal: { situation: '', regime: '', nbEnfants: 0 },
    coEmp:    { situation: '', regime: '', nbEnfants: 0 },
  },
  // Step 05 - Profession
  pro: {
    principal: {
      statut: '',                  // cdi, cdd, contractuel, indep, retraite, sansActivite
      posteIntitule: '', employeur: '', dateDebut: '', salaireNet: 0, periodeEssai: false,
      siret: '', dateDebutActivite: '', revenus: { nMoins2: 0, nMoins1: 0, n: 0 },
      montantPension: 0,
    },
    coEmp: {
      statut: '',
      posteIntitule: '', employeur: '', dateDebut: '', salaireNet: 0, periodeEssai: false,
      siret: '', dateDebutActivite: '', revenus: { nMoins2: 0, nMoins1: 0, n: 0 },
      montantPension: 0,
    },
  },
  // Step 06a - Charges
  fin: {
    apport: 0,
    narratif: '',
    loyer: 0,                      // si Locataire
    pensionVersee: 0,              // si enfants > 0
    credits: [],                   // [{ nature: 'conso'|'immo'|'renouvelable'|'etudiant', mensualite }]
    banques: [],                   // [{ nom }]
    epargnes: [],                  // [{ type, montant, banqueIdx, emprunteur: 'principal'|'coemp'|'commun' }]
    patrimoine: [],                // [{ typeBien, valeur, pretLieIdx, possession, pourcentage }]
  },
  // Step 07 - Quiz
  quiz: {
    refusBancaire: null, incidents: null, restructuration: null,
    domiciliation: null, fiscaliteHorsFR: null, decouvert: null,
    aversion: 5,
    strategie: '',
  },
  // Step 09 - Documents (uploadé : map dynamique sur key dérivée)
  docs: {},
  // Step 10 - Récap
  engagement: {
    cgu: false,
    contact: false,
  },
};

// Construit un objet patrimoine vide
function emptyPatrimoine() {
  return { typeBien: '', valeur: 0, pretLieIdx: -1, possession: 'pleine', pourcentage: 100 };
}
function emptyEpargne() {
  return { type: '', montant: 0, banqueIdx: -1, emprunteur: 'principal' };
}
function emptyCredit() {
  return { nature: '', mensualite: 0 };
}
function emptyBanque() {
  return { nom: '' };
}

// ====== Migration localStorage v1 → v2 ======
function migrateState(old) {
  if (!old || typeof old !== 'object') return EMPTY_STATE;
  // Si déjà au nouveau format (présence de ident.prenoms), on retourne tel quel mergé
  if (old.ident && Array.isArray(old.ident.prenoms)) {
    return mergeWithEmpty(old);
  }
  // Migration depuis v1
  const m = JSON.parse(JSON.stringify(EMPTY_STATE));
  if (old.ident) {
    Object.assign(m.ident, {
      civilite: old.ident.civilite || '',
      prenoms: old.ident.prenom ? [old.ident.prenom] : [],
      nomUsage: old.ident.nom || '',
      dob: old.ident.dob || '',
      email: old.ident.email || '',
      tel: old.ident.tel || '',
      villeNaissanceLibre: old.ident.lieuNaissance || '',
      nationalite: old.ident.nationalite || 'FR',
      adresse: old.ident.adresse || '',
      codePostal: old.ident.codePostal || '',
      ville: old.ident.ville || '',
      typeLogement: old.ident.typeLogement === 'fonction' ? '' : (old.ident.typeLogement || ''),
    });
  }
  if (old.coEmp) {
    m.coEmp.has = old.coEmp.has || null;
    m.coEmp.viventEnsemble = old.coEmp.sameAddress != null ? !!old.coEmp.sameAddress : null;
    Object.assign(m.coEmp.ident, {
      civilite: old.coEmp.civilite || '',
      prenoms: old.coEmp.prenom ? [old.coEmp.prenom] : [],
      nomUsage: old.coEmp.nom || '',
      dob: old.coEmp.dob || '',
      email: old.coEmp.email || '',
      tel: old.coEmp.tel || '',
      villeNaissanceLibre: old.coEmp.lieuNaissance || '',
      nationalite: old.coEmp.nationalite || 'FR',
    });
  }
  if (old.bien) {
    const isVEFA = old.bien.type === 'neuf' || old.bien.stade === 'vefa';
    Object.assign(m.bien, {
      type: isVEFA ? 'vefa' : (old.bien.type || ''),
      usage: old.bien.usage || '',
      adresse: old.bien.localisation || '',
      prix: old.bien.prix || 0,
      fraisNotaire: old.bien.fraisNotaire || 0,
      travauxPrevus: (old.bien.travaux || 0) > 0,
      budgetTravaux: old.bien.travaux || 0,
      surface: old.bien.surface || 0,
      pieces: old.bien.pieces || 0,
      dpe: old.bien.dpe || '',
    });
  }
  if (old.famille) {
    m.famille.principal.situation = old.famille.situation || '';
    m.famille.principal.regime = old.famille.regime || '';
    m.famille.principal.nbEnfants = (old.famille.enfants || []).length;
    m.famille.foyerIdentique = true;
  }
  if (old.pro) {
    Object.assign(m.pro.principal, {
      statut: old.pro.statut || '',
      posteIntitule: '', employeur: old.pro.employeur || '',
      dateDebut: old.pro.dateDebut || '',
      salaireNet: old.pro.salaireNet || 0,
      siret: '', dateDebutActivite: old.pro.dateDebut || '',
      revenus: { nMoins2: 0, nMoins1: 0, n: old.pro.revenuNet || 0 },
      montantPension: old.pro.montantPension || 0,
    });
    if (old.pro.coStatut) {
      Object.assign(m.pro.coEmp, {
        statut: old.pro.coStatut,
        salaireNet: old.pro.coSalaireNet || 0,
      });
    }
  }
  if (old.fin) {
    m.fin.apport = old.fin.apport || 0;
    m.fin.narratif = old.fin.narratif || '';
    const loyerCharge = (old.fin.charges || []).find(c => c.type === 'loyer');
    m.fin.loyer = loyerCharge ? Number(loyerCharge.montant) || 0 : 0;
    m.fin.pensionVersee = (old.famille && old.famille.pensionVersee) || 0;
    m.fin.credits = (old.fin.credits || [])
      .filter(c => c.nature !== 'auto')
      .map(c => ({ nature: c.nature || '', mensualite: Number(c.mensualite) || 0 }));
    m.fin.banques = [];
    m.fin.epargnes = (old.fin.placements || []).map(p => ({
      type: p.type || '', montant: Number(p.valeur) || 0, banqueIdx: -1, emprunteur: 'principal',
    }));
    m.fin.patrimoine = (old.fin.biens || []).map(b => ({
      typeBien: b.type || '', valeur: Number(b.valeur) || 0,
      pretLieIdx: -1, possession: 'pleine', pourcentage: 100,
    }));
  }
  if (old.quiz) m.quiz = { ...m.quiz, ...old.quiz };
  if (old.engagement) m.engagement = { ...m.engagement, ...old.engagement };
  return m;
}

function mergeWithEmpty(s) {
  // Garantit que toutes les clés de EMPTY_STATE existent (pour ajout de champs futur)
  const out = JSON.parse(JSON.stringify(EMPTY_STATE));
  for (const k of Object.keys(EMPTY_STATE)) {
    if (s[k] != null) {
      if (typeof s[k] === 'object' && !Array.isArray(s[k])) {
        out[k] = { ...out[k], ...s[k] };
        // Sous-objets imbriqués (coEmp.ident, famille.principal, pro.principal, etc.)
        for (const k2 of Object.keys(EMPTY_STATE[k] || {})) {
          if (s[k][k2] != null && typeof EMPTY_STATE[k][k2] === 'object' && !Array.isArray(EMPTY_STATE[k][k2])) {
            out[k][k2] = { ...EMPTY_STATE[k][k2], ...s[k][k2] };
          }
        }
      } else {
        out[k] = s[k];
      }
    }
  }
  return out;
}

// ====== Scenario presets ======
const SCENARIOS = {
  empty: EMPTY_STATE,
  primo: (() => {
    const s = JSON.parse(JSON.stringify(EMPTY_STATE));
    Object.assign(s.ident, {
      civilite: 'M', prenoms: ['Thomas', 'Léo'], nomUsage: 'Vidal', dob: '1992-04-15',
      email: 'thomas.vidal@email.fr', tel: '06 12 34 56 78',
      paysNaissance: 'FR', deptNaissance: '69', communeNaissance: 'Lyon',
      nationalite: 'FR',
      adresse: '14 rue de Belleville', codePostal: '75020', ville: 'Paris',
      typeLogement: 'locataire',
      pieceType: 'ci', pieceNumero: '15AA12345',
    });
    s.coEmp.has = 'duo';
    s.coEmp.viventEnsemble = true;
    Object.assign(s.coEmp.ident, {
      civilite: 'Mme', prenoms: ['Camille'], nomUsage: 'Vidal', nomNaissance: 'Berger',
      dob: '1993-08-22',
      email: 'camille.vidal@email.fr', tel: '06 87 65 43 21',
      paysNaissance: 'FR', deptNaissance: '44', communeNaissance: 'Nantes',
      nationalite: 'FR',
      adresse: '14 rue de Belleville', codePostal: '75020', ville: 'Paris',
      pieceType: 'ci',
    });
    Object.assign(s.bien, {
      type: 'appart', usage: 'rp',
      adresse: '12 rue Hoche', codePostal: '93100', ville: 'Montreuil',
      prix: 320000, fraisNotaire: 24000,
      travauxPrevus: false, budgetTravaux: 0,
      surface: 56, pieces: 3,
      finCondSuspensives: '2026-06-30',
      dpe: 'D',
    });
    s.famille.foyerIdentique = true;
    s.famille.principal = { situation: 'pacse', regime: 'separation', nbEnfants: 0 };
    Object.assign(s.pro.principal, {
      statut: 'cdi', posteIntitule: 'Lead Developer', employeur: 'Capgemini',
      dateDebut: '2019-09-01', salaireNet: 3200, periodeEssai: false,
    });
    Object.assign(s.pro.coEmp, {
      statut: 'cdi', posteIntitule: 'UX Designer', employeur: 'Doctolib',
      dateDebut: '2021-03-01', salaireNet: 2750, periodeEssai: false,
    });
    s.fin.apport = 45000;
    s.fin.narratif = 'Couple en couple depuis 4 ans, premier appartement à Montreuil. Tous les deux en CDI dans la tech, comptes sains, pas de crédit en cours.';
    s.fin.loyer = 1250;
    s.fin.banques = [{ nom: 'BNP Paribas' }, { nom: 'Boursorama Banque' }];
    s.fin.epargnes = [
      { type: 'livret-a', montant: 8000, banqueIdx: 0, emprunteur: 'principal' },
      { type: 'assurance-vie', montant: 12000, banqueIdx: 1, emprunteur: 'commun' },
    ];
    s.quiz = { refusBancaire: false, incidents: false, restructuration: false,
               domiciliation: true, fiscaliteHorsFR: false, decouvert: false,
               aversion: 4, strategie: 'equilibre' };
    return s;
  })(),
  renov: (() => {
    const s = JSON.parse(JSON.stringify(EMPTY_STATE));
    Object.assign(s.ident, {
      civilite: 'Mme', prenoms: ['Sophie'], nomUsage: 'Garnier', nomNaissance: 'Dubois',
      dob: '1985-11-03',
      email: 'sophie.garnier@email.fr', tel: '06 22 11 33 44',
      paysNaissance: 'FR', deptNaissance: '38', communeNaissance: 'Grenoble',
      nationalite: 'FR',
      adresse: '8 rue Lakanal', codePostal: '38000', ville: 'Grenoble',
      typeLogement: 'proprietaire',
      pieceType: 'ci',
    });
    s.coEmp.has = 'solo';
    Object.assign(s.bien, {
      type: 'maison', usage: 'rp',
      adresse: '4 chemin du Coteau', codePostal: '38500', ville: 'Voiron',
      prix: 245000, fraisNotaire: 19000,
      travauxPrevus: true, budgetTravaux: 65000,
      surface: 110, pieces: 5,
      finCondSuspensives: '2026-07-15',
      dpe: 'F',
    });
    s.famille.foyerIdentique = true;
    s.famille.principal = { situation: 'divorce', regime: '', nbEnfants: 2 };
    Object.assign(s.pro.principal, {
      statut: 'cdi', posteIntitule: 'Cadre de santé', employeur: 'CHU Grenoble',
      dateDebut: '2015-01-01', salaireNet: 3850, periodeEssai: false,
    });
    s.fin.apport = 70000;
    s.fin.narratif = 'Maison de famille à rénover. DPE F, gros chantier énergétique éligible MaPrimeRénov\'.';
    s.fin.pensionVersee = 0;
    s.fin.credits = [{ nature: 'conso', mensualite: 280 }];
    s.fin.banques = [{ nom: 'Crédit Agricole' }];
    s.fin.epargnes = [
      { type: 'pea', montant: 25000, banqueIdx: 0, emprunteur: 'principal' },
    ];
    s.fin.patrimoine = [
      { typeBien: 'appartement', valeur: 180000, pretLieIdx: -1, possession: 'pleine', pourcentage: 100 },
    ];
    s.quiz = { refusBancaire: false, incidents: false, restructuration: false,
               domiciliation: false, fiscaliteHorsFR: false, decouvert: false,
               aversion: 6, strategie: 'cout' };
    return s;
  })(),
};

// ====== Calculations ======
function computeNotaire(prix, neuf) {
  if (!prix) return 0;
  return Math.round(prix * (neuf ? 0.025 : 0.075));
}

function computeBesoin(state) {
  const { prix, fraisNotaire, travauxPrevus, budgetTravaux } = state.bien;
  const apport = state.fin.apport || 0;
  const trav = travauxPrevus ? (budgetTravaux || 0) : 0;
  const total = (prix || 0) + (fraisNotaire || 0) + trav;
  return Math.max(0, total - apport);
}

function revenusPersonne(p) {
  if (!p || !p.statut) return 0;
  if (p.statut === 'sansActivite') return 0;
  if (p.statut === 'retraite') return p.montantPension || 0;
  if (p.statut === 'indep') {
    const { nMoins2 = 0, nMoins1 = 0, n = 0 } = p.revenus || {};
    const valid = [nMoins2, nMoins1, n].filter(v => v > 0);
    if (valid.length === 0) return 0;
    return Math.round(valid.reduce((s, v) => s + v, 0) / valid.length / 12);
  }
  return p.salaireNet || 0;
}

function computeRevenus(state) {
  const main = revenusPersonne(state.pro.principal);
  const co = (state.coEmp.has === 'duo') ? revenusPersonne(state.pro.coEmp) : 0;
  return main + co;
}

function computeCharges(state) {
  const credits = (state.fin.credits || []).reduce((s, c) => s + (Number(c.mensualite) || 0), 0);
  const pension = state.fin.pensionVersee || 0;
  // Loyer non inclus dans charges bancaires (il disparaît avec l'achat de RP)
  return Math.round(credits + pension);
}

function computeMensualiteEstimee(state) {
  const besoin = computeBesoin(state);
  const dureeMois = 20 * 12; // durée par défaut 20 ans (champ `duree` retiré)
  const tauxMensuel = 0.035 / 12;
  if (!besoin) return 0;
  const m = besoin * tauxMensuel / (1 - Math.pow(1 + tauxMensuel, -dureeMois));
  const assurance = besoin * 0.0034 / 12;
  return Math.round(m + assurance);
}

function computeTauxEndettement(state) {
  const revenus = computeRevenus(state);
  if (!revenus) return null;
  const charges = computeCharges(state);
  const mensuFutur = computeMensualiteEstimee(state);
  return ((charges + mensuFutur) / revenus) * 100;
}

// ====== Documents dynamiques ======
function buildDocList(state) {
  const docs = [];
  const { ident, coEmp, bien, fin, pro, famille } = state;
  const isDuo = coEmp.has === 'duo';

  const pieceLabel = (pieceType) => pieceType === 'passeport' ? 'Passeport' : 'Carte d\'identité';

  // 1. Pièce identité (toujours)
  docs.push({ key: 'piece_principal', name: pieceLabel(ident.pieceType) + ' — emprunteur', formats: 'PDF, JPG, PNG · recto-verso', required: true });
  if (isDuo) {
    docs.push({ key: 'piece_coemp', name: pieceLabel(coEmp.ident.pieceType) + ' — co-emprunteur', formats: 'PDF, JPG, PNG · recto-verso', required: true });
  }

  // 2. Bulletins (selon statut)
  const proSalarie = (p) => ['cdi', 'cdd', 'contractuel'].includes(p.statut);
  if (proSalarie(pro.principal)) {
    docs.push({ key: 'bulletins_principal', name: '3 derniers bulletins de salaire — emprunteur', formats: 'PDF · 3 fichiers ou regroupés', required: true });
  }
  if (isDuo && proSalarie(pro.coEmp)) {
    docs.push({ key: 'bulletins_coemp', name: '3 derniers bulletins de salaire — co-emprunteur', formats: 'PDF · 3 fichiers ou regroupés', required: true });
  }

  // 3. Indépendant : avis 3 ans + Kbis
  if (pro.principal.statut === 'indep') {
    docs.push({ key: 'avis_3ans_principal', name: '3 derniers avis d\'imposition — emprunteur', formats: 'PDF · 3 fichiers', required: true });
    docs.push({ key: 'kbis_principal', name: 'Extrait Kbis ou avis SIRENE — emprunteur', formats: 'PDF · de moins de 3 mois', required: true });
  }
  if (isDuo && pro.coEmp.statut === 'indep') {
    docs.push({ key: 'avis_3ans_coemp', name: '3 derniers avis d\'imposition — co-emprunteur', formats: 'PDF · 3 fichiers', required: true });
    docs.push({ key: 'kbis_coemp', name: 'Extrait Kbis ou avis SIRENE — co-emprunteur', formats: 'PDF', required: true });
  }

  // 4. Avis d'imposition (toujours, sauf déjà couvert par indep)
  if (pro.principal.statut !== 'indep') {
    docs.push({ key: 'avis_principal', name: 'Avis d\'imposition — emprunteur', formats: 'PDF · le dernier reçu', required: true });
  }
  if (isDuo && pro.coEmp.statut !== 'indep') {
    docs.push({ key: 'avis_coemp', name: 'Avis d\'imposition — co-emprunteur', formats: 'PDF · le dernier reçu', required: true });
  }

  // 5. Retraité : notification de retraite
  if (pro.principal.statut === 'retraite') {
    docs.push({ key: 'pension_principal', name: 'Notification de pension de retraite — emprunteur', formats: 'PDF', required: true });
  }
  if (isDuo && pro.coEmp.statut === 'retraite') {
    docs.push({ key: 'pension_coemp', name: 'Notification de pension de retraite — co-emprunteur', formats: 'PDF', required: true });
  }

  // 6. Logement actuel (selon type)
  if (ident.typeLogement === 'locataire') {
    docs.push({ key: 'quittance', name: 'Dernière quittance de loyer', formats: 'PDF', required: true });
  } else if (ident.typeLogement === 'proprietaire') {
    docs.push({ key: 'taxe_fonciere', name: 'Taxe foncière', formats: 'PDF · dernier avis', required: true });
  } else if (ident.typeLogement === 'heberge') {
    docs.push({ key: 'attestation_hebergement', name: 'Attestation d\'hébergement' + (ident.hebergePar === 'parents' ? ' (parents)' : ''), formats: 'PDF · datée et signée', required: true });
  }

  // 7. Relevés bancaires (un par banque déclarée, sinon générique)
  const banques = (fin.banques || []).filter(b => b.nom);
  if (banques.length === 0) {
    docs.push({ key: 'releves', name: 'Relevés bancaires (3 derniers mois)', formats: 'PDF · tous comptes courants', required: true });
  } else {
    banques.forEach((b, i) => {
      docs.push({ key: 'releves_' + i, name: `Relevés bancaires (3 mois) — ${b.nom}`, formats: 'PDF', required: true });
    });
  }

  // 8. Relevés d'épargne (un par épargne)
  (fin.epargnes || []).forEach((e, i) => {
    if (!e.type) return;
    const label = EPARGNE_LABELS[e.type] || e.type;
    docs.push({ key: 'epargne_' + i, name: `Relevé du ${label}`, formats: 'PDF · dernier relevé', required: false });
  });

  // 9. Crédit immo en cours → tableau d'amortissement
  if ((fin.credits || []).some(c => c.nature === 'immo')) {
    docs.push({ key: 'amortissement', name: 'Tableau d\'amortissement du prêt immobilier en cours', formats: 'PDF', required: true });
  }

  // 10. Compromis (si signé / VEFA / construction)
  if (['vefa', 'construction'].includes(bien.type) || bien.finCondSuspensives) {
    docs.push({ key: 'compromis', name: 'Compromis ou contrat de réservation', formats: 'PDF', required: true });
  } else {
    docs.push({ key: 'compromis', name: 'Compromis ou descriptif du projet', formats: 'PDF · facultatif si pas signé', required: false });
  }

  return docs;
}

const EPARGNE_LABELS = {
  'livret-a': 'Livret A',
  'ldds': 'LDDS',
  'lep': 'LEP',
  'pel': 'PEL',
  'cel': 'CEL',
  'compte-terme': 'Compte à terme',
  'assurance-vie': 'Assurance-vie',
  'pea': 'PEA',
  'per': 'PER',
  'pee': 'PEE',
  'cto': 'CTO',
  'autre': 'autre épargne',
};

const PATRIMOINE_LABELS = {
  'appartement': 'Appartement',
  'maison': 'Maison',
  'garage': 'Garage',
  'parking': 'Parking',
  'terrain': 'Terrain',
  'local-commercial': 'Local commercial',
};

const CREDIT_LABELS = {
  'conso': 'Crédit conso',
  'immo': 'Crédit immobilier',
  'renouvelable': 'Crédit renouvelable',
  'etudiant': 'Prêt étudiant',
};

function computeDocsCount(state) {
  const list = buildDocList(state);
  const docs = state.docs || {};
  return list.filter(d => docs[d.key]).length;
}

function computeDocsTotal(state) {
  return buildDocList(state).length;
}

// ====== Localstorage persistence ======
const STORAGE_KEY = 'martin_dossier_v2';
const STORAGE_KEY_LEGACY = 'martin_dossier_v1';
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    // Migration auto depuis v1
    const legacy = localStorage.getItem(STORAGE_KEY_LEGACY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      const migrated = {
        state: migrateState(parsed.state || parsed),
        currentStep: parsed.currentStep || 0,
        completed: parsed.completed || Array(STEP_DEFS.length).fill(false),
      };
      saveState(migrated);
      return migrated;
    }
    return null;
  } catch { return null; }
}
function saveState(payload) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch {}
}

// ====== Step definitions (10 étapes) ======
const STEP_DEFS = [
  { id: 'identite',   label: 'Identité',          time: '4 min', icon: 'user' },
  { id: 'coemp',      label: 'Co-emprunteur',     time: '3 min', icon: 'users' },
  { id: 'bien',       label: 'Le bien',           time: '4 min', icon: 'home' },
  { id: 'foyer',      label: 'Foyer',             time: '2 min', icon: 'family' },
  { id: 'pro',        label: 'Profession',        time: '4 min', icon: 'briefcase' },
  { id: 'charges',    label: 'Charges',           time: '3 min', icon: 'wallet' },
  { id: 'patrimoine', label: 'Banque & patrimoine', time: '4 min', icon: 'bank' },
  { id: 'quiz',       label: 'Profil bancaire',   time: '3 min', icon: 'check' },
  { id: 'documents',  label: 'Documents',         time: '5 min', icon: 'file' },
  { id: 'recap',      label: 'Récapitulatif',     time: '2 min', icon: 'flag' },
];

// ====== Stepper icons ======
function StepIcon({ name, size = 16 }) {
  const s = { width: size, height: size, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch(name) {
    case 'user':      return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case 'users':     return <svg viewBox="0 0 24 24" {...s}><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M15 21c0-2.5 1.5-4.5 4-4.5"/></svg>;
    case 'home':      return <svg viewBox="0 0 24 24" {...s}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>;
    case 'family':    return <svg viewBox="0 0 24 24" {...s}><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><circle cx="12" cy="14" r="2"/><path d="M3 18c0-2.2 1.8-4 4-4M21 18c0-2.2-1.8-4-4-4M9 21c0-1.7 1.3-3 3-3s3 1.3 3 3"/></svg>;
    case 'briefcase': return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>;
    case 'wallet':    return <svg viewBox="0 0 24 24" {...s}><path d="M3 7c0-1.1.9-2 2-2h13l3 4v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M16 13h2"/></svg>;
    case 'bank':      return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l9 5H3l9-5z"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/></svg>;
    case 'euro':      return <svg viewBox="0 0 24 24" {...s}><path d="M18 6.5A7 7 0 0 0 7 12a7 7 0 0 0 11 5.5"/><path d="M4 10h9M4 14h9"/></svg>;
    case 'check':     return <svg viewBox="0 0 24 24" {...s}><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>;
    case 'file':      return <svg viewBox="0 0 24 24" {...s}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/></svg>;
    case 'flag':      return <svg viewBox="0 0 24 24" {...s}><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>;
    default: return null;
  }
}

// ====== Reusable form atoms ======

function Field({ label, help, children, error, hint, required }) {
  return (
    <div className="field">
      {label && (
        <label className="field-label">
          <span>{label}{required && <span className="field-req">*</span>}</span>
          {help && <span className="field-label-help" title={help}>Pourquoi ?</span>}
        </label>
      )}
      {children}
      {hint && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">⚠ {error}</span>}
    </div>
  );
}

function Tile({ icon, label, sub, selected, onClick }) {
  return (
    <button type="button" className={`tile ${selected ? 'selected' : ''}`} onClick={onClick}>
      {icon && <div className="tile-icon">{icon}</div>}
      <div className="tile-label">{label}</div>
      {sub && <div className="tile-sub">{sub}</div>}
      <div className="tile-check">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
    </button>
  );
}

function YnButton({ value, onChange }) {
  return (
    <div className="yn-grid">
      <button type="button" className={`yn-btn yes ${value === true ? 'selected' : ''}`} onClick={() => onChange(true)}>
        <span className="yn-btn-icon">✓</span> Oui
      </button>
      <button type="button" className={`yn-btn no ${value === false ? 'selected' : ''}`} onClick={() => onChange(false)}>
        <span className="yn-btn-icon">✕</span> Non
      </button>
    </div>
  );
}

function Slider({ value, min, max, step = 1, onChange, format, marks }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-row">
      <div className="slider-head">
        <span className="slider-value">{format ? format(value) : value}</span>
      </div>
      <input
        type="range" className="qslider"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${fill}%` }}
      />
      {marks && (
        <div className="slider-marks">
          {marks.map((m, i) => <span key={i}>{m}</span>)}
        </div>
      )}
    </div>
  );
}

function ToggleRow({ label, sub, value, onChange }) {
  return (
    <div className="toggle-row" onClick={() => onChange(!value)}>
      <div>
        <div className="toggle-row-text">{label}</div>
        {sub && <div className="toggle-row-sub">{sub}</div>}
      </div>
      <div className={`toggle ${value ? 'on' : ''}`} />
    </div>
  );
}

function MoneyInput({ value, onChange, placeholder = '0', suffix = '€' }) {
  return (
    <div style={{ position: 'relative' }}>
      <input
        type="number"
        className="field-input has-suffix"
        value={value || ''}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder={placeholder}
        min="0"
      />
      <span className="field-suffix">{suffix}</span>
    </div>
  );
}

// ====== Composant : input multi-prénoms (chips) ======
function PrenomsInput({ value = [], onChange, placeholder = 'Marie, Anne, Sophie…' }) {
  const [draft, setDraft] = React.useState('');
  const add = () => {
    const v = draft.trim();
    if (!v) return;
    onChange([...(value || []), v]);
    setDraft('');
  };
  const remove = (idx) => onChange((value || []).filter((_, i) => i !== idx));
  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add();
    } else if (e.key === 'Backspace' && !draft && value.length > 0) {
      remove(value.length - 1);
    }
  };
  return (
    <div className="chips-input">
      {(value || []).map((p, i) => (
        <span key={i} className="chip-token">
          {p}
          <button type="button" className="chip-remove" onClick={() => remove(i)} aria-label={`Retirer ${p}`}>×</button>
        </span>
      ))}
      <input
        className="chips-input-text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKey}
        onBlur={add}
        placeholder={value.length === 0 ? placeholder : ''}
      />
      <button type="button" className="chips-input-add" onClick={add} aria-label="Ajouter un prénom">+</button>
    </div>
  );
}

// ====== Composant : compteur incrémental (enfants) ======
function IncrementInput({ value = 0, onChange, min = 0, max = 20 }) {
  return (
    <div className="incr-input">
      <button type="button" className="incr-btn" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Diminuer" disabled={value <= min}>−</button>
      <span className="incr-value">{value}</span>
      <button type="button" className="incr-btn" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Augmenter" disabled={value >= max}>+</button>
    </div>
  );
}

// ====== Composant : autocomplete adresse via API BAN ======
function AddressAutocompleteBAN({ value, onSelect, placeholder = '14 rue de la République, Paris…' }) {
  const [query, setQuery] = React.useState(value || '');
  const [suggestions, setSuggestions] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const debounceRef = React.useRef(null);
  const containerRef = React.useRef(null);

  React.useEffect(() => { setQuery(value || ''); }, [value]);

  React.useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    setOpen(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (v.length < 3) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(v)}&limit=6&autocomplete=1`);
        const data = await res.json();
        setSuggestions(data.features || []);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 250);
  };

  const handlePick = (feat) => {
    const p = feat.properties;
    setQuery(p.label || '');
    setOpen(false);
    onSelect({
      adresse: p.name || '',
      codePostal: p.postcode || '',
      ville: p.city || '',
      label: p.label || '',
    });
  };

  return (
    <div className="addr-autocomplete" ref={containerRef}>
      <input
        type="text"
        className="field-input"
        value={query}
        onChange={handleChange}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
        placeholder={placeholder}
        autoComplete="off"
      />
      {open && (loading || suggestions.length > 0) && (
        <div className="addr-suggest">
          {loading && <div className="addr-suggest-loading">Recherche…</div>}
          {!loading && suggestions.map((s, i) => (
            <button key={i} type="button" className="addr-suggest-item" onClick={() => handlePick(s)}>
              <span className="addr-suggest-label">{s.properties.label}</span>
              <span className="addr-suggest-meta">{s.properties.context}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ====== Composant : select pays ======
function PaysSelect({ value, onChange }) {
  return (
    <select className="field-select" value={value || 'FR'} onChange={(e) => onChange(e.target.value)}>
      {PAYS.map(p => (
        <option key={p.code} value={p.code}>{p.nom}</option>
      ))}
    </select>
  );
}

// ====== Composant : select département FR ======
function DepartementSelect({ value, onChange }) {
  return (
    <select className="field-select" value={value || ''} onChange={(e) => onChange(e.target.value)}>
      <option value="">— Choisir le département —</option>
      {DEPARTEMENTS_FR.map(([code, nom]) => (
        <option key={code} value={code}>{code} — {nom}</option>
      ))}
    </select>
  );
}

// ====== Composant : select commune (filtré par dept) ======
const COMMUNE_CACHE = {};
function CommuneSelect({ dept, value, onChange }) {
  const [communes, setCommunes] = React.useState(COMMUNE_CACHE[dept] || []);
  const [filter, setFilter] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    if (!dept) { setCommunes([]); return; }
    if (COMMUNE_CACHE[dept]) { setCommunes(COMMUNE_CACHE[dept]); return; }
    fetch(`https://geo.api.gouv.fr/communes?codeDepartement=${dept}&fields=nom&format=json`)
      .then(r => r.json())
      .then(data => {
        const list = (data || []).map(d => d.nom).sort();
        COMMUNE_CACHE[dept] = list;
        setCommunes(list);
      })
      .catch(() => setCommunes([]));
  }, [dept]);

  React.useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const matches = filter
    ? communes.filter(c => c.toLowerCase().includes(filter.toLowerCase())).slice(0, 30)
    : communes.slice(0, 30);

  if (!dept) {
    return <input className="field-input" placeholder="Choisissez d'abord un département" disabled />;
  }

  return (
    <div className="combo-input" ref={containerRef}>
      <input
        type="text"
        className="field-input"
        value={open ? filter : (value || '')}
        onChange={(e) => { setFilter(e.target.value); setOpen(true); }}
        onFocus={() => { setFilter(''); setOpen(true); }}
        placeholder={communes.length ? 'Tapez les premières lettres…' : 'Chargement…'}
        autoComplete="off"
      />
      {open && matches.length > 0 && (
        <div className="combo-list">
          {matches.map((c, i) => (
            <button key={i} type="button" className={`combo-item ${c === value ? 'selected' : ''}`}
              onClick={() => { onChange(c); setOpen(false); setFilter(''); }}>
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ====== Composant : select nationalité (filtrable) ======
function NationaliteSelect({ value, onChange }) {
  const [filter, setFilter] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef(null);
  const current = NATIONALITES.find(n => n.code === value);

  React.useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const matches = filter
    ? NATIONALITES.filter(n => n.nom.toLowerCase().includes(filter.toLowerCase())).slice(0, 12)
    : NATIONALITES.slice(0, 12);

  return (
    <div className="combo-input" ref={containerRef}>
      <input
        type="text"
        className="field-input"
        value={open ? filter : (current ? current.nom : '')}
        onChange={(e) => { setFilter(e.target.value); setOpen(true); }}
        onFocus={() => { setFilter(''); setOpen(true); }}
        placeholder="Tapez votre nationalité…"
        autoComplete="off"
      />
      {open && (
        <div className="combo-list">
          {matches.map(n => (
            <button key={n.code} type="button" className={`combo-item ${n.code === value ? 'selected' : ''}`}
              onClick={() => { onChange(n.code); setOpen(false); setFilter(''); }}>
              {n.nom}
            </button>
          ))}
          {matches.length === 0 && <div className="combo-empty">Aucun résultat</div>}
        </div>
      )}
    </div>
  );
}

// ====== Composant : autocomplete banque ======
function BanqueAutocomplete({ value, onChange, placeholder = 'Tapez le nom de votre banque…' }) {
  const [filter, setFilter] = React.useState(value || '');
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef(null);

  React.useEffect(() => { setFilter(value || ''); }, [value]);

  React.useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const matches = filter
    ? BANQUES_FR.filter(b => b.toLowerCase().includes(filter.toLowerCase())).slice(0, 8)
    : BANQUES_FR.slice(0, 8);

  return (
    <div className="combo-input" ref={containerRef}>
      <input
        type="text"
        className="field-input"
        value={filter}
        onChange={(e) => { setFilter(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        autoComplete="off"
      />
      {open && matches.length > 0 && (
        <div className="combo-list">
          {matches.map(b => (
            <button key={b} type="button" className={`combo-item ${b === value ? 'selected' : ''}`}
              onClick={() => { onChange(b); setFilter(b); setOpen(false); }}>
              {b}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ====== State context / hook ======
const DossierContext = React.createContext(null);
function useDossier() { return React.useContext(DossierContext); }

Object.assign(window, {
  fmt, EMPTY_STATE, SCENARIOS, STEP_DEFS,
  DEPARTEMENTS_FR, PAYS, NATIONALITES, BANQUES_FR,
  EPARGNE_LABELS, PATRIMOINE_LABELS, CREDIT_LABELS,
  emptyPatrimoine, emptyEpargne, emptyCredit, emptyBanque,
  computeNotaire, computeBesoin, computeRevenus, computeCharges,
  computeMensualiteEstimee, computeTauxEndettement,
  computeDocsCount, computeDocsTotal, buildDocList,
  loadState, saveState, migrateState, STORAGE_KEY,
  StepIcon, Field, Tile, YnButton, Slider, ToggleRow, MoneyInput,
  PrenomsInput, IncrementInput,
  AddressAutocompleteBAN, PaysSelect, DepartementSelect, CommuneSelect,
  NationaliteSelect, BanqueAutocomplete,
  DossierContext, useDossier,
});
