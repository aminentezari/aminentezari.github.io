/* English ⇄ Italian switch.
   English lives in index.html; this file holds the Italian for each text block,
   keyed by the block's English HTML (whitespace-collapsed). Code-like text stays English. */
(() => {
  const IT = {
 "Milan": "Milano",
 "Try the model on your own image": "Prova il modello con una tua immagine",
 "<b>Drop an image</b> or click to choose one": "<b>Trascina un'immagine</b> o clicca per sceglierla",
 "Run the model": "Esegui il modello",
 "or use my photo": "oppure usa la mia foto",
 "Runs on my Hugging Face Space (free CPU). Your image is sent there only to be captioned.": "Gira sul mio Space Hugging Face (CPU gratuita). La tua immagine viene inviata lì solo per generare la didascalia.",
 "You can check 200 of these 1,000 orders. Which ones?": "Puoi controllare 200 di questi 1.000 ordini. Quali scegli?",
 "random 20%": "20% a caso",
 "model's top 20%": "top 20% del modello",
 "<i class=\"lg lg--bad\"></i>bad review, missed": "<i class=\"lg lg--bad\"></i>recensione negativa, persa",
 "<i class=\"lg lg--hit\"></i>bad review, caught": "<i class=\"lg lg--hit\"></i>recensione negativa, intercettata",
 "<i class=\"lg lg--chk\"></i>checked": "<i class=\"lg lg--chk\"></i>controllato",
 "1 dot ≈ 31 test orders · rates measured on 31,064 unseen orders": "1 punto ≈ 31 ordini di test · tassi misurati su 31.064 ordini mai visti",
 "<i aria-hidden=\"true\"></i>16 GB laptop RAM": "<i aria-hidden=\"true\"></i>RAM di un portatile da 16 GB",
 "Drag to see why O(n²) hurts": "Trascina per vedere perché O(n²) pesa",
 "one n × n distance matrix": "una matrice di distanze n × n",
 "n values (linear)": "n valori (lineare)",
 "try it · density-based clustering (DBSCAN) · runs in your browser": "prova · clustering basato sulla densità (DBSCAN) · gira nel tuo browser",
 "Make some clusters, and some noise.": "Crea dei cluster, e un po' di rumore.",
 "Click on the canvas to drop a group of points, or drag to paint. A point with enough neighbours inside the radius ε grows a cluster; points left alone stay noise. Clusterings like this one, noise included, are exactly what DISCO scores.": "Clicca sul canvas per aggiungere un gruppo di punti, oppure trascina per disegnare. Un punto con abbastanza vicini entro il raggio ε fa crescere un cluster; i punti isolati restano rumore. Clustering come questo, rumore incluso, sono proprio ciò che DISCO valuta.",
 "radius ε": "raggio ε",
 "min points": "punti min.",
 "new data": "nuovi dati",
 "clear": "svuota",
 "↔ point at the chart to travel in time": "↔ passa sul grafico per viaggiare nel tempo",
 "run the next cell": "esegui la cella successiva",
 "Skip to content": "Vai al contenuto",
 "About": "Chi sono",
 "Work": "Progetti",
 "Research": "Ricerca",
 "Timeline": "Percorso",
 "Skills": "Competenze",
 "Contact": "Contatti",
 "<span class=\"mono\">01</span>About": "<span class=\"mono\">01</span>Chi sono",
 "<span class=\"mono\">02</span>Work": "<span class=\"mono\">02</span>Progetti",
 "<span class=\"mono\">03</span>Research": "<span class=\"mono\">03</span>Ricerca",
 "<span class=\"mono\">04</span>Timeline": "<span class=\"mono\">04</span>Percorso",
 "<span class=\"mono\">05</span>Skills": "<span class=\"mono\">05</span>Competenze",
 "<span class=\"mono\">06</span>Contact": "<span class=\"mono\">06</span>Contatti",
 "I turn data into <mark>clear answers.</mark>": "Trasformo i dati in <mark>risposte chiare.</mark>",
 "Data Science MSc student at the University of Milano-Bicocca. I take data from messy to modelled to something people can decide with, using Python, R, SQL, Power BI, machine learning and deep learning.": "Studente magistrale in Data Science all'Università di Milano-Bicocca. Porto i dati dal disordine al modello, fino a qualcosa su cui le persone possono decidere, con Python, R, SQL, Power BI, machine learning e deep learning.",
 "See the work <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M6 13l6 6 6-6\"></path></svg>": "Guarda i progetti <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M6 13l6 6 6-6\"></path></svg>",
 "Download CV <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4v11M7 10l5 5 5-5M5 20h14\"></path></svg>": "Scarica il CV <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4v11M7 10l5 5 5-5M5 20h14\"></path></svg>",
 "<span class=\"pulse\" aria-hidden=\"true\"></span>Open to curricular internships &amp; junior roles · Data Analyst · Data Scientist · ML Engineer": "<span class=\"pulse\" aria-hidden=\"true\"></span>Disponibile per tirocini curriculari e ruoli junior · Data Analyst · Data Scientist · ML Engineer",
 "Numbers are only useful<br>when someone can <em>act</em> on them.": "I numeri sono utili solo<br>se qualcuno può <em>usarli</em> per decidere.",
 "The common thread: take a vague question (\"why are orders late?\"), find the data that answers it, and explain the answer so a non-technical person can act on it. I work just as happily on the dashboard as on the model behind it.": "Il filo conduttore: partire da una domanda vaga (\"perché gli ordini arrivano in ritardo?\"), trovare i dati che la risolvono e spiegare la risposta in modo che anche una persona non tecnica possa agire. Lavoro con lo stesso piacere sulla dashboard e sul modello che c'è dietro.",
 "MSc Data Science": "Laurea Magistrale in Data Science",
 "Milan, IT": "Milano, IT",
 "on-site · hybrid · remote": "in sede · ibrido · remoto",
 "8 rows × 1 columns": "8 righe × 1 colonna",
 "Selected work": "Progetti selezionati",
 "Case study · Supply chain analytics · Python · SQLite · Power BI": "Caso di studio · Analisi supply chain · Python · SQLite · Power BI",
 "57.3% of orders arrive late, and it isn't about <em>where</em> they ship.": "Il 57,3% degli ordini arriva in ritardo, e non dipende da <em>dove</em> vengono spediti.",
 "Using the DataCo Smart Supply Chain dataset, I set out to find what drives late deliveries and profit. The obvious suspect was geography, but late orders are just as common in <strong>every market</strong>. The real cause is <strong>unrealistic delivery promises by shipping mode</strong>: the schedule was wrong, not the route.": "Usando il dataset DataCo Smart Supply Chain ho cercato cosa determina i ritardi di consegna e il profitto. Il primo sospettato era la geografia, ma i ritardi sono altrettanto frequenti in <strong>ogni mercato</strong>. La vera causa sono <strong>tempi di consegna promessi irrealistici per modalità di spedizione</strong>: era sbagliata la promessa, non il percorso.",
 "On the profit side, an ABC analysis showed the business depends on a handful of categories: <strong>8 of 50 categories generate 84.6% of profit</strong>.": "Sul lato del profitto, un'analisi ABC ha mostrato che il business dipende da poche categorie: <strong>8 categorie su 50 generano l'84,6% del profitto</strong>.",
 "<span>01</span>Cleaned 180k order lines with pandas": "<span>01</span>Pulizia di 180k righe d'ordine con pandas",
 "<span>02</span>Wrote 7 business queries in SQL (SQLite)": "<span>02</span>7 query di business in SQL (SQLite)",
 "<span>03</span>Built an interactive Power BI dashboard": "<span>03</span>Dashboard interattiva in Power BI",
 "View the repository": "Vedi il repository",
 "order lines": "righe d'ordine",
 "62,897": "62.897",
 "shipped orders": "ordini spediti",
 "SQL queries": "query SQL",
 "share of orders by delivery status": "quota di ordini per stato di consegna",
 "57.3% late": "57,3% in ritardo",
 "42.7%": "42,7%",
 "↳ the same pattern in every market, so the cause is the shipping-mode promise": "↳ lo stesso schema in ogni mercato: la causa è la promessa per modalità di spedizione",
 "product categories · ■ = top 8 by profit": "categorie di prodotto · ■ = top 8 per profitto",
 "<b>8</b> of 50 categories → <b>84.6%</b> of profit": "<b>8</b> categorie su 50 → <b>84,6%</b> del profitto",
 "More projects": "Altri progetti",
 "all": "tutti",
 "analytics &amp; bi": "analisi &amp; bi",
 "apps &amp; systems": "app &amp; sistemi",
 "project": "progetto",
 "result": "risultato",
 "Olist e-commerce: delivery, customers &amp; reviews": "Olist e-commerce: consegne, clienti &amp; recensioni",
 "<b>2.13×</b> lift": "<b>2,13×</b> lift",
 "End-to-end analysis of ~99,000 orders from the Olist Brazilian marketplace (2016–2018): SQL modelling in PostgreSQL, EDA, customer segmentation, a <strong>bad-review prediction model</strong>, an Excel business case and a four-page Power BI dashboard.": "Analisi end-to-end di ~99.000 ordini del marketplace brasiliano Olist (2016–2018): modellazione SQL in PostgreSQL, EDA, segmentazione dei clienti, un <strong>modello di previsione delle recensioni negative</strong>, un business case in Excel e una dashboard Power BI di quattro pagine.",
 "top 20% risk · bad reviews": "top 20% di rischio · recensioni negative",
 "18.6%": "18,6%",
 "other 80% · bad reviews": "altro 80% · recensioni negative",
 "6.3%": "6,3%",
 "↳ checking only the riskiest 20% of orders catches 42.5% of bad reviews, tested on 31,064 unseen orders": "↳ controllando solo il 20% degli ordini più a rischio si intercetta il 42,5% delle recensioni negative, testato su 31.064 ordini mai visti",
 "Late orders are only 8.1% of deliveries but average a <strong>2.57</strong> review score against <strong>4.29</strong> on time. 97% of customers buy once, and high-value one-time buyers bring 61.4% of revenue.": "Gli ordini in ritardo sono solo l'8,1% delle consegne, ma hanno un voto medio di <strong>2,57</strong> contro <strong>4,29</strong> di quelli puntuali. Il 97% dei clienti compra una sola volta e gli acquirenti singoli ad alto valore portano il 61,4% del fatturato.",
 "Code": "Codice",
 "Image captioning on COCO 2014": "Image captioning su COCO 2014",
 "<b>36.5</b> BLEU-4": "<b>36,5</b> BLEU-4",
 "36.5": "36,5",
 "Two ways to describe an image in words. I built an <strong>EfficientNetV2-S encoder with a 6-layer Transformer decoder</strong> (29.3M parameters) and compared it with <strong>BLIP fine-tuned with LoRA</strong>, which trains only 1.77M parameters. The demo runs on Hugging Face Spaces.": "Due modi per descrivere un'immagine a parole. Ho costruito un <strong>encoder EfficientNetV2-S con un decoder Transformer a 6 livelli</strong> (29,3M di parametri) e l'ho confrontato con <strong>BLIP con fine-tuning LoRA</strong>, che addestra solo 1,77M di parametri. La demo gira su Hugging Face Spaces.",
 "9.4": "9,4",
 "↳ fine-tuning a pretrained model scored ~4× higher while training 16× fewer parameters": "↳ il fine-tuning di un modello pre-addestrato ha ottenuto un punteggio ~4× più alto addestrando 16× meno parametri",
 "Live demo": "Demo live",
 "Financial news sentiment &amp; price direction": "Sentiment delle notizie finanziarie &amp; direzione del prezzo",
 "<b>Live</b> in production": "<b>Live</b> in produzione",
 "A pipeline that collects financial news, scores its sentiment with <strong>FinBERT</strong> and predicts the direction of the stock price. It is deployed and running on a cloud Linux server, not just in a notebook.": "Una pipeline che raccoglie notizie finanziarie, ne valuta il sentiment con <strong>FinBERT</strong> e prevede la direzione del prezzo delle azioni. È in esecuzione su un server cloud Linux, non solo in un notebook.",
 "news feed": "feed di notizie",
 "direction model": "modello di direzione",
 "Noise vs. regularization in LDA &amp; KNN <small>BSc thesis</small>": "Rumore vs. regolarizzazione in LDA &amp; KNN <small>tesi triennale</small>",
 "<b>97%</b> accuracy": "<b>97%</b> accuratezza",
 "How do noise and the regularization parameter interact? I tested LDA and KNN classifiers on MNIST under <strong>5 different noise types</strong> to see how robust each model stays as the data gets dirtier.": "Come interagiscono rumore e parametro di regolarizzazione? Ho testato i classificatori LDA e KNN su MNIST con <strong>5 tipi di rumore diversi</strong> per vedere quanto restano robusti man mano che i dati peggiorano.",
 "King County house price prediction": "Previsione dei prezzi delle case (King County)",
 "Regression": "Regressione",
 "Built and compared regression models with EDA, feature engineering and careful model evaluation.": "Ho costruito e confrontato modelli di regressione con EDA, feature engineering e una valutazione accurata dei modelli.",
 "Global smartphone price analysis": "Analisi globale dei prezzi degli smartphone",
 "Analysed phone prices by brand and market in Python, then built an interactive Power BI dashboard to explore them.": "Ho analizzato i prezzi dei telefoni per marca e mercato in Python, poi ho costruito una dashboard interattiva in Power BI per esplorarli.",
 "YouTube trending videos <small>team · Bicocca</small>": "Video di tendenza su YouTube <small>team · Bicocca</small>",
 "Engagement": "Coinvolgimento",
 "University team project: analysed trending-video data to find patterns in audience engagement.": "Progetto universitario di gruppo: analisi dei dati dei video di tendenza per individuare pattern di coinvolgimento del pubblico.",
 "Academy database management system": "Sistema di gestione database per un'accademia",
 "SQL · ER design": "SQL · progettazione ER",
 "10 entities": "10 entità",
 "Designed and implemented a relational database for a university academy: people (staff, regular and external students), device loans, lectures and certifications, assignments with feedback, attendance, salaries and company billing. The ER model encodes real business rules, such as returning devices after 2 years and a cap of 5 lectures per certificate.": "Ho progettato e implementato un database relazionale per un'accademia universitaria: persone (staff, studenti regolari ed esterni), prestiti di dispositivi, lezioni e certificazioni, compiti con feedback, presenze, stipendi e fatturazione alle aziende. Il modello ER traduce regole di business reali, come la restituzione dei dispositivi dopo 2 anni e un massimo di 5 lezioni per certificato.",
 "big.LITTLE CPU architecture simulation": "Simulazione di un'architettura CPU big.LITTLE",
 "JMT · queueing models": "JMT · modelli a code",
 "Simulated a big.LITTLE system (high-performance and energy-efficient cores) with Java Modeling Tools, using hyperexponential and Erlang service times. I compared task-assignment probabilities and measured throughput and response time: performance is best when heavy tasks go to the high-performance cores.": "Ho simulato un sistema big.LITTLE (core ad alte prestazioni e a basso consumo) con Java Modeling Tools, usando tempi di servizio iperesponenziali ed Erlang. Ho confrontato diverse probabilità di assegnazione dei task misurando throughput e tempo di risposta: le prestazioni sono migliori quando i task pesanti vanno ai core ad alte prestazioni.",
 "Flourish: habit tracker that grows a plant <small>Apple Academy</small>": "Flourish: un habit tracker che fa crescere una pianta <small>Apple Academy</small>",
 "iOS app": "app iOS",
 "An iOS app that turns daily habits into a growing plant: complete tasks and it grows, miss them and it wilts. Designed with ADHD-friendly principles, from user research and a Figma prototype to a SwiftUI and CoreData app on TestFlight.": "Un'app iOS che trasforma le abitudini quotidiane in una pianta che cresce: completi i task e cresce, li salti e appassisce. Progettata secondo principi ADHD-friendly, dalla ricerca con gli utenti e un prototipo Figma fino a un'app SwiftUI e CoreData su TestFlight.",
 "No projects of this type.": "Nessun progetto di questo tipo.",
 "rows · click a row to expand": "righe · clicca su una riga per espandere",
 "All repositories on GitHub": "Tutti i repository su GitHub",
 "Research, papers &amp; open source": "Ricerca, pubblicazioni &amp; open source",
 "arXiv preprint · Nov 2026 · cs.LG · stat.CO · sole author": "preprint arXiv · nov 2026 · cs.LG · stat.CO · unico autore",
 "DISCO scores density-based clusterings, including their noise points, but a direct implementation keeps several <strong>n × n</strong> distance matrices in memory. I showed that everything DISCO needs can be read from the <strong>single-linkage merge tree of the mutual-reachability minimum spanning tree</strong>. The scores stay exact, memory becomes <strong>linear in n</strong>, and the method ships in discoCVI 0.2.0 on CRAN.": "DISCO valuta i clustering basati sulla densità, inclusi i punti di rumore, ma un'implementazione diretta tiene in memoria diverse matrici di distanza <strong>n × n</strong>. Ho dimostrato che tutto ciò che serve a DISCO si può leggere dall'<strong>albero di fusione single-linkage del minimum spanning tree di mutual reachability</strong>. I punteggi restano esatti, la memoria diventa <strong>lineare in n</strong> e il metodo è incluso in discoCVI 0.2.0 su CRAN.",
 "memory <span class=\"mem__old\">O(n²)</span><i>→</i><span class=\"mem__new\">O(n)</span>": "memoria <span class=\"mem__old\">O(n²)</span><i>→</i><span class=\"mem__new\">O(n)</span>",
 "Entezari A. (2026). arXiv:2611.25114 [cs.LG] · 12 pages, 4 figures": "Entezari A. (2026). arXiv:2611.25114 [cs.LG] · 12 pagine, 4 figure",
 "Read on arXiv": "Leggi su arXiv",
 "vs previous version": "rispetto alla versione precedente",
 "faster · 500–4,000 points": "più veloce · 500–4.000 punti",
 "vs Python reference": "rispetto al riferimento Python",
 "faster · 500–8,000 points": "più veloce · 500–8.000 punti",
 "100,000 points": "100.000 punti",
 "under 200 MB of memory": "meno di 200 MB di memoria",
 "exactness": "esattezza",
 "max gap to the Python reference": "scarto massimo dal riferimento Python",
 "2026 → now · with Prof. Davide Chicco, University of Toronto": "2026 → oggi · con il Prof. Davide Chicco, University of Toronto",
 "What does it cost the planet to validate a clustering?": "Quanto costa al pianeta validare un clustering?",
 "Clustering results are checked with validation scores, but what those scores cost to compute is rarely measured. I benchmark five density-based scores for <strong>energy (Wh)</strong>, <strong>carbon footprint (gCO₂eq)</strong> and <strong>runtime</strong> with CodeCarbon, applying HDBSCAN to biomedical datasets. We are co-authoring a paper with green-computing recommendations.": "I risultati di un clustering si verificano con indici di validazione, ma il loro costo computazionale si misura raramente. Confronto cinque indici basati sulla densità per <strong>energia (Wh)</strong>, <strong>impronta di carbonio (gCO₂eq)</strong> e <strong>tempo di esecuzione</strong> con CodeCarbon, applicando HDBSCAN a dataset biomedici. Stiamo scrivendo insieme un articolo con raccomandazioni di green computing.",
 "seconds": "secondi",
 "Research code": "Codice della ricerca",
 "2025 · R package · CRAN": "2025 · pacchetto R · CRAN",
 "I implemented the <strong>DISCO</strong> metric for internal clustering evaluation in R, validated it on <strong>8 benchmark datasets</strong>, and <strong>found and fixed 3 implementation bugs</strong>. I'm co-author and maintainer; version 0.2.0 implements the fast method from my preprint.": "Ho implementato la metrica <strong>DISCO</strong> per la valutazione interna dei clustering in R, l'ho validata su <strong>8 dataset di benchmark</strong> e ho <strong>trovato e corretto 3 bug di implementazione</strong>. Sono coautore e maintainer; la versione 0.2.0 implementa il metodo veloce del mio preprint.",
 "Where I've been, on one axis.": "Dove sono stato, su un solo asse.",
 "BSc Data Analytics (Statistics)": "Laurea Triennale in Data Analytics (Statistica)",
 "Univ. della Campania L. Vanvitelli · GPA 3.45/4": "Univ. della Campania L. Vanvitelli · GPA 3,45/4",
 "Apple Developer Academy · Naples": "Apple Developer Academy · Napoli",
 "Data Analysis Intern": "Stagista in analisi dei dati",
 "Univ. of Milano-Bicocca · avg 28.5/30": "Univ. di Milano-Bicocca · media 28,5/30",
 "Research Collaborator": "Collaboratore di ricerca",
 "with Prof. D. Chicco · green computing": "con il Prof. D. Chicco · green computing",
 "05/26 – now": "05/26 – oggi",
 "Erasmus exchange": "Scambio Erasmus",
 "University of Hamburg": "Università di Amburgo",
 "summer 2027": "estate 2027",
 "today": "oggi",
 "<i class=\"k k--edu\"></i>education": "<i class=\"k k--edu\"></i>formazione",
 "<i class=\"k k--work\"></i>work": "<i class=\"k k--work\"></i>lavoro",
 "<i class=\"k k--res\"></i>research": "<i class=\"k k--res\"></i>ricerca",
 "<i class=\"k k--plan\"></i>planned": "<i class=\"k k--plan\"></i>pianificato",
 "Data Collection, Cleaning &amp; Analysis Intern": "Stagista in raccolta, pulizia e analisi dei dati",
 "Tracked daily steel prices and prepared the <strong>weekly sales reports</strong> for management.": "Monitoraggio giornaliero dei prezzi dell'acciaio e preparazione dei <strong>report settimanali sulle vendite</strong> per la direzione.",
 "Collected, validated and cleaned sales and inventory data to keep analysis trustworthy.": "Raccolta, validazione e pulizia dei dati di vendita e di magazzino per un'analisi affidabile.",
 "Ran EDA to spot trends, patterns and anomalies for operational decisions.": "EDA per individuare trend, pattern e anomalie a supporto delle decisioni operative.",
 "Built <strong>automated ETL reporting workflows</strong> that cut manual work and made deliverables consistent.": "Creazione di <strong>workflow ETL di reportistica automatizzati</strong> che hanno ridotto il lavoro manuale e reso coerenti i deliverable.",
 "Prepared dashboards and summaries for non-technical stakeholders.": "Dashboard e sintesi per stakeholder non tecnici.",
 "09/2023 – 05/2024 · Naples, Italy": "09/2023 – 05/2024 · Napoli, Italia",
 "Ran user-needs research and turned the findings into app requirements.": "Ricerca sui bisogni degli utenti e traduzione dei risultati in requisiti per le app.",
 "Built Swift apps in <strong>international, cross-functional agile teams</strong> with designers and developers.": "Sviluppo di app in Swift in <strong>team agili internazionali e interfunzionali</strong> con designer e sviluppatori.",
 "Worked with iterative code reviews, Git and GitHub.": "Code review iterative, Git e GitHub.",
 "09/2025 – 09/2027 (expected) · Milan": "09/2025 – 09/2027 (prevista) · Milano",
 "University of Milano-Bicocca · avg 28.5/30": "Università di Milano-Bicocca · media 28,5/30",
 "Erasmus exchange at the University of Hamburg, summer 2027.": "Scambio Erasmus all'Università di Amburgo, estate 2027.",
 "Toolkit": "Strumenti",
 "Python · R · SQL · T-SQL · MATLAB · Swift <span class=\"dim\">(basic)</span>": "Python · R · SQL · T-SQL · MATLAB · Swift <span class=\"dim\">(base)</span>",
 "Data collection · cleaning · EDA · statistics · visualization · ETL · data quality · reporting": "Raccolta dati · pulizia · EDA · statistica · visualizzazione · ETL · qualità dei dati · reportistica",
 "Classification · regression · clustering (K-Means, HDBSCAN) · feature engineering · tuning · evaluation": "Classificazione · regressione · clustering (K-Means, HDBSCAN) · feature engineering · tuning · valutazione",
 "Power BI · advanced Excel (pivot tables, formulas) · dashboards · KPI reporting": "Power BI · Excel avanzato (tabelle pivot, formule) · dashboard · reportistica KPI",
 "pandas · NumPy · scikit-learn · hdbscan · CodeCarbon · Git/GitHub · Jupyter · RStudio · Linux VPS deployment": "pandas · NumPy · scikit-learn · hdbscan · CodeCarbon · Git/GitHub · Jupyter · RStudio · deploy su VPS Linux",
 "languages <span class=\"dim\">· CEFR</span>": "lingue <span class=\"dim\">· QCER</span>",
 "native": "madrelingua",
 "Persian": "Persiano",
 "Turkish": "Turco",
 "English": "Inglese",
 "Italian": "Italiano",
 "B1 read/write · A2 speaking": "B1 lettura/scrittura · A2 parlato",
 "certificates": "certificati",
 "Python Pandas certification": "Certificazione Python Pandas",
 "Have data that needs<br><em>a clear answer?</em>": "Hai dei dati che aspettano<br><em>una risposta chiara?</em>",
 "I'm looking for curricular internships and junior roles as a Data Analyst, Data Scientist or ML Engineer in Milan, hybrid or remote.": "Cerco tirocini curriculari e ruoli junior come Data Analyst, Data Scientist o ML Engineer a Milano, in modalità ibrida o da remoto.",
 "copy": "copia",
 "Out[7]: <span>'Based in Milan · usually reachable by email'</span>": "Out[7]: <span>'Base a Milano · facilmente raggiungibile via email'</span>",
 "Kernel: handwritten HTML · CSS · JS <span class=\"idle\">● idle</span>": "Kernel: HTML · CSS · JS scritti a mano <span class=\"idle\">● inattivo</span>",
 "↑ back to top": "↑ torna su",
 "I started with a Bachelor's in Data Analytics (Statistics) in Caserta, and I'm now doing a Master's in Data Science in Milan. Along the way I prepared weekly sales reports for a steel trading company, built apps in international teams at the Apple Developer Academy, and became co-author of an R package on CRAN. I have also published a preprint on arXiv.": "Ho iniziato con una Laurea Triennale in Data Analytics (Statistica) a Caserta e ora frequento la Laurea Magistrale in Data Science a Milano. Nel frattempo ho preparato i report settimanali sulle vendite per un'azienda di commercio dell'acciaio, ho sviluppato app in team internazionali all'Apple Developer Academy e sono diventato coautore di un pacchetto R su CRAN. Ho anche pubblicato un preprint su arXiv."
};

  const META = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content, cv: "cv.pdf", cvName: "Amin_Entezari_CV.pdf" },
    it: { title: "Amin Entezari · Data Scientist, Milano",
          desc: "Amin Entezari: studente magistrale in Data Science all'Università di Milano-Bicocca. Analisi dei dati, machine learning e deep learning, dalla pulizia dei dati a risultati utilizzabili. Disponibile per tirocini e ruoli junior.",
          cv: "cv-it.pdf", cvName: "Amin_Entezari_CV_IT.pdf" },
  };
  const norm = (h) => h.replace(/\s+/g, " ").trim();
  const swapped = [];

  function setLang(lang) {
    if (lang === "it" && !swapped.length) {
      document.querySelectorAll("body *:not(script):not(style)").forEach((el) => {
        if (el.closest("svg") || el.closest("[data-dyn]")) return;
        const v = IT[norm(el.innerHTML)];
        if (v === undefined) return;
        el.__en = el.innerHTML;
        el.innerHTML = v;
        swapped.push(el);
      });
    } else if (lang === "en") {
      swapped.forEach((el) => { el.innerHTML = el.__en; delete el.__en; });
      swapped.length = 0;
    }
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
    window.dispatchEvent(new Event("resize")); // re-place the Gantt "today" line
    window.dispatchEvent(new Event("langchange")); // re-render live widgets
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
})();
