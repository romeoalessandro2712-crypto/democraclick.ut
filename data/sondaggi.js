// data/sondaggi.js — voting intentions for the next Italian general election.
// Figures exactly as published by the Supermedia YouTrend/Agi (a weighted average of polls),
// weighting of 30 December 2026 (polls 16/12–29/12), as published by AGI on 30 December 2026 (date from the URL).
// Collected by the daily automatic run on 31 December 2026 (two independent reads of the AGI page, identical;
// youtrend.it's Supermedia listing showed no December release and supermedia.youtrend.it could not be read).
// NB: in this release AGI gives the changes versus the Supermedia of one year earlier (29 December 2025), not
// versus the previous release. "(np)" in the source is not explained by AGI → delta: null (shown "n.d.").
// "(=)" → delta: 0. AGI marks +Europa and Noi Moderati with "* Non rilevato da Demopolis e Youtrend".
// Update this file (or point TUNE.polls.feed at a JSON with the same shape) when a new Supermedia comes out.

export const POLL = {
  source: {
    name: 'Supermedia YouTrend/Agi',
    dataDate: '2026-12-30',
    published: '2026-12-30',
    window: { from: '2026-12-16', to: '2026-12-29' }, // "sondaggi realizzati dal 16 al 29 dicembre", ponderazione "effettuata il giorno 30 dicembre"
    method: {
      it: 'Media ponderata dei sondaggi nazionali sulle intenzioni di voto, pesati per ampiezza del campione, data di realizzazione e metodo di raccolta.',
      en: 'Weighted average of national voting-intention polls, weighted by sample size, fieldwork date and data-collection method.',
    },
    // institutes and the dates of their polls, as listed by the source (AGI gives Demopolis's as "data di pubblicazione")
    institutes: [['Demopolis', '21/12'], ['Ipsos', '19/12'], ['Noto', '16/12'], ['SWG', '21/12'], ['YouTrend', '23/12']],
    links: [
      ['AGI: Supermedia del 30 dicembre 2026, ultimo sguardo del 2026 alle intenzioni di voto', 'https://www.agi.it/politica/news/2026-12-30/supermedia-campo-largo-centrodestra-40735171/'],
    ],
  },
  // id matches data/partiti.js where the party has a card; others get a monogram
  parties: [
    { id: 'fdi', label: 'FdI', pct: 27.6, delta: -2.0 },
    { id: 'pd', label: 'PD', pct: 19.7, delta: -2.2 },
    { id: 'm5s', label: 'M5S', pct: 13.8, delta: 1.1 },
    { id: 'fi', label: 'FI', pct: 6.8, delta: -1.8 },
    { id: 'fn', label: 'FN', pct: 6.2, delta: null }, // "6,2 (np)"
    { id: 'avs', label: 'AVS', pct: 6.2, delta: -0.2 }, // AGI: "Verdi/Sinistra"
    { id: 'lega', label: 'Lega', pct: 5.6, delta: -2.7 },
    { id: 'azione', label: 'Azione', pct: 3.3, delta: 0 }, // "3,3 (=)"
    { id: 'iv', label: 'IV', pct: 2.3, delta: -0.1 },
    { id: 'piueuropa', label: '+E', pct: 1.4, delta: -0.2 },
    { id: 'nm', label: 'NM', name: 'Noi Moderati', pct: 1.0, delta: -0.1 },
    // Listed by AGI on 30/12 as "Sud chiama Nord 0,9 (np)".
    { id: 'scn', label: 'SCN', name: 'Sud chiama Nord', pct: 0.9, delta: null },
  ],
  deltaNote: { it: 'Variazione rispetto alla Supermedia di un anno fa (29 dicembre 2025), come indicato dalla fonte; n.d. = variazione non indicata.', en: 'Change from the Supermedia of one year earlier (29 December 2025), as given by the source; n.d. = change not given.' },
};

