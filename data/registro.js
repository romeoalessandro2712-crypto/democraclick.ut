// data/registro.js — public record of checks and corrections (newest first).
// Every daily run that changes content adds an entry here (see automation/DAILY_UPDATE.md).
// kind: 'verifica' (sources re-checked), 'correzione' (something we had wrong), 'aggiornamento' (new data).
const REPORTS = 'https://github.com/romeoalessandro2712-crypto/democraclick.ut/blob/main/automation/reports/';
export const REGISTRO = [
  {
    date: '2027-01-01', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sul messaggio di fine anno del Presidente della Repubblica del 31 dicembre 2026, dal testo pubblicato dal Quirinale e dalle fonti ANSA, AGI e Adnkronos del 31 dicembre. Sondaggi invariati (nessuna nuova Supermedia dopo quella del 30 dicembre); schede dei partiti invariate.',
      en: 'New topic of the day on the President of the Republic’s end-of-year message of 31 December 2026, from the text published by the Quirinale and from ANSA, AGI and Adnkronos of 31 December. Polls unchanged (no new Supermedia after the one of 30 December); party cards unchanged.',
    },
    link: `${REPORTS}2027-01-01.md`,
  },
  {
    date: '2026-12-31', kind: 'aggiornamento',
    text: {
      it: 'Sondaggi aggiornati alla Supermedia YouTrend/Agi del 30 dicembre (sondaggi dal 16 al 29 dicembre), come pubblicata da AGI il 30 dicembre: campo largo 45,3%, centrodestra 41,9%. In questa edizione le variazioni sono rispetto alla Supermedia di un anno fa (29 dicembre 2025). Nessun nuovo tema del giorno; schede dei partiti invariate.',
      en: 'Polls updated to the YouTrend/Agi Supermedia of 30 December (polls from 16 to 29 December), as published by AGI on 30 December: campo largo 45.3%, centre-right 41.9%. In this release changes are versus the Supermedia of one year earlier (29 December 2025). No new topic of the day; party cards unchanged.',
    },
    link: `${REPORTS}2026-12-31.md`,
  },
  {
    date: '2026-12-30', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione definitiva della legge di bilancio al Senato il 29 dicembre (107 sì, 60 no; fiducia con 112 sì e 66 no), dalle fonti ANSA, AGI e Adnkronos del 29 dicembre. Sondaggi e schede dei partiti invariati.',
      en: 'New topic of the day on the final approval of the budget law by the Senate on 29 December (107 yes, 60 no; confidence vote 112 yes, 66 no), from ANSA, AGI and Adnkronos reports of 29 December. Polls and party cards unchanged.',
    },
    link: `${REPORTS}2026-12-30.md`,
  },
  {
    date: '2026-12-29', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla questione di fiducia posta dal governo al Senato sulla legge di bilancio (voto di fiducia e voto finale attesi il 29 dicembre), dalle fonti ANSA e AGI del 28 dicembre e Adnkronos del 24 dicembre. Sondaggi e schede dei partiti invariati.',
      en: 'New topic of the day on the confidence vote called by the government in the Senate on the budget law (confidence vote and final vote expected on 29 December), from ANSA and AGI reports of 28 December and Adnkronos of 24 December. Polls and party cards unchanged.',
    },
    link: `${REPORTS}2026-12-29.md`,
  },
  {
    date: '2026-12-28', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’esame della legge di bilancio al Senato (Aula dal 28 dicembre, fiducia e voto finale attesi il 29), dalle fonti ANSA e Adnkronos del 27 dicembre. Sondaggi e schede dei partiti invariati.',
      en: 'New topic of the day on the Senate’s examination of the budget law (floor debate from 28 December, confidence vote and final vote expected on the 29th), from ANSA and Adnkronos reports of 27 December. Polls and party cards unchanged.',
    },
    link: `${REPORTS}2026-12-28.md`,
  },
  {
    date: '2026-12-26', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sul decreto Milleproroghe approvato dal Consiglio dei ministri il 22 dicembre (carta d’identità cartacea, multe stradali, retribuzioni dei magistrati e altre proroghe), dalle fonti ANSA, AGI e Adnkronos del 22 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the “Milleproroghe” decree approved by the Council of Ministers on 22 December (paper identity card, traffic fines, magistrates’ pay and other extensions), from ANSA, AGI and Adnkronos reports of 22 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-26.md`,
  },
  {
    date: '2026-12-23', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione della legge di bilancio alla Camera in prima lettura (210 sì, 139 no) e sull’ordine del giorno di FdI accolto dal governo sulla norma relativa allo stipendio su conto non cointestato, dalle fonti ANSA e Adnkronos del 22 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the Chamber passing the budget law at first reading (210 in favour, 139 against) and on the FdI order of the day accepted by the government on the rule about paying wages into a non-joint account, from ANSA and Adnkronos reports of 22 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-23.md`,
  },
  {
    date: '2026-12-22', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione della fiducia alla Camera sulla legge di bilancio (216 sì, 134 no, 4 astenuti), con il voto finale in prima lettura atteso il 22 dicembre, e sulla revisione annunciata della norma sullo stipendio su conto monointestato, dalle fonti ANSA, AGI e Adnkronos del 21 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the Chamber passing the confidence vote on the budget law (216 in favour, 134 against, 4 abstentions), with the first-reading final vote expected on 22 December, and on the announced revision of the rule on paying wages into a single-holder account, from ANSA, AGI and Adnkronos reports of 21 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-22.md`,
  },
  {
    date: '2026-12-21', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla questione di fiducia posta dal governo alla Camera sulla legge di bilancio, dopo sette correzioni in commissione Bilancio, con voto finale atteso martedì 22 dicembre, dalle fonti ANSA, Adnkronos e AGI del 20 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the confidence vote called by the government in the Chamber on the budget law, after seven corrections in the Budget Committee, with the final vote expected on Tuesday 22 December, from ANSA, Adnkronos and AGI reports of 20 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-21.md`,
  },
  {
    date: '2026-12-20', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’arrivo della legge di bilancio nell’Aula della Camera dopo il via libera della commissione Bilancio, con Quota 64 e il voto finale atteso martedì 22 dicembre, dalle fonti ANSA, Adnkronos e AGI del 19 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the budget law reaching the Chamber floor after the Budget Committee’s approval, with Quota 64 and the final vote expected on Tuesday 22 December, from ANSA, Adnkronos and AGI reports of 19 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-20.md`,
  },
  {
    date: '2026-12-19', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione in commissione Bilancio della Camera del condono con silenzio-assenso per le domande pendenti del 1985, 1994 e 2003 e della nuova norma sull’idroelettrico, dalle fonti ANSA e Adnkronos del 18 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata ancora letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the Chamber Budget Committee’s approval of the building amnesty with tacit consent for pending 1985, 1994 and 2003 applications and of the new hydroelectric rule, from ANSA and Adnkronos reports of 18 December. Polls unchanged: the 17 December Supermedia still could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-19.md`,
  },
  {
    date: '2026-12-18', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla riformulazione della norma sulle concessioni idroelettriche e sulle altre modifiche alla legge di bilancio (Strade Sicure, fondo pensioni per militari, polizia e vigili del fuoco, exit tax), dalle fonti ANSA e AGI del 17 dicembre e Adnkronos del 18 dicembre. Sondaggi invariati: la Supermedia del 17 dicembre non è stata letta per intero, quindi resta quella del 10 dicembre.',
      en: 'New topic of the day on the revised rule on hydroelectric concessions and other budget-law changes (Strade Sicure, pension fund for the military, police and firefighters, exit tax), from ANSA and AGI reports of 17 December and Adnkronos of 18 December. Polls unchanged: the 17 December Supermedia could not be read in full, so the 10 December one stays.',
    },
    link: `${REPORTS}2026-12-18.md`,
  },
  {
    date: '2026-12-16', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sul pacchetto di sette emendamenti del governo alla legge di bilancio (banche, pensioni, sanità, scuola, Tfr), dalle fonti ANSA e AGI del 15 dicembre e Adnkronos del 16 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 10 dicembre.',
      en: 'New topic of the day on the government’s package of seven budget-law amendments (banks, pensions, health, schools, severance pay), from ANSA and AGI reports of 15 December and Adnkronos of 16 December. Polls unchanged: no Supermedia newer than 10 December.',
    },
    link: `${REPORTS}2026-12-16.md`,
  },
  {
    date: '2026-12-14', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’intesa nella maggioranza sul condono per le domande pendenti del 1985, 1994 e 2003 nella legge di bilancio, dalle fonti ANSA, AGI e Adnkronos del 13 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 10 dicembre.',
      en: 'New topic of the day on the majority agreement on the building amnesty for pending 1985, 1994 and 2003 applications in the budget law, from ANSA, AGI and Adnkronos reports of 13 December. Polls unchanged: no Supermedia newer than 10 December.',
    },
    link: `${REPORTS}2026-12-14.md`,
  },
  {
    date: '2026-12-12', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’emendamento dei relatori alla legge di bilancio che alza solo per il 2027 la soglia del superbollo da 185 a 200 kW e sul vertice di maggioranza a Palazzo Chigi, dalle fonti ANSA dell’11 dicembre e Adnkronos del 10 e 12 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 10 dicembre.',
      en: 'New topic of the day on the rapporteurs’ budget-law amendment raising the superbollo threshold from 185 to 200 kW for 2027 only, and on the majority meeting at Palazzo Chigi, from ANSA (11 December) and Adnkronos (10 and 12 December) reports. Polls unchanged: no Supermedia newer than 10 December.',
    },
    link: `${REPORTS}2026-12-12.md`,
  },
  {
    date: '2026-12-11', kind: 'aggiornamento',
    text: {
      it: 'Sondaggi aggiornati alla Supermedia YouTrend/Agi del 10 dicembre (sondaggi dal 26 novembre al 9 dicembre), come pubblicata da AGI. Nuovo tema del giorno sul secondo pacchetto di emendamenti del governo alla legge di bilancio e sullo stralcio della rateizzazione dei crediti Superbonus, dalle fonti ANSA del 10 dicembre e Adnkronos dell’11 dicembre.',
      en: 'Polls updated to the YouTrend/Agi Supermedia of 10 December (polls from 26 November to 9 December), as published by AGI. New topic of the day on the government’s second package of budget-law amendments and the removal of the Superbonus credit-spreading rule, from ANSA (10 December) and Adnkronos (11 December) reports.',
    },
    link: `${REPORTS}2026-12-11.md`,
  },
  {
    date: '2026-12-10', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla riunione a Palazzo Chigi del 9 dicembre sull’emendamento alla legge di bilancio sul condono edilizio e sulle reazioni delle opposizioni, dalle fonti ANSA, AGI e Adnkronos del 9 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 3 dicembre.',
      en: 'New topic of the day on the 9 December meeting at Palazzo Chigi on the budget-law amendment on the building amnesty and on the opposition’s reactions, from ANSA, AGI and Adnkronos reports of 9 December. Polls unchanged: no Supermedia newer than 3 December.',
    },
    link: `${REPORTS}2026-12-10.md`,
  },
  {
    date: '2026-12-07', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla bozza aggiornata dell’emendamento alla legge di bilancio sul condono edilizio, dalle fonti ANSA e AGI del 6 dicembre e Adnkronos del 3 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 3 dicembre.',
      en: 'New topic of the day on the updated draft amendment to the budget law on the building amnesty, from ANSA and AGI reports of 6 December and Adnkronos of 3 December. Polls unchanged: no Supermedia newer than 3 December.',
    },
    link: `${REPORTS}2026-12-07.md`,
  },
  {
    date: '2026-12-06', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla manifestazione a Roma per la sanità pubblica (5 dicembre) e sul lavoro del governo per aumentare il Fondo sanitario nazionale nella legge di bilancio, dalle fonti ANSA, AGI e Adnkronos del 5 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 3 dicembre.',
      en: 'New topic of the day on the demonstration in Rome for public healthcare (5 December) and the government’s work to increase the National Health Fund in the budget law, from ANSA, AGI and Adnkronos reports of 5 December. Polls unchanged: no Supermedia newer than 3 December.',
    },
    link: `${REPORTS}2026-12-06.md`,
  },
  {
    date: '2026-12-05', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’accordo dei ministri dell’Interno Ue sulla riserva di solidarietà 2027 del Patto su migrazione e asilo (3 dicembre), dalle fonti ANSA del 3 dicembre, AGI e Adnkronos del 4 dicembre. Sondaggi invariati: nessuna Supermedia più recente di quella del 3 dicembre.',
      en: 'New topic of the day on the EU interior ministers’ agreement on the 2027 solidarity pool under the Pact on Migration and Asylum (3 December), from ANSA reports of 3 December and AGI and Adnkronos of 4 December. Polls unchanged: no Supermedia newer than 3 December.',
    },
    link: `${REPORTS}2026-12-05.md`,
  },
  {
    date: '2026-12-04', kind: 'aggiornamento',
    text: {
      it: 'Sondaggi aggiornati alla Supermedia YouTrend/Agi del 3 dicembre (sondaggi dal 19 novembre al 2 dicembre), pubblicata da AGI il 3 dicembre: le variazioni sono rispetto alla Supermedia del 19 novembre già sul sito. Nuovo tema del giorno sul primo pacchetto di 20 emendamenti del governo alla legge di bilancio, dalle fonti ANSA, AGI e Adnkronos del 3 dicembre.',
      en: 'Polls updated to the YouTrend/Agi Supermedia of 3 December (polls from 19 November to 2 December), published by AGI on 3 December: changes are from the 19 November Supermedia already on the site. New topic of the day on the government’s first package of 20 amendments to the budget law, from ANSA, AGI and Adnkronos reports of 3 December.',
    },
    link: `${REPORTS}2026-12-04.md`,
  },
  {
    date: '2026-12-03', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione alla Camera, con modifiche, del decreto per i lavoratori dell’ex Ilva (2 dicembre), dalle fonti Camera dei deputati e ANSA del 2 dicembre, AGI del 3 dicembre e Adnkronos del 27 novembre. Sondaggi invariati: nessuna nuova Supermedia verificabile su due fonti approvate.',
      en: 'New topic of the day on the Chamber’s approval, with changes, of the decree for former Ilva workers (2 December), from Chamber of Deputies and ANSA reports of 2 December, AGI of 3 December and Adnkronos of 27 November. Polls unchanged: no new Supermedia verifiable on two approved sources.',
    },
    link: `${REPORTS}2026-12-03.md`,
  },
  {
    date: '2026-11-28', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’approvazione definitiva del decreto scuola alla Camera (26 novembre), dalle fonti Camera dei deputati, ANSA e Adnkronos del 26 novembre. Sondaggi invariati: la Supermedia del 26 novembre (AGI) resta non pubblicata in attesa di verifica.',
      en: 'New topic of the day on the Chamber’s final approval of the schools decree (26 November), from Chamber of Deputies, ANSA and Adnkronos reports of 26 November. Polls unchanged: the 26 November Supermedia (AGI) is still not published pending verification.',
    },
    link: `${REPORTS}2026-11-28.md`,
  },
  {
    date: '2026-11-27', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sugli emendamenti «segnalati» alla legge di bilancio 2027 e sulle proposte di condono edilizio, dalle fonti AGI e ANSA del 26 novembre e Adnkronos del 25 novembre. Sondaggi invariati: la Supermedia del 26 novembre (AGI) non è stata pubblicata in attesa di verifica.',
      en: 'New topic of the day on the flagged amendments to the 2027 budget law and the building-amnesty proposals, from AGI and ANSA reports of 26 November and Adnkronos of 25 November. Polls unchanged: the 26 November Supermedia (AGI) was not published pending verification.',
    },
    link: `${REPORTS}2026-11-27.md`,
  },
  {
    date: '2026-11-26', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sul vertice di maggioranza del 25 novembre sulla legge di bilancio 2027 (Superbonus, condono, calendario della commissione Bilancio), dalle fonti ANSA, AGI e Adnkronos del 25 novembre. Sondaggi invariati: nessuna nuova Supermedia dopo quella del 19 novembre.',
      en: 'New topic of the day on the 25 November majority summit on the 2027 budget law (Superbonus, building amnesty, Budget Committee timetable), from ANSA, AGI and Adnkronos reports of 25 November. Polls unchanged: no new Supermedia after the 19 November one.',
    },
    link: `${REPORTS}2026-11-26.md`,
  },
  {
    date: '2026-11-25', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’esame della legge di bilancio 2027 alla Camera (emendamenti inammissibili, calendario, condono), dalle fonti ANSA, AGI e Adnkronos del 23-25 novembre. Sondaggi invariati: nessuna nuova Supermedia dopo quella del 19 novembre.',
      en: 'New topic of the day on the Chamber’s examination of the 2027 budget law (inadmissible amendments, timetable, amnesty), from ANSA, AGI and Adnkronos reports of 23-25 November. Polls unchanged: no new Supermedia after the 19 November one.',
    },
    link: `${REPORTS}2026-11-25.md`,
  },
  {
    date: '2026-11-24', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sull’intervento del Presidente Mattarella sul fisco ai nuovi magistrati tributari, dalle fonti ANSA, AGI e Adnkronos del 23 novembre. Sondaggi invariati: nessuna nuova Supermedia dopo quella del 19 novembre.',
      en: 'New topic of the day on President Mattarella’s remarks on taxation to the new tax judges, from ANSA, AGI and Adnkronos reports of 23 November. Polls unchanged: no new Supermedia after the 19 November one.',
    },
    link: `${REPORTS}2026-11-24.md`,
  },
  {
    date: '2026-11-23', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla tassa sui grandi patrimoni e le posizioni dei partiti, dalle fonti ANSA, AGI e Adnkronos del 22 novembre. Sondaggi invariati: nessuna nuova Supermedia dopo quella del 19 novembre.',
      en: 'New topic of the day on the tax on large fortunes and where the parties stand, from ANSA, AGI and Adnkronos reports of 22 November. Polls unchanged: no new Supermedia after the 19 November one.',
    },
    link: `${REPORTS}2026-11-23.md`,
  },
  {
    date: '2026-11-22', kind: 'aggiornamento',
    text: {
      it: 'Nuovo tema del giorno sulla legge di bilancio 2027 (exit tax, pensioni, sanità), dalle fonti ANSA e AGI del 21 novembre e dal dossier della Camera. Sondaggi invariati: nessuna nuova Supermedia dopo quella del 19 novembre.',
      en: 'New topic of the day on the 2027 budget law (exit tax, pensions, health), from ANSA and AGI reports of 21 November and the Chamber dossier. Polls unchanged: no new Supermedia after the 19 November one.',
    },
    link: `${REPORTS}2026-11-22.md`,
  },
  {
    date: '2026-11-21', kind: 'verifica',
    text: {
      it: 'Ricontrollate tutte le 35 fonti delle schede dei partiti. Le affermazioni che nessuna fonte confermava sono state rimosse, altre corrette; ora ogni affermazione indica la sua fonte numerata.',
      en: 'All 35 sources of the party cards re-checked. Statements no source confirmed were removed and others corrected; every statement now shows its numbered source.',
    },
    link: `${REPORTS}2026-11-21-verifica-partiti.md`,
  },
  {
    date: '2026-11-21', kind: 'correzione',
    text: {
      it: 'Sondaggi: avevamo scritto che la Supermedia del 19 novembre non riportava dati di coalizione. Li riporta (campo largo 44,7%, centrodestra 42,5%): ora li mostriamo e le somme sono indicate come simulazioni.',
      en: 'Polls: we had written that the 19 November Supermedia gave no coalition figures. It does (campo largo 44.7%, centre-right 42.5%): we now show them, and sums are labelled as simulations.',
    },
    link: 'https://www.lettera43.it/sondaggi-politici-supermedia-19-novembre-campo-largo-avanti-due-punti-centrodestra/',
  },
];
