/* EN ⇄ IT. English lives in the HTML; elements carry data-i="key" (content)
   or data-ia="key" (aria-label / alt). Scripts re-render on "langchange". */
(() => {
  const IT = {
    "skip": "Vai al contenuto",
    "nav.work": "Lavori",
    "nav.research": "Ricerca",
    "nav.projects": "Progetti",
    "nav.path": "Esperienza",
    "nav.toolkit": "Strumenti",
    "nav.contact": "Contatti",
    "menu": "Menu",
    "milan": "Milano",
    "kicker": "Data Scientist / Machine Learning Engineer · Milano",
    "lede": "Trovo la vera domanda dentro dati disordinati, rispondo con il modello più semplice che funziona e spiego il risultato in modo che le persone possano agire.",
    "abstract.h": "Abstract",
    "abstract": "Studente magistrale in Data Science all'Università di Milano-Bicocca (media 28,5/30), con una laurea triennale in Data Analytics (Statistica). Coautore e maintainer di <a href=\"#research\">discoCVI</a>, un pacchetto R su CRAN, e collaboratore di ricerca sul green computing con il Prof. Davide Chicco (University of Toronto). <strong>Disponibile da subito</strong> per stage, contratti part-time e full-time come junior.",
    "kw": "Parole chiave",
    "cta.work": "Leggi i lavori",
    "cta.cv": "Scarica il CV",
    "fig0": "Fig. 0",
    "fig0.cap": "Descritta dal modello che ho addestrato:",
    "fig0.try": "Provalo con una tua foto",
    "fig1.t": "Tutto quello che ho fatto, su un unico asse temporale",
    "fig1.hint": "punta per viaggiare nel tempo · clicca un elemento per i dettagli",
    "fig1.used": "usato",
    "all": "tutti",
    "fig1.src": "Le barre sono lauree e ruoli, i punti sono progetti e paper. Fonte: il mio CV e GitHub.",

    "work.h": "Lavori scelti",
    "work.d": "Tre progetti, raccontati come li presenterei al lavoro: la domanda, cosa ho fatto e cosa hanno detto i dati.",
    "c1.k": "Analisi della supply chain · Python · SQL · Power BI · Excel",
    "c1.h": "Il 57,3% degli ordini arriva in ritardo, e la geografia non c'entra.",
    "c1.p1": "Il dataset DataCo contiene 180.519 righe d'ordine da cinque mercati. Il primo sospettato era la geografia, ma ogni mercato è tra il 56,5% e il 57,7% di ritardi. La causa è la promessa: First Class promette un giorno e ne impiega due, quindi è in ritardo nel 100% dei casi.",
    "c1.p2": "La mia raccomandazione: promettere ciò che il corriere consegna davvero. Le rotte non devono cambiare.",
    "c1.s1": "Pulite 180.519 righe in 65.752 ordini con pandas",
    "c1.s2": "Risposto a 7 domande di business in SQL (SQLite)",
    "c1.s3": "Creato una dashboard Power BI e una versione Excel con tabelle pivot",
    "repo": "Repository",
    "f11.t": "Giorni di consegna promessi e reali",
    "f11.now": "promessa attuale",
    "f11.fix": "prometti ciò che consegni",
    "f11.kp": "promessi",
    "f11.ka": "reali",
    "f11.src": "Fonte: DataCo Smart Supply Chain (Kaggle), 62.897 ordini spediti. Same Day (48,4% in ritardo) non mostrato.",
    "f12.t": "8 categorie di prodotto su 50 generano l'84,6% del profitto",
    "f12.src": "Analisi ABC del profitto per categoria. La sola pesca vale il 19,2% del profitto.",

    "c2.k": "Analisi e-commerce · PostgreSQL · Python · scikit-learn · Power BI",
    "c2.h": "Controlla il 20% di ordini più a rischio e raggiungi il 42,5% delle recensioni negative.",
    "c2.p1": "Circa 99.000 ordini di Olist, un marketplace brasiliano. Gli ordini in ritardo sono solo l'8,1% delle consegne, ma hanno in media 2,57 stelle contro 4,29 per quelli puntuali. Ho addestrato un modello sugli ordini fino a marzo 2018 e l'ho testato su 31.064 ordini successivi mai visti.",
    "c2.p2": "Il modello si basa sulla complessità dell'ordine: contano soprattutto il numero di articoli e di venditori. Questo mostra cosa usa il modello, non cosa causa le recensioni negative.",
    "c2.score.t": "voto medio della recensione, su 5",
    "ontime": "in orario",
    "late": "in ritardo",
    "f13.t": "Puoi controllare 200 di questi 1.000 ordini. Quali?",
    "f13.rand": "un 20% a caso",
    "f13.model": "il 20% scelto dal modello",
    "f13.l1": "recensione negativa, mancata",
    "f13.l2": "recensione negativa, intercettata",
    "f13.l3": "controllato",
    "f13.src": "1 punto ≈ 31 ordini di test. Tassi misurati su 31.064 ordini da aprile ad agosto 2018 (lift 2,13).",

    "c3.k": "Deep learning · PyTorch · Hugging Face · COCO 2014",
    "c3.h": "Un modello preaddestrato ha battuto di 4× il mio decoder da zero, addestrando lo 0,71% dei pesi.",
    "c3.p1": "Due modi per descrivere un'immagine a parole. Ho costruito un encoder EfficientNetV2-S con un decoder Transformer a 6 strati (29,3M di parametri) e l'ho confrontato con BLIP ottimizzato con LoRA, che addestra solo 1,77M di parametri. La lezione: il preaddestramento su 129M di coppie immagine–testo conta più dell'architettura.",
    "c3.tcap": "Qualità delle didascalie su COCO 2014",
    "model": "modello",
    "trained": "addestrati",
    "c3.m1": "EffNetV2 + Transformer",
    "c3.space": "Space su Hugging Face",
    "f14.t": "Esegui il modello su una tua immagine",
    "f14.drop": "Trascina qui un'immagine",
    "f14.click": "oppure clicca per sceglierne una",
    "f14.sample": "oppure usa la mia foto",
    "f14.src": "Gira sul mio Space Hugging Face (CPU gratuita). L'immagine viene inviata lì solo per generare la didascalia.",

    "res.h": "Ricerca e open source",
    "res.d": "Come si valuta un clustering quando non ci sono etichette, e quanto costa valutarlo? È la domanda dietro il mio pacchetto R e la mia ricerca.",
    "r1.k": "Pacchetto R su CRAN · coautore e maintainer · da 11/2025",
    "r1.h": "Ho riscritto discoCVI: 138× più veloce, con punteggi identici.",
    "r1.p1": "DISCO valuta i clustering basati sulla densità, punti di rumore inclusi. La versione 0.1.1 teneva in memoria diverse matrici di distanze n × n. Nella 0.2 ricavo tutto ciò che serve a DISCO dall'albero di fusione single-linkage del minimum spanning tree di mutual reachability: la memoria cresce linearmente e 100.000 punti richiedono 50 secondi.",
    "r1.p2": "Prima ancora, ho validato la prima implementazione in R su 8 dataset di benchmark, trovando e correggendo 3 bug. Una valutazione di 4.000 punti è passata da 45 mWh a 0,26 mWh di energia.",
    "r1.pub1": "Entezari A. (2026). <em>Fast and Memory-Light Evaluation of Density-Based Clusterings with the DISCO Index in R.</em> Preprint su arXiv.",
    "r1.pub2": "Articolo a firma singola su discoCVI, in revisione presso <em>The R Journal</em>.",
    "f21.time": "tempo",
    "f21.mem": "memoria di picco",
    "f21.src": "Scale logaritmiche. MacBook Pro M2 Pro, singolo thread, mediana di più esecuzioni. Punteggi identici in ogni confronto.",

    "r2.k": "Ricerca · con il Prof. Davide Chicco, University of Toronto · da 05/2026",
    "r2.h": "Qual è l'indice di clustering più green? Dipende da quanto sono grandi i tuoi dati.",
    "r2.p1": "Misuriamo energia, CO₂ e tempo di cinque indici di validazione basati sulla densità con CodeCarbon, su cinque dataset biomedici pubblici raggruppati con HDBSCAN: 525 esecuzioni in totale.",
    "r2.p2": "Su circa 170 pazienti, DBCV e DISCO sono i più economici. Su 1.000–1.250 pazienti costano circa 9 volte di più e diventano i più costosi, mentre CDbw e AUCC restano quasi costanti. Stiamo scrivendo un articolo con delle raccomandazioni.",
    "code": "Codice della ricerca",
    "f22.t": "Energia per esecuzione, per indice di validazione",
    "f22.src": "Energia media per esecuzione in mWh, misurata con CodeCarbon. Fonte: Green-computing-research.",

    "r3.k": "Provalo · DBSCAN · gira nel browser",
    "r3.h": "Crea dei cluster, e un po' di rumore.",
    "r3.p": "Clicca per aggiungere un gruppo di punti, o trascina per disegnare. Un punto con abbastanza vicini entro il raggio ε fa crescere un cluster; i punti isolati restano rumore. Sono proprio clustering come questo, rumore incluso, che DISCO valuta.",
    "r3.eps": "raggio ε",
    "r3.min": "punti min.",
    "r3.new": "nuovi dati",
    "r3.clear": "svuota",
    "f23.t": "Clustering basato sulla densità, dal vivo",

    "pr.h": "Altri progetti",
    "pr.d": "Progetti universitari e personali, ognuno con il codice su GitHub. Apri una riga per metodo e numeri.",
    "pr.ml": "machine learning",
    "pr.bi": "analisi e BI",
    "pr.sys": "sistemi e app",
    "pr.rows": "progetti",
    "pr.empty": "Nessun progetto di questo tipo.",
    "pr.all": "Tutti i repository su GitHub",
    "p0.n": "Pipeline ML automatizzata per segnali di mercato",
    "p0.r": "modelli",
    "p0.p1": "Pipeline end-to-end su GitHub Actions per oro ed EUR/USD: esecuzioni orarie, riaddestramento e validazione mensili del modello, avvisi Telegram e pubblicazione automatica di una dashboard su Cloudflare Pages.",
    "p0.p2": "Un ensemble di 4 modelli (LightGBM, XGBoost, HistGradientBoosting, MLP) con probabilità calibrate e cross-validation per serie temporali. Ho individuato e corretto 2 data leak (look-ahead) e aggiunto test walk-forward: solo un modello in profitto dopo i costi di trading e migliore di operazioni casuali può inviare avvisi.",
    "p0.priv": "Repository privato.",
    "p1.n": "Previsione dei prezzi delle case, King County",
    "p1.s": "KNIME · progetto di gruppo",
    "p1.p1": "Una pipeline KNIME su 21.612 vendite di case: feature engineering, trasformazione logaritmica, normalizzazione e split 70/30. Ho confrontato quattro modelli di regressione; il migliore è stato il random forest (R² di test 0,703, RMSE in cross-validation a 5 fold di 0,286 sul log del prezzo).",
    "p1.p2": "La PCA ha mantenuto 12 componenti (95% della varianza) e il K-Means ha individuato un segmento standard e uno premium (65% e 35% degli immobili).",
    "p1.fig": "R² sul test set, per modello",
    "p1.rf": "random forest",
    "p1.gbt": "gradient boosted trees",
    "p1.lr": "regressione lineare",
    "p1.pca": "regr. lineare su PCA",
    "p1.dt": "albero decisionale",
    "p2.n": "Prezzi e prestazioni degli smartphone",
    "p2.p1": "379 modelli di 16 marchi. Una regressione OLS sul log del prezzo spiega l'81,6% della varianza e misura l'effetto di RAM, memoria, batteria, fotocamera e marchio. La RAM è il predittore hardware più forte: circa +60 $ per GB al prezzo medio.",
    "p2.p2": "Isolation Forest ha segnalato 19 outlier (soprattutto modelli premium Apple e Samsung), i telefoni sotto i 400 $ sono stati ordinati per un indice di convenienza e le dashboard Power BI permettono di esplorare i prezzi per marchio.",
    "p3.n": "Video di tendenza su YouTube in 10 paesi",
    "p3.s": "Python · pandas · progetto di gruppo",
    "p3.r": "righe scartate",
    "p3.p1": "Ho unito i dati dei video di tendenza di 10 paesi (novembre 2017 – giugno 2018) con i file JSON delle categorie, rimosso 2.620 righe non valide e confrontato visualizzazioni, rapporto like/dislike, tag e orari di pubblicazione per paese.",
    "p4.n": "Rumore e regolarizzazione in LDA + KNN",
    "p4.tag": "tesi triennale",
    "p4.r": "dati puliti",
    "p4.p1": "La LDA classica fallisce in alta dimensione perché la matrice di dispersione intra-classe diventa mal condizionata. Ho implementato da zero una LDA regolarizzata ridge, proiettato MNIST su 9 dimensioni e classificato con KNN (k = 7): 91,75% di accuratezza sulle cifre pulite.",
    "p4.p2": "Poi ho aggiunto 5 tipi di rumore solo al test set. Il sale e pepe fa più danni; lo speckle quasi nessuno. Una sorpresa: una distorsione a zigzag più forte ha reso il modello più robusto.",
    "p4.fig": "calo massimo di accuratezza, per tipo di rumore",
    "p4.sp": "sale e pepe",
    "p4.ga": "gaussiano",
    "p4.bl": "sfocatura",
    "p5.n": "Simulazione dell'architettura CPU big.LITTLE",
    "p5.s": "JMT · modelli a code",
    "p5.r": "throughput",
    "p5.p1": "Un sistema big.LITTLE (core ad alte prestazioni e core a basso consumo) simulato con Java Modeling Tools, con tempi di servizio iperesponenziali per i task pesanti ed Erlang per quelli leggeri. Confrontando le probabilità di assegnazione, il throughput è massimo quando i task pesanti vanno ai core ad alte prestazioni.",
    "p6.n": "Sistema di gestione del database di un'accademia",
    "p6.s": "SQL · progettazione ER",
    "p6.r": "entità",
    "p6.p1": "Un database relazionale per un'accademia universitaria: personale e due tipi di studenti, prestito di dispositivi, lezioni e certificazioni, compiti con feedback, presenze, stipendi e fatturazione alle aziende. Lo schema codifica regole reali, come la restituzione dei dispositivi dopo 2 anni e un massimo di 5 lezioni per certificato.",
    "p7.n": "Flourish, un'app per le abitudini che fa crescere una pianta",
    "p7.r": "app iOS",
    "p7.p1": "Un'app iOS che trasforma le abitudini quotidiane in una pianta che cresce: completi i task e cresce, li salti e appassisce. Progettata secondo principi ADHD-friendly, dalla ricerca con gli utenti e un prototipo Figma fino a un'app SwiftUI e CoreData su TestFlight.",

    "path.h": "Esperienza e formazione",
    "path.work": "Esperienza",
    "path.edu": "Formazione",
    "tabriz": "Tabriz, Iran (da remoto)",
    "naples": "Napoli",
    "milan.it": "Milano",
    "caserta": "Caserta",
    "sa.1": "Sviluppato e valutato modelli di machine learning per la previsione delle vendite e della domanda, a partire da dati storici di vendita e transazionali.",
    "sa.2": "Curato preprocessing, feature engineering e analisi esplorativa, e implementato i modelli predittivi in Python e scikit-learn a supporto di previsioni aziendali e decisioni operative.",
    "sa.3": "Applicato algoritmi di clustering per segmentare i clienti in base al comportamento d'acquisto e individuare pattern di consumo dei prodotti.",
    "sa.4": "Analizzato dati produttivi e operativi per individuare inefficienze e rilevare anomalie, collaborando con data analyst e stakeholder aziendali per tradurre i requisiti in soluzioni di machine learning.",
    "apple.h": "Student Developer (user research e analisi di prodotto)",
    "apple.1": "Raccolto e analizzato dati degli utenti da questionari, interviste e test di usabilità, traducendo i risultati in requisiti per le funzionalità delle app.",
    "apple.2": "Analizzato i feedback dei tester sulle release TestFlight di 4 app del team per decidere quali funzionalità migliorare.",
    "apple.3": "Pianificato attività e scadenze, monitorato l'avanzamento e presentato le app finite; sviluppate con Swift, SwiftUI e Xcode, usando Git e GitHub in un team agile.",
    "msc.h": "Laurea magistrale in Data Science",
    "msc.o": "Università degli Studi di Milano-Bicocca",
    "msc.n": "Media 28,5/30 · laurea prevista a settembre 2027 · Erasmus all'Università di Amburgo, estate 2027.",
    "msc.c": "Machine Learning and Decision Models, Foundations of Deep Learning, Data Management and Visualization, Data Science Lab, Foundations of Computer Science.",
    "bsc.h": "Laurea triennale in Data Analytics (L-41, Statistica)",
    "bsc.n": "Voto finale 95/110 · tesi su rumore e regolarizzazione in LDA + KNN (§3).",
    "bsc.c": "Teoria della probabilità, Statistica inferenziale, Statistical Learning, Algebra lineare, Metodi numerici per l'analisi dei dati, Data Mining e Big Data.",

    "tk.h": "Strumenti, con le prove",
    "tk.d": "Niente barre di competenza. Ogni strumento è segnato dove l'ho usato davvero.",
    "f51.t": "Strumenti × progetti",
    "f51.hint": "punta uno strumento o un progetto",
    "f51.scroll": "scorri di lato →",
    "tk.also": "Inoltre",
    "tk.also.p": "pandas, NumPy, statsmodels, Matplotlib, Seaborn, ggplot2 · ensemble, PCA, clustering (K-Means, HDBSCAN), rilevamento di outlier, cross-validation · Transformers, fine-tuning con LoRA · SQLite, PostgreSQL · Git, Jupyter, RStudio, Xcode, Figma, CodeCarbon",
    "tk.lang": "Lingue",
    "l.fa": "Persiano",
    "l.tr": "Turco",
    "l.en": "Inglese",
    "l.it": "Italiano",
    "native": "madrelingua",
    "l.it.v": "B1 lettura, ascolto e scrittura · A2 parlato",
    "tk.cert": "Certificati",

    "ct.h": "Hai un dataset e una domanda? <em>Scrivimi.</em>",
    "ct.p": "Sono disponibile da subito per stage, contratti part-time e full-time come junior in data science e data analysis, a Milano, in ibrido o da remoto.",
    "cv.pdf": "CV (PDF)",
    "colophon": "Composto in Newsreader e IBM Plex. HTML, CSS e JavaScript semplici, nessun template. Ogni grafico è disegnato dai dati dei miei progetti.",
    "totop": "Torna su ↑",

    /* aria-labels / alt */
    "portrait.alt": "Amin Entezari con cappellino e occhiali, con un fiume alle spalle",
    "fig1.tools": "Evidenzia gli elementi per strumento",
    "fig1.aria": "Linea del tempo dal 2021 al 2027: laurea triennale in Data Analytics 2021–2025, Apple Developer Academy 2023–2024, Machine Learning Engineer Intern presso Shirin Asal Food Industrial Group 2024–2025, laurea magistrale in Data Science 2025–2027, discoCVI su CRAN dal 2025, ricerca sul green computing dal 2026 e dodici progetti.",
    "f11.seg": "Promessa di consegna",
    "f11.aria": "First Class: promessi 1 giorno, ne impiega 2, 100% in ritardo. Second Class: promessi 2, circa 4 reali, 80% in ritardo. Standard Class: promessi 4, circa 4 reali, 39,8% in ritardo.",
    "f12.aria": "50 quadrati, 8 evidenziati: 8 categorie su 50 generano l'84,6% del profitto",
    "c2.score": "Voto medio della recensione: 4,29 in orario, 2,57 in ritardo",
    "f13.seg": "Quali ordini controllare",
    "f21.seg": "Misura",
    "f21.aria": "Grafico log-log. La versione 0.1.1 impiega 18,6 secondi su 4.000 punti e non va oltre; la versione 0.2 impiega 0,134 secondi su 4.000 punti e 50 secondi su 100.000.",
    "f22.seg": "Dataset",
    "pr.filter": "Filtra i progetti",
    "p1.aria": "R² di test: random forest 0,703, gradient boosted trees 0,696, regressione lineare 0,663, regressione lineare su PCA 0,654, albero decisionale 0,620",
    "p4.aria": "Calo massimo di accuratezza per tipo di rumore: sale e pepe 81,5%, gaussiano 74,8%, zigzag 41,1%, sfocatura 34,3%, speckle 5,5%",
    "f51.aria": "Tabella strumenti per progetto",
  };

  const META = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content, cv: "cv.pdf", cvName: "Amin_Entezari_CV.pdf" },
    it: { title: "Amin Entezari · Data Scientist, Milano",
          desc: "Amin Entezari: Data Scientist e Machine Learning Engineer a Milano. Laurea magistrale in Data Science a Milano-Bicocca, coautore del pacchetto R discoCVI su CRAN. Supply chain, e-commerce, deep learning e ricerca sul clustering, con risultati interattivi.",
          cv: "cv-it.pdf", cvName: "Amin_Entezari_CV_IT.pdf" },
  };

  const attrOf = (el) => (el.tagName === "IMG" ? "alt" : "aria-label");

  function setLang(lang) {
    const it = lang === "it";
    document.querySelectorAll("[data-i]").forEach((el) => {
      const v = IT[el.dataset.i];
      if (v === undefined) return;
      if (el.__en === undefined) el.__en = el.innerHTML;
      el.innerHTML = it ? v : el.__en;
    });
    document.querySelectorAll("[data-ia]").forEach((el) => {
      const v = IT[el.dataset.ia], a = attrOf(el);
      if (v === undefined) return;
      if (el.__ena === undefined) el.__ena = el.getAttribute(a) || "";
      el.setAttribute(a, it ? v : el.__ena);
    });
    const m = META[lang];
    document.documentElement.lang = lang;
    document.title = m.title;
    document.querySelector('meta[name="description"]').content = m.desc;
    document.querySelectorAll('a[href="cv.pdf"], a[href="cv-it.pdf"]').forEach((a) => {
      a.setAttribute("href", m.cv);
      a.setAttribute("download", m.cvName);
    });
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("lang", lang); } catch {}
    window.dispatchEvent(new Event("langchange"));
  }

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  const browserIt = (navigator.language || "").toLowerCase().startsWith("it");
  const start = fromUrl === "it" || fromUrl === "en" ? fromUrl : saved || (browserIt ? "it" : "en");
  if (start === "it") setLang("it");

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => { if (document.documentElement.lang !== b.dataset.lang) setLang(b.dataset.lang); })
  );
  window.__IT_KEYS = Object.keys(IT);
})();