// Coalition make-up as listed by Euromedia Research for PiazzaPulita (La7), data of 11/11/2026.
// (Correction 21/11: the 19/11 Supermedia DOES publish coalition figures, see COALITIONS below.)
export const BLOCS = {
  cs: { label: { it: 'Centrosinistra', en: 'Centre-left' }, members: ['pd', 'm5s', 'avs', 'iv', 'piueuropa'] },
  cd: { label: { it: 'Centrodestra', en: 'Centre-right' }, members: ['fdi', 'fi', 'lega', 'nm', 'scn'] },
};
export const OUTSIDE = ['fn', 'azione'];
export const BLOC_SOURCE = ['Euromedia Research per PiazzaPulita, dati all’11/11/2026 (StrettoWeb)', 'https://www.strettoweb.com/2026/11/sondaggi-politici-testa-a-testa-tra-centrodestra-e-centrosinistra-cresce-meloni-cala-vannacci-bene-anche-de-luca-dati/2179620/'];

// Other recent polls, for context (each institute measures differently)
export const OTHER_POLLS = [
  { who: 'YouTrend per Sky TG24', date: '18/11/2026', cs: 45.0, cd: 40.8, cdfn: 47.4, url: 'https://adnkronos.com/politica/sondaggio-elezioni-youtrend-sky-tg24_3HMZ4mZ1SbEvTPCve4wwXe' },
  { who: 'Euromedia Research per PiazzaPulita', date: '11/11/2026', cs: 44.1, cd: 44.0, cdfn: null, url: BLOC_SOURCE[1] },
];

// Electoral law ("Stabilicum"): approved by the Chamber on 8/10/2026, promulgated 9/10/2026.
export const LAW = {
  bonusThreshold: 42, bonusChamber: 70, bonusSenate: 35, capChamber: 220, capSenate: 113,
  listThreshold: 3, coalitionThreshold: 10,
  links: [
    ['Pagella Politica: cosa prevede lo Stabilicum', 'https://pagellapolitica.it/articoli/approvata-legge-elettorale-stabilicum-cosa-prevede'],
    ['Adnkronos: le novità dello Stabilicum', 'https://www.adnkronos.com/cronaca/legge-elettorale-novita-stabilicum_6doJ1erPyV74pA93Zk2NkI'],
    ['Money.it: la nuova legge elettorale in 10 punti', 'https://www.money.it/nuova-legge-elettorale-2026-cosa-prevede-le-novita-in-10-punti'],
    ['Quotidiano.net: Mattarella ha promulgato la legge elettorale', 'https://www.quotidiano.net/politica/mattarella-ha-promulgato-la-legge-elettorale-k4h7v22a'],
  ],
};

// Coalition figures published WITH the Supermedia of 30/12/2026 (AGI, 30/12): the Supermedia's own coalition
// estimates, not sums. AGI also lists Futuro Nazionale 6,2 (np) and "Centro" 3,3 (=) as separate lines.
// Changes are versus the Supermedia of 29/12/2025 (one year earlier). The party list also has a line
// "Altri campo largo" 1,9 (np) (minor lists of the coalition): not shown as a party row, as in report 2026-12-04.
export const COALITIONS = {
  date: '2026-12-30',
  cl: { label: { it: 'Campo largo', en: 'Campo largo (broad centre-left)' }, pct: 45.3, delta: 0.3, members: ['pd', 'm5s', 'avs', 'iv', 'piueuropa'] },
  cd: { label: { it: 'Centrodestra', en: 'Centre-right' }, pct: 41.9, delta: -5.7, members: ['fdi', 'fi', 'lega', 'nm', 'scn'] },
  def: {
    it: 'Campo largo è il nome giornalistico dell’alleanza di centrosinistra. Nella Supermedia comprende PD, Movimento 5 Stelle, AVS e liste minori; secondo AGI l’organizzazione e le alleanze di alcune liste minori sono ancora in via di definizione. Le schede di composizione qui sotto seguono Euromedia Research (dati all’11/11), che vi include anche Italia Viva e +Europa.',
    en: '“Campo largo” (broad field) is the press name for the centre-left alliance. In the Supermedia it includes the PD, the Five Star Movement, AVS and minor lists; according to AGI the organisation and alliances of some minor lists are still being defined. The make-up below follows Euromedia Research (data of 11/11), which also includes Italia Viva and +Europa.',
  },
  links: [
    ['AGI: Supermedia del 30 dicembre 2026 (coalizioni)', 'https://www.agi.it/politica/news/2026-12-30/supermedia-campo-largo-centrodestra-40735171/'],
    ['AGI: Supermedia del 29 ottobre (composizione del campo largo, liste minori, PLD)', 'https://www.agi.it/politica/news/2026-10-29/supermedia-pari-centrodestra-centrosinistra-vannacci-scende-39764231/'],
  ],
};

