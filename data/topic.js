// data/topic.js — "Tema del giorno": one current topic per day for the COMMUNITY discussion.
// Add a new entry on top each day (newest first). The page shows the newest entry whose date is
// today or earlier, and always prints its date, so an old topic is never presented as today's.
// Rules for writing an entry (same as the rest of the site):
//   • describe the facts, do not take a side; attribute positions to who holds them
//   • every fact must come from the linked sources; write "secondo …" when only the press reports it
//   • the question must be open (no yes/no that favours one side)
// TUNE.community.topicFeed can point to a JSON array with the same shape to update without a rebuild.

export const TOPICS = [
  {
    id: '2027-01-01-messaggio-fine-anno-presidente',
    date: '2027-01-01',
    area: { it: 'Istituzioni', en: 'Institutions' },
    title: {
      it: 'Il messaggio di fine anno del Presidente della Repubblica: guerre, pace, giovani e Costituzione',
      en: 'The President of the Republic’s end-of-year message: wars, peace, young people and the Constitution',
    },
    summary: {
      it: 'Il 31 dicembre 2026 il Presidente della Repubblica Sergio Mattarella ha rivolto agli italiani il tradizionale messaggio di fine anno, il cui testo è pubblicato dal Quirinale. ANSA, AGI e Adnkronos ne hanno riportato i passaggi principali: la situazione internazionale e le guerre, la pace e la libertà, un appello ai giovani e un richiamo alla Costituzione.',
      en: 'On 31 December 2026 the President of the Republic, Sergio Mattarella, delivered the traditional end-of-year message to Italians; its text is published by the Quirinale. ANSA, AGI and Adnkronos reported its main passages: the international situation and wars, peace and freedom, an appeal to young people and a reference to the Constitution.',
    },
    points: [
      { it: 'Secondo il testo pubblicato dal Quirinale, Mattarella ha detto: “Attraversiamo un tempo di guerre, che si vanno accumulando l’una sull’altra” e “L’ordine internazionale rischia di andare in frantumi”, con un riferimento “alla politica delle cannoniere e a forme di nuovo colonialismo”.', en: 'According to the text published by the Quirinale, Mattarella said: “We are going through a time of wars, piling up one on top of another” and “The international order risks falling apart”, with a reference “to gunboat politics and forms of new colonialism” (quotes translated from Italian).' },
      { it: 'Sulla pace, secondo il testo del Quirinale: “La pace è il primo diritto dei popoli”; “Non va confusa con il vassallaggio”; “La libertà non si riceve in dono”.', en: 'On peace, according to the Quirinale text: “Peace is the first right of peoples”; “It must not be confused with vassalage”; “Freedom is not received as a gift” (quotes translated from Italian).' },
      { it: 'Rivolgendosi ai giovani, secondo il testo del Quirinale, Mattarella ha detto: “Il mondo ha bisogno delle vostre irripetibili personalità”.', en: 'Addressing young people, according to the Quirinale text, Mattarella said: “The world needs your unrepeatable personalities” (quote translated from Italian).' },
      { it: 'Secondo il testo del Quirinale, Mattarella ha richiamato la Costituzione: “Abbiamo una strada tracciata con puntualità dalla nostra Costituzione”, alla quale hanno lavorato i Padri Costituenti “giusto ottanta anni fa”.', en: 'According to the Quirinale text, Mattarella referred to the Constitution: “We have a path precisely laid out by our Constitution”, on which the Founding Fathers worked “exactly eighty years ago” (quotes translated from Italian).' },
      { it: 'Secondo ANSA, la presidente del Consiglio Giorgia Meloni ha telefonato al Presidente per esprimere “l’apprezzamento, personale e del Governo, per il messaggio di fine anno”, e il ministro degli Esteri Antonio Tajani (Forza Italia) ha dichiarato: “Condividiamo e accogliamo l’alto richiamo del Presidente Mattarella alla libertà e alla pace”. Sempre secondo ANSA, la segretaria del PD Elly Schlein ha detto che il Presidente “ci consegna il suo discorso di fine anno come bussola per l’anno che comincia” e il presidente del M5S Giuseppe Conte: “Accogliamo con grande fiducia il messaggio del Presidente della Repubblica”.', en: 'According to ANSA, Prime Minister Giorgia Meloni phoned the President to express “her personal appreciation and that of the Government for the end-of-year message”, and Foreign Minister Antonio Tajani (Forza Italia) said: “We share and welcome President Mattarella’s high call for freedom and peace”. Also according to ANSA, PD secretary Elly Schlein said the President “gives us his end-of-year speech as a compass for the year that is beginning”, and M5S president Giuseppe Conte said: “We welcome the message of the President of the Republic with great confidence” (quotes translated from Italian).' },
    ],
    question: {
      it: 'Secondo te, quali temi del messaggio di fine anno del Presidente della Repubblica riguardano più da vicino l’Italia nel 2027, e perché?',
      en: 'In your view, which themes of the President of the Republic’s end-of-year message concern Italy most closely in 2027, and why?',
    },
    links: [
      { label: { it: 'Quirinale: testo del messaggio di fine anno del Presidente Mattarella (31/12)', en: 'Quirinale: text of President Mattarella’s end-of-year message (31/12, in Italian)' }, host: 'www.quirinale.it', url: 'https://www.quirinale.it/it/discorso/messaggio-fine-anno-presidente-repubblica-sergio-mattarella-26' },
      { label: { it: 'ANSA: il messaggio di fine anno di Mattarella e le reazioni (31/12)', en: 'ANSA: Mattarella’s end-of-year message and the reactions (31/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/31/mattarella-non-dimentichiamo-chi-soffre-chi-e-solo-chi-non-puo_d851b6a1-4175-44dd-b6d4-e6a8e8ccd298.html' },
      { label: { it: 'AGI: i passaggi del messaggio di fine anno di Mattarella (31/12)', en: 'AGI: passages of Mattarella’s end-of-year message (31/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-12-31/mattarella-messaggio-fine-anno-40756859/' },
      { label: { it: 'Adnkronos: il discorso di fine anno di Mattarella (31/12)', en: 'Adnkronos: Mattarella’s end-of-year speech (31/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/sergio-mattarella-discorso-quirinale-oggi_6prcF20yosBttdGH5N5BQQ' },
    ],
    checked: '2027-01-01',
  },
  {
    id: '2026-12-30-manovra-approvata-senato',
    date: '2026-12-30',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Legge di bilancio: il Senato la approva in via definitiva, la manovra è legge',
      en: 'Budget law: the Senate gives final approval, the budget is now law',
    },
    summary: {
      it: 'Secondo ANSA, AGI e Adnkronos, il 29 dicembre il Senato ha approvato in via definitiva la legge di bilancio con 107 voti favorevoli, 60 contrari e nessun astenuto. Secondo ANSA e AGI, poco prima il governo aveva ottenuto la fiducia con 112 sì e 66 no. Secondo ANSA, il testo, in seconda lettura a Palazzo Madama, è ora legge.',
      en: 'According to ANSA, AGI and Adnkronos, on 29 December the Senate gave final approval to the budget law with 107 votes in favour, 60 against and no abstentions. According to ANSA and AGI, shortly before, the government had won the confidence vote with 112 yes and 66 no. According to ANSA, the text, at its second reading in the Senate, is now law.',
    },
    points: [
      { it: 'Secondo AGI, l’aliquota Irpef del 33% si applicherà ai redditi compresi tra 28mila e 55mila euro.', en: 'According to AGI, the 33% personal income tax (Irpef) rate will apply to incomes between 28,000 and 55,000 euros.' },
      { it: 'Secondo AGI, è previsto un pensionamento anticipato sperimentale (“Quota 64”) per chi abbia maturato entro il 31 dicembre 2026 almeno 64 anni di età e 39 anni di contributi per gli uomini o 38 per le donne.', en: 'According to AGI, an experimental early retirement scheme (“Quota 64”) is introduced for those who, by 31 December 2026, have reached at least 64 years of age and 39 years of contributions for men or 38 for women.' },
      { it: 'Secondo Adnkronos, la manovra prevede lo stop al pagamento del bollo per le auto fino a 80 kW.', en: 'According to Adnkronos, the budget law ends the vehicle tax (“bollo”) for cars up to 80 kW.' },
      { it: 'Secondo Adnkronos, la presidente del Consiglio Giorgia Meloni l’ha definita “una manovra seria e responsabile che affronta un contesto complesso”, aggiungendo: “Sappiamo che c’è ancora molto da fare”.', en: 'According to Adnkronos, Prime Minister Giorgia Meloni described it as “a serious and responsible budget that faces a complex context”, adding: “We know there is still much to do” (quotes translated from Italian).' },
      { it: 'Secondo ANSA, il capogruppo del PD Francesco Boccia ha dichiarato: “Alla prima manovra si poteva discutere dell’eredità ricevuta. Alla quinta si deve rispondere dell’eredità che si lascia”.', en: 'According to ANSA, PD group leader Francesco Boccia said: “At the first budget one could discuss the legacy received. At the fifth one must answer for the legacy one leaves” (quote translated from Italian).' },
    ],
    question: {
      it: 'Secondo te, quali misure della legge di bilancio avranno più effetto sulla vita quotidiana delle persone, e perché?',
      en: 'In your view, which measures of the budget law will have the greatest effect on people’s daily lives, and why?',
    },
    links: [
      { label: { it: 'ANSA: via libera definitivo del Senato alla manovra con 107 sì, è legge (29/12)', en: 'ANSA: final Senate approval of the budget law with 107 yes, it is law (29/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/topnews/2026/12/29/via-libera-definitivo-del-senato-alla-manovra-con-107-si-e-legge_5e8ce1b1-1164-4623-850f-76079a657959.html' },
      { label: { it: 'ANSA: la manovra è legge, le reazioni (29/12)', en: 'ANSA: the budget law is law, the reactions (29/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/29/la-manovra-e-legge.-le-opposizioni-per-fortuna-e-lultima_418c238c-3917-4226-b0f5-fa4326e0ffeb.html' },
      { label: { it: 'AGI: approvata la manovra, le principali misure (29/12)', en: 'AGI: budget law approved, the main measures (29/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-29/manovra-misure-40713518/' },
      { label: { it: 'Adnkronos: manovra, dal Senato via libera definitivo con 107 sì (29/12)', en: 'Adnkronos: budget law, final Senate approval with 107 yes (29/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-oggi-via-libera-definitivo_6ZhVliRH8Dgq8uH15I3qhq' },
    ],
    checked: '2026-12-30',
  },
  {
    id: '2026-12-29-manovra-fiducia-senato',
    date: '2026-12-29',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Legge di bilancio: il governo pone la fiducia al Senato, voto finale atteso il 29 dicembre',
      en: 'Budget law: the government calls a confidence vote in the Senate, final vote expected on 29 December',
    },
    summary: {
      it: 'Secondo ANSA, la sera del 28 dicembre il governo ha posto la questione di fiducia sulla manovra in Aula al Senato. Secondo ANSA e AGI, il testo, già approvato dalla Camera il 22 dicembre, è arrivato in Aula senza mandato al relatore; il voto di fiducia e il voto finale per il via libera definitivo alla legge di bilancio sono attesi il 29 dicembre.',
      en: 'According to ANSA, on the evening of 28 December the government called a confidence vote on the budget law on the Senate floor. According to ANSA and AGI, the text, already approved by the Chamber on 22 December, reached the floor without a mandate to the rapporteur; the confidence vote and the final vote for definitive approval of the budget law are expected on 29 December.',
    },
    points: [
      { it: 'Secondo ANSA e Adnkronos, il 29 dicembre dalle 11 sono previste le dichiarazioni di voto in diretta televisiva e, dalle 12.30 circa, la chiama per appello nominale dei senatori; a seguire il voto finale sul provvedimento.', en: 'According to ANSA and Adnkronos, on 29 December voting statements are scheduled live on television from 11 am and, from about 12:30, the roll call of senators; the final vote on the bill follows.' },
      { it: 'Secondo ANSA e AGI, le opposizioni hanno riproposto al Senato gli stessi 18 emendamenti unitari depositati alla Camera.', en: 'According to ANSA and AGI, the opposition parties re-tabled in the Senate the same 18 joint amendments they had filed in the Chamber.' },
      { it: 'Secondo AGI, da parte della maggioranza non c’è stata nessuna richiesta di modifiche al testo.', en: 'According to AGI, the majority made no request to change the text.' },
      { it: 'Secondo ANSA, si tratta dell’ultima legge di bilancio di questa legislatura.', en: 'According to ANSA, this is the last budget law of the current parliamentary term.' },
    ],
    question: {
      it: 'Secondo te, come dovrebbe essere spiegato ai cittadini il contenuto della legge di bilancio una volta approvata in via definitiva?',
      en: 'In your view, how should the content of the budget law be explained to citizens once it is definitively approved?',
    },
    links: [
      { label: { it: 'ANSA: il governo pone la fiducia in Aula al Senato sulla manovra (28/12)', en: 'ANSA: the government calls a confidence vote on the budget law in the Senate (28/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/topnews/2026/12/28/il-governo-pone-la-fiducia-in-aula-al-senato-sulla-manovra-domani-lok-finale_0c92149a-ea86-49b2-a76f-99fdaefda610.html' },
      { label: { it: 'ANSA: ultima battaglia in Aula sulla manovra (28/12)', en: 'ANSA: last battle on the floor over the budget law (28/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/28/ultima-battaglia-in-aula-sulla-manovra.-le-opposizioni-allattacco_51b4b396-9a09-46cf-86ae-0467a1fd9dee.html' },
      { label: { it: 'AGI: la legge di bilancio approda in Senato, fiducia il 29 (28/12)', en: 'AGI: the budget law reaches the Senate floor, confidence vote on the 29th (28/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-12-28/legge-bilancio-fiducia-marted--40678225/' },
      { label: { it: 'Adnkronos: il calendario dei lavori del Senato sulla manovra (24/12)', en: 'Adnkronos: the Senate schedule for the budget law (24/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-2027-senato-calendario-lavori_4368wbfbKDfndxVVUEqNMy' },
    ],
    checked: '2026-12-29',
  },
  {
    id: '2026-12-28-manovra-senato-seconda-lettura',
    date: '2026-12-28',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Legge di bilancio al Senato: esame in Aula e voto finale atteso il 29 dicembre',
      en: 'Budget law in the Senate: floor debate and final vote expected on 29 December',
    },
    summary: {
      it: 'Secondo ANSA e Adnkronos, dopo l’approvazione alla Camera la legge di bilancio è all’esame del Senato: il 27 dicembre la commissione Bilancio ha avviato la discussione generale e il testo è atteso in Aula il 28 dicembre alle 15. Secondo ANSA, il via libera deve arrivare entro il 31 dicembre per evitare l’esercizio provvisorio e non sono previste ulteriori modifiche al testo.',
      en: 'According to ANSA and Adnkronos, after its approval in the Chamber the budget law is being examined by the Senate: on 27 December the Budget committee began the general debate, and the text is expected on the Senate floor on 28 December at 3 pm. According to ANSA, approval must come by 31 December to avoid provisional budget management (“esercizio provvisorio”), and no further changes to the text are expected.',
    },
    points: [
      { it: 'Secondo Adnkronos, martedì 29 dicembre è prevista la fiducia sulla prima sezione, con la chiama dalle 12.30 circa, seguita dalla votazione finale sul disegno di legge di bilancio nel suo complesso.', en: 'According to Adnkronos, a confidence vote on the first section is scheduled for Tuesday 29 December, with the roll call from about 12:30, followed by the final vote on the budget bill as a whole.' },
      { it: 'Secondo Adnkronos, le opposizioni ripropongono al Senato gli stessi 18 emendamenti unitari depositati alla Camera.', en: 'According to Adnkronos, the opposition parties are re-tabling in the Senate the same 18 joint amendments they filed in the Chamber.' },
      { it: 'Secondo Adnkronos, per le opposizioni Francesco Boccia, presidente dei senatori del PD, parla di «un fallimento» e Raffaella Paita, presidente dei senatori di Italia Viva, afferma che «il bilancio è il nulla».', en: 'According to Adnkronos, for the opposition Francesco Boccia, leader of the PD senators, calls it “a failure”, and Raffaella Paita, leader of the Italia Viva senators, says “the budget is nothing”.' },
      { it: 'Secondo Adnkronos, per la maggioranza Filippo Melchiorre (FdI), vicepresidente della commissione Finanze, afferma che «la manovra nazionale non si limita alla riduzione dell’Irpef» e cita l’imposta del 5% sugli aumenti salariali e la soglia del regime forfettario portata a 100.000 euro.', en: 'According to Adnkronos, for the majority Filippo Melchiorre (FdI), deputy chair of the Finance committee, says “the national budget does not stop at cutting personal income tax (Irpef)” and cites the 5% tax on pay rises and the flat-rate scheme threshold raised to 100,000 euro.' },
    ],
    question: {
      it: 'Secondo te, quali aspetti della legge di bilancio sarebbe utile spiegare meglio ai cittadini prima del voto finale?',
      en: 'In your view, which aspects of the budget law would be worth explaining better to citizens before the final vote?',
    },
    links: [
      { label: { it: 'ANSA: la manovra blindata all’esame della commissione Bilancio del Senato (27/12)', en: 'ANSA: the locked budget law before the Senate Budget committee (27/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/economia/2026/12/27/la-manovra-blindata-allesame-della-commissione-bilancio-al-via-i-lavori_7329ab16-c8ca-4aec-a794-82a8f2dfed7b.html' },
      { label: { it: 'Adnkronos: la manovra arriva in Senato per l’ok finale (27/12)', en: 'Adnkronos: the budget law reaches the Senate for final approval (27/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-arriva-in-senato-per-ok-finale_6DUd1jEzPpYGm18iQsPAhL' },
    ],
    checked: '2026-12-28',
  },
  {
    id: '2026-12-26-decreto-milleproroghe-cdm',
    date: '2026-12-26',
    area: { it: 'Decreti del governo', en: 'Government decrees' },
    title: {
      it: 'Milleproroghe: il Consiglio dei ministri approva il decreto-legge sui termini normativi',
      en: '“Milleproroghe”: the Council of Ministers approves the decree-law on statutory deadlines',
    },
    summary: {
      it: 'Secondo ANSA, AGI e Adnkronos, il 22 dicembre il Consiglio dei ministri ha approvato il cosiddetto decreto Milleproroghe; secondo ANSA, nella stessa riunione è stata approvata anche la Nota di variazione al bilancio. Secondo Adnkronos, che cita la nota di Palazzo Chigi, il decreto-legge, approvato su proposta della presidente del Consiglio Giorgia Meloni, «introduce disposizioni urgenti in materia di termini normativi».',
      en: 'According to ANSA, AGI and Adnkronos, on 22 December the Council of Ministers approved the so-called “Milleproroghe” decree; according to ANSA, the Budget variation note was also approved at the same meeting. According to Adnkronos, which quotes the Palazzo Chigi note, the decree-law, approved on the proposal of Prime Minister Giorgia Meloni, “introduces urgent provisions on statutory deadlines”.',
    },
    points: [
      { it: 'Secondo Adnkronos e AGI, la validità della carta d’identità in formato cartaceo è prorogata al 31 dicembre 2027.', en: 'According to Adnkronos and AGI, the validity of the paper identity card is extended to 31 December 2027.' },
      { it: 'Secondo Adnkronos e AGI, anche per il 2027 non si applica l’aggiornamento biennale degli importi delle multe del codice della strada.', en: 'According to Adnkronos and AGI, the two-yearly update of highway code fine amounts will not apply in 2027 either.' },
      { it: 'Secondo Adnkronos, in esecuzione di pronunce del Consiglio di Stato e del TAR del Lazio sono adeguate le retribuzioni dei magistrati, con il pagamento delle somme dovute entro il 31 dicembre 2027; secondo AGI, che si basa sull’ultima bozza disponibile, la copertura è stimata in 727 milioni di euro per il 2027.', en: 'According to Adnkronos, in execution of rulings by the Council of State and the Lazio Regional Administrative Court, magistrates’ pay is adjusted, with the sums due paid by 31 December 2027; according to AGI, which relies on the latest available draft, the cost is estimated at 727 million euro for 2027.' },
      { it: 'Secondo Adnkronos, la responsabilità penale degli esercenti le professioni sanitarie resta limitata ai casi di colpa grave nelle situazioni di grave carenza di personale, e l’assistenza sanitaria agli sfollati dall’Ucraina è assicurata fino al 31 dicembre 2027.', en: 'According to Adnkronos, the criminal liability of health professionals remains limited to cases of gross negligence in situations of severe staff shortage, and healthcare for people displaced from Ukraine is guaranteed until 31 December 2027.' },
      { it: 'Secondo Adnkronos, le risorse della carta del docente aumentano di 55 milioni di euro per il 2027 e il termine entro cui gli elettori residenti all’estero possono optare per il voto in Italia è prorogato al decimo giorno successivo all’indizione delle votazioni.', en: 'According to Adnkronos, funding for the teacher card rises by 55 million euro for 2027, and the deadline for voters living abroad to opt to vote in Italy is extended to the tenth day after the election is called.' },
    ],
    question: {
      it: 'Secondo te, quali proroghe contenute nel decreto Milleproroghe meritano più attenzione durante l’esame in Parlamento?',
      en: 'In your view, which extensions in the “Milleproroghe” decree deserve the most attention during its examination in Parliament?',
    },
    links: [
      { label: { it: 'ANSA: via libera del Consiglio dei ministri al decreto Milleproroghe (22/12)', en: 'ANSA: the Council of Ministers approves the “Milleproroghe” decree (22/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/22/via-libera-del-consiglio-dei-ministri-al-decreto-milleproroghe_81a03c3a-43ef-478c-a666-ec96da27850d.html' },
      { label: { it: 'AGI: Milleproroghe, stop aumenti delle multe e arretrati ai magistrati (22/12)', en: 'AGI: “Milleproroghe”, fine increases halted and magistrates’ arrears (22/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-22/milleproroghe-multe-medici-magistrati-40572348/' },
      { label: { it: 'Adnkronos: decreto Milleproroghe, ok del Cdm, le misure (22/12)', en: 'Adnkronos: “Milleproroghe” decree approved by the Council of Ministers, the measures (22/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/dl-milleproroghe-misure_7f007G1XHdZ9Zx9U4kMEYG' },
    ],
    checked: '2026-12-26',
  },
  {
    id: '2026-12-23-manovra-approvata-camera-prima-lettura',
    date: '2026-12-23',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: la Camera approva la legge di bilancio in prima lettura con 210 sì e 139 no; il testo passa al Senato',
      en: 'Budget: the Chamber passes the budget law at first reading with 210 in favour and 139 against; the text goes to the Senate',
    },
    summary: {
      it: 'Secondo ANSA e Adnkronos, il 22 dicembre la Camera ha approvato la legge di bilancio con 210 voti favorevoli e 139 contrari; secondo le due agenzie il testo passa ora all’esame del Senato, secondo Adnkronos per la seconda lettura. Secondo ANSA, prima del voto finale il governo ha dato parere favorevole, con riformulazione, a un ordine del giorno di FdI sulla norma che obbliga ad accreditare lo stipendio su conti correnti singoli e non cointestati.',
      en: 'According to ANSA and Adnkronos, on 22 December the Chamber passed the budget law with 210 votes in favour and 139 against; according to both agencies the text now goes to the Senate, according to Adnkronos for its second reading. According to ANSA, before the final vote the government gave a favourable opinion, with rewording, to an FdI order of the day on the rule requiring wages to be paid into single, non-joint current accounts.',
    },
    points: [
      { it: 'Secondo ANSA, l’ordine del giorno presentato da Grazia Di Maggio, accolto dal governo con riformulazione, chiede di esaminare subito gli effetti concreti della norma e di valutare un’interpretazione che consenta, ferme restando le finalità di contrasto alla violenza economica, l’accredito dello stipendio su un conto congiunto per la gestione del bilancio familiare e il risparmio per i figli.', en: 'According to ANSA, the order of the day tabled by Grazia Di Maggio, accepted by the government with rewording, asks it to examine the rule’s practical effects now and to consider an interpretation that would allow, while keeping the aim of countering economic violence, wages to be paid into a joint account for managing the household budget and saving for children.' },
      { it: 'Secondo Adnkronos, il viceministro dell’Economia Maurizio Leo afferma: «Abbiamo risolto un sacco di problemi, siamo venuti incontro al ceto medio».', en: 'According to Adnkronos, Deputy Economy Minister Maurizio Leo says: “We solved a lot of problems, we met the needs of the middle class”.' },
      { it: 'Secondo ANSA, durante l’esame degli ordini del giorno Maria Cecilia Guerra (PD) ha detto: «Questa è una operazione che in passato si chiamava in maniera trasparente “legge mancia”»; Marco Grimaldi (AVS) ha detto: «Dite che non ci sono soldi per sanità, salari e scuola».', en: 'According to ANSA, during the examination of the orders of the day Maria Cecilia Guerra (PD) said: “This is an operation that in the past was openly called a ‘handout law’”; Marco Grimaldi (AVS) said: “You say there is no money for health, wages and schools”.' },
    ],
    question: {
      it: 'Secondo te, che cosa dovrebbe esaminare con più attenzione il Senato nella seconda lettura della legge di bilancio?',
      en: 'In your view, what should the Senate examine most carefully in the second reading of the budget law?',
    },
    links: [
      { label: { it: 'ANSA: la Camera approva la manovra con 210 sì, il testo passa al Senato (22/12)', en: 'ANSA: the Chamber passes the budget with 210 in favour, the text goes to the Senate (22/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/topnews/2026/12/22/la-camera-approva-la-manovra-con-210-si-il-testo-passa-al-senato_ead39e19-ac11-431c-94bf-13899e5fce50.html' },
      { label: { it: 'ANSA: manovra, ok all’ordine del giorno di FdI per modificare la norma su conti correnti cointestati (22/12)', en: 'ANSA: budget, FdI order of the day to change the rule on joint current accounts approved (22/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/22/manovra-ok-allordine-del-giorno-di-fdi-per-modificare-la-norma-su-conti-correnti_9a425946-2477-443a-9d44-2f16347a45b5.html' },
      { label: { it: 'Adnkronos: manovra, via libera della Camera con 210 sì; ora la palla passa al Senato (22/12)', en: 'Adnkronos: budget, the Chamber approves with 210 in favour; now it is the Senate’s turn (22/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-2027-voto-finale-camera_2OpjQv24ZLHMCDrDQSWzK5' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-23',
  },
  {
    id: '2026-12-22-manovra-fiducia-approvata-conto-stipendio',
    date: '2026-12-22',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: la Camera vota la fiducia con 216 sì; oggi il voto finale in prima lettura. Il ministero del Lavoro annuncia la revisione della norma sullo stipendio su conto monointestato',
      en: 'Budget: the Chamber passes the confidence vote with 216 in favour; the first-reading final vote is today. The Labour Ministry says the rule on paying wages into a single-holder account will be revised',
    },
    summary: {
      it: 'Secondo ANSA, AGI e Adnkronos, il 21 dicembre la Camera ha approvato la questione di fiducia posta dal governo sulla legge di bilancio con 216 voti favorevoli, 134 contrari e 4 astenuti. Secondo AGI e Adnkronos, la seduta riprende il 22 dicembre alle 9 con le votazioni sugli ordini del giorno e il voto finale sulla manovra in prima lettura è previsto in serata; secondo AGI, poi il testo passa al Senato per la seconda lettura.',
      en: 'According to ANSA, AGI and Adnkronos, on 21 December the Chamber passed the confidence vote called by the government on the budget law, with 216 votes in favour, 134 against and 4 abstentions. According to AGI and Adnkronos, the sitting resumes on 22 December at 9 am with votes on the orders of the day, and the first-reading final vote on the budget is expected in the evening; according to AGI, the text then goes to the Senate for its second reading.',
    },
    points: [
      { it: 'Secondo Adnkronos, tra le modifiche approvate c’è l’obbligo di accreditare lo stipendio su un conto intestato solo al lavoratore, escludendo i conti cointestati, con sanzioni per il datore di lavoro da 1.000 a 5.000 euro; secondo Adnkronos la norma è collegata all’emendamento riformulato di Azione, a firma di Elena Bonetti, sull’indipendenza economica delle donne.', en: 'According to Adnkronos, the approved changes include an obligation to pay wages into an account held only by the worker, excluding joint accounts, with fines for the employer of 1,000 to 5,000 euros; according to Adnkronos the rule is linked to Azione’s reworded amendment, signed by Elena Bonetti, on women’s economic independence.' },
      { it: 'Secondo Adnkronos, fonti del ministero del Lavoro fanno sapere che la norma «verrà rivista nel primo provvedimento utile e comunque prima che dispieghi piena efficacia»; secondo ANSA, il ministero del Lavoro intende riscriverla «nel primo provvedimento utile».', en: 'According to Adnkronos, Labour Ministry sources say the rule “will be revised in the first available measure and in any case before it takes full effect”; according to ANSA, the Labour Ministry intends to rewrite it “in the first available measure”.' },
      { it: 'Secondo ANSA, Stefano Benigni (FI) afferma che imporre per legge l’accredito su un conto monointestato «significa introdurre una misura statalista»; secondo ANSA, Elena Bonetti (Azione) sostiene che il governo avrà sei mesi per garantire la gratuità del conto, già prevista nel testo originario.', en: 'According to ANSA, Stefano Benigni (FI) says that requiring by law that wages be paid into a single-holder account “means introducing a statist measure”; according to ANSA, Elena Bonetti (Azione) argues that the government will have six months to guarantee the account is free of charge, as already provided in the original text.' },
    ],
    question: {
      it: 'Secondo te, quali strumenti possono sostenere l’autonomia economica delle persone senza limitare le scelte delle famiglie su come gestire i propri soldi?',
      en: 'In your view, which tools can support people’s economic independence without limiting families’ choices on how to manage their money?',
    },
    links: [
      { label: { it: 'ANSA: la manovra incassa la fiducia, dietrofront sui conti cointestati per le donne (21/12)', en: 'ANSA: the budget wins the confidence vote, U-turn on joint accounts for women (21/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/21/la-manovra-incassa-la-fiducia-dietrofront-sui-conti-cointestati-per-le-donne_501f9958-d2f2-4d5d-8060-48243afb86d5.html' },
      { label: { it: 'AGI: manovra, la Camera approva la fiducia con 216 sì (21/12)', en: 'AGI: budget, the Chamber passes the confidence vote with 216 in favour (21/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-21/manovra-camera-fiducia-senato-40545247/' },
      { label: { it: 'Adnkronos: manovra 2027, via libera della Camera alla fiducia; stop stipendio in conto cointestato, misura sarà rivista (21/12)', en: 'Adnkronos: 2027 budget, Chamber approves confidence; wages-into-joint-account ban to be revised (21/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-2027-stop-stipendio-in-conto-cointestato-come-funziona_6bpUx8Hbk4DcSrenZ9pA6C' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-22',
  },
  {
    id: '2026-12-21-manovra-fiducia-camera',
    date: '2026-12-21',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: il governo pone la questione di fiducia alla Camera dopo sette correzioni in commissione Bilancio; voto finale atteso martedì',
      en: 'Budget: the government calls a confidence vote in the Chamber after seven corrections in the Budget Committee; final vote expected on Tuesday',
    },
    summary: {
      it: 'Secondo ANSA, Adnkronos e AGI, il 20 dicembre il governo ha posto la questione di fiducia sulla legge di bilancio nell’Aula della Camera; secondo ANSA e AGI l’ha posta il ministro per i Rapporti con il Parlamento Luca Ciriani, e secondo Adnkronos e AGI riguarda l’articolo 1. Secondo AGI, prima della fiducia il testo è tornato in commissione Bilancio per sette correzioni, tra problemi di copertura finanziaria ed errori di stesura. Secondo le tre agenzie, la votazione per appello nominale sulla fiducia è prevista lunedì 21 dicembre in serata e il voto finale martedì 22 dicembre; secondo ANSA e Adnkronos, poi il testo passa al Senato.',
      en: 'According to ANSA, Adnkronos and AGI, on 20 December the government called a confidence vote on the budget law on the Chamber floor; according to ANSA and AGI it was called by the Minister for Relations with Parliament, Luca Ciriani, and according to Adnkronos and AGI it concerns article 1. According to AGI, before the confidence vote the text went back to the Budget Committee for seven corrections, involving funding-coverage problems and drafting errors. According to the three agencies, the roll-call vote on confidence is expected on the evening of Monday 21 December and the final vote on Tuesday 22 December; according to ANSA and Adnkronos, the text then goes to the Senate.',
    },
    points: [
      { it: 'Secondo Adnkronos e AGI, il sottosegretario all’Economia Federico Freni ha illustrato in Aula le correzioni; tra queste, secondo Adnkronos e AGI, la norma sulle indennità di sindaci e vicesindaci delle Province autonome di Trento e Bolzano, risultata parzialmente scoperta, viene stralciata e, secondo Adnkronos, il governo «si impegna a finanziarla in un prossimo provvedimento».', en: 'According to Adnkronos and AGI, Undersecretary for the Economy Federico Freni explained the corrections on the floor; among them, according to Adnkronos and AGI, the provision on the allowances of mayors and deputy mayors in the autonomous provinces of Trento and Bolzano, found to be partly without funding, is removed and, according to Adnkronos, the government “commits to funding it in a future measure”.' },
      { it: 'Secondo AGI, Maria Cecilia Guerra (PD) ha contestato che l’emendamento sulla rottamazione sia arrivato «alle 6.20 di sabato mattina» e sia stato visto «trenta secondi prima di votarlo»; Daniela Torto (M5S) ha parlato di «incapacità di questo governo di fare due o tre cose insieme».', en: 'According to AGI, Maria Cecilia Guerra (PD) objected that the amendment on the tax-debt settlement arrived “at 6.20 on Saturday morning” and was seen “thirty seconds before voting on it”; Daniela Torto (M5S) spoke of “this government’s inability to do two or three things at once”.' },
      { it: 'Secondo AGI, sul condono il relatore Angelo Rossi (FdI) afferma che «non ci sono nuovi condoni» e che il silenzio-assenso sulle domande pendenti è «una grande operazione di semplificazione amministrativa»; la riapertura dei termini del 2003 per la Campania è rimasta fuori dalla manovra.', en: 'According to AGI, on the building amnesty the rapporteur Angelo Rossi (FdI) says that “there are no new amnesties” and that tacit consent for pending applications is “a major administrative simplification”; reopening the 2003 deadline for Campania was left out of the budget.' },
      { it: 'Secondo Adnkronos, dopo il voto della Camera il via libera definitivo del Senato è previsto per il 30 dicembre.', en: 'According to Adnkronos, after the Chamber vote the Senate’s final approval is expected on 30 December.' },
    ],
    question: {
      it: 'Secondo te, come si dovrebbe bilanciare la rapidità nell’approvare la legge di bilancio con il tempo per esaminarne le modifiche?',
      en: 'In your view, how should speed in passing the budget law be balanced with time to examine its changes?',
    },
    links: [
      { label: { it: 'ANSA: il governo pone la fiducia in Aula alla Camera sulla manovra, martedì il voto finale (20/12)', en: 'ANSA: the government calls a confidence vote on the budget in the Chamber, final vote on Tuesday (20/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/flash/2026/12/20/il-governo-pone-la-fiducia-in-aula-alla-camera-sulla-manovra-martedi-il-voto_981cf582-23f6-46f8-a0b3-5b30d52d46c1.html' },
      { label: { it: 'Adnkronos: manovra, il governo pone la fiducia, martedì il voto (20/12)', en: 'Adnkronos: budget, the government calls a confidence vote, vote on Tuesday (20/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-governo-fiducia-camera-misure_1gIlbmROC2DoFIpae5rkVN' },
      { label: { it: 'AGI: manovra, il governo pone la fiducia e si riapre il caso condono (20/12)', en: 'AGI: budget, the government calls a confidence vote and the amnesty issue reopens (20/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-12-20/manovra-governo-fiducia-condono-40523712/' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-21',
  },
  {
    id: '2026-12-20-manovra-aula-quota-64',
    date: '2026-12-20',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: dopo il via libera della commissione Bilancio il testo arriva nell’Aula della Camera, con Quota 64 e il voto finale atteso martedì',
      en: 'Budget: after the Budget Committee’s approval the text reaches the Chamber floor, with “Quota 64” and the final vote expected on Tuesday',
    },
    summary: {
      it: 'Secondo ANSA e Adnkronos, il 19 dicembre, dopo una seduta notturna di votazioni (circa 17 ore secondo Adnkronos), la commissione Bilancio della Camera ha dato il mandato ai relatori Angelo Rossi (FdI), Alberto Gusmeroli (Lega), Mauro D’Attis (FI) e Francesco Saverio Romano (Nm) a riferire in Aula sulla legge di bilancio. Secondo ANSA, il testo approda nell’Aula della Camera domenica 20 dicembre alle 16; secondo Adnkronos, la conclusione del voto è prevista per martedì 22 dicembre in serata. Tra le modifiche approvate in commissione, secondo Adnkronos e AGI, c’è l’emendamento del governo su «Quota 64» per l’uscita anticipata dal lavoro.',
      en: 'According to ANSA and Adnkronos, on 19 December, after an overnight voting session (about 17 hours according to Adnkronos), the Chamber’s Budget Committee gave the rapporteurs Angelo Rossi (FdI), Alberto Gusmeroli (Lega), Mauro D’Attis (FI) and Francesco Saverio Romano (Nm) the mandate to report the budget law to the floor. According to ANSA, the text reaches the Chamber floor on Sunday 20 December at 4 pm; according to Adnkronos, the vote is expected to end on Tuesday 22 December in the evening. Among the changes approved in committee, according to Adnkronos and AGI, is the government amendment on “Quota 64” for early retirement.',
    },
    points: [
      { it: 'Secondo Adnkronos e AGI, Quota 64 consente l’uscita a chi entro il 31 dicembre 2026 ha almeno 64 anni di età e 39 anni di contributi (38 per le donne), con il calcolo interamente contributivo; secondo Adnkronos, la richiesta si può presentare da aprile 2027, con decorrenza della pensione non prima del 1° maggio 2027, e la platea stimata è di circa 40.000 persone.', en: 'According to Adnkronos and AGI, Quota 64 allows retirement for people who by 31 December 2026 are at least 64 years old and have 39 years of contributions (38 for women), with the pension calculated entirely on the contribution-based method; according to Adnkronos, applications can be filed from April 2027, with the pension starting no earlier than 1 May 2027, and about 40,000 people are expected to be eligible.' },
      { it: 'Secondo AGI, un emendamento del governo attenua il taglio della rivalutazione delle pensioni: piena fino a quattro volte il minimo, al 90% tra quattro e cinque volte (prima 85%) e al 60% tra cinque e sei volte (prima 53%).', en: 'According to AGI, a government amendment softens the cut to pension indexation: full up to four times the minimum pension, 90% between four and five times (previously 85%) and 60% between five and six times (previously 53%).' },
      { it: 'Secondo AGI, il ministro dell’Economia Giancarlo Giorgetti ripete che «la coperta è corta», mentre le opposizioni parlano di «manovra elettorale» che «non affronta i nodi strutturali».', en: 'According to AGI, Economy Minister Giancarlo Giorgetti repeats that “the blanket is short” (resources are limited), while the opposition parties call it an “electoral budget” that “does not tackle the structural problems”.' },
      { it: 'Secondo Adnkronos, la commissione ha approvato anche la stabilizzazione dei ricercatori precari e un fondo di 10 milioni l’anno dal 2027 per i grandi ustionati.', en: 'According to Adnkronos, the committee also approved the stabilisation of fixed-term researchers and a fund of 10 million a year from 2027 for people with severe burns.' },
    ],
    question: {
      it: 'Secondo te, quali criteri dovrebbero guidare le regole per l’uscita anticipata dal lavoro?',
      en: 'In your view, what criteria should guide the rules for early retirement?',
    },
    links: [
      { label: { it: 'ANSA: ok della commissione Bilancio alla manovra, domani in Aula (19/12)', en: 'ANSA: Budget Committee approves the budget, on the floor tomorrow (19/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/flash/2026/12/19/-ok-della-commissione-bilancio-alla-manovra-domani-in-aula-_32c52376-24a7-4d5f-b692-2bc6eb76ab64.html' },
      { label: { it: 'Adnkronos: seduta fiume alla Camera, via libera a Quota 64 da maggio e condono con silenzio-assenso (19/12)', en: 'Adnkronos: marathon session at the Chamber, Quota 64 from May and tacit-consent amnesty approved (19/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-camera-quota-64-misure-oggi_iN3LZZtMxtp1w0U0Xi25m' },
      { label: { it: 'AGI: manovra, passa il condono con il silenzio-assenso, ok quota 64 (19/12)', en: 'AGI: budget, tacit-consent amnesty passes, Quota 64 approved (19/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-19/manovra-pensione-condono-misure-40506903/' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-20',
  },
  {
    id: '2026-12-19-manovra-condono-silenzio-assenso',
    date: '2026-12-19',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: la commissione Bilancio approva il condono con silenzio-assenso per le domande pendenti del 1985, 1994 e 2003 e la nuova norma sull’idroelettrico',
      en: 'Budget: the Budget Committee approves the building amnesty with tacit consent for pending 1985, 1994 and 2003 applications, and the new hydroelectric rule',
    },
    summary: {
      it: 'Secondo ANSA e Adnkronos, il 18 dicembre la commissione Bilancio della Camera ha approvato l’emendamento dei relatori alla legge di bilancio sulle domande di condono edilizio ancora pendenti del 1985, 1994 e 2003, con il meccanismo del silenzio-assenso. Secondo Adnkronos, si tratta di una procedura straordinaria e facoltativa: le dichiarazioni di «perdurante interesse» si possono presentare fino al 31 dicembre 2027 e il Comune risponde entro 12 mesi, o entro 24 mesi nei casi più complessi. Secondo entrambe le agenzie, è stato invece ritirato l’emendamento di Fratelli d’Italia (prima firmataria Imma Vietri) che avrebbe riaperto il condono del 2003. La commissione ha approvato anche la riscrittura della norma sulle concessioni idroelettriche. Secondo ANSA, il testo arriva nell’Aula della Camera domenica, con la fiducia lunedì.',
      en: 'According to ANSA and Adnkronos, on 18 December the Chamber’s Budget Committee approved the rapporteurs’ budget-law amendment on still-pending building-amnesty (“condono”) applications from 1985, 1994 and 2003, using a tacit-consent (“silenzio-assenso”) mechanism. According to Adnkronos, it is an extraordinary and optional procedure: statements of “continuing interest” can be filed until 31 December 2027, and the municipality replies within 12 months, or within 24 months in more complex cases. According to both agencies, the Fratelli d’Italia amendment (first signatory Imma Vietri) that would have reopened the 2003 amnesty was instead withdrawn. The committee also approved the rewritten rule on hydroelectric concessions. According to ANSA, the text reaches the Chamber floor on Sunday, with a confidence vote on Monday.',
    },
    points: [
      { it: 'Secondo Adnkronos, se l’ente non risponde vale il silenzio-assenso, tranne nei casi di vincoli di inedificabilità assoluta (comprese le aree a rischio idrogeologico) o di condanna definitiva per associazione mafiosa.', en: 'According to Adnkronos, if the authority does not reply, tacit consent applies, except where there are absolute building bans (including hydrogeological-risk areas) or a final conviction for mafia association.' },
      { it: 'Secondo Adnkronos, nelle zone sismiche sono previsti controlli rafforzati, con un attestato di conformità statica e sismica o un progetto di messa in sicurezza firmato da un tecnico, e l’assicurazione obbligatoria contro le catastrofi per gli edifici nelle zone 1 e 2.', en: 'According to Adnkronos, stricter checks apply in seismic zones, with a certificate of structural and seismic compliance or a safety project signed by a technician, and compulsory catastrophe insurance for buildings in zones 1 and 2.' },
      { it: 'Secondo Adnkronos, per le concessioni idroelettriche in corso la quota di energia da contrattualizzare scende al 15-25% per non più di sette anni, mentre resta al 50-80% per quelle scadute fino alla riassegnazione; i fondi sono 200 milioni per il 2028 e 300 milioni per ciascuno degli anni 2029 e 2030 (ANSA indica 800 milioni nel triennio 2028-2030).', en: 'According to Adnkronos, for existing hydroelectric concessions the share of energy to be contracted falls to 15-25% for no more than seven years, while it stays at 50-80% for expired ones until they are reassigned; funding is 200 million for 2028 and 300 million for each of 2029 and 2030 (ANSA gives 800 million over 2028-2030).' },
      { it: 'Secondo ANSA, il Pd e il M5S hanno contestato in commissione la proposta di riaprire il condono del 2003, e il M5S ha minacciato l’ostruzionismo; secondo Adnkronos, il ritiro dell’emendamento è stato deciso dalla maggioranza, come riferito da fonti parlamentari.', en: 'According to ANSA, the PD and the Five Star Movement objected in committee to the proposal to reopen the 2003 amnesty, and the Five Star Movement threatened obstruction; according to Adnkronos, the withdrawal of the amendment was decided by the majority, as reported by parliamentary sources.' },
    ],
    question: {
      it: 'Secondo te, come andrebbero trattate le domande di condono edilizio presentate anni fa e ancora senza risposta?',
      en: 'In your view, how should building-amnesty applications filed years ago and still unanswered be handled?',
    },
    links: [
      { label: { it: 'ANSA: via libera al silenzio-assenso, ma fallisce l’ultimo blitz sul condono (18-19/12)', en: 'ANSA: tacit consent approved, but last-minute push on the amnesty fails (18-19/12, in Italian)' }, host: 'ansa.it', url: 'https://ansa.it/sito/notizie/politica/2026/12/18/manovra-ok-della-commissione-allemendamento-sul-condono-ce-il-silenzio-assenso_0dd98c5d-e9e9-4b8c-ba69-a8831ec6bb98.html' },
      { label: { it: 'Adnkronos: via libera al condono con il silenzio assenso, ok all’emendamento sull’idroelettrico (18/12)', en: 'Adnkronos: amnesty with tacit consent approved, hydroelectric amendment passed (18/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-condono-ultime-notizie_61YdCksI9moK9gBG7HpzRa' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-19',
  },
  {
    id: '2026-12-18-manovra-idroelettrico-strade-sicure',
    date: '2026-12-18',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: depositata la riformulazione sulle concessioni idroelettriche; più militari per Strade Sicure e nuovo fondo per le pensioni di militari, polizia e vigili del fuoco',
      en: 'Budget: revised rule on hydroelectric concessions tabled; more troops for “Strade Sicure” and a new pension fund for the military, police and firefighters',
    },
    summary: {
      it: 'Secondo ANSA (17 dicembre) e Adnkronos (18 dicembre), i relatori hanno depositato in commissione Bilancio della Camera la riformulazione della norma della legge di bilancio sulle concessioni idroelettriche: per le concessioni in corso la quota di energia da contrattualizzare con il GSE scende dal 50-80% al 15-25%, con contratti di durata non superiore a sette anni. Secondo ANSA e AGI, la durata era inizialmente di 20 anni; secondo ANSA restano gli 800 milioni nel triennio 2028-2030 per gli impianti, e parte delle risorse va a Regioni e Province autonome. Secondo AGI, la maggioranza punta a chiudere in commissione entro sabato per portare il testo nell’Aula di Montecitorio domenica pomeriggio; secondo Adnkronos, con l’obiettivo di approvarlo martedì.',
      en: 'According to ANSA (17 December) and Adnkronos (18 December), the rapporteurs have tabled in the Chamber’s Budget Committee a revised version of the budget-law rule on hydroelectric concessions: for existing concessions, the share of energy to be contracted with the GSE (the state energy services company) falls from 50-80% to 15-25%, with contracts lasting no more than seven years. According to ANSA and AGI, the term was originally 20 years; according to ANSA, the 800 million for the plants over 2028-2030 remains, and part of the resources goes to the Regions and Autonomous Provinces. According to AGI, the majority aims to finish in committee by Saturday so that the text reaches the Montecitorio floor on Sunday afternoon; according to Adnkronos, with the aim of approving it on Tuesday.',
    },
    points: [
      { it: 'Secondo AGI e Adnkronos, il contingente dell’operazione Strade Sicure aumenta di 2.700 unità e arriva a 10.000; secondo AGI, l’aumento è finanziato togliendo 152 milioni dai fondi per le missioni internazionali.', en: 'According to AGI and Adnkronos, the “Strade Sicure” (Safe Streets) military contingent grows by 2,700 and reaches 10,000; according to AGI, the increase is funded by taking 152 million from the funds for international missions.' },
      { it: 'Secondo AGI, nasce un fondo per le pensioni di Forze armate, forze di polizia e vigili del fuoco, con una dotazione di 18,43 miliardi distribuita su 34 annualità a partire dal 2030.', en: 'According to AGI, a fund is created for the pensions of the Armed Forces, police forces and firefighters, with 18.43 billion spread over 34 years starting in 2030.' },
      { it: 'Secondo AGI, la soglia dell’exit tax sale da 800mila euro a 2 milioni e la norma riguarda il trasferimento in Paesi fuori dallo Spazio economico europeo inclusi nella black list del 1999, per chi ha almeno 8 anni di residenza negli ultimi 10.', en: 'According to AGI, the exit-tax threshold rises from 800,000 euros to 2 million, and the rule covers moves to countries outside the European Economic Area that are on the 1999 blacklist, for people with at least 8 years of residence in the last 10.' },
      { it: 'Secondo AGI, la Lega esprime «grande soddisfazione per il maxi-emendamento del governo che recepisce la nostra proposta» sui militari a presidio di strade e stazioni; per Cecilia Guerra (Pd) «la maggioranza continua a comprimere il tempo a disposizione del Parlamento per esaminare la manovra», che a suo dire è «profondamente modificata rispetto alla versione uscita dal Consiglio dei ministri».', en: 'According to AGI, the League expresses “great satisfaction with the government’s maxi-amendment, which takes up our proposal” on troops guarding streets and stations; for Cecilia Guerra (PD) “the majority keeps squeezing the time Parliament has to examine the budget”, which in her view is “profoundly changed from the version that left the Council of Ministers”.' },
    ],
    question: {
      it: 'Secondo te, come andrebbero bilanciati il tempo per l’esame parlamentare della legge di bilancio e la necessità di approvarla entro fine anno?',
      en: 'In your view, how should the time Parliament needs to examine the budget law be balanced against the need to pass it by the end of the year?',
    },
    links: [
      { label: { it: 'ANSA: depositato l’emendamento idroelettrico, contratti più brevi e più fondi alle Regioni (17/12)', en: 'ANSA: hydroelectric amendment tabled, shorter contracts and more funds for the Regions (17/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/17/manovra-ancora-nessun-voto-oggi-in-commissione-nuovo-rinvio-della-seduta_60733e51-f020-4442-b130-5d490c5e70e4.html' },
      { label: { it: 'AGI: difesa, exit tax e le altre misure, la manovra prende forma (17/12)', en: 'AGI: defence, exit tax and other measures as the budget takes shape (17/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/estero/news/2026-12-17/manovra-2027-pensioni-detassazioni-novita-40484747/' },
      { label: { it: 'Adnkronos: dalla Difesa all’idroelettrico, la manovra all’ultimo miglio (18/12)', en: 'Adnkronos: from defence to hydroelectric power, the budget on the last mile (18/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-ddl-novita-modifiche_4SEDXIntCq4Etp5S3A0PKT' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-18',
  },
  {
    id: '2026-12-16-manovra-sette-emendamenti-governo',
    date: '2026-12-16',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: il governo presenta sette emendamenti in commissione Bilancio, da banche e pensioni al Tfr',
      en: 'Budget: the government tables seven amendments in the Budget Committee, from banks and pensions to severance pay (TFR)',
    },
    summary: {
      it: 'Secondo ANSA (15 dicembre) e Adnkronos (16 dicembre), il governo ha depositato nella commissione Bilancio della Camera un pacchetto di sette emendamenti alla legge di bilancio. Secondo entrambe, il pacchetto cancella l’aumento di 3 punti dell’Ires per il settore finanziario e lo sostituisce con una deducibilità parziale dei costi: una quota indeducibile del 23% per la parte che supera 730.000 euro, deducibile poi in sette quote costanti. Secondo AGI, la maggioranza punta ad approvare i primi emendamenti e a dare il mandato al relatore entro venerdì o sabato.',
      en: 'According to ANSA (15 December) and Adnkronos (16 December), the government has tabled a package of seven amendments to the budget law in the Chamber’s Budget Committee. According to both, the package cancels the 3-point increase in IRES corporate tax for the financial sector and replaces it with partial deductibility of costs: a 23% non-deductible share for the part above 730,000 euros, which can then be deducted in seven equal instalments. According to AGI, the majority aims to approve the first amendments and give the rapporteur the mandate by Friday or Saturday.',
    },
    points: [
      { it: 'Secondo ANSA, la rivalutazione delle pensioni sale al 90% (dall’85%) per gli assegni tra 4 e 5 volte il minimo e al 60% (dal 53%) per quelli tra 5 e 6 volte il minimo.', en: 'According to ANSA, pension indexation rises to 90% (from 85%) for pensions between 4 and 5 times the minimum and to 60% (from 53%) for those between 5 and 6 times the minimum.' },
      { it: 'Secondo ANSA, il fondo sanitario cresce di 510 milioni di euro in ciascuno degli anni 2027 e 2028 e di 260 milioni l’anno dal 2029; tra le coperture, l’imposta di bollo sui conti correnti dei soggetti diversi dalle persone fisiche passa da 118 a 250 euro.', en: 'According to ANSA, the health fund grows by 510 million euros in each of 2027 and 2028 and by 260 million a year from 2029; among the funding measures, stamp duty on bank accounts held by entities other than individuals rises from 118 to 250 euros.' },
      { it: 'Secondo ANSA e AGI, viene eliminato il taglio degli organici di docenti e personale Ata; AGI parla di un taglio di 7mila posti.', en: 'According to ANSA and AGI, the planned cut in teaching and ATA (administrative and support) staff is removed; AGI puts the cut at 7,000 posts.' },
      { it: 'Secondo Adnkronos, l’obbligo di versare il Tfr al fondo di Tesoreria Inps viene anticipato dal 2032 al 2029 per le imprese con almeno 40 dipendenti, e dal 2032 si estende a quelle con almeno 30.', en: 'According to Adnkronos, the obligation to pay severance pay (TFR) into the INPS Treasury fund is brought forward from 2032 to 2029 for firms with at least 40 employees, and from 2032 it extends to firms with at least 30.' },
      { it: 'Secondo Adnkronos, il pacchetto prevede in via sperimentale «Quota 64»: uscita per chi entro il 31 dicembre 2026 ha 64 anni e 39 anni di contributi (uomini) o 38 (donne), con calcolo interamente contributivo; la platea stimata è di circa 40.000 persone.', en: 'According to Adnkronos, the package introduces an experimental “Quota 64”: retirement for those who by 31 December 2026 are 64 and have 39 years of contributions (men) or 38 (women), with the pension calculated entirely on contributions; the estimated number of people eligible is about 40,000.' },
    ],
    question: {
      it: 'Secondo te, quali priorità dovrebbero guidare le modifiche alla legge di bilancio durante l’esame in Parlamento, e come andrebbero finanziate?',
      en: 'In your view, what priorities should guide changes to the budget law while Parliament examines it, and how should they be funded?',
    },
    links: [
      { label: { it: 'ANSA: pacchetto di 7 emendamenti del governo, dalle banche al Tfr (15/12)', en: 'ANSA: government package of 7 amendments, from banks to severance pay (15/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/15/manovra-pacchetto-di-7-emendamenti-del-governo-da-norme-sulle-banche-al-tfr_080a3cc2-3e13-4e87-807b-033aac532b16.html' },
      { label: { it: 'Adnkronos: dal governo 7 emendamenti, pensioni, banche, Tfr e assunzioni (16/12)', en: 'Adnkronos: 7 government amendments on pensions, banks, severance pay and hiring (16/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-emendamenti-governo-pensioni-banche-tfr_3kFJB0R4pupvetMxp9A3H1' },
      { label: { it: 'AGI: condono edilizio, sanità e scuola, oggi gli emendamenti alla manovra (15/12)', en: 'AGI: building amnesty, health and schools, budget amendments due today (15/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-15/manovra-oggi-emendamenti-governo-condono-sanita-40423934/' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-16',
  },
  {
    id: '2026-12-14-manovra-condono-intesa',
    date: '2026-12-14',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: intesa nella maggioranza sul condono per le domande pendenti del 1985, 1994 e 2003; il ministro Giuli dà parere favorevole',
      en: 'Budget: majority agreement on the building amnesty for pending applications from 1985, 1994 and 2003; Minister Giuli gives the go-ahead',
    },
    summary: {
      it: 'Secondo ANSA e AGI, il 13 dicembre la maggioranza ha raggiunto un’intesa sulla norma della legge di bilancio che riguarda le domande di condono edilizio ancora pendenti dei condoni del 1985, 1994 e 2003, dopo il parere favorevole del ministro della Cultura Alessandro Giuli. Secondo ANSA, la mediazione rende «effettivi» i 12 mesi previsti per i pareri delle soprintendenze, e l’intesa dovrà diventare un emendamento dei relatori. Secondo Adnkronos, Giuli ha detto: «Le trattative si sono concluse nel migliore dei modi. La situazione è risolta».',
      en: 'According to ANSA and AGI, on 13 December the majority reached an agreement on the budget-law rule on building-amnesty applications still pending from the 1985, 1994 and 2003 amnesties, after Culture Minister Alessandro Giuli gave his approval. According to ANSA, the compromise makes “effective” the 12 months set for the heritage offices’ (soprintendenze) opinions, and the agreement is to become a rapporteurs’ amendment. According to Adnkronos, Giuli said: “The negotiations ended in the best possible way. The situation is resolved”.',
    },
    points: [
      { it: 'Secondo AGI, le soprintendenze hanno dodici mesi per i pareri, ventiquattro se servono verifiche statiche o sismiche; quando occorre un parere il Comune deve richiederlo entro dieci mesi, dopodiché il silenzio vale come assenso; il silenzio-assenso è escluso, tra l’altro, per gli interventi in aree vincolate a tutela dal rischio idrogeologico, anche quando il vincolo è successivo all’opera.', en: 'According to AGI, the heritage offices have twelve months to give their opinion, twenty-four if structural or seismic checks are needed; when an opinion is required the municipality must request it within ten months, after which silence counts as consent; silent consent is excluded, among other cases, for works in areas protected against hydrogeological risk, even when the protection came after the works.' },
      { it: 'Secondo AGI, per aderire c’è tempo fino al 31 dicembre 2027, anche per gli eredi; nelle zone sismiche 1 e 2 è obbligatoria una polizza di almeno un anno contro i danni da terremoto; il Comune che non rispetta i termini deve restituire il contributo straordinario con gli interessi.', en: 'According to AGI, applicants have until 31 December 2027 to join, heirs included; in seismic zones 1 and 2 an insurance policy of at least one year against earthquake damage is mandatory; a municipality that misses the deadlines must refund the extraordinary contribution with interest.' },
      { it: 'Secondo AGI, la relazione stima un contributo medio di 2.023 euro per pratica e, se aderissero tutte le 4,26 milioni di domande pendenti, un gettito di 8,63 miliardi, diviso tra Stato e Comuni.', en: 'According to AGI, the technical report estimates an average contribution of 2,023 euros per application and, if all 4.26 million pending applications joined, revenue of 8.63 billion, split between the State and municipalities.' },
      { it: 'Secondo AGI, per il relatore Alberto Gusmeroli (Lega) il testo prevede che «Comuni e Soprintendenze siano tenuti a pronunciarsi entro termini definiti»; per Angelo Bonelli (Avs) «dodici mesi invece di sei non cambiano la sostanza», e Chiara Appendino (M5s) sostiene che «Regalano una sanatoria d’oro a chi ha costruito abusivamente, solo perché nessuno ha fatto in tempo a dire ‘no’».', en: 'According to AGI, for rapporteur Alberto Gusmeroli (League) the text requires that “municipalities and heritage offices rule within set deadlines”; for Angelo Bonelli (AVS) “twelve months instead of six do not change the substance”, and Chiara Appendino (Five Star Movement) argues that “They are handing a golden amnesty to those who built illegally, only because nobody managed to say ‘no’ in time”.' },
      { it: 'Secondo ANSA, la commissione Bilancio della Camera riprenderà i lavori martedì 15 dicembre e appare, al momento, difficile l’approdo della manovra in Aula per venerdì 18 dicembre.', en: 'According to ANSA, the Chamber’s Budget Committee resumes work on Tuesday 15 December, and for now it looks difficult for the budget to reach the floor by Friday 18 December.' },
    ],
    question: {
      it: 'Secondo te, come andrebbero bilanciati i tempi delle risposte ai cittadini e la tutela del territorio nelle pratiche di condono ancora aperte?',
      en: 'In your view, how should timely answers to citizens be balanced against protecting the land in building-amnesty cases that are still open?',
    },
    links: [
      { label: { it: 'ANSA: si sblocca l’accordo sul condono, 12 mesi per le soprintendenze (13/12)', en: 'ANSA: agreement on the building amnesty unblocked, 12 months for the heritage offices (13/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/economia/aziende/2026/12/13/accordo-raggiunto-sul-condono-ce-il-parere-favorevole-di-giuli-_417e2905-5d89-4693-9050-dfbe55cd88be.html' },
      { label: { it: 'AGI: cosa prevede l’accordo sul condono e cos’è il silenzio-assenso (13/12)', en: 'AGI: what the building-amnesty agreement provides and what silent consent is (13/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-12-13/manovra-condono-40411340/' },
      { label: { it: 'Adnkronos: Giuli, «trattative sul condono concluse, situazione risolta» (13/12)', en: 'Adnkronos: Giuli, “amnesty talks concluded, situation resolved” (13/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-condono-giuli-oggi_4Kxz5IN9h63fFxugV0QgbG' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-14',
  },
  {
    id: '2026-12-12-manovra-superbollo-relatori',
    date: '2026-12-12',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: negli emendamenti dei relatori lo stop sperimentale al superbollo per il 2027; vertice di maggioranza a Palazzo Chigi',
      en: 'Budget: the rapporteurs’ amendments include an experimental superbollo cut for 2027; majority meeting at Palazzo Chigi',
    },
    summary: {
      it: 'Secondo ANSA, un emendamento dei relatori alla legge di bilancio, depositato in commissione Bilancio della Camera, alza in via sperimentale e solo per il 2027 da 185 a 200 kW la soglia di potenza oltre la quale si paga il superbollo, con una copertura di 69,4 milioni in tre anni. Secondo Adnkronos, l’11 dicembre la presidente del Consiglio Giorgia Meloni ha riunito a Palazzo Chigi un vertice di maggioranza con i vicepremier Antonio Tajani e Matteo Salvini e Maurizio Lupi (Noi moderati) per sciogliere gli ultimi nodi della manovra, che deve essere approvata da entrambe le Camere entro il 31 dicembre.',
      en: 'According to ANSA, a rapporteurs’ amendment to the budget law, filed with the Chamber’s Budget Committee, raises on an experimental basis and for 2027 only, from 185 to 200 kW, the power threshold above which the superbollo (the surcharge on the car tax) is due, at a cost of 69.4 million over three years. According to Adnkronos, on 11 December Prime Minister Giorgia Meloni held a majority meeting at Palazzo Chigi with deputy prime ministers Antonio Tajani and Matteo Salvini and Maurizio Lupi (Noi Moderati) to settle the last open issues of the budget, which must be approved by both Chambers by 31 December.',
    },
    points: [
      { it: 'Secondo ANSA, con la soglia a 200 kW uscirebbero dal superbollo 81.623 veicoli tra 185 e 200 kW, mentre 303.398 continuerebbero a pagarlo su una base ridotta di 15 kW; secondo Adnkronos l’impatto è di 64,3 milioni nel 2027, 2,6 milioni nel 2028 e 2,5 milioni nel 2029.', en: 'According to ANSA, with the threshold at 200 kW, 81,623 vehicles between 185 and 200 kW would no longer pay the superbollo, while 303,398 would keep paying it on a base reduced by 15 kW; according to Adnkronos the cost is 64.3 million in 2027, 2.6 million in 2028 and 2.5 million in 2029.' },
      { it: 'Secondo Adnkronos, Matteo Salvini (Lega) ha commentato sui social: «Bene così, grande soddisfazione per un importante passo avanti in una battaglia che portiamo avanti da anni».', en: 'According to Adnkronos, Matteo Salvini (League) commented on social media: “Good, great satisfaction for an important step forward in a battle we have been fighting for years”.' },
      { it: 'Secondo Adnkronos, il 10 dicembre, quando la misura era ancora un’ipotesi, il presidente dei senatori del Pd Francesco Boccia ha parlato di uno «sconto a chi non ne ha bisogno», e i parlamentari M5s delle commissioni Trasporti hanno scritto in una nota che il trasporto pubblico locale resta, nella manovra, «senza un centesimo in più».', en: 'According to Adnkronos, on 10 December, when the measure was still a hypothesis, PD Senate group leader Francesco Boccia called it “a discount for those who don’t need it”, and Five Star Movement members of the Transport committees wrote in a note that local public transport is left, in the budget, “without a cent more”.' },
      { it: 'Secondo Adnkronos, il pacchetto dei relatori conta 34 proposte, tra cui la proroga al 31 dicembre 2027 delle norme per il superamento del precariato nel Servizio sanitario nazionale; la commissione Bilancio della Camera riprende l’esame martedì 15 dicembre.', en: 'According to Adnkronos, the rapporteurs’ package contains 34 proposals, including extending to 31 December 2027 the rules for ending temporary employment in the National Health Service; the Chamber’s Budget Committee resumes its examination on Tuesday 15 December.' },
    ],
    question: {
      it: 'Secondo te, quali criteri dovrebbero guidare le scelte sulle tasse legate all’auto nella legge di bilancio?',
      en: 'In your view, what criteria should guide decisions on car-related taxes in the budget law?',
    },
    links: [
      { label: { it: 'ANSA: solo nel 2027 superbollo su auto sopra 200 kW, copertura 69,4 milioni in 3 anni (11/12)', en: 'ANSA: in 2027 only, superbollo on cars above 200 kW, 69.4 million over 3 years (11/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/canale_motori/notizie/istituzioni/2026/12/11/manovra-sbloccato-il-nodo-del-superbollo-la-soglia-passa-da-da-185-a-200-kw_cfbc4125-73cd-49f8-8205-865a65b4e3d2.html' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
      { label: { it: 'Adnkronos: ipotesi sconto sperimentale sul superbollo per il 2027, Meloni stringe i tempi (12/12)', en: 'Adnkronos: experimental superbollo discount for 2027, Meloni speeds things up (12/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-ipotesi-sconto-superbollo-aggiornamento_43Iprsf2wbEFRrrZEaKCQQ' },
      { label: { it: 'Adnkronos: ipotesi sconto superbollo per i Suv, opposizioni all’attacco (10/12)', en: 'Adnkronos: superbollo discount for SUVs, the opposition attacks (10/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-ipotesi-sconto-superbollo-suv-attacco-opposizioni_CE3YNhhYOTtEV1oVkDACE' },
    ],
    checked: '2026-12-12',
  },
  {
    id: '2026-12-11-manovra-emendamenti-superbonus',
    date: '2026-12-11',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra: il governo deposita cinque emendamenti, tra cui lo stralcio della rateizzazione dei crediti Superbonus; il condono resta in sospeso',
      en: 'Budget: the government files five amendments, including dropping the spreading of Superbonus credits; the building amnesty is still pending',
    },
    summary: {
      it: 'Secondo ANSA, il 10 dicembre il governo ha depositato in commissione Bilancio della Camera un secondo pacchetto di cinque emendamenti alla legge di bilancio, tra cui la soppressione dello «spalma crediti» del Superbonus. Secondo ANSA e Adnkronos restano ancora fuori le partite più rilevanti, tra cui pensioni, scuola, fondi aggiuntivi per la sanità e il condono edilizio; secondo Adnkronos l’esame in commissione riprende il 15 dicembre.',
      en: 'According to ANSA, on 10 December the government filed with the Chamber’s Budget Committee a second package of five amendments to the budget law, including the removal of the Superbonus “credit-spreading” rule. According to ANSA and Adnkronos the biggest issues are still left out, including pensions, schools, extra health funding and the building amnesty; according to Adnkronos the committee’s examination resumes on 15 December.',
    },
    points: [
      { it: 'Secondo ANSA, il pacchetto comprende anche il rifinanziamento del credito d’imposta per il design, risorse per l’intelligenza artificiale e la cybersicurezza nelle Pmi, contributi aggiuntivi per le tv locali e una modifica dell’assetto dell’Organismo di controllo sull’assistenza sanitaria.', en: 'According to ANSA, the package also includes refinancing the design tax credit, resources for artificial intelligence and cybersecurity in SMEs, extra contributions for local TV stations and a change to the set-up of the health-care oversight body.' },
      { it: 'Secondo Adnkronos, lo stralcio riguarda la norma sulla rateizzazione in dieci anni dei crediti del bonus 110% ed è arrivato dopo l’annuncio del ministro dell’Economia Giancarlo Giorgetti ad Atreju.', en: 'According to Adnkronos, the removal concerns the rule spreading the 110% bonus credits over ten years and followed an announcement by Economy Minister Giancarlo Giorgetti at Atreju.' },
      { it: 'Secondo Adnkronos, il sottosegretario al Mef Federico Freni ha detto che la norma «ha carattere soppressivo», con «un impatto gestibile» che «non inficia in nessun modo il raggiungimento degli obiettivi programmatici», e ha aggiunto: «Siamo tutti d’accordo, maggioranza e opposizione, sul contenuto dell’emendamento».', en: 'According to Adnkronos, Economy Ministry undersecretary Federico Freni said the rule “is a deletion”, with “a manageable impact” that “in no way affects reaching the programme targets”, and added: “We all agree, majority and opposition, on the content of the amendment”.' },
      { it: 'Secondo Adnkronos, le opposizioni contestano il metodo: per Cecilia Guerra (Pd) «Il governo oggi può farlo, il Parlamento non poteva», ricordando che un emendamento identico del Pd era stato dichiarato inammissibile; Gianmauro Dell’Olio (M5s) parla di «totale violazione dell’articolo 81 della Costituzione»; Marco Grimaldi (Avs) chiede una tabella dei saldi, perché «il Parlamento deve poter vedere i numeri».', en: 'According to Adnkronos, the opposition objects to the method: for Cecilia Guerra (PD) “The government can do it today, Parliament could not”, recalling that an identical PD amendment had been declared inadmissible; Gianmauro Dell’Olio (Five Star Movement) speaks of a “total violation of Article 81 of the Constitution”; Marco Grimaldi (AVS) asks for a table of the balances, because “Parliament must be able to see the numbers”.' },
      { it: 'Secondo Adnkronos, l’emendamento sul condono edilizio non era tra quelli depositati e il testo «cambia ancora»; la presidente del Consiglio Giorgia Meloni ha detto ai cronisti: «Ci stiamo ancora lavorando».', en: 'According to Adnkronos, the building-amnesty amendment was not among those filed and the text “is changing again”; Prime Minister Giorgia Meloni told reporters: “We are still working on it”.' },
    ],
    question: {
      it: 'Secondo te, come dovrebbero essere presentate e discusse in Parlamento le modifiche del governo alla legge di bilancio?',
      en: 'In your view, how should the government’s changes to the budget law be presented and debated in Parliament?',
    },
    links: [
      { label: { it: 'ANSA: depositati 5 emendamenti del governo, dal Superbonus all’IA (10/12)', en: 'ANSA: government files 5 amendments, from the Superbonus to AI (10/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/topnews/2026/12/10/manovra-depositati-5-emendamenti-del-governo-dal-superbonus-allia_7c3ffa5e-88c9-4a66-9d10-4b25a2640b82.html' },
      { label: { it: 'Adnkronos: cambia ancora il condono, salta lo spalmacrediti del Superbonus (11/12)', en: 'Adnkronos: the amnesty changes again, Superbonus credit-spreading dropped (11/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-condono-spalmacrediti-superbonus_72QbfmF9G0xwaMcvlMxr3m' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-11',
  },
  {
    id: '2026-12-10-condono-vertice-chigi',
    date: '2026-12-10',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Condono nella manovra: riunione a Palazzo Chigi, il governo prende tempo e le opposizioni annunciano una mozione in Senato',
      en: 'Building amnesty in the budget: meeting at Palazzo Chigi, the government takes more time and the opposition announces a Senate motion',
    },
    summary: {
      it: 'Il 9 dicembre a Palazzo Chigi si è svolta una riunione sull’emendamento alla legge di bilancio che riguarda le domande ancora pendenti dei condoni edilizi del 1985, 1994 e 2003; secondo AGI è stata convocata dal ministro delle Infrastrutture Matteo Salvini, con diversi ministri e i relatori di maggioranza. Secondo ANSA, il testo definitivo sul condono potrebbe arrivare dopo il termine del 10 dicembre per gli emendamenti di governo e relatori in commissione Bilancio della Camera, forse fino al 15 dicembre.',
      en: 'On 9 December a meeting was held at Palazzo Chigi on the budget-law amendment concerning still-pending applications from the 1985, 1994 and 2003 building amnesties; according to AGI it was convened by Infrastructure Minister Matteo Salvini, with several ministers and the majority rapporteurs. According to ANSA, the final text on the amnesty could arrive after the 10 December deadline for government and rapporteur amendments in the Chamber’s Budget Committee, possibly as late as 15 December.',
    },
    points: [
      { it: 'Secondo ANSA, una nota dopo la riunione indica che i Comuni dovranno esprimersi in tempi stabiliti sulle domande dei cittadini e che, scaduti i termini, si perfezionerà il silenzio-assenso, ed è confermata l’esclusione totale dei casi di inedificabilità e delle aree a rischio idrogeologico.', en: 'According to ANSA, a note after the meeting states that municipalities will have to rule on citizens’ applications within set deadlines and that, once those expire, tacit approval (silenzio-assenso) will apply, and that the total exclusion of no-build cases and of areas at hydrogeological risk is confirmed.' },
      { it: 'Secondo AGI, la bozza darebbe ai cittadini da sei mesi a un anno per presentare la domanda e ai Comuni fino a 18 mesi, «quindi entro metà del 2028», per concludere l’esame.', en: 'According to AGI, the draft would give citizens six months to a year to apply and municipalities up to 18 months, “so by mid-2028”, to complete their review.' },
      { it: 'Secondo Adnkronos, Paolo Trancassini (FdI) ha risposto alle opposizioni che gli emendamenti sul condono sono «nel fascicolo» e che «spesso la normalità è la riformulazione».', en: 'According to Adnkronos, Paolo Trancassini (Brothers of Italy) replied to the opposition that the amnesty amendments are “in the file” and that “reformulation is often the norm”.' },
      { it: 'Secondo AGI e Adnkronos, Raffaella Paita (Iv) ha annunciato una mozione unitaria delle opposizioni in Senato: «Faremo una mozione contro il condono, contro la vergogna che sta accadendo in questo Paese»; secondo ANSA, il capogruppo del Pd al Senato Francesco Boccia ha detto: «Faremo tutto l’ostruzionismo possibile».', en: 'According to AGI and Adnkronos, Raffaella Paita (Italia Viva) announced a joint opposition motion in the Senate: “We will table a motion against the amnesty, against the disgrace happening in this country”; according to ANSA, PD Senate group leader Francesco Boccia said: “We will do all the obstruction we can”.' },
      { it: 'Secondo ANSA e Adnkronos, Daniela Torto (M5s) ha chiesto che il termine per gli emendamenti venga rispettato, altrimenti «il nostro atteggiamento cambierà».', en: 'According to ANSA and Adnkronos, Daniela Torto (Five Star Movement) asked that the amendment deadline be respected, otherwise “our attitude will change”.' },
    ],
    question: {
      it: 'Secondo te, quali tempi e quali regole dovrebbero valere per chiudere le domande di condono ancora pendenti?',
      en: 'In your view, what timelines and rules should apply to close the building-amnesty applications still pending?',
    },
    links: [
      { label: { it: 'ANSA: trattativa a oltranza sul condono, il governo prende tempo (9/12)', en: 'ANSA: non-stop talks on the amnesty, the government takes more time (9/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/09/trattativa-a-oltranza-sul-condono-il-governo-prende-tempo-_ade02969-16f2-47c6-bce1-02b05c884626.html' },
      { label: { it: 'AGI: manovra tra condoni edilizi e nuovi emendamenti del governo (9/12)', en: 'AGI: budget between building amnesties and new government amendments (9/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-09/manovra-condoni-tempi-emendamenti-governo-40365451/' },
      { label: { it: 'Adnkronos: mozione unitaria delle opposizioni in Senato contro il condono (9/12)', en: 'Adnkronos: joint opposition motion in the Senate against the amnesty (9/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/manovra-2027-condono-mozione-unitaria-opposizioni_4uj7C4ErLXvS1GrlPQ6HCQ' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-12-10',
  },
  {
    id: '2026-12-07-condono-bozza-mit',
    date: '2026-12-07',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Condono edilizio nella manovra: nuova bozza dei tecnici del Mit, la maggioranza cerca l’intesa e le opposizioni criticano',
      en: 'Building amnesty in the budget: a new draft by Infrastructure Ministry experts, the majority seeks agreement and the opposition criticises',
    },
    summary: {
      it: 'Secondo ANSA, il 6 dicembre è stata aggiornata la bozza dell’emendamento alla legge di bilancio sul condono edilizio, con le integrazioni dei tecnici del Ministero delle infrastrutture e dei trasporti (Mit), per chiudere le domande ancora pendenti dei tre condoni edilizi del passato. Secondo AGI, la maggioranza non ha ancora concordato una proposta unica e un nuovo testo del Mit è atteso dal 9 dicembre; secondo AGI e Adnkronos, il termine per gli emendamenti del governo e dei relatori in commissione Bilancio della Camera è il 10 dicembre.',
      en: 'According to ANSA, on 6 December the draft amendment to the budget law on the building amnesty (condono edilizio) was updated with additions by experts of the Ministry of Infrastructure and Transport (MIT), to close the still-pending applications from the three past building amnesties. According to AGI, the majority has not yet agreed on a single proposal and a new MIT text is expected from 9 December; according to AGI and Adnkronos, the deadline for government and rapporteur amendments in the Chamber’s Budget Committee is 10 December.',
    },
    points: [
      { it: 'Secondo ANSA, la nuova bozza prevede la sospensione delle demolizioni degli immobili con domanda di condono pendente, se i proprietari aderiscono alla procedura straordinaria.', en: 'According to ANSA, the new draft provides for suspending demolitions of buildings with a pending amnesty application, if the owners join the extraordinary procedure.' },
      { it: 'Secondo AGI, l’ipotesi del Mit fissa la scadenza per definire le domande pendenti a ottobre 2027 per gli immobili senza vincoli e ad aprile 2028 per quelli vincolati, con il silenzio-assenso nei casi previsti; secondo ANSA, le soprintendenze avrebbero tempo fino al 31 ottobre 2027 per esprimersi, esclusi tra l’altro i vincoli di inedificabilità assoluta.', en: 'According to AGI, the MIT hypothesis sets the deadline for settling pending applications at October 2027 for unconstrained buildings and April 2028 for constrained ones, with tacit approval (silenzio-assenso) where provided; according to ANSA, heritage offices (soprintendenze) would have until 31 October 2027 to give their opinion, with exclusions including absolute no-build constraints.' },
      { it: 'Secondo ANSA, la bozza modifica anche l’articolo 36-bis del Testo unico dell’edilizia, consentendo la sanatoria di difformità parziali e variazioni essenziali realizzate anche dopo la fine dei lavori autorizzati.', en: 'According to ANSA, the draft also amends article 36-bis of the Consolidated Building Act, allowing partial non-conformities and essential variations made even after the end of the authorised works to be regularised.' },
      { it: 'Secondo AGI, la Lega vuole accelerare lo smaltimento di oltre 4 milioni di domande pendenti stimate, per circa due terzi risalenti al 1985, e Fratelli d’Italia vuole superare le piccole difformità che bloccano gli immobili; secondo Adnkronos, il vicepremier Matteo Salvini ha definito la misura «una risposta a più di 4 milioni di cittadini italiani».', en: 'According to AGI, the League wants to speed up the clearing of an estimated more than 4 million pending applications, about two thirds dating from 1985, and Brothers of Italy wants to resolve minor non-conformities that block properties; according to Adnkronos, Deputy Prime Minister Matteo Salvini called the measure “a response to more than 4 million Italian citizens”.' },
      { it: 'Secondo ANSA, il co-portavoce di Avs Angelo Bonelli avverte del rischio di un «condono permanente» e il capogruppo del Pd al Senato Francesco Boccia parla di una «mostruosità pericolosa»; secondo AGI, le opposizioni insistono in particolare sul punto delle piccole difformità.', en: 'According to ANSA, AVS co-leader Angelo Bonelli warns of the risk of a “permanent amnesty” and PD Senate group leader Francesco Boccia speaks of a “dangerous monstrosity”; according to AGI, the opposition is pressing in particular on the minor non-conformities point.' },
    ],
    question: {
      it: 'Secondo te, come dovrebbero essere gestite le domande di condono edilizio ancora in attesa di risposta?',
      en: 'In your view, how should building-amnesty applications still awaiting an answer be handled?',
    },
    links: [
      { label: { it: 'ANSA: vincoli paesaggistici e ruspe, il condono si allarga ancora (6/12)', en: 'ANSA: landscape constraints and demolitions, the amnesty widens again (6/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/06/bozza-condono-silenzio-assenso-anche-con-vincoli-paesaggistici_282e2161-5ae4-4273-ba35-b6e5e7660f19.html' },
      { label: { it: 'ANSA: bozza condono, sanabili anche le difformità realizzate dopo la fine dei lavori (6/12)', en: 'ANSA: amnesty draft, non-conformities made after the end of works could also be regularised (6/12, in Italian)' }, host: 'ansa.it', url: 'https://ansa.it/sito/notizie/economia/2026/12/06/bozza-condono-sanabili-anche-le-difformita-realizzate-dopo-la-fine-dei-lavori_34471e7a-a702-47be-807a-d9feab3c8c54.html' },
      { label: { it: 'AGI: sanità e condono, il governo lavora alle modifiche della manovra (6/12)', en: 'AGI: healthcare and amnesty, the government works on budget changes (6/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-06/sanita-condono-modifiche-manovra-40324764/' },
      { label: { it: 'Adnkronos: condono, la maggioranza cerca la sintesi (3/12)', en: 'Adnkronos: amnesty, the majority seeks a compromise (3/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/condono-governo-ipotesi-iter-tappe-silenzio-assenso_2Z3Qyw05jD3A7hdfTYEVSB' },
    ],
    checked: '2026-12-07',
  },
  {
    id: '2026-12-06-sanita-pubblica-manovra',
    date: '2026-12-06',
    area: { it: 'Sanità', en: 'Healthcare' },
    title: {
      it: 'Sanità pubblica e manovra: corteo a Roma di medici, infermieri e associazioni, il governo lavora a più fondi',
      en: 'Public healthcare and the budget: doctors, nurses and associations march in Rome, the government works on more funding',
    },
    summary: {
      it: 'Il 5 dicembre a Roma si è svolta una manifestazione a difesa del Servizio sanitario nazionale promossa, secondo ANSA, da oltre 60 organizzazioni tra sindacati, federazioni professionali, associazioni di pazienti, studenti e terzo settore, con lo slogan «Difendiamo uniti la sanità pubblica»; secondo gli organizzatori, citati da ANSA, i partecipanti erano circa 15mila (ANSA, Adnkronos). Nel frattempo, secondo AGI, il governo lavora a modifiche alla legge di bilancio per aumentare il Fondo sanitario nazionale, oggi all’esame della commissione Bilancio della Camera.',
      en: 'On 5 December a demonstration in defence of the National Health Service took place in Rome, organised, according to ANSA, by more than 60 organisations including trade unions, professional federations, patient associations, students and the third sector, under the slogan “Let us defend public healthcare together”; according to the organisers, quoted by ANSA, about 15,000 people took part (ANSA, Adnkronos). Meanwhile, according to AGI, the government is working on changes to the budget law, now before the Chamber of Deputies’ Budget Committee, to increase the National Health Fund.',
    },
    points: [
      { it: 'Secondo ANSA, le organizzazioni chiedono nuove assunzioni, aumenti dei compensi e investimenti organizzativi per il Servizio sanitario nazionale e un finanziamento pluriennale stabile; secondo Adnkronos, il corteo è andato da piazza Vittorio ai Fori Imperiali.', en: 'According to ANSA, the organisations are calling for new hiring, higher pay and organisational investment for the National Health Service, and for stable multi-year funding; according to Adnkronos, the march went from Piazza Vittorio to the Fori Imperiali.' },
      { it: 'Secondo AGI, il governo avrebbe reperito 500 milioni di euro per aumentare il Fondo sanitario nazionale, una cifra che le Regioni ritengono ancora insufficiente, e sarebbe in corso il tentativo di arrivare fino a un miliardo.', en: 'According to AGI, the government has reportedly found 500 million euro to increase the National Health Fund, an amount the Regions still consider insufficient, and an attempt to reach up to one billion is reportedly under way.' },
      { it: 'Secondo ANSA, il ministro della Salute Orazio Schillaci ha detto: «stiamo lavorando per avere più fondi da destinare agli incrementi degli stipendi» del personale che lavora in esclusiva nel Servizio sanitario nazionale; secondo Adnkronos, la presidente del Consiglio Giorgia Meloni ha detto che «i medici meritano risposte quando scendono in piazza».', en: 'According to ANSA, Health Minister Orazio Schillaci said the government is “working to have more funds for salary increases” for staff working exclusively in the National Health Service; according to Adnkronos, Prime Minister Giorgia Meloni said that “doctors deserve answers when they take to the streets”.' },
      { it: 'Secondo ANSA, il sottosegretario Marcello Gemmato sostiene che nel biennio 2025-2027 l’aumento del Fondo sanitario nazionale è più del doppio di quello del biennio 2020-2022, passando da 5,4 a 9,8 miliardi di euro, e che «chi parla di definanziamento evidentemente dice una bugia».', en: 'According to ANSA, Undersecretary Marcello Gemmato maintains that in 2025-2027 the increase in the National Health Fund is more than double that of 2020-2022, going from 5.4 to 9.8 billion euro, and that “whoever talks of defunding is clearly telling a lie”.' },
      { it: 'Al corteo erano presenti, secondo ANSA, la segretaria del Pd Elly Schlein, il presidente del M5s Giuseppe Conte e il segretario della Cgil Maurizio Landini; secondo AGI, Schlein ha detto che «questa pessima manovra taglia sanità pubblica e pensioni»; secondo ANSA, Conte sostiene che il governo non riserva alla sanità l’attenzione dovuta e Landini che i 500 milioni in più «non servono a nulla».', en: 'According to ANSA, PD secretary Elly Schlein, M5S president Giuseppe Conte and CGIL secretary Maurizio Landini were at the march; according to AGI, Schlein said that “this terrible budget cuts public healthcare and pensions”; according to ANSA, Conte maintains that the government does not give healthcare the attention it deserves, and Landini that the extra 500 million “are of no use”.' },
      { it: 'Secondo AGI e Adnkronos, il termine per gli emendamenti del governo e dei relatori alla legge di bilancio nella commissione Bilancio della Camera è fissato al 10 dicembre; secondo AGI, non sono esclusi slittamenti.', en: 'According to AGI and Adnkronos, the deadline for government and rapporteur amendments to the budget law in the Chamber’s Budget Committee is 10 December; according to AGI, delays cannot be ruled out.' },
    ],
    question: {
      it: 'Secondo te, quali dovrebbero essere le priorità nel finanziamento del Servizio sanitario nazionale?',
      en: 'In your view, what should the priorities be in funding the National Health Service?',
    },
    links: [
      { label: { it: 'ANSA: il mondo della sanità in corteo, «salviamo quella pubblica» (5/12)', en: 'ANSA: the healthcare sector marches, “let us save public healthcare” (5/12, in Italian)' }, host: 'ansa.it', url: 'https://ansa.it/canale_saluteebenessere/notizie/sanita/2026/12/04/torna-in-piazza-il-mondo-della-sanita-chiediamo-piu-risorse_4926cff4-734a-4198-befc-c8a9cf557628.html' },
      { label: { it: 'AGI: manovra, condono e sanità (5/12)', en: 'AGI: budget, building amnesty and healthcare (5/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-05/manovra-condono-sanita-40305399/' },
      { label: { it: 'Adnkronos: medici e infermieri in piazza per la sanità pubblica (5/12)', en: 'Adnkronos: doctors and nurses march for public healthcare (5/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/sanita-manovra-manifestazione-ssn_1EsoUtzsNemH9KxpAAjZlb' },
    ],
    checked: '2026-12-06',
  },
  {
    id: '2026-12-05-migranti-solidarieta-ue-2027',
    date: '2026-12-05',
    area: { it: 'Immigrazione', en: 'Immigration' },
    title: {
      it: 'Migranti, accordo dei ministri Ue sulla solidarietà 2027: riferimento a 30.000 ricollocamenti, Italia esentata dai contributi',
      en: 'Migration: EU ministers agree on 2027 solidarity: a 30,000-relocation reference, Italy exempt from contributions',
    },
    summary: {
      it: 'Il 3 dicembre i ministri dell’Interno dell’Unione europea hanno raggiunto un accordo politico sulla riserva di solidarietà per il 2027 prevista dal Patto Ue sulla migrazione e l’asilo, con un riferimento di 30.000 ricollocamenti di richiedenti asilo, pari a 600 milioni di euro (ANSA, AGI, Adnkronos). Italia, Spagna, Grecia e Cipro, considerati Stati sotto pressione migratoria, non sono obbligati ad attuare i contributi di solidarietà (ANSA, AGI, Adnkronos).',
      en: 'On 3 December the European Union’s interior ministers reached a political agreement on the 2027 solidarity pool under the EU Pact on Migration and Asylum, with a reference of 30,000 relocations of asylum seekers, equal to 600 million euro (ANSA, AGI, Adnkronos). Italy, Spain, Greece and Cyprus, considered member states under migratory pressure, are not obliged to make solidarity contributions (ANSA, AGI, Adnkronos).',
    },
    points: [
      { it: 'Secondo ANSA e AGI, senza l’esenzione la quota di riferimento dell’Italia sarebbe stata pari al 12,729% del totale; secondo ANSA, la quota è calcolata per metà sulla popolazione e per metà sul PIL.', en: 'According to ANSA and AGI, without the exemption Italy’s reference share would have been 12.729% of the total; according to ANSA, shares are calculated half on population and half on GDP.' },
      { it: 'Secondo AGI e Adnkronos, i ricollocamenti promessi sono 5.000 dalla Germania, 4.753 dalla Francia, 949 dalla Romania, 20 da Malta e 10 dalla Bulgaria; secondo Adnkronos, in totale 10.732 persone.', en: 'According to AGI and Adnkronos, the pledged relocations are 5,000 from Germany, 4,753 from France, 949 from Romania, 20 from Malta and 10 from Bulgaria; according to Adnkronos, 10,732 people in total.' },
      { it: 'Secondo AGI e Adnkronos, Austria, Croazia, Repubblica Ceca, Estonia e Polonia hanno ottenuto una deduzione totale dei contributi e la Bulgaria una deduzione parziale.', en: 'According to AGI and Adnkronos, Austria, Croatia, the Czech Republic, Estonia and Poland obtained a full deduction of their contributions and Bulgaria a partial one.' },
      { it: 'Secondo Adnkronos, i contributi finanziari e materiali promessi arrivano a poco meno di 156,6 milioni di euro e il riferimento di 30.000 ricollocamenti o 600 milioni è una soglia teorica di calcolo.', en: 'According to Adnkronos, the pledged financial and material contributions come to just under 156.6 million euro, and the reference of 30,000 relocations or 600 million is a theoretical calculation threshold.' },
      { it: 'Secondo ANSA e Adnkronos, l’attuazione partirà all’inizio del 2027 con il forum Ue sulla solidarietà presieduto dalla Commissione europea; secondo ANSA, il Consiglio adotterà formalmente le decisioni entro dicembre.', en: 'According to ANSA and Adnkronos, implementation will start at the beginning of 2027 through the EU solidarity forum chaired by the European Commission; according to ANSA, the Council will formally adopt the decisions by December.' },
    ],
    question: {
      it: 'Secondo te, come dovrebbe essere condivisa tra gli Stati dell’Unione europea la responsabilità dell’accoglienza dei richiedenti asilo?',
      en: 'In your view, how should responsibility for receiving asylum seekers be shared among European Union member states?',
    },
    links: [
      { label: { it: 'ANSA: il Consiglio Ue fissa a 30mila la quota dei ricollocamenti per il 2027 (3/12)', en: 'ANSA: EU Council sets the 2027 relocation reference at 30,000 (3/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/mondo/europa/2026/12/03/il-consiglio-ue-fissa-a-30mila-la-quota-dei-ricollocamenti-per-il-2027_19674c92-31e7-4d88-b71b-69a4f20271e9.html' },
      { label: { it: 'AGI: migranti, Italia esentata dal contributo Ue, 30mila da ricollocare (4/12)', en: 'AGI: migration, Italy exempt from EU contribution, 30,000 to relocate (4/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/estero/news/2026-12-04/migranti-ricollocamento-patto-ue-40295055/' },
      { label: { it: 'Adnkronos Eurofocus: cosa prevede la nuova solidarietà europea sui migranti (4/12)', en: 'Adnkronos Eurofocus: what the new EU solidarity on migration provides (4/12, in Italian)' }, host: 'eurofocus.adnkronos.com', url: 'https://eurofocus.adnkronos.com/fatti/patto-migranti-ue-pool-solidarieta-2027/' },
    ],
    checked: '2026-12-05',
  },
  {
    id: '2026-12-04-manovra-emendamenti-governo',
    date: '2026-12-04',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra, il governo presenta in commissione Bilancio un primo pacchetto di 20 emendamenti',
      en: 'Budget: the government tables a first package of 20 amendments in the Budget Committee',
    },
    summary: {
      it: 'Il 3 dicembre il governo ha depositato nella commissione Bilancio della Camera, che ha avviato l’esame degli emendamenti alla legge di bilancio, un primo pacchetto di 20 emendamenti (ANSA, AGI, Adnkronos). Secondo ANSA e Adnkronos, tra le misure c’è un nuovo fondo per rafforzare le Forze armate contro le minacce ibride, con 226 milioni di euro nel 2027 e 299 milioni nel 2028. Secondo ANSA, AGI e Adnkronos, un emendamento destina 31,7 milioni di euro alla presidenza italiana del Consiglio dell’Unione europea; secondo Adnkronos, 14,4 milioni per il 2027 e 17,3 milioni per il 2028.',
      en: 'On 3 December the government tabled a first package of 20 amendments in the Chamber of Deputies’ Budget Committee, which has started examining amendments to the budget law (ANSA, AGI, Adnkronos). According to ANSA and Adnkronos, the measures include a new fund to strengthen the Armed Forces against hybrid threats, with 226 million euro in 2027 and 299 million in 2028. According to ANSA, AGI and Adnkronos, one amendment allocates 31.7 million euro to Italy’s presidency of the Council of the European Union; according to Adnkronos, 14.4 million for 2027 and 17.3 million for 2028.',
    },
    points: [
      { it: 'Secondo Adnkronos, un emendamento conferma a 5 milioni di euro l’importo massimo garantito dal Fondo di garanzia per le PMI, lo rende stabile dal 1° gennaio 2027 ed estende l’accesso agli enti del Terzo settore.', en: 'According to Adnkronos, one amendment confirms at 5 million euro the maximum amount guaranteed by the SME Guarantee Fund, makes it permanent from 1 January 2027 and extends access to third-sector bodies.' },
      { it: 'Secondo ANSA, il sottosegretario all’Economia Federico Freni ha spiegato in commissione che un emendamento del governo ha copertura sul fondo per le proposte parlamentari, che «viene ricaricato dello stesso importo detratto da questo emendamento».', en: 'According to ANSA, Economy Undersecretary Federico Freni told the committee that one government amendment is funded from the fund for parliamentary proposals, which “is topped up by the same amount deducted by this amendment”.' },
      { it: 'Secondo Adnkronos, Cecilia Guerra (PD) ha definito «un comportamento scorretto» la presentazione di testi del governo che riprendono emendamenti delle opposizioni invece di riformularli; Freni ha risposto: «Non c’è dolo», promettendo verifiche per la settimana successiva.', en: 'According to Adnkronos, Cecilia Guerra (PD) called it “improper conduct” for the government to table texts that duplicate opposition amendments instead of reformulating them; Freni replied: “There is no intent”, promising checks the following week.' },
      { it: 'Secondo ANSA e AGI, il viceministro dell’Economia Maurizio Leo ha detto che sulla misura IRAP per le banche si potranno valutare «ritocchi» per venire incontro a richieste delle banche di minori dimensioni.', en: 'According to ANSA and AGI, Deputy Economy Minister Maurizio Leo said that “adjustments” to the IRAP measure for banks could be considered to meet requests from smaller banks.' },
      { it: 'Secondo Adnkronos, nella prima giornata di voto sono stati respinti 26 emendamenti, tutti delle opposizioni, tra cui una proposta unitaria per un fondo da 4,5 miliardi per il 2027; secondo ANSA e Adnkronos, l’esame riprende mercoledì 9 dicembre e, secondo ANSA, l’obiettivo è portare la manovra in Aula il 18 dicembre.', en: 'According to Adnkronos, on the first day of voting 26 amendments were rejected, all from the opposition, including a joint proposal for a 4.5 billion euro fund for 2027; according to ANSA and Adnkronos, the examination resumes on Wednesday 9 December and, according to ANSA, the aim is to bring the budget to the Chamber floor on 18 December.' },
    ],
    question: {
      it: 'Secondo te, quali priorità dovrebbe avere la legge di bilancio nelle modifiche discusse in Parlamento?',
      en: 'In your view, what priorities should the budget law have in the changes being discussed in Parliament?',
    },
    links: [
      { label: { it: 'ANSA: primo pacchetto di 20 emendamenti del governo; Leo sulle banche piccole (3/12)', en: 'ANSA: first package of 20 government amendments; Leo on smaller banks (3/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/03/primo-pacchetto-di-20-emendamenti-del-governo-da-scuola-a-minacce-ibride_ec5bda4c-3095-4037-8759-0096e597a1c0.html' },
      { label: { it: 'ANSA: manovra, arrivano 20 emendamenti del governo (3/12)', en: 'ANSA: budget, 20 government amendments arrive (3/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/economia/2026/12/03/manovra-arrivano-20-emendamenti-del-governo-fondi-contro-minacce-ibride-e-cybersicurezza_3c4919e9-8b7e-4b1f-b101-72b32ca0312a.html' },
      { label: { it: 'AGI: manovra, resiste il condono edilizio, verso ritocchi su banche (3/12)', en: 'AGI: budget, building-amnesty deal holds, towards adjustments for banks (3/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-12-03/manovra-condono-edilizio-banche-40291652/' },
      { label: { it: 'Adnkronos: il governo deposita il primo pacchetto di 20 emendamenti (3/12)', en: 'Adnkronos: the government tables the first package of 20 amendments (3/12, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-pacchetto-emendamenti_QhgFuXeCEZV2WyO3ZMn0N' },
    ],
    checked: '2026-12-04',
  },
  {
    id: '2026-12-03-decreto-ex-ilva',
    date: '2026-12-03',
    area: { it: 'Lavoro e industria', en: 'Work and industry' },
    title: {
      it: 'Decreto per i lavoratori dell’ex Ilva, sì della Camera con modifiche: il testo torna al Senato',
      en: 'Decree for former Ilva workers passes the Chamber with changes: the text goes back to the Senate',
    },
    summary: {
      it: 'Nella seduta del 2 dicembre la Camera ha approvato il disegno di legge di conversione del decreto-legge 16 ottobre 2026, n. 185, recante misure urgenti a sostegno dei lavoratori dell’ex ILVA e dell’indotto e per il rilancio industriale del territorio (C. 3199); il provvedimento passa ora nuovamente all’esame del Senato. Secondo ANSA, i voti sono stati 129 a favore, 39 contrari e 44 astenuti. Secondo AGI, il decreto è stato approvato con modifiche dalla Camera e deve essere convertito entro il 15 dicembre.',
      en: 'At its 2 December sitting the Chamber of Deputies approved the bill converting decree-law no. 185 of 16 October 2026, on urgent measures to support former ILVA workers and the supply chain and for the industrial relaunch of the area (C. 3199); the measure now goes back to the Senate. According to ANSA, the vote was 129 in favour, 39 against and 44 abstentions. According to AGI, the decree was approved with changes by the Chamber and must be converted by 15 December.',
    },
    points: [
      { it: 'Secondo ANSA, il decreto prevede un trattamento di integrazione al reddito per il periodo 1 ottobre 2026 – 30 giugno 2027.', en: 'According to ANSA, the decree provides an income-support payment for the period 1 October 2026 – 30 June 2027.' },
      { it: 'Secondo ANSA, il decreto autorizza una spesa massima di 15 milioni di euro per il 2026 e di 30 milioni di euro per il 2027 a favore di Acciaierie d’Italia S.p.A. per integrare la retribuzione dei lavoratori in cassa integrazione straordinaria.', en: 'According to ANSA, the decree authorises up to 15 million euro for 2026 and 30 million euro for 2027 for Acciaierie d’Italia S.p.A. to top up the pay of workers on extraordinary wage-guarantee schemes (cassa integrazione straordinaria).' },
      { it: 'Secondo Adnkronos (27/11), il Senato aveva dato il primo via libera al decreto con un voto di fiducia.', en: 'According to Adnkronos (27/11), the Senate had given the decree its first approval with a confidence vote.' },
      { it: 'Secondo AGI, il decreto sull’ex Ilva è uno dei sei decreti da convertire entro fine anno insieme alla legge di bilancio, attesa nell’Aula della Camera il 18 dicembre.', en: 'According to AGI, the former Ilva decree is one of six decrees to be converted by the end of the year alongside the budget law, expected on the Chamber floor on 18 December.' },
    ],
    question: {
      it: 'Secondo te, quali misure servono per sostenere i lavoratori dell’ex Ilva e dell’indotto e il rilancio industriale del territorio?',
      en: 'In your view, what measures are needed to support former Ilva workers and the supply chain, and the industrial relaunch of the area?',
    },
    links: [
      { label: { it: 'Camera dei deputati: approvato decreto lavoratori ex Ilva (2/12)', en: 'Chamber of Deputies: former Ilva workers decree approved (2/12, in Italian)' }, host: 'comunicazione.camera.it', url: 'https://comunicazione.camera.it/archivio-prima-pagina/19-64699' },
      { label: { it: 'ANSA: via libera della Camera al decreto per i lavoratori ex Ilva (2/12)', en: 'ANSA: Chamber approves the decree for former Ilva workers (2/12, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/12/02/via-libera-della-camera-al-decreto-per-i-lavoratori-ex-ilva_5f4dd68e-8591-4c62-984e-a8193fabe16a.html' },
      { label: { it: 'AGI: manovra e decreti, Parlamento a rischio ferie di Natale (3/12)', en: 'AGI: budget and decrees, Parliament’s Christmas break at risk (3/12, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-12-03/manovra-decreti-parlamento-natale-capodanno-calendario-40281754/' },
      { label: { it: 'Adnkronos: Parlamento sotto pressione, lo sprint di fine anno (27/11)', en: 'Adnkronos: Parliament under pressure, the year-end sprint (27/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/parlamento-manovra-decreti-legge-ingorgo_5IShlQO38yWI3am3bXcp1p' },
    ],
    checked: '2026-12-03',
  },
  {
    id: '2026-11-28-decreto-scuola',
    date: '2026-11-28',
    area: { it: 'Scuola', en: 'Schools' },
    title: {
      it: 'Decreto scuola, via libera definitivo della Camera: tetto per gli alunni stranieri, libri digitali e un ordine del giorno sui libri di testo',
      en: 'Schools decree gets final approval in the Chamber: cap on foreign pupils, digital textbooks and a motion on textbooks',
    },
    summary: {
      it: 'Il 26 novembre la Camera ha approvato in via definitiva il disegno di legge di conversione del decreto-legge n. 170 del 30 settembre 2026, già approvato dal Senato, che riguarda l’avvio dell’anno scolastico 2026/2027, misure PNRR del ministero dell’Istruzione e del Merito, l’integrazione degli studenti stranieri, l’università e la ricerca. Secondo ANSA, i voti sono stati 142 sì, 112 no e 4 astenuti, e sul provvedimento il governo aveva posto la fiducia. Secondo ANSA, il decreto prevede tra l’altro un tetto per gli alunni stranieri che non conoscono l’italiano, il divieto del burqa a scuola e un prezzo dei libri di testo digitali pari al 50% di quelli cartacei. Secondo ANSA, è stato approvato anche un ordine del giorno di FdI, non vincolante, che chiede al governo di valutare un osservatorio sul pluralismo dei libri di testo.',
      en: 'On 26 November the Chamber of Deputies gave final approval to the bill converting decree-law no. 170 of 30 September 2026, already passed by the Senate, which concerns the start of the 2026/2027 school year, PNRR measures of the Ministry of Education and Merit, the integration of foreign students, universities and research. According to ANSA, the vote was 142 in favour, 112 against and 4 abstentions, and the government had made it a confidence vote. According to ANSA, the decree includes a cap on foreign pupils who do not know Italian, a ban on the burqa at school and a price for digital textbooks equal to 50% of the printed ones. According to ANSA, a non-binding FdI motion (ordine del giorno) asking the government to consider an observatory on the pluralism of school textbooks was also approved.',
    },
    points: [
      { it: 'Il ministro dell’Istruzione e del Merito Giuseppe Valditara: «Promuoviamo una vera integrazione degli studenti stranieri, fondata sulla conoscenza della lingua italiana» (ANSA, Adnkronos).', en: 'Education and Merit Minister Giuseppe Valditara: “We are promoting real integration of foreign students, based on knowledge of the Italian language” (ANSA, Adnkronos).' },
      { it: 'Augusta Montaruli, vice capogruppo di FdI alla Camera: «fissiamo per legge il tetto del 30% di alunni stranieri per evitare le classi ghetto» (ANSA).', en: 'Augusta Montaruli, FdI deputy group leader in the Chamber: “we are setting by law the 30% cap on foreign pupils to avoid ghetto classes” (ANSA).' },
      { it: 'Elly Schlein, segretaria del PD: «Alla scuola non servono tetti per cacciare i bambini stranieri, servono tetti che non cadano sulle teste degli alunni» (ANSA).', en: 'Elly Schlein, PD secretary: “Schools do not need caps to drive out foreign children, they need roofs that do not fall on pupils’ heads” (ANSA; in Italian “tetti” means both caps and roofs).' },
      { it: 'Irene Manzi (PD), nella dichiarazione di voto: «Un decreto che divide bambine e bambini dentro le classi» (ANSA). Secondo Adnkronos, al voto finale le opposizioni hanno esposto il cartello «A Scuola nessuno è straniero».', en: 'Irene Manzi (PD), explaining her group’s vote: “A decree that divides girls and boys within classrooms” (ANSA). According to Adnkronos, at the final vote the opposition held up a sign reading “At school nobody is a foreigner”.' },
      { it: 'Sull’ordine del giorno per l’osservatorio sui libri di testo, Simona Malpezzi (PD), secondo ANSA, parla di un tentativo di «minculpop»; per la Cisl Scuola (Ivana Barbacci) «La scelta dei libri rientra nella sfera dell’autonomia didattica e della libertà di insegnamento» (ANSA).', en: 'On the motion for a textbook observatory, Simona Malpezzi (PD), according to ANSA, speaks of an attempt at “minculpop” (the Fascist-era propaganda ministry); for the Cisl Scuola union (Ivana Barbacci) “the choice of books falls within teaching autonomy and freedom of teaching” (ANSA).' },
    ],
    question: {
      it: 'Secondo te, come dovrebbe la scuola sostenere gli alunni che non conoscono ancora bene l’italiano?',
      en: 'In your view, how should schools support pupils who do not yet know Italian well?',
    },
    links: [
      { label: { it: 'Camera dei deputati: decreto scuola, approvazione definitiva (26/11)', en: 'Chamber of Deputies: schools decree, final approval (26/11, in Italian)' }, host: 'comunicazione.camera.it', url: 'https://comunicazione.camera.it/archivio-prima-pagina/19-64525' },
      { label: { it: 'ANSA: la Camera approva il decreto scuola, 142 i sì, 112 i no (26/11)', en: 'ANSA: the Chamber approves the schools decree, 142 for, 112 against (26/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/26/la-camera-approva-il-decreto-scuola-142-i-si-112-i-no_4beb1e8e-8990-4b06-a469-8e026622062b.html' },
      { label: { it: 'ANSA: ok alla proposta di FdI sull’osservatorio sui libri, il PD: «Minculpop» (26/11)', en: 'ANSA: FdI proposal on a textbook observatory approved, the PD: “Minculpop” (26/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/26/ok-alla-proposta-di-fdi-sullosservatorio-sui-libri-il-pd-minculpop_3ac2f80e-b006-4c08-9aaa-8a16ecd965db.html' },
      { label: { it: 'Adnkronos: dl Scuola, alla Camera il via libera definitivo (26/11)', en: 'Adnkronos: schools decree, final approval in the Chamber (26/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/dl-scuola-legge-proteste-camera_52xM6ghDDo1DmZTygRbsH9' },
    ],
    checked: '2026-11-28',
  },
  {
    id: '2026-11-27-manovra-segnalati-condono',
    date: '2026-11-27',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra, i gruppi indicano circa 700 emendamenti «segnalati»: tra questi le proposte sul condono edilizio',
      en: 'Budget: parliamentary groups flag about 700 priority amendments, including proposals on a building amnesty',
    },
    summary: {
      it: 'Secondo AGI, il 26 novembre i gruppi parlamentari hanno indicato poco più di 700 emendamenti «segnalati» alla legge di bilancio 2027, su cui lavorerà la commissione Bilancio della Camera. Secondo AGI, Fratelli d’Italia ha segnalato sei emendamenti sui condoni edilizi e la Lega uno che propone due anni per regolarizzare opere realizzate entro il 31 dicembre 2025 in aree vincolate. Secondo ANSA, il vicepremier Matteo Salvini (Lega) ha detto che la norma sul condono si sta costruendo con i comuni, con il principio del silenzio assenso. Secondo AGI, le opposizioni di centrosinistra hanno segnalato emendamenti comuni, tra cui due fondi per complessivi 4,9 miliardi di euro nel triennio 2027-2029.',
      en: 'According to AGI, on 26 November the parliamentary groups flagged just over 700 priority amendments to the 2027 budget law, which the Chamber’s Budget Committee will work on. According to AGI, Fratelli d’Italia flagged six amendments on building amnesties and the Lega one proposing two years to regularise works built by 31 December 2025 in protected areas. According to ANSA, deputy prime minister Matteo Salvini (Lega) said the amnesty rule is being drafted with the municipalities, on the basis of tacit approval (silenzio assenso). According to AGI, the centre-left opposition flagged joint amendments, including two funds totalling 4.9 billion euros over 2027-2029.',
    },
    points: [
      { it: 'Matteo Salvini (Lega): «La richiesta di sanatoria di centinaia di migliaia di immobili fermi anche da trent’anni arriva dai comuni» (ANSA).', en: 'Matteo Salvini (Lega): “the request to regularise hundreds of thousands of properties, some stuck for thirty years, comes from the municipalities” (ANSA).' },
      { it: 'La presidente del Consiglio Giorgia Meloni: «c’è grande convergenza nella maggioranza»; «a un certo punto bisognerà tirare le somme» (ANSA).', en: 'Prime Minister Giorgia Meloni: “there is great convergence within the majority”; “at some point we will have to draw the line” (ANSA).' },
      { it: 'Secondo AGI, tra le proposte di FdI c’è la sanatoria di opere minori, come portici, tettoie, balconi e logge, ultimate entro il 30 settembre 2025. Secondo ANSA, tra gli emendamenti di FdI non risulta quello sulla regolarizzazione di opere realizzate senza autorizzazione sismica.', en: 'According to AGI, FdI’s proposals include regularising minor works, such as porches, canopies, balconies and loggias, completed by 30 September 2025. According to ANSA, FdI’s amendments do not include the one on regularising works built without seismic authorisation.' },
      { it: 'Elly Schlein, segretaria del PD: «Trovo incredibile che il governo stia parlando di condono dopo non aver fatto niente per quattro anni sul diritto alla casa» (Adnkronos, 25/11).', en: 'Elly Schlein, PD secretary: “I find it incredible that the government is talking about an amnesty after doing nothing for four years on the right to housing” (Adnkronos, 25/11).' },
      { it: 'Secondo AGI, il PD chiede la gratuità dei libri di testo per le scuole primarie e secondarie.', en: 'According to AGI, the PD is pushing for free textbooks in primary and secondary schools.' },
    ],
    question: {
      it: 'Secondo te, come si dovrebbero trattare le pratiche edilizie rimaste in sospeso da molti anni?',
      en: 'In your view, how should building applications left pending for many years be handled?',
    },
    links: [
      { label: { it: 'AGI: manovra, dai condoni alle pensioni: gli emendamenti segnalati (26/11)', en: 'AGI: budget, from amnesties to pensions: the flagged amendments (26/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-11-26/manovra-emendamenti-segnalati-40208038/' },
      { label: { it: 'ANSA: Salvini, «in manovra una norma sul condono, la stiamo costruendo con i comuni» (26/11)', en: 'ANSA: Salvini, “an amnesty rule in the budget, we are drafting it with the municipalities” (26/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/26/salvini-in-manovra-una-norma-sul-condono-la-stiamo-costruendo-con-i-comuni_6c4a993a-9e13-463d-b930-9be3df31a000.html' },
      { label: { it: 'Adnkronos: manovra, maggioranza al lavoro sul condono (25/11)', en: 'Adnkronos: budget, the majority works on the amnesty (25/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-2027-condono-pensioni-spalmacrediti-ipotesi-governo_7DRQw8yvMpeqVKSdXfEIfp' },
    ],
    checked: '2026-11-27',
  },
  {
    id: '2026-11-26-manovra-vertice-superbonus',
    date: '2026-11-26',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra, vertice di maggioranza a Palazzo Chigi: sul tavolo Superbonus, pensioni, sanità e condono',
      en: 'Budget: majority summit at Palazzo Chigi on the Superbonus, pensions, health and the building amnesty',
    },
    summary: {
      it: 'Secondo AGI, il 25 novembre si è svolto a Palazzo Chigi un vertice di maggioranza con la presidente del Consiglio Giorgia Meloni, i vicepremier Antonio Tajani e Matteo Salvini, il leader di Noi Moderati Maurizio Lupi e il ministro dell’Economia Giancarlo Giorgetti. Secondo AGI, sanità, pensioni e Superbonus restano i principali nodi della legge di bilancio 2027. Secondo ANSA e Adnkronos, la maggioranza valuta di eliminare la norma che spalma su dieci anni i crediti residui del Superbonus; non risulta ancora una decisione. Secondo AGI, la commissione Bilancio della Camera ha fissato il calendario: votazioni da giovedì 3 dicembre, esame degli emendamenti da concludere entro martedì 15 dicembre.',
      en: 'According to AGI, a majority summit was held at Palazzo Chigi on 25 November with Prime Minister Giorgia Meloni, deputy prime ministers Antonio Tajani and Matteo Salvini, Noi Moderati leader Maurizio Lupi and Economy Minister Giancarlo Giorgetti. According to AGI, health, pensions and the Superbonus remain the main open issues of the 2027 budget law. According to ANSA and Adnkronos, the majority is considering scrapping the rule that spreads the remaining Superbonus credits over ten years; no decision has been reported yet. According to AGI, the Chamber’s Budget Committee set its timetable: votes from Thursday 3 December, with the examination of amendments to be completed by Tuesday 15 December.',
    },
    points: [
      { it: 'Superbonus: Maurizio Lupi (Noi Moderati): «Speriamo rimanga la vecchia norma. Però vediamo» (AGI); secondo ANSA, Lupi ha detto: «Stiamo lavorando per cancellarlo», riferito allo spalma crediti.', en: 'Superbonus: Maurizio Lupi (Noi Moderati): “we hope the old rule stays. But we’ll see” (AGI); according to ANSA, Lupi said “we are working to cancel it”, referring to the credit-spreading rule.' },
      { it: 'Condono: secondo AGI e Adnkronos, Lupi ha detto che la proposta, a cui lavora Matteo Salvini (Lega), arriverà nei prossimi giorni; secondo ANSA, Antonio Tajani (Forza Italia) ha detto: «Non sarà senza limiti».', en: 'Building amnesty: according to AGI and Adnkronos, Lupi said the proposal, being drafted by Matteo Salvini (Lega), will come in the next few days; according to ANSA, Antonio Tajani (Forza Italia) said: “it will not be without limits”.' },
      { it: 'Giuseppe Conte, presidente del Movimento 5 Stelle: «È una manovra da campagna elettorale» e «il condono non può essere una soluzione per far cassa» (AGI).', en: 'Giuseppe Conte, president of the Five Star Movement: “it is an election-campaign budget” and “the amnesty cannot be a way to raise cash” (AGI).' },
      { it: 'Secondo ANSA, le opposizioni non ridurranno i loro emendamenti con il meccanismo dei «super segnalati»; Elena Bonetti (Azione): «Va garantito uno svolgimento corretto dei lavori», linea che secondo lei condividono anche PD, M5S, AVS e IV.', en: 'According to ANSA, the opposition will not cut its amendments through the “super-flagged” mechanism; Elena Bonetti (Azione): “the work must be conducted properly”, a line she said PD, M5S, AVS and IV also share.' },
      { it: 'Secondo Adnkronos, dopo l’esame in commissione il testo è atteso in Aula alla Camera venerdì 18 dicembre.', en: 'According to Adnkronos, after the committee stage the bill is expected on the Chamber floor on Friday 18 December.' },
    ],
    question: {
      it: 'Secondo te, come andrebbero bilanciate la certezza delle regole per chi ha già usato un’agevolazione e le esigenze dei conti pubblici?',
      en: 'In your view, how should certainty of the rules for those who have already used a tax incentive be balanced against the needs of the public finances?',
    },
    links: [
      { label: { it: 'AGI: manovra, nuovo vertice: i nodi di sanità, pensioni e Superbonus (25/11)', en: 'AGI: budget, new summit on health, pensions and the Superbonus (25/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-11-25/manovra-vertice-centrodestra-pensioni-superbonus-40191262/' },
      { label: { it: 'ANSA: verso la retromarcia sul Superbonus, via lo spalma crediti (25/11)', en: 'ANSA: towards a U-turn on the Superbonus credit-spreading rule (25/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/25/verso-la-retromarcia-sul-superbonus-via-lo-spalma-crediti_89646261-4185-4169-ae7b-46ca88eab534.html' },
      { label: { it: 'ANSA: le opposizioni attaccano sulla manovra, «non faremo super segnalati» (25/11)', en: 'ANSA: the opposition attacks on the budget, “we won’t do super-flagged amendments” (25/11, in Italian)' }, host: 'ansa.it', url: 'https://ansa.it/sito/notizie/topnews/2026/11/25/le-opposizioni-attaccano-sulla-manovra-non-faremo-super-segnalati_ac2c08f1-cfdd-4ba5-a504-5b7737742089.html' },
      { label: { it: 'Adnkronos: manovra, possibile stop allo spalma-crediti del Superbonus (25/11)', en: 'Adnkronos: budget, possible stop to the Superbonus credit-spreading rule (25/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-maggioranza-accelera-su-modifiche-possibile-stop-spalma-crediti-superbonus_SyQlsTeJZ0z3ma4ZBQM6D' },
    ],
    checked: '2026-11-26',
  },
  {
    id: '2026-11-25-manovra-emendamenti',
    date: '2026-11-25',
    area: { it: 'Legge di bilancio', en: 'Budget law' },
    title: {
      it: 'Manovra alla Camera: la commissione Bilancio scarta oltre 1.700 emendamenti, il testo in Aula dal 18 dicembre',
      en: 'Budget at the Chamber: the Budget Committee rules out more than 1,700 amendments, the bill reaches the floor on 18 December',
    },
    summary: {
      it: 'Secondo ANSA, AGI e Adnkronos, la commissione Bilancio della Camera ha dichiarato inammissibili oltre 1.700 emendamenti alla legge di bilancio 2027, circa un quarto di quelli presentati. Secondo Adnkronos, i gruppi dovranno indicare entro giovedì 26 novembre alle 14 un totale di 700 emendamenti «segnalati». Secondo ANSA e Adnkronos, la commissione dovrà chiudere i lavori il 16 dicembre e il testo dovrebbe arrivare in Aula il 18 dicembre. Sul possibile condono edilizio, maggioranza e opposizione hanno posizioni diverse.',
      en: 'According to ANSA, AGI and Adnkronos, the Chamber’s Budget Committee declared more than 1,700 amendments to the 2027 budget law inadmissible, about a quarter of those tabled. According to Adnkronos, the groups must pick a total of 700 “flagged” amendments by 2 pm on Thursday 26 November. According to ANSA and Adnkronos, the committee must finish its work on 16 December and the bill is expected on the floor on 18 December. On a possible building amnesty, the majority and the opposition hold different positions.',
    },
    points: [
      { it: 'Tra gli emendamenti dichiarati inammissibili c’è quello della Lega che aumentava l’Ires per le banche (ANSA, AGI).', en: 'Among the amendments ruled inadmissible is the Lega’s proposal to raise the corporate tax (Ires) on banks (ANSA, AGI).' },
      { it: 'L’emendamento di Fratelli d’Italia sulla exit tax, che secondo Adnkronos alza la soglia dei redditi da 800mila a 2 milioni, era stato scartato (AGI) ed è stato riammesso dopo il ricorso (ANSA, Adnkronos).', en: 'The Brothers of Italy amendment on the exit tax, which according to Adnkronos raises the income threshold from 800,000 to 2 million, had been ruled out (AGI) and was readmitted after an appeal (ANSA, Adnkronos).' },
      { it: 'Condono: secondo ANSA e Adnkronos, Matteo Salvini (Lega) ha detto che sul tema ci sarà di certo un emendamento della maggioranza.', en: 'Building amnesty: according to ANSA and Adnkronos, Matteo Salvini (Lega) said a majority amendment on the issue will certainly be tabled.' },
      { it: 'Elly Schlein (PD): «Trovo incredibile che il governo stia parlando di condono» (ANSA, Adnkronos).', en: 'Elly Schlein (PD): “I find it incredible that the government is talking about an amnesty” (ANSA, Adnkronos).' },
      { it: 'Per i Comuni, il presidente dell’ANCI Gaetano Manfredi: «Non possiamo far ricadere sui Comuni problemi che sono decennali»; secondo ANSA e Adnkronos, il governo si è detto disponibile a verificare margini per gli enti locali durante l’esame della manovra.', en: 'For the municipalities, ANCI president Gaetano Manfredi: “we cannot pass problems that are decades old onto the municipalities”; according to ANSA and Adnkronos, the government said it was willing to look for room for local authorities during the budget’s examination.' },
    ],
    question: {
      it: 'Quali criteri dovrebbero guidare, secondo te, la scelta delle modifiche da apportare alla legge di bilancio in Parlamento?',
      en: 'In your view, what criteria should guide the choice of the changes Parliament makes to the budget law?',
    },
    links: [
      { label: { it: 'ANSA: riammesso l’emendamento FdI su exit tax, pressing di Salvini sul condono (24/11)', en: 'ANSA: FdI exit tax amendment readmitted, Salvini presses on the amnesty (24/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/24/pressing-di-salvini-sul-condono.-alt-dei-sindaci-non-ricada-tutto_afb633f3-0b1a-4acd-8a7c-858433efc830.html' },
      { label: { it: 'AGI: gli emendamenti alla manovra dichiarati inammissibili (23/11)', en: 'AGI: the budget amendments ruled inadmissible (23/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-11-23/emendamenti-bocciati-manovra-bilancio-40161770/' },
      { label: { it: 'Adnkronos: manovra, testo alla Camera il 18 dicembre (25/11)', en: 'Adnkronos: budget bill on the Chamber floor on 18 December (25/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-2027-condono-pensioni-spalmacrediti-ipotesi-governo_7DRQw8yvMpeqVKSdXfEIfp' },
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
    ],
    checked: '2026-11-25',
  },
  {
    id: '2026-11-24-mattarella-fisco',
    date: '2026-11-24',
    area: { it: 'Fisco', en: 'Taxation' },
    title: {
      it: 'Mattarella ai nuovi magistrati tributari: «per contribuire di meno bisogna contribuire tutti»',
      en: 'Mattarella to the new tax judges: “to contribute less, everyone has to contribute”',
    },
    summary: {
      it: 'Il 23 novembre il Presidente della Repubblica Sergio Mattarella ha incontrato al Quirinale i primi magistrati tributari in tirocinio. Secondo ANSA, AGI e Adnkronos, ha richiamato i principi costituzionali sul fisco: il dovere di solidarietà dell’articolo 2 e il concorso di tutti alle spese pubbliche in base alla capacità contributiva dell’articolo 53, e ha detto che «per contribuire di meno bisogna contribuire tutti». Secondo ANSA, il richiamo arriva mentre la legge di bilancio è ancora in costruzione.',
      en: 'On 23 November the President of the Republic, Sergio Mattarella, met the first tax judges in training at the Quirinale. According to ANSA, AGI and Adnkronos, he recalled the constitutional principles on taxation: the duty of solidarity in Article 2 and everyone’s contribution to public spending according to their ability to pay in Article 53, and said that “to contribute less, everyone has to contribute”. According to ANSA, the remarks come while the budget law is still being shaped.',
    },
    points: [
      { it: 'Mattarella: «Il pagamento dei tributi è l’adempimento di uno dei doveri inderogabili di solidarietà economica e sociale» previsti dall’articolo 2 della Costituzione (ANSA, Adnkronos).', en: 'Mattarella: “paying taxes is the fulfilment of one of the inviolable duties of economic and social solidarity” set by Article 2 of the Constitution (ANSA, Adnkronos).' },
      { it: 'Ha citato l’articolo 53: «Tutti sono tenuti a concorrere alle spese pubbliche in ragione della loro capacità contributiva», (AGI, Adnkronos); secondo AGI ha richiamato anche i «criteri di progressività».', en: 'He quoted Article 53: “everyone is required to contribute to public spending according to their ability to pay”, (AGI, Adnkronos); according to AGI he also recalled the “criteria of progressivity”.' },
      { it: '«Tutti auspichiamo, anche nei periodi di crescenti esigenze di natura pubblica, un fisco più leggero», ha detto, aggiungendo che il fisco «deve essere regolato secondo equità, trasparenza e rispetto dei diritti» (ANSA, AGI).', en: '“We all hope, even at times of growing public needs, for a lighter tax burden”, he said, adding that taxation “must be governed by fairness, transparency and respect for rights” (ANSA, AGI).' },
      { it: 'Sull’evasione: «La violazione degli obblighi tributari ostacola la coesione sociale e l’unità nazionale»; «un sistema giudiziario efficiente e tempestivo scoraggia i comportamenti elusivi ed evasivi» (ANSA, AGI, Adnkronos).', en: 'On evasion: “breaching tax obligations hinders social cohesion and national unity”; “an efficient and timely judicial system discourages avoidance and evasion” (ANSA, AGI, Adnkronos).' },
      { it: 'Secondo ANSA e AGI, Mattarella ha osservato che «non mancano gli strumenti tecnologici per tracciare la ricchezza»; secondo ANSA, ha aggiunto «senza violazioni dei diritti».', en: 'According to ANSA and AGI, Mattarella observed that “technological tools to trace wealth are not lacking”; according to ANSA, he added “without violating rights”.' },
    ],
    question: {
      it: 'Come si dovrebbero bilanciare, secondo te, un fisco più leggero e il dovere di tutti di contribuire alle spese pubbliche?',
      en: 'In your view, how should a lighter tax burden be balanced with everyone’s duty to contribute to public spending?',
    },
    links: [
      { label: { it: 'Quirinale: intervento del Presidente all’incontro con i primi magistrati tributari in tirocinio (23/11)', en: 'Quirinale: the President’s address to the first tax judges in training (23/11, in Italian)' }, host: 'www.quirinale.it', url: 'https://www.quirinale.it/it/discorso/intervento-presidente-repubblica-sergio-mattarella-occasione-incontro-primi-magistrati-tributari-attualmente-tirocinio' },
      { label: { it: 'ANSA: Mattarella, «per un fisco più leggero contribuiscano tutti» (23/11)', en: 'ANSA: Mattarella, “for a lighter tax burden everyone must contribute” (23/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/23/mattarella-per-un-fisco-piu-leggero-contribuiscano-tutti-serve-progressivita_b77f620d-611d-4e8e-b64a-0b31f44c9803.html' },
      { label: { it: 'AGI: Mattarella, «il fisco sia regolato da equità e trasparenza» (23/11)', en: 'AGI: Mattarella, “taxation must be governed by fairness and transparency” (23/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-11-23/mattarella-fisco-equit-trasparenza-40160116/' },
      { label: { it: 'Adnkronos: Mattarella, «per pagare meno tasse bisogna contribuire tutti» (23/11)', en: 'Adnkronos: Mattarella, “to pay less tax, everyone has to contribute” (23/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/fisco-tasse-mattarella-incontro-primi-magistrati-tributari-in-tirocinio_5Qknxw9PKfT2ZRX7WrWBCP' },
    ],
    checked: '2026-11-24',
  },
  {
    id: '2026-11-23-patrimoniale',
    date: '2026-11-23',
    area: { it: 'Fisco', en: 'Taxation' },
    title: {
      it: 'Tassa sui grandi patrimoni: le posizioni dei partiti dopo la proposta di Schlein',
      en: 'A tax on large fortunes: where the parties stand after Schlein’s proposal',
    },
    summary: {
      it: 'Il 22 novembre, al summit di Parigi contro le oligarchie, la segretaria del PD Elly Schlein ha sostenuto lo schema proposto da Zucman: un contributo del 2% sui patrimoni superiori a 100 milioni di euro. Secondo ANSA, AGI e Adnkronos, la proposta ha diviso gli alleati del centrosinistra ed è stata criticata da Forza Italia. Secondo ANSA, il tema è all’ordine del giorno del tavolo del programma del centrosinistra lunedì 23 novembre.',
      en: 'On 22 November, at the Paris summit against oligarchy, PD leader Elly Schlein backed the scheme proposed by Zucman: a 2% contribution on fortunes above 100 million euros. According to ANSA, AGI and Adnkronos, the proposal divided the centre-left allies and was criticised by Forza Italia. According to ANSA, the issue is on the agenda of the centre-left programme table on Monday 23 November.',
    },
    points: [
      { it: 'PD: Schlein ha detto «Appoggiamo la proposta di Zucman» e «Noi non tasseremo il ceto medio» (AGI).', en: 'PD: Schlein said “We support Zucman’s proposal” and “We will not tax the middle class” (AGI).' },
      { it: 'AVS: secondo ANSA chiede un’imposta progressiva sui patrimoni oltre 5,4 milioni e ritiene troppo alta la soglia di 100 milioni; secondo AGI Nicola Fratoianni ha detto nei giorni scorsi «Senza patrimoniale non c’è coalizione».', en: 'AVS: according to ANSA it wants a progressive tax on wealth above 5.4 million and considers the 100 million threshold too high; according to AGI, Nicola Fratoianni said in recent days “Without a wealth tax there is no coalition”.' },
      { it: 'Movimento 5 Stelle: secondo AGI Giuseppe Conte ritiene un errore una patrimoniale sui grandi patrimoni perché potrebbe spingere gli investimenti fuori dall’Italia; secondo Adnkronos il M5S ha avanzato proposte sui redditi finanziari.', en: 'Five Star Movement: according to AGI, Giuseppe Conte considers a tax on large fortunes a mistake because it could push investment out of Italy; according to Adnkronos, the M5S has put forward proposals on financial income.' },
      { it: 'Italia Viva e +Europa: secondo ANSA Matteo Renzi sostiene che le tasse vadano ridotte, non aumentate, e +Europa è «molto tiepida».', en: 'Italia Viva and +Europa: according to ANSA, Matteo Renzi argues taxes should be cut, not raised, and +Europa is “very lukewarm”.' },
      { it: 'Forza Italia: secondo ANSA Antonio Tajani ha affermato che «Il Pd si mette al servizio dell’internazionale delle tasse». Schlein ha replicato che Tajani «ha alzato le tasse agli italiani», citando dati Istat sulla pressione fiscale (Adnkronos).', en: 'Forza Italia: according to ANSA, Antonio Tajani said that “the PD is putting itself at the service of the tax international”. Schlein replied that Tajani “raised taxes on Italians”, citing Istat data on the tax burden (Adnkronos).' },
    ],
    question: {
      it: 'Quale ruolo dovrebbe avere, secondo te, la tassazione dei grandi patrimoni nel sistema fiscale italiano?',
      en: 'In your view, what role should the taxation of large fortunes play in Italy’s tax system?',
    },
    links: [
      { label: { it: 'ANSA: alleati tiepidi sulla «patrimoniale» di Schlein, e Tajani la attacca (22/11)', en: 'ANSA: allies lukewarm on Schlein’s wealth tax, Tajani attacks it (22/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/22/alleati-tiepidi-sulla-patrimoniale-di-schlein-e-tajani-la-attacca_8832c861-009e-4826-9077-8b8df8ecc0e3.html' },
      { label: { it: 'AGI: patrimoniale, Schlein rilancia il 2% sopra i 100 milioni (22/11)', en: 'AGI: wealth tax, Schlein backs 2% above 100 million (22/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/politica/news/2026-11-22/patrimoniale-schlein-avs-zucman-campo-largo-40136439/' },
      { label: { it: 'Adnkronos: patrimoniale, botta e risposta Tajani-Schlein (22/11)', en: 'Adnkronos: wealth tax, Tajani–Schlein exchange (22/11, in Italian)' }, host: 'www.adnkronos.com', url: 'https://www.adnkronos.com/politica/patrimoniale-scontro-tajani-schlein-tasse-summit-parigi_14soFXa3cTLafxQUavV98s' },
    ],
    checked: '2026-11-23',
  },
  {
    id: '2026-11-22-manovra',
    date: '2026-11-22',
    area: { it: 'Economia e conti pubblici', en: 'Economy and public finances' },
    title: {
      it: 'Manovra 2027: la maggioranza tratta su exit tax e pensioni',
      en: '2027 budget: the majority negotiates on the exit tax and pensions',
    },
    summary: {
      it: 'La legge di bilancio per il 2027 è all’esame della Commissione Bilancio della Camera, dove sono stati presentati circa 6.600 emendamenti. Secondo AGI, lunedì 23 novembre la Commissione stabilirà quali testi non sono ammissibili e giovedì 26 i partiti dovrebbero indicare gli emendamenti segnalati. Secondo ANSA, nella maggioranza restano aperti diversi nodi e la prossima settimana è atteso un nuovo vertice dei leader.',
      en: 'The 2027 budget law is being examined by the Chamber’s Budget Committee, where about 6,600 amendments have been filed. According to AGI, on Monday 23 November the Committee will decide which texts are inadmissible, and on Thursday 26 the parties are expected to name their priority amendments. According to ANSA, several issues remain open within the majority and a new leaders’ meeting is expected next week.',
    },
    points: [
      { it: 'Exit tax (l’imposta sulle plusvalenze per chi sposta la residenza fiscale all’estero): secondo ANSA un compromesso potrebbe essere l’emendamento di FdI che alza la soglia a 2 milioni; Forza Italia propone 5 milioni; la Lega chiede di escludere le partecipazioni in start up e PMI innovative.', en: 'Exit tax (the capital-gains tax on those who move their tax residence abroad): according to ANSA a compromise could be the FdI amendment raising the threshold to 2 million; Forza Italia proposes 5 million; the Lega asks to exclude stakes in start-ups and innovative SMEs.' },
      { it: 'Pensioni: secondo ANSA il fondo da 850 milioni è conteso. La Lega vuole usarlo per «quota 64»; FdI, con un emendamento, propone di attingervi per riaprire Opzione Donna per caregiver, donne disabili e disoccupate.', en: 'Pensions: according to ANSA the 850 million fund is contested. The Lega wants to use it for “quota 64”; FdI, with an amendment, proposes drawing on it to reopen “Opzione Donna” for carers, disabled women and unemployed women.' },
      { it: 'Sanità: secondo AGI le Regioni chiedono almeno 500 milioni in più e il tema è ancora in discussione tra i leader del centrodestra.', en: 'Health: according to AGI the Regions ask for at least 500 million more, and the issue is still under discussion among the centre-right leaders.' },
      { it: 'Tra gli emendamenti delle opposizioni, AGI segnala la proposta del PD di revocare tutti i finanziamenti per il Ponte sullo Stretto.', en: 'Among the opposition amendments, AGI reports the PD’s proposal to revoke all funding for the Strait of Messina bridge.' },
    ],
    question: {
      it: 'Quali modifiche alla legge di bilancio ritieni più importanti, e con quali risorse andrebbero finanziate?',
      en: 'Which changes to the budget law do you consider most important, and how should they be funded?',
    },
    links: [
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
      { label: { it: 'ANSA: maggioranza verso l’intesa sulla exit tax, resta il nodo pensioni (21/11)', en: 'ANSA: majority nears a deal on the exit tax, pensions still open (21/11, in Italian)' }, host: 'www.ansa.it', url: 'https://www.ansa.it/sito/notizie/politica/2026/11/21/manovra-maggioranza-verso-lintesa-sulla-exit-tax-resta-il-nodo-pensioni_eaa34634-ed55-4417-82fe-031e30349e39.html' },
      { label: { it: 'AGI: 6.600 emendamenti, pensioni, condono, exit tax (21/11)', en: 'AGI: 6,600 amendments, pensions, amnesty, exit tax (21/11, in Italian)' }, host: 'www.agi.it', url: 'https://www.agi.it/economia/news/2026-11-21/manovra-emendamenti-pensioni-condono-exit-tax-40135099/' },
    ],
    checked: '2026-11-22',
  },
  {
    id: '2026-11-21-manovra',
    date: '2026-11-21',
    area: { it: 'Economia e conti pubblici', en: 'Economy and public finances' },
    title: {
      it: 'Manovra 2027: circa 6.600 emendamenti alla Camera',
      en: '2027 budget: about 6,600 amendments in the Chamber',
    },
    summary: {
      it: 'Il disegno di legge di bilancio per il 2027 (A.C. 3174-bis) è all’esame della Commissione Bilancio della Camera. Entro la scadenza del 17 novembre sono stati depositati circa 6.600 emendamenti, secondo i conteggi riportati dalla stampa: circa 2.000 dalla maggioranza, circa 1.600 dal PD e 1.500 dal Movimento 5 Stelle.',
      en: 'The 2027 budget bill (A.C. 3174-bis) is being examined by the Chamber’s Budget Committee. By the 17 November deadline about 6,600 amendments had been filed, according to press counts: about 2,000 from the majority, about 1,600 from the PD and 1,500 from the Five Star Movement.',
    },
    // what is on the table, attributed
    points: [
      { it: 'Nella maggioranza, secondo le cronache, restano aperti i nodi su pensioni, fondi per la sanità, tassazione delle banche e Superbonus.', en: 'Within the majority, according to press reports, pensions, health funding, bank taxation and the Superbonus are still open issues.' },
      { it: 'PD e Movimento 5 Stelle chiedono, tra l’altro, più risorse per la sanità e propongono il salario minimo.', en: 'The PD and the Five Star Movement ask, among other things, for more health funding and propose a minimum wage.' },
      { it: 'Per molti emendamenti, riferiscono le stesse fonti, le coperture finanziarie non sono ancora state individuate.', en: 'For many amendments, the same sources report, the funding has not yet been identified.' },
    ],
    question: {
      it: 'Su quali priorità dovrebbe concentrarsi la legge di bilancio, e dove andrebbero trovate le risorse?',
      en: 'Which priorities should the budget law focus on, and where should the money come from?',
    },
    links: [
      { label: { it: 'Camera dei deputati: dossier sulla legge di bilancio 2027 (documento ufficiale)', en: 'Chamber of Deputies: dossier on the 2027 budget law (official document)' }, host: 'temi.camera.it', url: 'https://temi.camera.it/leg19/dossier/OCD18-23875/legge-bilancio-2027-profili-finanziari-vol-1.html' },
      { label: { it: 'Adnkronos: la valanga di emendamenti in Commissione Bilancio (17/11)', en: 'Adnkronos: the flood of amendments in the Budget Committee (17/11, in Italian)' }, host: 'adnkronos.com', url: 'https://www.adnkronos.com/economia/manovra-legge-di-bilancio-emendamenti-ultime-notizie_7fKXgC6R7y2gpDXG9N7deK' },
      { label: { it: 'Metro: 6.600 proposte, i nodi da sciogliere (20/11)', en: 'Metro: 6,600 proposals, the open issues (20/11, in Italian)' }, host: 'metrotoday.it', url: 'https://metrotoday.it/manovra-6-600-proposte-e-una-partita-aperta-sulle-coperture' },
    ],
    checked: '2026-11-21', // when DemocraClick read the sources
  },
];

/** Newest topic dated today or earlier (local date). Falls back to the newest one. */
export function currentTopic(list = TOPICS, now = new Date()) {
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const sorted = [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
  return sorted.find((x) => x.date <= today) || sorted[sorted.length - 1];
}

export const isToday = (topic, now = new Date()) => {
  const d = new Date(`${topic.date}T12:00:00`);
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
};
