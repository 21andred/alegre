/* =========================================================
   ALEGRE MILANO — script principale
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Configurazione ---------- */
  // Link del sistema di prenotazione effettivo (TheFork, Sevenrooms, ecc.).
  // Se vuoto, i pulsanti "Prenota" portano alla sezione contatti.
  var BOOKING_URL = "";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Traduzioni ---------- */
  var I18N = {
    it: {
      "cat.secondi": "Secondi",
      "cat.primi": "Primi",
      "cat.antipasti": "Antipasti",
      "chef.role": "Lo chef",
      "cat.c.keys": "Cene · Brand · Incontri",
      "cat.b.keys": "Stampa · Party privati · MOYSA",
      "cat.a.keys": "Concerti · Tour · Stadi · Crew",
      "skip": "Vai al contenuto",
      "my.claim": "Due piani,<br><em>una sola serata.</em>",
      "my.foot1": "Ristorante · Club",
      "my.scene.label": "Al piano di sopra",
      "my.scene.title": "Sotto si cena. <em>Sopra, la serata continua.</em>",
      "my.scene.body": "Al piano terra c'è Alegre. Al piano di sopra c'è il <span class=\"moysa-word\">MOYSA</span> Club: un altro spazio, un'altra atmosfera, senza dover cambiare indirizzo. Basta una rampa di scale per passare dal dessert al primo drink.",
      "my.floors.title": "I due piani",
      "my.f1.n": "Primo piano",
      "my.f1": "Mixology, musica e DJ set, tra le sale e il giardino interno.",
      "my.f0.n": "Piano terra",
      "my.f0.t": "Ristorante",
      "my.f0": "Il fun dining: colazione internazionale, pranzo e cene per gruppi.",
      "my.hub.label": "Music hub",
      "my.hub.title": "Dove nasce <em>la musica.</em>",
      "cat.corp.label": "Per le aziende",
      "cat.corp.title": "Feste aziendali <em>con il ritmo di Alegre.</em>",
      "cat.corp.body": "La cucina e l'atmosfera delle nostre serate, portate nel tuo evento o accolte negli spazi di MOYSA.",
      "cat.corp.keys": "Feste aziendali · Cene di gala · Lanci di prodotto · Eventi per brand",
      "cuc.sig.label": "Signature",
      "cuc.sig.title": "Cinque piatti <em>per cominciare.</em>",
      "cuc.cta.title": "La carta completa <em>ti aspetta.</em>",
      "cat.cta.short": "Preventivo",
      "cat.title": "Dal nostro tavolo <em>al backstage.</em>",
      "cat.lead": "Ogni giorno, ad Alegre, cuciniamo per gli artisti e le crew che passano da MOYSA. Quando la musica va in tour, veniamo con lei.",
      "cat.cta": "Richiedi un preventivo",
      "cat.cta2": "Per chi abbiamo cucinato",
      "cat.cta2.short": "Artisti",
      "cat.intro.label": "Perché Alegre",
      "cat.intro.title": "Il backstage <em>lo conosciamo da dentro.</em>",
      "cat.intro.body1": "Artisti, management e crew sono i nostri ospiti di tutti i giorni. Il nostro catering è nato con la musica.",
      "cat.areas.label": "Cosa facciamo",
      "cat.areas.title": "Tre modi di portare <em>Alegre altrove.</em>",
      "cat.a.label": "Artisti e concerti",
      "cat.a.title": "Dove c'è un palco, <em>c'è la nostra cucina.</em>",
      "cat.b.label": "Eventi",
      "cat.b.title": "Quando il cibo <em>è parte dell'evento.</em>",
      "cat.c.label": "Aziende",
      "cat.c.title": "Su misura, <em>anche per il corporate.</em>",
      "cat.art.label": "Abbiamo cucinato per",
      "cat.art.title": "Sui palchi <em>più grandi d'Italia.</em>",
      "cat.art.venue": "Concerti allo Stadio San Siro, Milano",
      "cat.cli.label": "Eventi e aziende",
      "cat.cli.title": "Chi ha scelto <em>Alegre per i suoi eventi.</em>",
      "cat.steps.label": "Come lavoriamo",
      "cat.steps.title": "Dalla prima telefonata <em>all'ultimo piatto.</em>",
      "cat.s1.t": "Ascolto",
      "cat.s1": "Ci racconti l'evento.",
      "cat.s2.t": "Proposta",
      "cat.s2": "Un menu su misura, per ogni esigenza.",
      "cat.s3.t": "Organizzazione",
      "cat.s3": "Logistica, tempi e servizio.",
      "cat.s4.t": "Servizio",
      "cat.s4": "Al resto pensiamo noi.",
      "cat.q.label": "Preventivo",
      "cat.q.title": "Raccontaci <em>il tuo evento.</em>",
      "cat.q.body": "Ti rispondiamo con una proposta su misura.",
      "tb.service": "Servizio",
      "tb.s.breakfast": "Colazione internazionale (9:00 – 11:30)",
      "tb.s.lunch": "Pranzo (dalle 12:00)",
      "tb.s.event": "Cena o evento privato (gruppi, min. 15 persone)",
      "tb.event.note": "Le cene non sono aperte al pubblico: sono riservate a eventi privati per gruppi da almeno 15 persone.",
      "tb.etype": "Tipo di evento",
      "tb.e.grad": "Laurea",
      "tb.e.corp": "Evento aziendale",
      "tb.e.other": "Altra occasione privata",
      "tb.formula": "Formula",
      "tb.f1": "Cena + serata",
      "tb.f1.d": "Menu placé al tavolo, nello spazio del ristorante.",
      "tb.f2": "Standing al MOYSA Club",
      "tb.f2.d": "Finger food al piano di sopra, per esempio con DJ set.",
      "tb.h.lunch": "Dalle 12:00, prenotazioni ogni 15 minuti",
      "tb.h.event": "Solo gruppi privati, min. 15 persone",
      "hours.label": "Orari e formule",
      "hours.breakfast": "Uova di cascina, omelette, yogurt e granola, succhi e juice shot.",
      "hours.lunch": "Prenotazioni ogni 15 minuti.",
      "hours.event.time": "Solo gruppi · min. 15 persone",
      "hours.event": "Cene ed eventi privati",
      "hours.event.body": "Le cene non sono aperte al pubblico: sono riservate a chi organizza un evento, come lauree ed eventi aziendali. Due formule:",
      "hours.cta": "Organizza un evento",
      "tb.label": "Prenotazioni",
      "tb.title": "Prenota <em>il tuo tavolo.</em>",
      "tb.lead": "Colazione internazionale, pranzo o un evento privato per il tuo gruppo. Ti ricontattiamo per confermare la prenotazione.",
      "todo.tb": "Giorni di apertura e tempi di conferma da definire",
      "tb.time": "Ora",
      "tb.guests": "Persone",
      "tb.more": "Più di 8",
      "tb.msg": "Note (allergie, occasioni speciali, richieste)",
      "tb.send": "Richiedi il tavolo",
      "thanks.tb.title": "Grazie, <em>abbiamo ricevuto la tua richiesta.</em>",
      "thanks.tb.body": "Ti ricontatteremo al più presto per confermare il tavolo.",
      "f.name": "Nome e cognome",
      "f.company": "Azienda / produzione",
      "f.phone": "Telefono",
      "f.type": "Tipo di evento",
      "f.type.a": "Concerto, tour o produzione",
      "f.type.b": "Presentazione o evento privato",
      "f.type.c": "Evento aziendale",
      "f.type.d": "Altro",
      "f.date": "Data",
      "f.place": "Luogo / città",
      "f.guests": "Numero di persone",
      "f.msg": "Raccontaci l'evento",
      "f.privacy": "Acconsento al trattamento dei dati per ricevere una risposta alla mia richiesta.",
      "f.send": "Invia la richiesta",
      "todo.artists": "Verificare autorizzazione a citare gli artisti e dettagli degli eventi",
      "todo.clients": "Elenco aziende ed eventi da inserire",
      "todo.privacy": "Collegare l'informativa privacy",
      "thanks.title": "Grazie, <em>abbiamo ricevuto la tua richiesta.</em>",
      "thanks.body": "Ti risponderemo al più presto con una proposta su misura.",
      "thanks.home": "Torna al sito",
      "home.cat.label": "Catering",
      "home.cat.title": "Dal nostro tavolo <em>al backstage.</em>",
      "home.cat.body": "Ad Alegre cuciniamo ogni giorno per artisti, produzioni e crew di MOYSA, e li seguiamo fuori: dai concerti negli stadi alle presentazioni e agli eventi privati.",
      "home.cat.cta": "Scopri il catering",
      "nav.concept": "Concept", "nav.space": "Spazi", "nav.food": "Cucina",
      "nav.menu": "Menu", "nav.contact": "Contatti",
      "cta.book": "Prenota", "cta.bookTable": "Prenota un tavolo", "cta.menu": "Scopri il menu",
      "cta.fullmenu": "Il menu completo",
      "hero.claim": "A different kind of dining experience.",
      "hero.scroll": "Scopri",

      "concept.label": "Il concept",
      "concept.title": "Non solo un ristorante. <em>Un luogo da <span class=\"brush\">vivere</span>.</em>",
      "concept.fun": "Fun dining è",
      "rot.1": "curiosità.", "rot.2": "convivialità.", "rot.3": "musica.", "rot.4": "sorpresa.", "rot.5": "leggerezza.",
      "concept.body": "La cura e la precisione della grande cucina, senza la sua rigidità. Ad Alegre si condivide, si assaggia, si resta un po' di più. Un ambiente sereno ma elevato, nato dentro MOYSA, dove la tavola incontra la musica e il design.",
      "pillar.food.t": "Una cucina senza confini",
      "pillar.food": "Riferimenti internazionali e sapori riconoscibili, in combinazioni inattese.",
      "pillar.exp.t": "Curato, mai rigido",
      "pillar.exp": "Qualità, scoperta e convivialità nello stesso gesto.",
      "pillar.music.t": "Nato dentro MOYSA",
      "pillar.music": "Un hub musicale e uno studio di registrazione come casa.",
      "pillar.space.t": "Natura e materia",
      "pillar.space": "Legno, spighe, luce calda e una terrazza tra verde e tecnologia.",

      "scene.label": "Una sera ad Alegre",
      "scene.title": "Si comincia a tavola. <em>Poi, si vedrà.</em>",
      "scene.body": "Un brindisi che si allunga, un piatto che passa di mano in mano, la musica che cresce piano. Ad Alegre la cena non ha un orario di fine: ha un ritmo. E a un certo punto, senza accorgertene, sei già dentro la serata.",
      "scene.soundOn": "Attiva l'audio", "scene.soundOff": "Disattiva l'audio",

      "spaces.label": "Gli spazi",
      "spaces.title": "Tre anime, <em>un indirizzo.</em>",
      "spaces.lead": "Ogni ambiente ha il suo ritmo. Scegli il tuo, o lasciati portare dalla serata.",
      "space.r.t": "Il Ristorante",
      "space.r": "Un ambiente sereno ma elevato, dove è nato il nostro concetto di cucina. Luce morbida, legno e una parete di spighe che accompagna la cena.",
      "space.r.note": "Colazione · Pranzo · Cene di gruppo",
      "space.r.title": "Dove è nato <em>il Fun Dining.</em>",
      "space.r2": "Al centro del tavolo arrivano tanti piatti piccoli da condividere: si assaggia, si passa, si ordina ancora.",
      "space.d.t": "Il Dehor",
      "space.d": "La terrazza dove natura e tecnologia si incontrano. Il bancone è stampato in 3D con materiali recuperati: un dettaglio che racconta il nostro modo di guardare alla sostenibilità.",
      "space.d.note": "All'aria aperta",
      "space.d.title": "Natura e tecnologia, <em>all'aperto.</em>",
      "space.c.t": "MOYSA Club",
      "space.c": "Al piano di sopra c'è il MOYSA Club: mixology, musica e il nostro finger food, tra le sale e i giardini. La serata continua senza cambiare indirizzo.",
      "space.c.note": "Club privato",
      "space.c.title": "Quando la cena <em>diventa serata.</em>",

      "food.label": "La cucina",
      "food.title": "Creatività <em>in ogni piatto.</em>",
      "food.lead": "Un viaggio senza confini: culture diverse, combinazioni inattese, una visione riconoscibile. Piatti piccoli da condividere e portate da gustare con calma.",
      "cat.piccoli": "Piatti piccoli", "cat.grandi": "Piatti grandi", "cat.dolci": "Dolci",

      "chef.label": "Lo chef",
      "chef.ph": "Ritratto in arrivo",
      "chef.quote": "Tecnica, ricerca e rispetto per la materia prima.",
      "chef.body": "Pugliese di origine, Francesco Vitale si è formato in alcune delle cucine internazionali più prestigiose, accanto a chef come Heston Blumenthal e Simon Rogan, prima di arrivare a Milano al Mandarin Oriental. Ad Alegre porta una cucina contemporanea che segue le stagioni e rilegge i sapori della tradizione con creatività, senza perdere di vista l'essenza del gusto.",

      "moysa.title": "Born inside <em>MOYSA.</em>",
      "moysa.body": "Alegre vive dentro MOYSA, hub musicale e studio di registrazione di Milano: un luogo dove si incontrano artisti e produttori e dove si sperimenta. Lo stesso spirito arriva in tavola, con ritmo, improvvisazione e un pizzico di imprevedibilità.",
      "moysa.tag2": "Studio di registrazione",

      "moments.label": "I momenti",
      "moments.title": "Dal giorno <em>alla sera.</em>",
      "moments.breakfast.time": "09:00 – 11:30",
      "moments.breakfast": "Colazione internazionale",
      "moments.breakfast.body": "Uova di cascina, omelette, yogurt e granola, toast, succhi e juice shot: per cominciare bene la giornata.",
      "info.hours": "Colazione 9:00 – 11:30 · Pranzo dalle 12:00 · Cena solo per gruppi (min. 15 persone)",
      "moments.lunch.time": "Dalle 12:00", "moments.lunch": "Pranzo",
      "moments.lunch.body": "Piatti piccoli da condividere, insalatone e portate per una pausa che vale il viaggio. Prenotazioni ogni 15 minuti.",
      "moments.aperitivo.time": "Al tramonto",
      "moments.aperitivo.body": "In dehor, quando la città rallenta: un cocktail, qualcosa da assaggiare, la musica giusta.",
      "moments.dinner.time": "Solo su prenotazione", "moments.dinner": "Cene ed eventi",
      "moments.dinner.body": "Le cene non sono aperte al pubblico: solo eventi privati su prenotazione, per gruppi da almeno 15 persone (lauree, eventi aziendali e altre occasioni). Due formule: cena e serata al tavolo in sala, oppure standing al MOYSA Club con finger food e, per esempio, un DJ set.",

      "book.title": "Il tuo tavolo <em>ti aspetta.</em>",
      "book.lead": "Prenota online in pochi secondi, oppure scrivici per eventi e serate private.",
      "info.where": "Dove", "info.when": "Quando", "info.contact": "Contatti",
      "info.directions": "Indicazioni", "info.services": "Colazione internazionale · Pranzo · Cene ed eventi per gruppi",
      "footer.explore": "Esplora", "footer.inside": "dentro MOYSA",

      "todo.club": "Modalità di accesso al MOYSA Club da confermare",
      "todo.bio": "Biografia e ruolo da validare con lo chef",
      "todo.hours": "Orari e servizi attivi da confermare",
      "todo.hoursShort": "Orari da inserire",
      "todo.contacts": "Telefono, email e sistema di prenotazione da inserire",

      "menu.label": "La carta",
      "menu.title": "Il <em>menu.</em>",
      "menu.lead": "Tanti piatti piccoli da condividere al centro del tavolo, oppure una portata grande tutta per te. Le regole, qui, le scegli tu.",
      "filter.sg": "Senza glutine", "filter.sl": "Senza lattosio",
      "menu.empty": "Nessun piatto corrisponde ai filtri selezionati.",
      "menu.allergens": "Allergeni",
      "allergens.label": "Note",
      "allergens.title": "Allergeni <em>&amp; intolleranze.</em>",
      "allergens.note": "SG: senza glutine · SL: senza lattosio · * materia prima surgelata all'origine. In caso di allergie o intolleranze chiedi sempre al nostro staff prima di ordinare: ti aiuteremo a scegliere."
    },

    en: {
      "cat.secondi": "Mains",
      "cat.primi": "Pasta & risotto",
      "cat.antipasti": "Starters",
      "chef.role": "Chef",
      "cat.c.keys": "Dinners · Brands · Meetings",
      "cat.b.keys": "Press · Private parties · MOYSA",
      "cat.a.keys": "Concerts · Tours · Stadiums · Crew",
      "skip": "Skip to content",
      "my.claim": "Two floors,<br><em>one night.</em>",
      "my.foot1": "Restaurant · Club",
      "my.scene.label": "Upstairs",
      "my.scene.title": "Dinner downstairs. <em>Upstairs, the night goes on.</em>",
      "my.scene.body": "Alegre is on the ground floor. Upstairs is the <span class=\"moysa-word\">MOYSA</span> Club: another space, another atmosphere, without changing address. One flight of stairs takes you from dessert to the first drink.",
      "my.floors.title": "The two floors",
      "my.f1.n": "First floor",
      "my.f1": "Mixology, music and DJ sets, across the rooms and the inner garden.",
      "my.f0.n": "Ground floor",
      "my.f0.t": "Restaurant",
      "my.f0": "Fun dining: international breakfast, lunch and group dinners.",
      "my.hub.label": "Music hub",
      "my.hub.title": "Where music <em>is made.</em>",
      "cat.corp.label": "For companies",
      "cat.corp.title": "Corporate parties <em>with Alegre's rhythm.</em>",
      "cat.corp.body": "The food and atmosphere of our evenings, brought to your event or hosted in the MOYSA spaces.",
      "cat.corp.keys": "Corporate parties · Gala dinners · Product launches · Brand events",
      "cuc.sig.label": "Signature",
      "cuc.sig.title": "Five dishes <em>to start with.</em>",
      "cuc.cta.title": "The full menu <em>is waiting.</em>",
      "cat.cta.short": "Quote",
      "cat.title": "From our table <em>to the backstage.</em>",
      "cat.lead": "Every day at Alegre we cook for the artists and crews who pass through MOYSA. When the music goes on tour, we go with it.",
      "cat.cta": "Request a quote",
      "cat.cta2": "Who we've cooked for",
      "cat.cta2.short": "Artists",
      "cat.intro.label": "Why Alegre",
      "cat.intro.title": "We know the backstage <em>from the inside.</em>",
      "cat.intro.body1": "Artists, management and crews are our everyday guests. Our catering was born with music.",
      "cat.areas.label": "What we do",
      "cat.areas.title": "Three ways to take <em>Alegre elsewhere.</em>",
      "cat.a.label": "Artists and concerts",
      "cat.a.title": "Wherever there's a stage, <em>there's our kitchen.</em>",
      "cat.b.label": "Events",
      "cat.b.title": "When food <em>is part of the event.</em>",
      "cat.c.label": "Companies",
      "cat.c.title": "Tailor-made, <em>for corporate too.</em>",
      "cat.art.label": "We've cooked for",
      "cat.art.title": "On Italy's <em>biggest stages.</em>",
      "cat.art.venue": "Concerts at San Siro Stadium, Milan",
      "cat.cli.label": "Events and companies",
      "cat.cli.title": "Who chose <em>Alegre for their events.</em>",
      "cat.steps.label": "How we work",
      "cat.steps.title": "From the first call <em>to the last plate.</em>",
      "cat.s1.t": "Listening",
      "cat.s1": "Tell us about the event.",
      "cat.s2.t": "Proposal",
      "cat.s2": "A tailor-made menu, for every need.",
      "cat.s3.t": "Planning",
      "cat.s3": "Logistics, timing and service.",
      "cat.s4.t": "Service",
      "cat.s4": "We take care of the rest.",
      "cat.q.label": "Quote",
      "cat.q.title": "Tell us <em>about your event.</em>",
      "cat.q.body": "We'll reply with a tailor-made proposal.",
      "tb.service": "Service",
      "tb.s.breakfast": "International breakfast (9:00 – 11:30)",
      "tb.s.lunch": "Lunch (from 12:00)",
      "tb.s.event": "Dinner or private event (groups, min. 15 guests)",
      "tb.event.note": "Dinners are not open to the public: they are reserved for private events for groups of at least 15.",
      "tb.etype": "Type of event",
      "tb.e.grad": "Graduation",
      "tb.e.corp": "Corporate event",
      "tb.e.other": "Other private occasion",
      "tb.formula": "Format",
      "tb.f1": "Dinner + party",
      "tb.f1.d": "Plated menu at the table, in the restaurant.",
      "tb.f2": "Standing at the MOYSA Club",
      "tb.f2.d": "Finger food upstairs, for example with a DJ set.",
      "tb.h.lunch": "From 12:00, bookings every 15 minutes",
      "tb.h.event": "Private groups only, min. 15 guests",
      "hours.label": "Hours and formats",
      "hours.breakfast": "Farm eggs, omelette, yogurt and granola, juices and juice shots.",
      "hours.lunch": "Bookings every 15 minutes.",
      "hours.event.time": "Groups only · min. 15 guests",
      "hours.event": "Private dinners & events",
      "hours.event.body": "Dinners are not open to the public: they are reserved for people organising an event, such as graduations and corporate events. Two formats:",
      "hours.cta": "Plan an event",
      "tb.label": "Reservations",
      "tb.title": "Book <em>your table.</em>",
      "tb.lead": "International breakfast, lunch or a private event for your group. We'll get back to you to confirm your booking.",
      "todo.tb": "Opening days and confirmation times TBC",
      "tb.time": "Time",
      "tb.guests": "Guests",
      "tb.more": "More than 8",
      "tb.msg": "Notes (allergies, special occasions, requests)",
      "tb.send": "Request a table",
      "thanks.tb.title": "Thank you, <em>we've received your request.</em>",
      "thanks.tb.body": "We'll be in touch shortly to confirm your table.",
      "f.name": "Full name",
      "f.company": "Company / production",
      "f.phone": "Phone",
      "f.type": "Type of event",
      "f.type.a": "Concert, tour or production",
      "f.type.b": "Presentation or private event",
      "f.type.c": "Corporate event",
      "f.type.d": "Other",
      "f.date": "Date",
      "f.place": "Venue / city",
      "f.guests": "Number of guests",
      "f.msg": "Tell us about the event",
      "f.privacy": "I consent to the processing of my data in order to receive a reply to my request.",
      "f.send": "Send request",
      "todo.artists": "Check permission to name the artists and event details",
      "todo.clients": "List of companies and events to be added",
      "todo.privacy": "Link the privacy policy",
      "thanks.title": "Thank you, <em>we've received your request.</em>",
      "thanks.body": "We'll get back to you soon with a tailor-made proposal.",
      "thanks.home": "Back to the site",
      "home.cat.label": "Catering",
      "home.cat.title": "From our table <em>to the backstage.</em>",
      "home.cat.body": "At Alegre we cook every day for MOYSA's artists, productions and crews, and follow them outside: from stadium concerts to presentations and private events.",
      "home.cat.cta": "Discover our catering",
      "nav.concept": "Concept", "nav.space": "Spaces", "nav.food": "Food",
      "nav.menu": "Menu", "nav.contact": "Contact",
      "cta.book": "Book", "cta.bookTable": "Book a table", "cta.menu": "Explore the menu",
      "cta.fullmenu": "The full menu",
      "hero.claim": "A different kind of dining experience.",
      "hero.scroll": "Discover",

      "concept.label": "The concept",
      "concept.title": "Not just a restaurant. <em>A place to <span class=\"brush\">experience</span>.</em>",
      "concept.fun": "Fun dining is",
      "rot.1": "curiosity.", "rot.2": "conviviality.", "rot.3": "music.", "rot.4": "surprise.", "rot.5": "lightness.",
      "concept.body": "All the care and precision of serious cooking, without the stiffness. At Alegre you share, you taste, you stay a little longer. A serene yet elevated space, born inside MOYSA, where the table meets music and design.",
      "pillar.food.t": "A cuisine without borders",
      "pillar.food": "International references and familiar flavours, in unexpected combinations.",
      "pillar.exp.t": "Crafted, never stiff",
      "pillar.exp": "Quality, discovery and conviviality in the same gesture.",
      "pillar.music.t": "Born inside MOYSA",
      "pillar.music": "A music hub and recording studio we call home.",
      "pillar.space.t": "Nature and texture",
      "pillar.space": "Wood, dried grasses, warm light and a terrace between greenery and technology.",

      "scene.label": "An evening at Alegre",
      "scene.title": "It starts at the table. <em>Then, we'll see.</em>",
      "scene.body": "A toast that lasts a little longer, a plate passed from hand to hand, music slowly rising. At Alegre dinner has no closing time, it has a rhythm. And at some point, without noticing, you're already part of the night.",
      "scene.soundOn": "Sound on", "scene.soundOff": "Sound off",

      "spaces.label": "The spaces",
      "spaces.title": "Three souls, <em>one address.</em>",
      "spaces.lead": "Every room has its own rhythm. Pick yours, or let the evening take you.",
      "space.r.t": "The Restaurant",
      "space.r": "A serene yet elevated room, where our way of cooking was born. Soft light, wood and a wall of wheat that sets the mood for dinner.",
      "space.r.note": "Breakfast · Lunch · Group dinners",
      "space.r.title": "Where Fun Dining <em>was born.</em>",
      "space.r2": "Lots of small plates land in the middle of the table, to share: you taste, pass them around, order again.",
      "space.d.t": "The Terrace",
      "space.d": "Where nature and technology meet. The bar counter is 3D-printed from reclaimed materials, a detail that speaks to how we think about sustainability.",
      "space.d.note": "Open air",
      "space.d.title": "Nature and technology, <em>open air.</em>",
      "space.c.t": "MOYSA Club",
      "space.c": "Upstairs is the MOYSA Club: mixology, music and our finger food, across the rooms and gardens. The night goes on without changing address.",
      "space.c.note": "Private club",
      "space.c.title": "When dinner <em>becomes the night.</em>",

      "food.label": "The food",
      "food.title": "Creativity <em>on every plate.</em>",
      "food.lead": "A journey without borders: different cultures, unexpected combinations, one distinctive vision. Small plates to share and larger dishes to savour.",
      "cat.piccoli": "Small plates", "cat.grandi": "Large plates", "cat.dolci": "Desserts",

      "chef.label": "The chef",
      "chef.ph": "Portrait coming soon",
      "chef.quote": "Technique, research and respect for the ingredient.",
      "chef.body": "Born in Puglia, Francesco Vitale trained in some of the world's most prestigious kitchens, alongside chefs such as Heston Blumenthal and Simon Rogan, before arriving in Milan at the Mandarin Oriental. At Alegre he brings a contemporary cuisine that follows the seasons and reinterprets traditional flavours with creativity, never losing sight of the essence of taste.",

      "moysa.title": "Born inside <em>MOYSA.</em>",
      "moysa.body": "Alegre lives inside MOYSA, a music hub and recording studio in Milan: a place where artists and producers meet and ideas get tested. The same spirit reaches the table, with rhythm, improvisation and a touch of the unexpected.",
      "moysa.tag2": "Recording studio",

      "moments.label": "Moments",
      "moments.title": "From day <em>to night.</em>",
      "moments.breakfast.time": "09:00 – 11:30",
      "moments.breakfast": "International breakfast",
      "moments.breakfast.body": "Farm eggs, omelette, yogurt and granola, toasties, juices and juice shots: the right way to start the day.",
      "info.hours": "Breakfast 9:00 – 11:30 · Lunch from 12:00 · Dinner for groups only (min. 15 guests)",
      "moments.lunch.time": "From 12:00", "moments.lunch": "Lunch",
      "moments.lunch.body": "Small plates to share, big salads and dishes that make a lunch break worth the trip. Bookings every 15 minutes.",
      "moments.aperitivo.time": "At sunset",
      "moments.aperitivo.body": "On the terrace as the city slows down: a cocktail, something to nibble, the right music.",
      "moments.dinner.time": "By reservation only", "moments.dinner": "Dinners & events",
      "moments.dinner.body": "Dinners are not open to the public: private events only, by reservation, for groups of at least 15 (graduations, corporate events and other occasions). Two formats: seated dinner and party in the dining room, or standing at the MOYSA Club with finger food and, for example, a DJ set.",

      "book.title": "Your table <em>is waiting.</em>",
      "book.lead": "Book online in seconds, or get in touch for events and private evenings.",
      "info.where": "Where", "info.when": "When", "info.contact": "Contact",
      "info.directions": "Directions", "info.services": "International breakfast · Lunch · Group dinners & events",
      "footer.explore": "Explore", "footer.inside": "inside MOYSA",

      "todo.club": "MOYSA Club access to be confirmed",
      "todo.bio": "Bio and title to be approved by the chef",
      "todo.hours": "Opening hours and services to be confirmed",
      "todo.hoursShort": "Opening hours TBC",
      "todo.contacts": "Phone, email and booking system TBC",

      "menu.label": "The menu",
      "menu.title": "The <em>menu.</em>",
      "menu.lead": "Lots of small plates to share in the middle of the table, or one large dish all to yourself. Here, you make the rules.",
      "filter.sg": "Gluten free", "filter.sl": "Lactose free",
      "menu.empty": "No dishes match the selected filters.",
      "menu.allergens": "Allergens",
      "allergens.label": "Notes",
      "allergens.title": "Allergens <em>&amp; intolerances.</em>",
      "allergens.note": "SG: gluten free · SL: lactose free · * raw ingredient frozen at source. If you have allergies or intolerances, please always ask our staff before ordering: we'll help you choose."
    }
  };

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var lang = store.get("alegre-lang") ||
    ((navigator.language || "it").toLowerCase().indexOf("it") === 0 ? "it" : "en");

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.it[key] || ""; }

  function applyLang(next) {
    lang = next === "en" ? "en" : "it";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    store.set("alegre-lang", lang);
    if (window.ALEGRE_MENU) renderMenu();
  }

  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ---------- Header + barra prenotazione ---------- */
  var header = document.querySelector(".site-header");
  var bookBar = document.querySelector(".book-bar");
  var isMenuPage = document.body.classList.contains("page-menu");
  var hero = document.querySelector(".hero, .cat-hero, .page-hero, .my-hero");

  // Soglie calcolate solo al caricamento e al ridimensionamento, non a ogni scroll
  var headerLimit = 40, barLimit = 400, lastScrolled = null, lastBar = null;
  function measureHeader() {
    headerLimit = hero ? hero.offsetHeight - 90 : 40;
    barLimit = window.innerHeight * 0.6;
  }
  function onScroll() {
    var y = window.scrollY;
    if (header && !isMenuPage) {
      var sc = y > headerLimit;
      if (sc !== lastScrolled) { lastScrolled = sc; header.classList.toggle("is-scrolled", sc); }
    }
    if (bookBar && !isMenuPage) {
      var bv = y > barLimit;
      if (bv !== lastBar) { lastBar = bv; bookBar.classList.toggle("is-visible", bv); }
    }
  }
  measureHeader();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measureHeader(); onScroll(); });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".menu-toggle");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? (lang === "it" ? "Chiudi il menu" : "Close menu") : (lang === "it" ? "Apri il menu" : "Open menu"));
    }
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  document.querySelectorAll(".mobile-nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Prenotazione ---------- */
  if (BOOKING_URL) {
    document.querySelectorAll("[data-booking]").forEach(function (a) {
      a.href = BOOKING_URL; a.target = "_blank"; a.rel = "noopener";
    });
  }


  /* ---------- Modulo prenotazione: servizio, orari ed eventi privati ---------- */
  (function () {
    var form = document.querySelector(".book-form");
    if (!form) return;
    var svc = form.querySelector("#b-service"), time = form.querySelector("#b-time"),
        guests = form.querySelector("#b-guests"), ev = form.querySelector(".book-event");
    var q = new URLSearchParams(location.search).get("servizio");
    if (q === "evento") svc.value = "Cena / evento privato";
    else if (q === "colazione") svc.value = "Colazione internazionale";
    function sync() {
      var v = svc.value, isEv = v === "Cena / evento privato";
      if (v === "Colazione internazionale") { time.min = "09:00"; time.max = "11:30"; }
      else if (v === "Pranzo") { time.min = "12:00"; time.removeAttribute("max"); }
      else { time.removeAttribute("min"); time.removeAttribute("max"); }
      guests.min = isEv ? 15 : 1;
      if (isEv && (+guests.value || 0) < 15) guests.value = 15;
      if (!isEv && +guests.value >= 15) guests.value = 2;
      ev.hidden = !isEv;
      ev.querySelectorAll("input, select").forEach(function (el) { el.disabled = !isEv; });
    }
    svc.addEventListener("change", sync);
    sync();
  })();

  /* ---------- Luce calda che segue il cursore (hero) ---------- */
  var glow = document.querySelector(".hero__glow");
  if (hero && glow && !reduceMotion) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.setProperty("--gx", ((e.clientX - r.left) / r.width * 100) + "%");
      glow.style.setProperty("--gy", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }

  /* ---------- Parola che ruota ---------- */
  var rot = document.querySelector(".rotator");
  if (rot && !reduceMotion) {
    var idx = 0;
    setInterval(function () {
      var words = rot.querySelectorAll("span");
      words[idx].classList.remove("is-on");
      idx = (idx + 1) % words.length;
      words[idx].classList.add("is-on");
    }, 2200);
  }

  /* ---------- Parallasse leggera ---------- */
  var par = document.querySelector("[data-parallax]");
  if (par && !reduceMotion) {
    var parSection = par.closest("section");
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var r = parSection.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          var p = (r.top + r.height) / (window.innerHeight + r.height);
          par.style.transform = "translateY(" + ((p - 0.5) * 12) + "%)";
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Scena video guidata dallo scroll ----------
     Fasi (progresso 0→1 della sezione):
     0.02–0.18  la linea divide lo schermo
     0.10–0.26  compare il testo         0.80–0.94  svanisce
     0.20–0.36  compare il video (play)  0.76–0.90  svanisce (pausa) */
  var ramp = function (p, a, b) { return Math.min(1, Math.max(0, (p - a) / (b - a))); };
  var scenes = Array.prototype.map.call(document.querySelectorAll(".scene"), function (el) {
    return { el: el, video: el.querySelector("video"), wasHidden: true };
  });

  // Lettura di tutte le posizioni prima, scrittura degli stili poi (evita ricalcoli di layout).
  function measureScene(sc) {
    var r = sc.el.getBoundingClientRect();
    var vh = window.innerHeight;
    var range = sc.el.offsetHeight - vh;
    return {
      p: range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0,
      onScreen: r.bottom > 0 && r.top < vh,
      near: r.bottom > -vh && r.top < vh * 2.5,
      pinned: r.top <= 1 && r.bottom >= vh - 1
    };
  }

  // Su mobile il video è visibile e parte appena il riquadro entra nello schermo
  // (niente riquadro nero mentre la scena sale); il testo continua a comparire in dissolvenza.
  var mobileMQ = window.matchMedia("(max-width: 960px)");

  function applyScene(sc, m) {
    var p = m.p;
    var mobile = mobileMQ.matches;
    var split = ramp(p, 0.02, 0.18);
    // Mobile: il testo compare e poi resta, uscendo dallo schermo insieme al video.
    var text = mobile ? ramp(p, 0.02, 0.14)
                      : Math.min(ramp(p, 0.10, 0.26), 1 - ramp(p, 0.80, 0.94));
    var vid = mobile ? 1 : Math.min(ramp(p, 0.20, 0.36), 1 - ramp(p, 0.76, 0.90));
    var key = split.toFixed(3) + "|" + text.toFixed(3) + "|" + vid.toFixed(3);
    if (key !== sc.last) {
      sc.last = key;
      var st = sc.el.style;
      st.setProperty("--split", split.toFixed(3));
      st.setProperty("--text", text.toFixed(3));
      st.setProperty("--video", vid.toFixed(3));
    }
    var video = sc.video;
    if (!video) return;
    // precarica il video quando la scena si avvicina, così è pronto quando compare
    if (m.near && !sc.primed) { sc.primed = true; video.preload = "auto"; try { video.load(); } catch (e) {} }

    // Mobile: 1 secondo di nero dopo l'ingresso della scena, poi il video compare in dissolvenza e parte.
    if (mobile) {
      if (m.onScreen) {
        if (!sc.live && !sc.timer) {
          sc.timer = setTimeout(function () {
            sc.timer = null; sc.live = true;
            try { video.currentTime = 0; } catch (e) {}
            var pr = video.play(); if (pr && pr.catch) pr.catch(function () {});
            sc.el.classList.add("is-live");
          }, 1000);
        }
      } else {
        if (sc.timer) { clearTimeout(sc.timer); sc.timer = null; }
        if (sc.live) { sc.live = false; sc.el.classList.remove("is-live"); }
        if (!video.paused) video.pause();
      }
      return;
    }
    if (sc.live || sc.timer) { clearTimeout(sc.timer); sc.timer = null; sc.live = false; sc.el.classList.remove("is-live"); }

    if (m.onScreen && vid > 0.02) {
      if (sc.wasHidden) { try { video.currentTime = 0; } catch (e) {} sc.wasHidden = false; }
      if (video.paused) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
    } else {
      if (!video.paused) video.pause();
      if (vid === 0) sc.wasHidden = true;
    }
  }

  var headerHidden = false;
  function updateScenes() {
    var metrics = scenes.map(measureScene);
    var pinned = false;
    scenes.forEach(function (sc, i) {
      var m = metrics[i];
      if (m.pinned) pinned = true;
      // le scene lontane dallo schermo vengono aggiornate solo una volta, poi ignorate
      if (!m.near && sc.idle) return;
      sc.idle = !m.near;
      applyScene(sc, m);
    });
    if (header && pinned !== headerHidden && !document.body.classList.contains("menu-open")) {
      headerHidden = pinned;
      header.classList.toggle("is-hidden", pinned);
    }
  }

  if (scenes.length) {
    if (reduceMotion) {
      scenes.forEach(function (sc) { if (sc.video) { sc.video.controls = true; sc.video.removeAttribute("loop"); } });
    } else {
      var sceneTick = false;
      window.addEventListener("scroll", function () {
        if (sceneTick) return; sceneTick = true;
        requestAnimationFrame(function () { updateScenes(); sceneTick = false; });
      }, { passive: true });
      window.addEventListener("resize", updateScenes);
      updateScenes();
    }

    scenes.forEach(function (sc) {
      var soundBtn = sc.el.querySelector(".scene__sound");
      var video = sc.video;
      if (!soundBtn || !video) return;
      soundBtn.addEventListener("click", function () {
        video.muted = !video.muted;
        var on = !video.muted;
        soundBtn.setAttribute("aria-pressed", String(on));
        var lbl = soundBtn.querySelector("[data-i18n]");
        lbl.setAttribute("data-i18n", on ? "scene.soundOff" : "scene.soundOn");
        lbl.innerHTML = t(on ? "scene.soundOff" : "scene.soundOn");
        if (on && video.paused && !reduceMotion) video.play();
      });
    });
  }

  /* ---------- Reel artisti (catering) ----------
     Clic sul nome: il nome sparisce dalla lista e ricompare in basso nel reel;
     il reel parte da nero e il video compare in dissolvenza. */
  var reel = document.getElementById("reel");
  if (reel) {
    var rv = reel.querySelector(".reel__video");
    var rName = reel.querySelector(".reel__name");
    var rSound = reel.querySelector(".reel__sound");
    var current = null, lastFocus = null;

    var setSound = function (on) {
      rv.muted = !on;
      rSound.setAttribute("aria-pressed", String(on));
      var l = rSound.querySelector("[data-i18n]");
      l.setAttribute("data-i18n", on ? "scene.soundOff" : "scene.soundOn");
      l.innerHTML = t(on ? "scene.soundOff" : "scene.soundOn");
    };

    var openReel = function (btn) {
      current = btn; lastFocus = document.activeElement;
      rName.textContent = btn.querySelector(".artist-name").textContent;
      rv.poster = ""; rv.src = btn.getAttribute("data-reel");
      setSound(true);
      btn.classList.add("is-away");
      reel.hidden = false; document.body.classList.add("reel-open");
      requestAnimationFrame(function () { reel.classList.add("is-open"); });
      var start = function () {
        rv.removeEventListener("canplay", start);
        setTimeout(function () {
          var pr = rv.play();
          if (pr && pr.catch) pr.catch(function () { setSound(false); rv.play(); });
          reel.classList.add("is-playing");
        }, reduceMotion ? 0 : 500);
      };
      rv.addEventListener("canplay", start);
      rv.load();
      reel.querySelector(".reel__close").focus();
    };

    var closeReel = function () {
      if (reel.hidden) return;
      reel.classList.remove("is-playing", "is-open");
      rv.pause();
      if (current) current.classList.remove("is-away");
      document.body.classList.remove("reel-open");
      setTimeout(function () { reel.hidden = true; rv.removeAttribute("src"); rv.load(); }, 600);
      if (lastFocus) lastFocus.focus();
      current = null;
    };

    document.querySelectorAll("[data-reel]").forEach(function (b) {
      b.addEventListener("click", function () { openReel(b); });
    });
    reel.querySelector(".reel__close").addEventListener("click", closeReel);
    reel.addEventListener("click", function (e) { if (e.target === reel) closeReel(); });
    rSound.addEventListener("click", function () { setSound(rv.muted); if (rv.paused) rv.play(); });
    rv.addEventListener("ended", closeReel);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeReel(); });
  }

  /* ---------- "Concept" e "Scopri": aprono la scena video in automatico ----------
     I link puntano a index.html?s=concept (non a #concept: con l'ancora alcuni browser mobili
     saltavano da soli alla sezione e interferivano con l'animazione).
     1) la pagina si porta all'inizio della scena; 2) poi scorre da sola fino a scena aperta,
     così si vedono la linea, il testo e il video senza dover scorrere.
     Se l'utente tocca o usa la rotella, l'animazione si ferma. */
  var conceptScene = document.getElementById("concept");
  var autoAnim = null;
  var root = document.documentElement;
  function setY(y) { root.style.scrollBehavior = "auto"; window.scrollTo(0, y); }
  function sceneStart() { return conceptScene.getBoundingClientRect().top + window.scrollY; }
  function sceneOpen() { return sceneStart() + (conceptScene.offsetHeight - window.innerHeight) * 0.45; }
  function stopAuto() { if (autoAnim) { cancelAnimationFrame(autoAnim); autoAnim = null; } root.style.scrollBehavior = ""; }
  function animateScroll(to, ms, done) {
    if (autoAnim) cancelAnimationFrame(autoAnim);
    var from = window.scrollY, t0 = performance.now();
    var ease = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
    var step = function (now) {
      var k = Math.min(1, (now - t0) / ms);
      setY(from + (to - from) * ease(k));
      if (k < 1) autoAnim = requestAnimationFrame(step);
      else { autoAnim = null; root.style.scrollBehavior = ""; if (done) done(); }
    };
    autoAnim = requestAnimationFrame(step);
  }
  function playConcept(jump) {
    if (reduceMotion) { setY(sceneOpen()); root.style.scrollBehavior = ""; return; }
    var reveal = function () { setTimeout(function () { animateScroll(sceneOpen(), 2800); }, 250); };
    if (jump) { setY(sceneStart()); reveal(); }
    else animateScroll(sceneStart(), Math.min(1200, 400 + Math.abs(window.scrollY - sceneStart()) / 3), reveal);
  }
  if (conceptScene && conceptScene.classList.contains("scene")) {
    ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, function () { if (autoAnim) stopAuto(); }, { passive: true }); });
    document.querySelectorAll('a[href="index.html?s=concept"]').forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); setMenu(false); playConcept(false); });
    });
    var params = new URLSearchParams(location.search);
    if (params.get("s") === "concept") {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      history.replaceState(null, "", location.pathname);
      var go = function () { setTimeout(function () { playConcept(true); }, 150); };
      if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    }
  }

  /* ---------- Desktop: scorrimento "ancorato" alle scene video ----------
     Un gesto della rotella = una tappa (scena successiva già aperta, o sezione con data-snap).
     Un "gesto" finisce dopo una breve pausa negli eventi: così l'inerzia dei trackpad non fa
     saltare più tappe. Solo mouse/trackpad su schermi > 960px. */
  (function () {
    var list = Array.prototype.slice.call(document.querySelectorAll(".scene, [data-snap]"));
    if (!list.length || reduceMotion) return;
    var desk = window.matchMedia("(min-width: 961px) and (pointer: fine)");
    var animating = false, gestureUsed = false, lastWheel = 0, raf = null;
    function anchors() {
      var vh = window.innerHeight, y = window.scrollY, pts = [];
      list.forEach(function (s) {
        var top = s.getBoundingClientRect().top + y;
        if (s.classList.contains("scene")) { pts.push(top + (s.offsetHeight - vh) * 0.45); return; }
        pts.push(top);
        if (s.offsetHeight > vh * 1.08) pts.push(top + s.offsetHeight - vh);
      });
      pts.sort(function (x, z) { return x - z; });
      var last = list[list.length - 1];
      var lastEnd = last.getBoundingClientRect().top + y + last.offsetHeight;
      var firstTop = list[0].getBoundingClientRect().top + y;
      // dopo l'ultima scena si va diretti alla sezione successiva (niente fine scena nera da attraversare)
      var exit = lastEnd - vh;
      if (last.classList.contains("scene")) {
        var box = last.closest("section") || last, nx = box.nextElementSibling;
        if (nx) exit = nx.getBoundingClientRect().top + y;
      }
      return { pts: pts, first: firstTop, lastEnd: lastEnd, exit: exit };
    }
    function go(to) {
      animating = true;
      var from = window.scrollY, t0 = performance.now(), ms = 850;
      var ease = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
      document.documentElement.style.scrollBehavior = "auto";
      var step = function (now) {
        var k = Math.min(1, (now - t0) / ms);
        window.scrollTo(0, from + (to - from) * ease(k));
        if (k < 1) raf = requestAnimationFrame(step);
        else { document.documentElement.style.scrollBehavior = ""; animating = false; }
      };
      raf = requestAnimationFrame(step);
    }
    window.addEventListener("wheel", function (e) {
      if (!desk.matches) return;
      var now = performance.now();
      var newGesture = now - lastWheel > 220;   // pausa = nuovo gesto
      lastWheel = now;
      if (newGesture && !animating) gestureUsed = false;
      var a = anchors(), y = window.scrollY, vh = window.innerHeight;
      var down = e.deltaY > 0;
      // fuori dalla zona ancorata: scorrimento normale
      if ((down && y >= a.lastEnd - vh - 4) || (!down && y > a.exit + 4) || y < a.first - 4) {
        if (!(down && y < a.first - 4 && y >= a.first - vh)) return;
      }
      e.preventDefault();
      if (animating || gestureUsed || Math.abs(e.deltaY) < 1) return;
      gestureUsed = true;
      var target;
      if (down) {
        target = a.pts.filter(function (p) { return p > y + 8; })[0];
        if (target === undefined) target = a.exit;
      } else {
        var prev = a.pts.filter(function (p) { return p < y - 8; });
        target = prev.length ? prev[prev.length - 1] : Math.max(0, a.first);
      }
      go(Math.max(0, target));
    }, { passive: false });
  })();

  /* ---------- Barra del menu nascosta: riappare portando il mouse in alto ---------- */
  (function () {
    if (!header || !window.matchMedia("(pointer: fine)").matches) return;
    document.addEventListener("mousemove", function (e) {
      if (!header.classList.contains("is-hidden") && !header.classList.contains("is-peek")) return;
      if (e.clientY < 70) header.classList.add("is-peek");
      else if (e.clientY > 110) header.classList.remove("is-peek");
    });
    document.addEventListener("mouseleave", function () { header.classList.remove("is-peek"); });
  })();

  /* ---------- Reveal on scroll ---------- */
  function observeReveals() {
    var els = document.querySelectorAll(".reveal:not(.is-in), .img-reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Menu ---------- */
  var filters = { sg: false, sl: false };

  function fmtPrice(p) {
    var s = Number.isInteger(p) ? String(p) : p.toFixed(1);
    return (lang === "it" ? s.replace(".", ",") : s) + " €";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function renderMenu() {
    var root = document.getElementById("menu-root");
    var tabs = document.getElementById("menu-tabs");
    var data = window.ALEGRE_MENU;
    if (!root || !data) return;

    tabs.innerHTML = data.sections.map(function (s) {
      return '<a href="#' + s.id + '">' + esc((s.tab || s.title)[lang]) + "</a>";
    }).join("");

    var html = "";
    data.sections.forEach(function (s) {
      var visible = 0;
      var items = s.items.map(function (it) {
        var show = (!filters.sg || it.sg) && (!filters.sl || it.sl);
        if (show) visible++;
        var meta = "";
        if (it.sg) meta += '<span class="tag">SG</span>';
        if (it.sl) meta += '<span class="tag">SL</span>';
        if (it.all && it.all.length) {
          var names = it.all.map(function (a) { return data.allergens[a][lang]; }).join(", ");
          meta += '<span class="all" title="' + esc(names) + '">' + t("menu.allergens") + " " + it.all.join(" · ") + "</span>";
        }
        return '<li class="menu-item"' + (show ? "" : " hidden") + ">" +
          '<h3 class="menu-item__name">' + esc(it.name) + (it.frozen ? "<sup>*</sup>" : "") + "</h3>" +
          '<span class="menu-item__price">' + fmtPrice(it.price) + "</span>" +
          (it.desc ? '<p class="menu-item__desc">' + esc(it.desc) + "</p>" : "") +
          (meta ? '<div class="menu-item__meta">' + meta + "</div>" : "") +
          "</li>";
      }).join("");

      html += '<section class="menu-section" id="' + s.id + '" aria-labelledby="t-' + s.id + '">' +
        '<div class="wrap">' +
        '<div class="menu-section__head">' +
        '<h2 class="menu-section__title" id="t-' + s.id + '">' + esc(s.title[lang]) + "</h2>" +
        (s.note ? '<p class="menu-section__note">' + esc(s.note[lang]) + "</p>" : "") +
        "</div>" +
        '<ul class="menu-list">' + items + (visible ? "" : '<li class="menu-empty">' + t("menu.empty") + "</li>") + "</ul>" +
        "</div></section>";
    });
    root.innerHTML = html;

    var list = document.getElementById("allergen-list");
    if (list) {
      list.innerHTML = Object.keys(data.allergens).map(function (k) {
        return "<li><b>" + k + "</b>" + esc(data.allergens[k][lang]) + "</li>";
      }).join("");
    }
    lastActive = null;
    highlightTab();
  }

  document.querySelectorAll("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      filters[f] = !filters[f];
      b.setAttribute("aria-pressed", String(filters[f]));
      renderMenu();
    });
  });

  var lastActive = null;
  function highlightTab() {
    var tabs = document.querySelectorAll("#menu-tabs a");
    if (!tabs.length) return;
    var current = null;
    document.querySelectorAll(".menu-section").forEach(function (sec) {
      if (sec.getBoundingClientRect().top < 220) current = sec.id;
    });
    if (current === lastActive) return;
    lastActive = current;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("href") === "#" + current;
      tab.classList.toggle("is-active", on);
      if (on && tab.parentElement.scrollWidth > tab.parentElement.clientWidth) {
        tab.parentElement.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
      }
    });
  }
  if (document.getElementById("menu-root")) window.addEventListener("scroll", highlightTab, { passive: true });

  /* ---------- Varie ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  applyLang(lang);
  observeReveals();
})();