// Parties used in the simulations that the 30/12 Supermedia does not report. pct: null = no figure
// (never replaced by a guess). PLD = Partito Liberaldemocratico: last Supermedia figure we found is
// 1,3% on 29/10, and AGI reports rumours of it joining the centre-right; neither is used here.
export const EXTRA = [{ id: 'pld', label: 'PLD', name: 'Partito Liberaldemocratico', pct: null }];

// "Simulazioni con il centro": arithmetic sums of reported figures. Not coalition polls; they do not
// consider how votes could shift after an agreement. Each part: ['coal'|'party'|'sim', id, sign].
export const SIMS = [
  { id: 'cdfn', title: { it: 'Centrodestra + Futuro Nazionale', en: 'Centre-right + Futuro Nazionale' }, parts: [['coal', 'cd'], ['party', 'fn']] },
  { id: 'centro', title: { it: 'Centro autonomo: Azione + PLD', en: 'Stand-alone centre: Azione + PLD' }, parts: [['party', 'azione'], ['party', 'pld']] },
  { id: 'centrox', title: { it: 'Centro allargato con Italia Viva e +Europa', en: 'Wider centre with Italia Viva and +Europa' }, parts: [['party', 'azione'], ['party', 'pld'], ['party', 'iv'], ['party', 'piueuropa']] },
  { id: 'cdcentro', title: { it: 'Centrodestra + centro allargato', en: 'Centre-right + wider centre' }, parts: [['coal', 'cd'], ['sim', 'centrox']] },
  { id: 'clnet', title: { it: 'Campo largo al netto di Italia Viva e +Europa', en: 'Campo largo without Italia Viva and +Europa' }, parts: [['coal', 'cl'], ['party', 'iv', -1], ['party', 'piueuropa', -1]] },
  { id: 'csxcentro', title: { it: 'Centrosinistra netto + centro allargato', en: 'Net centre-left + wider centre' }, parts: [['sim', 'clnet'], ['sim', 'centrox']] },
];

const r1 = (x) => Math.round(x * 10) / 10;
export const pctOf = (id) => (POLL.parties.find((p) => p.id === id) || { pct: 0 }).pct;
export const sumOf = (ids) => r1(ids.reduce((a, id) => a + pctOf(id), 0));
export const OTHERS = r1(100 - POLL.parties.reduce((a, p) => a + p.pct, 0)); // parties not listed by the source

/** Value of a party / coalition / simulation. Returns { v, missing: [party ids with no figure] }. */
export function valueOf(kind, id) {
  if (kind === 'coal') return { v: COALITIONS[id].pct, missing: [] };
  if (kind === 'party') {
    const p = POLL.parties.find((x) => x.id === id) || EXTRA.find((x) => x.id === id);
    return p && p.pct != null ? { v: p.pct, missing: [] } : { v: 0, missing: [id] };
  }
  const sim = SIMS.find((x) => x.id === id);
  let v = 0; const missing = [];
  sim.parts.forEach(([k, pid, sign = 1]) => { const r = valueOf(k, pid); v += sign * r.v; missing.push(...r.missing); });
  return { v: r1(v), missing: [...new Set(missing)] };
}
