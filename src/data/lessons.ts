import type { TheoryLesson } from '../types';

export const THEORY_LESSONS: TheoryLesson[] = [
  {
    id: 'speeds',
    order: 1,
    icon: 'Gauge',
    legalRefs: ['SVG Art. 32', 'VRV Art. 4a', 'SSV Art. 22a–22b'],
    estimatedMinutes: 5,
    title: {
      en: 'Swiss Speed Limits & Special Zones',
      it: 'Limiti di velocità e zone speciali in Svizzera',
      de: 'Höchstgeschwindigkeiten & Zonen in der Schweiz',
    },
    subtitle: {
      en: 'General limits (50 / 80 / 100 / 120), Tempo-30 vs Encounter Zones, trailers, and Swiss speeding penalties.',
      it: 'Limiti generali (50 / 80 / 100 / 120), Zona 30 vs Zona d’incontro, rimorchi e sanzioni svizzere.',
      de: 'Generelle Limiten (50 / 80 / 100 / 120), Tempo-30 vs. Begegnungszone, Anhänger & Bussen.',
    },
    sections: [
      {
        heading: {
          en: 'The 4 General Swiss Speed Limits',
          it: 'I 4 limiti generali di velocità svizzeri',
          de: 'Die 4 generellen Tempolimiten',
        },
        body: {
          en: 'When no lower or higher speed limit is signed, general speed limits apply strictly under favorable road, visibility, and traffic conditions:',
          it: 'In assenza di segnali specifici, valgono i seguenti limiti generali in condizioni favorevoli di strada, traffico e visibilità:',
          de: 'Wo kein abweichendes Signal steht, gelten bei günstigen Strassen-, Verkehrs- und Sichtverhältnissen folgende Limiten:',
        },
        bullets: [
          {
            en: '50 km/h — Built-up areas (Innerorts / Abitato), starting at the village name sign or «50 Generell».',
            it: '50 km/h — Negli abitati (dal cartello del paese o segnale «50 Generale»).',
            de: '50 km/h — Innerorts (ab Ortstafel bzw. «50 Generell»).',
          },
          {
            en: '80 km/h — Outside built-up areas (Ausserorts / Fuori località) on main and secondary roads.',
            it: '80 km/h — Fuori dagli abitati su strade principali e secondarie.',
            de: '80 km/h — Ausserorts auf Haupt- und Nebenstrassen.',
          },
          {
            en: '100 km/h — Expressways (Autostrasse / Semiautostrada, green sign with white car).',
            it: '100 km/h — Semiautostrade (segnale verde con auto bianca).',
            de: '100 km/h — Autostrassen (grünes Signal mit weissem Auto).',
          },
          {
            en: '120 km/h — Motorways (Autobahn / Autostrada, green sign with bridge).',
            it: '120 km/h — Autostrade (segnale verde con ponte).',
            de: '120 km/h — Autobahnen (grünes Signal mit Brücke).',
          },
        ],
      },
      {
        heading: {
          en: 'Tempo-30 Zone vs. Encounter Zone (20 km/h)',
          it: 'Zona 30 contro Zona d’incontro (20 km/h)',
          de: 'Tempo-30-Zone vs. Begegnungszone (20 km/h)',
        },
        body: {
          en: 'Both are residential calming zones, but pedestrian priority works very differently:',
          it: 'Entrambe servono a moderare il traffico, ma la precedenza dei pedoni è molto diversa:',
          de: 'Beide beruhigen den Verkehr, aber der Fussgängervortritt unterscheidet sich entscheidend:',
        },
        bullets: [
          {
            en: 'Tempo-30 Zone: Max 30 km/h, right-before-left at intersections, usually no pedestrian crossings — pedestrians may cross anywhere but do NOT have priority.',
            it: 'Zona 30: Max 30 km/h, precedenza da destra, di norma senza strisce — i pedoni possono attraversare ovunque ma NON hanno precedenza.',
            de: 'Tempo-30-Zone: Max. 30 km/h, Rechtsvortritt, meist keine Fussgängerstreifen — Fussgänger dürfen überall queren, haben aber keinen Vortritt.',
          },
          {
            en: 'Encounter Zone (Begegnungszone): Max 20 km/h, pedestrians may use the ENTIRE street and ALWAYS have priority everywhere. Parking only in marked spaces.',
            it: 'Zona d’incontro: Max 20 km/h, i pedoni possono usare l’INTERA strada e HANNO precedenza ovunque. Parcheggio solo negli stalli marcati.',
            de: 'Begegnungszone: Max. 20 km/h, Fussgänger dürfen die gesamte Fläche nutzen und haben überall Vortritt. Parkieren nur in markierten Feldern.',
          },
        ],
      },
      {
        heading: {
          en: 'Trailers & Stopping Distance Rule',
          it: 'Rimorchi e velocità adeguata alla visibilità',
          de: 'Anhänger & Fahren auf Sicht',
        },
        body: {
          en: 'Since January 1, 2021, light motor vehicles (≤ 3.5 t) towing a trailer up to 3.5 t trailer gross weight may travel at 100 km/h on Swiss Autobahnen and Autostrassen (if vehicle, trailer, and tires are approved for 100 km/h). Heavier trailers (> 3.5 t) remain limited to 80 km/h. Always drive so you can stop within the visible clear road — and within HALF the visible distance on narrow roads without space to pass!',
          it: 'Dal 1° gennaio 2021 gli autoveicoli leggeri (≤ 3,5 t) con rimorchio fino a 3,5 t di peso totale del rimorchio possono circolare a 100 km/h in autostrada e semiautostrada (se veicolo, rimorchio e pneumatici sono idonei per 100 km/h); i rimorchi oltre 3,5 t restano limitati a 80 km/h. Devi sempre poterti fermare nello spazio visibile — e nella METÀ su strade strette!',
          de: 'Seit 1.1.2021 dürfen leichte Motorwagen (≤ 3.5 t) mit Anhänger bis 3.5 t Gesamtgewicht auf Autobahnen und Autostrassen 100 km/h fahren (bei technischer Eignung von Fahrzeug, Anhänger & Reifen); schwerere Anhänger (> 3.5 t) bleiben bei 80 km/h. Du musst immer innerhalb der überblickbaren Strecke anhalten können — auf schmalen Strassen auf halbe Sichtweite!',
        },
      },
    ],
    swissWatchOut: {
      en: '«Freie Fahrt» (SSV 2.58, white circle with 3 black diagonal bars) NEVER means unlimited speed in Switzerland — it resets you to the general Swiss limit (50 / 80 / 100 / 120 km/h). Also, exceeding 50 km/h innerorts by +21 km/h (after tolerance) already triggers a mandatory license withdrawal of at least 1 month (+25 km/h = min. 3 months)!',
      it: 'Il segnale «Fine limitazioni» (SSV 2.58, cerchio bianco con 3 barre nere diagonali) in Svizzera NON significa velocità illimitata, ma ripristina il limite generale (50 / 80 / 100 / 120 km/h). Inoltre, +21 km/h nell’abitato (dopo la tolleranza) comporta già il ritiro obbligatorio della patente per almeno 1 mese (+25 km/h = almeno 3 mesi)!',
      de: '«Freie Fahrt» (SSV 2.58, weisse Scheibe mit schwarzen Schrägbalken) bedeutet in der Schweiz NIEMALS unbegrenztes Tempo, sondern das generelle Limit (50 / 80 / 100 / 120 km/h). Und bereits ab +21 km/h innerorts (nach Toleranz) droht zwingend mind. 1 Monat Ausweisentzug (ab +25 km/h mind. 3 Monate)!',
    },
    relatedSigns: ['prohib-speed-50', 'prohib-speed-30-zone', 'info-encounter-zone', 'prohib-end-all'],
    videoPlanned: {
      en: 'Planned v2 video: Driving through 50 → Tempo-30 → Encounter Zone transitions in a Swiss town.',
      it: 'Video v2 previsto: Transizione reale 50 → Zona 30 → Zona d’incontro in una città svizzera.',
      de: 'Geplantes v2-Video: Fahrt durch 50er-Strecke → Tempo-30 → Begegnungszone.',
    },
  },
  {
    id: 'priority',
    order: 2,
    icon: 'GitFork',
    legalRefs: ['SVG Art. 36', 'VRV Art. 14–16', 'SSV Art. 36–39'],
    estimatedMinutes: 6,
    title: {
      en: 'Right of Way, Priority Roads & Hierarchy',
      it: 'Precedenza, strade principali e gerarchia',
      de: 'Vortritt, Hauptstrassen & Hierarchie',
    },
    subtitle: {
      en: 'Signal hierarchy (Police → Lights → Signs → Rechtsvortritt), turning rules, and Swiss road color coding.',
      it: 'Gerarchia (Polizia → Semafori → Segnali → Destra), svolte e codice colori stradale svizzero.',
      de: 'Hierarchie (Polizei → Lichtsignal → Signale → Rechtsvortritt), Abbiegen & Schweizer Farbcode.',
    },
    sections: [
      {
        heading: {
          en: 'The 4-Level Swiss Traffic Hierarchy',
          it: 'La gerarchia a 4 livelli della circolazione',
          de: 'Die 4-stufige Schweizer Vortrittshierarchie',
        },
        body: {
          en: 'When traffic instructions conflict, always follow this strict order from highest to lowest authority:',
          it: 'In caso di conflitto tra segnali, segui sempre questo ordine gerarchico rigido:',
          de: 'Bei widersprüchlichen Anweisungen gilt immer diese strikte Rangfolge:',
        },
        bullets: [
          {
            en: '1. Police officers (hand signals override traffic lights, signs, and general rules).',
            it: '1. Agenti di polizia (i cenni prevalgono su semafori, cartelli e regole generali).',
            de: '1. Polizei (Zeichen der Polizei gehen Lichtsignalen, Signalen und Regeln vor).',
          },
          {
            en: '2. Traffic lights (green/amber/red override priority signs like Stop or Main Road!).',
            it: '2. Semafori (prevalgono sui cartelli di precedenza come Stop o Strada principale).',
            de: '2. Lichtsignale (Ampeln gehen Vortrittssignalen wie Stop oder Hauptstrasse vor).',
          },
          {
            en: '3. Priority signs & road markings (Stop, Give Way, Priority Road, shark teeth).',
            it: '3. Segnali di precedenza e segnaletica orizzontale (Stop, Dare precedenza, denti di squalo).',
            de: '3. Vortrittssignale & Markierungen (Stop, Kein Vortritt, Hauptstrasse, Haifischzähne).',
          },
          {
            en: '4. General legal rules (Rechtsvortritt / right-before-left, turning yields to oncoming).',
            it: '4. Regole generali di legge (precedenza da destra; chi svolta a sinistra cede a chi viene di fronte).',
            de: '4. Allgemeine Verkehrsregeln (Rechtsvortritt; Linksabbieger warten auf Gegenverkehr).',
          },
        ],
      },
      {
        heading: {
          en: 'Exceptions to Right-Before-Left',
          it: 'Eccezioni alla precedenza da destra',
          de: 'Ausnahmen vom Rechtsvortritt',
        },
        body: {
          en: 'You do NOT have right-before-left priority when emerging from:',
          it: 'NON hai diritto alla precedenza da destra quando esci da:',
          de: 'Du hast KEINEN Rechtsvortritt, wenn du aus folgenden Bereichen einfährst:',
        },
        bullets: [
          {
            en: 'Driveways, parking lots, garages, gas stations, factory yards, or unpaved field paths.',
            it: 'Uscite private, parcheggi, garage, stazioni di servizio o strade sterrate agricole.',
            de: 'Grundstücksausfahrten, Parkplätzen, Garagen, Tankstellen oder unbefestigten Feldwegen.',
          },
          {
            en: 'Over a continuous sidewalk / dropped curb (Trottoirüberfahrt) — you must yield to pedestrians AND cross traffic.',
            it: 'Attraversando un marciapiede continuo (Trottoirüberfahrt) — cedi a pedoni E veicoli sulla strada.',
            de: 'Über ein durchgezogenes Trottoir (Trottoirüberfahrt) — Fussgänger und Querverkehr haben Vortritt.',
          },
          {
            en: 'Note: A paved dead-end street (Sackgasse) IS a regular road — exiting it DOES give Rechtsvortritt unless signed otherwise!',
            it: 'Attenzione: una strada senza uscita asfaltata È una strada normale — uscendone HAI precedenza da destra salvo segnale contrario!',
            de: 'Merke: Eine asphaltierte Sackgasse ist eine normale Strasse — bei der Ausfahrt gilt Rechtsvortritt!',
          },
        ],
      },
      {
        heading: {
          en: 'Swiss Direction Sign Colors (Opposite of Germany/Austria/France!)',
          it: 'Colori dei cartelli di direzione svizzeri (Come in Italia, opposti a Germania/Austria!)',
          de: 'Schweizer Wegweiser-Farben (Umgekehrt zu Deutschland/Österreich!)',
        },
        body: {
          en: 'GREEN = Motorway / Autostrasse (120 / 100 km/h). BLUE = Main road / Hauptstrasse (80 km/h outside towns, usually priority road). WHITE = Secondary road / Nebenstrasse (often right-before-left!).',
          it: 'VERDE = Autostrada / Semiautostrada. BLU = Strada principale (di solito con precedenza). BIANCO = Strada secondaria (spesso precedenza da destra!).',
          de: 'GRÜN = Autobahn / Autostrasse. BLAU = Hauptstrasse (Vortrittsstrasse). WEISS = Nebenstrasse (häufig Rechtsvortritt!).',
        },
      },
    ],
    swissWatchOut: {
      en: 'When following a «bending priority road» (abknickende Hauptstrasse), you MUST use your turn indicator in the direction the main road bends — even though you stay on the priority road!',
      it: 'Quando segui una «strada principale che svolta» (pannello con linea spessa piegata), DEVI mettere la freccia nella direzione in cui curva la strada principale!',
      de: 'Wer einer abknickenden Hauptstrasse folgt, MUSS in die entsprechende Richtung blinken — wer geradeaus weiterfährt (die Hauptstrasse verlässt), blinkt nicht!',
    },
    relatedSigns: ['warning-intersection', 'prio-main-road', 'prio-give-way', 'prio-stop', 'info-dead-end'],
    relatedScenario: 'right-before-left',
    videoPlanned: {
      en: 'Planned v2 video: Complex Swiss 4-way intersection with bending priority road and flashing amber lights.',
      it: 'Video v2 previsto: Incrocio svizzero con strada principale che curva e semaforo lampeggiante.',
      de: 'Geplantes v2-Video: Abknickende Hauptstrasse und Kreuzung bei blinkender Ampel.',
    },
  },
  {
    id: 'roundabouts',
    order: 3,
    icon: 'RefreshCw',
    legalRefs: ['VRV Art. 41b', 'SSV Art. 24'],
    estimatedMinutes: 4,
    title: {
      en: 'Roundabouts & Lane Positioning',
      it: 'Rotonde e posizionamento sulle corsie',
      de: 'Kreisverkehr & Einspuren',
    },
    subtitle: {
      en: 'Exact Swiss roundabout signaling, multi-lane roundabouts, cyclists, and pedestrian exits.',
      it: 'Uso corretto delle frecce nelle rotonde svizzere, rotonde a più corsie, ciclisti e pedoni.',
      de: 'Richtiges Blinken im Kreisel, mehrspurige Kreisel, Velos und Fussgänger an Ausfahrten.',
    },
    sections: [
      {
        heading: {
          en: 'Entering, Circulating & Exiting',
          it: 'Ingresso, circolazione e uscita',
          de: 'Einfahren, Befahren & Ausfahren',
        },
        body: {
          en: 'Swiss roundabouts are strictly standardized under VRV Art. 41b:',
          it: 'Le rotonde in Svizzera seguono regole molto precise (ONC art. 41b):',
          de: 'Schweizer Kreisel folgen klaren Regeln nach VRV Art. 41b:',
        },
        bullets: [
          {
            en: 'Entry: Always yield to vehicles already circulating from the left. Entering itself requires NO signal (only signal right for the immediate 1st exit once your exit intent is clear).',
            it: 'Ingresso: Dai precedenza a chi arriva da sinistra nella rotonda. Per entrare NON si mette la freccia (si mette a destra solo quando l’uscita immediata alla 1ª uscita è inequivocabile).',
            de: 'Einfahrt: Immer Vortritt gewähren für Fahrzeuge von links im Kreisel. Beim Einfahren selbst wird NICHT geblinkt (nur bei sofortiger 1. Ausfahrt rechts blinken, sobald die Ausfahrabsicht eindeutig ist).',
          },
          {
            en: 'Exit: You MUST signal RIGHT shortly before leaving the roundabout (after passing the previous exit).',
            it: 'Uscita: DEVI mettere la freccia a DESTRA subito dopo aver superato l’uscita precedente.',
            de: 'Ausfahrt: Unmittelbar vor dem Verlassen (nach der vorherigen Ausfahrt) ZWINGEND rechts blinken.',
          },
          {
            en: 'Pedestrians at exits: Swiss roundabouts almost always have yellow pedestrian crossings immediately at exits — exit slowly and yield to pedestrians!',
            it: 'Pedoni in uscita: le rotonde svizzere hanno quasi sempre strisce gialle subito all’uscita — esci piano e dai precedenza!',
            de: 'Fussgänger: Direkt an Kreiselausfahrten liegen meist gelbe Fussgängerstreifen — langsam ausfahren und Vortritt gewähren!',
          },
        ],
      },
      {
        heading: {
          en: 'Cyclists & Multi-Lane Roundabouts',
          it: 'Ciclisti e rotonde a più corsie',
          de: 'Velofahrer & mehrspurige Kreisel',
        },
        body: {
          en: 'Cyclists are legally permitted to ride in the CENTER of the lane inside roundabouts so they aren’t cut off by exiting cars. Never squeeze past or overtake a cyclist inside a roundabout! Roundabouts WITHOUT lane markings are driven single-file; in multi-lane roundabouts WITH lane markings, always signal and check mirrors + blind spot before changing lanes.',
          it: 'I ciclisti hanno diritto di circolare al CENTRO della corsia nelle rotonde per non essere tagliati fuori. Non sorpassarli mai in rotonda! Le rotonde SENZA corsie marcate si percorrono in fila unica; in quelle a più corsie CON segnaletica, metti sempre la freccia e controlla specchietti e angolo morto cambiando corsia.',
          de: 'Velofahrer dürfen im Kreisel in der Fahrbahnmitte fahren, um beim Ausfahren nicht geschnitten zu werden — niemals im Kreisel überholen! Kreisel OHNE Spurmarkierungen werden einspurig befahren; in mehrspurigen Kreiseln MIT Markierung vor jedem Spurwechsel blinken und Schulterblick machen.',
        },
      },
    ],
    swissWatchOut: {
      en: 'Unlike Italy or France, in Switzerland you do NOT signal left inside a single-lane roundabout — signaling is ONLY required when exiting (right) or changing lanes in a multi-lane roundabout!',
      it: 'Diversamente da Italia o Francia, in Svizzera NON si tiene la freccia a sinistra in una rotonda a corsia unica: si mette la freccia SOLO a destra per uscire (o cambiando corsia in rotonde a più corsie)!',
      de: 'Im einspurigen Kreisel wird beim Einfahren und im Kreisel NICHT links geblinkt — geblinkt wird ausschliesslich rechts beim Verlassen (oder bei Spurwechseln im mehrspurigen Kreisel)!',
    },
    relatedSigns: ['mand-roundabout', 'prio-give-way', 'warning-cyclists', 'info-pedestrian-crossing'],
    relatedScenario: 'roundabout',
    videoPlanned: {
      en: 'Planned v2 video: Multi-lane Swiss roundabout and cyclist-safe exiting.',
      it: 'Video v2 previsto: Rotonda svizzera a due corsie e uscita sicura con ciclisti.',
      de: 'Geplantes v2-Video: Mehrspuriger Kreisel und sicheres Ausfahren mit Velos.',
    },
  },
  {
    id: 'motorways',
    order: 4,
    icon: 'Route',
    legalRefs: ['VRV Art. 35–36', 'VRV Art. 8 Abs. 5 (2021)'],
    estimatedMinutes: 6,
    title: {
      en: 'Motorways (Autobahn) & 2021 Rules',
      it: 'Autostrade, Semiautostrade e regole dal 2021',
      de: 'Autobahn, Autostrasse & Regeln seit 2021',
    },
    subtitle: {
      en: 'Zipper merge, Emergency corridor (Rettungsgasse), passing on the right, 3-lane rules, and e-vignette.',
      it: 'Principio cerniera, corsia di emergenza, superamento a destra, 3ª corsia e vignetta elettronica.',
      de: 'Reissverschluss, Rettungsgasse, Rechtsvorbeifahren, 3. Spur & E-Vignette.',
    },
    sections: [
      {
        heading: {
          en: 'Three Major Rules Introduced in 2021',
          it: 'Tre regole fondamentali introdotte dal 2021',
          de: 'Drei wichtige Regeln seit 1. Januar 2021',
        },
        body: {
          en: 'Even experienced drivers often need a refresher on the Swiss motorway reforms that took effect on January 1, 2021:',
          it: 'Anche chi guida da anni dovrebbe ripassare le riforme autostradali svizzere in vigore dal 1° gennaio 2021:',
          de: 'Auch erfahrene Fahrer sollten die seit 2021 geltenden Autobahn-Regeln sicher beherrschen:',
        },
        bullets: [
          {
            en: '1. Emergency Corridor (Rettungsgasse): Mandatory as soon as traffic slows to walking speed. Leftmost lane moves LEFT; all other lanes move RIGHT.',
            it: '1. Corsia di emergenza (Rettungsgasse): Obbligatoria appena il traffico procede a passo d’uomo. Corsia più a sinistra → SINISTRA; tutte le altre → DESTRA.',
            de: '1. Rettungsgasse: Pflicht ab Schrittgeschwindigkeit! Äusserste linke Spur nach LINKS, alle anderen Spuren nach RECHTS.',
          },
          {
            en: '2. Zipper Merge (Reissverschlussprinzip): Mandatory when a lane ends — drive to the end of the closing lane and merge 1-by-1. Does NOT apply to entry acceleration ramps!',
            it: '2. Principio della cerniera: Obbligatorio quando finisce una corsia — avanza fino alla fine e immettiti 1-a-1. NON vale per le corsie di accelerazione in ingresso!',
            de: '2. Reissverschlussprinzip: Pflicht beim Spurabbau — bis vorne fahren und 1:1 einfädeln. Gilt NICHT auf Einfahrten (Beschleunigungsstreifen)!',
          },
          {
            en: '3. Passing on the Right (Rechtsvorbeifahren): Permitted passively when a queue/column exists on the left/middle lane(s). Pulling out right, accelerating past one car, and cutting back left (Rechtsüberholen) remains strictly illegal (license revocation!).',
            it: '3. Superamento a destra (Rechtsvorbeifahren): Consentito se si è formata una colonna sulla corsia di sinistra/centro. Il sorpasso attivo a destra rientrando poi a sinistra resta gravemente vietato (ritiro patente)!',
            de: '3. Rechtsvorbeifahren: Erlaubt bei Kolonnenbildung auf der linken/mittleren Spur. Aktives Rechtsüberholen (Ausschwenken & Wiedereinbiegen) bleibt schwer verboten (Ausweisentzug)!',
          },
        ],
      },
      {
        heading: {
          en: 'Lane Usage, Eligibility & Vignette',
          it: 'Uso delle corsie, accesso e vignetta',
          de: 'Spurnutzung, Zulassung & Vignette',
        },
        body: {
          en: 'Key Autobahn rules to keep in mind:',
          it: 'Regole chiave sulle autostrade svizzere:',
          de: 'Wichtige Grundregeln auf Autobahnen:',
        },
        bullets: [
          {
            en: 'Minimum capability: Only vehicles able to drive ≥ 80 km/h may enter Autobahn or Autostrasse.',
            it: 'Accesso: Solo veicoli in grado di raggiungere almeno 80 km/h possono entrare.',
            de: 'Zulassung: Nur Motorfahrzeuge, die mindestens 80 km/h fahren können und dürfen.',
          },
          {
            en: '3-lane motorways: The leftmost lane may ONLY be used by vehicles permitted to drive faster than 100 km/h (so cars with trailers or trucks are forbidden in lane 3!).',
            it: 'Autostrade a 3 corsie: La corsia più a sinistra è riservata SOLO a veicoli autorizzati a superare i 100 km/h (vietata a camion e auto con rimorchio!).',
            de: '3-spurige Autobahn: Die äusserste linke Spur darf nur von Fahrzeugen benützt werden, die über 100 km/h fahren dürfen (keine Anhänger/LKW)!',
          },
          {
            en: 'Vignette: Valid annual sticker or digital e-vignette (linked to your license plate) is mandatory on all Swiss national motorways & Autostrassen.',
            it: 'Vignetta: Contrassegno adesivo o e-vignetta digitale (legata alla targa) obbligatoria su autostrade e semiautostrade nazionali.',
            de: 'Vignette: Gültige Klebe- oder E-Vignette (kontrollschildgebunden) ist auf Autobahnen und Autostrassen Pflicht.',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'On motorway entry ramps (Beschleunigungsstreifen), vehicles ALREADY on the motorway have priority — the zipper merge does NOT force them to let you in, though courtesy applies if safe. Accelerate firmly to match traffic speed!',
      it: 'Sulle corsie di accelerazione in entrata, i veicoli GIÀ in autostrada hanno la precedenza — il principio della cerniera NON vale sulle rampe d’ingresso!',
      de: 'Auf Autobahn-Einfahrten gilt KEIN Reissverschluss! Der Verkehr auf der Autobahn hat Vortritt — zügig beschleunigen und eine Lücke wählen.',
    },
    relatedSigns: ['info-autobahn', 'info-autostrasse', 'mand-minimum-speed', 'warning-two-way'],
    relatedScenario: 'emergency-corridor',
    videoPlanned: {
      en: 'Planned v2 video: Side-by-side comparison of legal Rechtsvorbeifahren vs illegal Rechtsüberholen.',
      it: 'Video v2 previsto: Confronto tra superamento a destra consentito e sorpasso a destra vietato.',
      de: 'Geplantes v2-Video: Unterschied zwischen erlaubtem Rechtsvorbeifahren und verbotenem Rechtsüberholen.',
    },
  },
  {
    id: 'vulnerable',
    order: 5,
    icon: 'Users',
    legalRefs: ['SVG Art. 26 & 33 & 38', 'VRV Art. 6, 17, 25, 40'],
    estimatedMinutes: 5,
    title: {
      en: 'Trams, Public Buses, Cyclists & Pedestrians',
      it: 'Tram, autobus di linea, ciclisti e pedoni',
      de: 'Tram, Linienbus, Velos & Fussgänger',
    },
    subtitle: {
      en: 'Swiss tram priority, city bus pull-out courtesy, yellow zebra crossings, and cyclist right-on-red.',
      it: 'Precedenza del tram, uscita bus urbani, strisce pedonali gialle e svolta a destra col rosso per bici.',
      de: 'Tram-Vortritt, Linienbus-Ausfahrt, gelbe Zebrastreifen & Rechtsabbiegen bei Rot für Velos.',
    },
    sections: [
      {
        heading: {
          en: 'Trams & Scheduled Buses (Linienbusse)',
          it: 'Tram e autobus di linea',
          de: 'Tram & öffentliche Linienbusse',
        },
        body: {
          en: 'Public transport receives special protection in Swiss cities:',
          it: 'Il trasporto pubblico gode di tutele speciali nelle città svizzere:',
          de: 'Der öffentliche Verkehr geniesst in der Schweiz besonderen Vorrang:',
        },
        bullets: [
          {
            en: 'Trams have priority at intersections (even coming from your left!) and when you turn across tracks, unless the tram itself faces Stop, Give Way, or red light.',
            it: 'Il tram ha precedenza agli incroci (anche da sinistra!) e quando attraversi i binari svoltando, salvo Stop/Dare precedenza/rosso per il tram.',
            de: 'Trams haben an Verzweigungen (auch von links!) und beim Abbiegen über Gleise Vortritt — ausser bei eigenem Stop/Kein Vortritt/Rotlicht.',
          },
          {
            en: 'Overtake moving trams on the RIGHT. At a tram stop WITHOUT a safety island, STOP while passengers are boarding/alighting on the roadway!',
            it: 'Sorpassa il tram in movimento sulla DESTRA. A una fermata SENZA salvagente, FERMATI mentre salgono o scendono passeggeri!',
            de: 'Fahrende Trams RECHTS überholen. Bei Haltestellen OHNE Schutzinsel zwingend ANHALTEN, wenn Fahrgäste ein-/aussteigen!',
          },
          {
            en: 'Buses (innerorts / built-up areas): When a public bus signals LEFT to leave a marked bus stop, you MUST reduce speed or stop to let it pull out (VRV Art. 17 Abs. 5).',
            it: 'Autobus (negli abitati): quando un bus di linea mette la freccia a SINISTRA per uscire dalla fermata, DEVI agevolarne l’uscita rallentando o fermandoti.',
            de: 'Linienbusse innerorts: Blinkt ein Linienbus an einer Haltestelle LINKS zum Wegfahren, MUSST du das Ausfahren ermöglichen (abbremsen/warten)!',
          },
        ],
      },
      {
        heading: {
          en: 'Pedestrians & Cyclists (2021 Update)',
          it: 'Pedoni e ciclisti (aggiornamento 2021)',
          de: 'Fussgänger & Radfahrer (inkl. Regel 2021)',
        },
        body: {
          en: 'Pay special attention to vulnerable road users:',
          it: 'Massima attenzione agli utenti vulnerabili:',
          de: 'Besondere Rücksicht auf schwächere Verkehrsteilnehmende:',
        },
        bullets: [
          {
            en: 'Yellow pedestrian crossings: Yield early whenever a pedestrian waits or steps onto the crossing. If there is a central island, each half is treated as a separate crossing.',
            it: 'Strisce pedonali gialle: fermati per tempo se un pedone attende o attraversa. Con isola salvagente centrale, ogni metà conta come attraversamento separato.',
            de: 'Gelbe Fussgängerstreifen: Frühzeitig anhalten, sobald jemand warten oder queren will. Bei einer Mittelinsel zählt jede Hälfte separat.',
          },
          {
            en: 'Trust Principle Exception (SVG Art. 26): Never rely on children, elderly, or visibly impaired people behaving predictably — slow down proactively.',
            it: 'Eccezione al principio dell’affidamento (LCStr art. 26): con bambini, anziani o persone disorientate rallenta sempre preventivamente.',
            de: 'Kein Vertrauensgrundsatz bei Kindern, Gebrechlichen oder unaufmerksamen Personen (SVG Art. 26) — immer bremsbereit sein!',
          },
          {
            en: 'Cyclist & Moped Right-Turn on Red (since 2021): Where a small black plaque with a yellow bicycle + arrow (SSV 5.18) is mounted beside a red traffic light, cyclists, e-bikes, and mopeds may turn right on red after yielding to pedestrians and cross traffic.',
            it: 'Svolta a destra col rosso per bici e ciclomotori (dal 2021): dove presente la targhetta nera con bici gialla e freccia (OSStr 5.18) accanto al semaforo, bici, e-bike e ciclomotori possono svoltare a destra col rosso dando precedenza.',
            de: 'Rechtsabbiegen bei Rot für Velos & Mofas (seit 2021): Bei schwarzer Zusatztafel mit gelbem Velo & Pfeil (SSV 5.18) neben der Ampel dürfen Velos, E-Bikes und Mofas bei Rot rechts abbiegen (ohne Vortritt).',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'Never overtake another vehicle before or on a pedestrian crossing — and if a car on the lane next to you slows down or stops near a crossing, you MUST slow down and prepare to stop too!',
      it: 'Non sorpassare mai un veicolo prima o sopra le strisce pedonali — e se un’auto nella corsia accanto rallenta vicino alle strisce, DEVI prepararti a fermarti subito!',
      de: 'Niemals vor oder auf einem Fussgängerstreifen überholen — hält ein Auto auf der Nebenspur an, sofort ebenfalls bremsen!',
    },
    relatedSigns: ['warning-tram', 'warning-pedestrian', 'warning-children', 'mand-cycle-path'],
    relatedScenario: 'tram-priority',
    videoPlanned: {
      en: 'Planned v2 video: Urban tram, bus pull-out, and cyclist blind-spot mirror checks.',
      it: 'Video v2 previsto: Tram urbano, uscita autobus e controllo angolo morto per ciclisti.',
      de: 'Geplantes v2-Video: Stadtverkehr mit Tram, Linienbus und Velo im toten Winkel.',
    },
  },
  {
    id: 'parking',
    order: 6,
    icon: 'SquareParking',
    legalRefs: ['VRV Art. 18–20 & 41 Abs. 1bis', 'SSV Art. 48a, 79a'],
    estimatedMinutes: 5,
    title: {
      en: 'Stopping, Parking & the Swiss Blue Zone',
      it: 'Fermata, parcheggio e Zona Blu svizzera',
      de: 'Halten, Parkieren & die Blaue Zone',
    },
    subtitle: {
      en: 'Halteverbot vs Parkverbot, Swiss distance minimums (5 m / 20 m / 50 m), yellow curb lines, and exact Blue Zone disc math.',
      it: 'Divieto di fermata vs parcheggio, distanze minime (5 m / 20 m / 50 m), linee gialle e disco orario Zona Blu.',
      de: 'Halte- vs. Parkverbot, Mindestabstände (5 m / 20 m / 50 m), gelbe Linien & Blaue-Zone-Regeln.',
    },
    sections: [
      {
        heading: {
          en: 'Stopping Bans (Halteverbot) vs. Parking Bans (Parkverbot)',
          it: 'Divieto di fermata vs. Divieto di parcheggio',
          de: 'Halteverbote vs. Parkverbote (Mindestabstände)',
        },
        body: {
          en: 'Swiss law distinguishes carefully between voluntary stopping (Halten) and parking (Parkieren):',
          it: 'La legge svizzera distingue con precisione tra fermata volontaria e parcheggio:',
          de: 'Das Schweizer Recht unterscheidet genau zwischen freiwilligem Halten und Parkieren:',
        },
        bullets: [
          {
            en: 'NO Stopping OR Parking (VRV Art. 18): Within 5 m BEFORE a pedestrian crossing (in direction of travel), within 5 m of intersections, ON railway crossings, in tunnels, on blind curves/crests, or on tram tracks.',
            it: 'Divieto di FERMATA e PARCHEGGIO (ONC art. 18): entro 5 m PRIMA di un passaggio pedonale (nel senso di marcia), entro 5 m dagli incroci, SOPRA i passaggi a livello, in galleria, su curve cieche o sui binari.',
            de: 'HALTE- und PARKVERBOT (VRV Art. 18): innerhalb von 5 m VOR Fussgängerstreifen (in Fahrtrichtung), 5 m vor/nach Verzweigungen, AUF Bahnübergängen, in Tunnels, auf Kuppen oder auf Tramgleisen.',
          },
          {
            en: 'NO Parking (VRV Art. 19) at Railway Crossings: Within 20 m (built-up) or 50 m (outside) of a railway level crossing — parking is forbidden (while brief stopping without obstruction is allowed unless ON the crossing).',
            it: 'Divieto di PARCHEGGIO (ONC art. 19) ai passaggi a livello: entro 20 m (nell’abitato) o 50 m (fuori) è vietato parcheggiare.',
            de: 'PARKVERBOT (VRV Art. 19) bei Bahnübergängen: innerhalb von 20 m innerorts bzw. 50 m ausserorts ist das Parkieren verboten.',
          },
          {
            en: 'Bus/Tram Stops (10 m from stop sign or yellow zigzag line, VRV Art. 18 Abs. 3 / SSV Art. 79a Abs. 3): Parking and loading goods are forbidden; brief stopping is ONLY allowed to let passengers enter/exit if NO bus or tram is impeded.',
            it: 'Fermate bus/tram (10 m dal cartello o linea gialla a zig-zag, ONC art. 18 cpv. 3): vietati parcheggio e carico/scarico merci; breve fermata ammessa SOLO per far salire/scendere passeggeri senza ostacolare alcun bus/tram.',
            de: 'Haltestellen (10 m vor/nach Tafel oder gelbe Zickzacklinie, VRV Art. 18 Abs. 3): Parkieren & Güterumschlag verboten; kurzes Halten nur zum Ein-/Aussteigenlassen von Personen, sofern kein Bus/Tram behindert wird.',
          },
        ],
      },
      {
        heading: {
          en: 'Mastering the Swiss Blue Zone (Blaue Zone — SSV Art. 48a)',
          it: 'Come funziona la Zona Blu svizzera (OSStr art. 48a)',
          de: 'Regeln der Blauen Zone (Parkscheibe — SSV Art. 48a)',
        },
        body: {
          en: 'Blue-outlined spaces enforce time-limited free parking Mon–Sat from 08:00 to 19:00 (not 18:00!) using the blue Swiss parking disc:',
          it: 'Gli stalli blu prevedono sosta gratuita a tempo lun–sab dalle 08:00 alle 19:00 (non 18:00!) usando il disco orario blu svizzero:',
          de: 'In blau markierten Feldern gilt Mo–Sa von 08:00 bis 19:00 (nicht 18:00!) gratis Parkieren mit blauer Parkscheibe:',
        },
        bullets: [
          {
            en: 'Daytime (08:00–11:29 & 13:30–17:59): Set the arrow to the NEXT half-hour after arrival → park for 1 full hour from that mark (arrive 09:05 → set 09:30 → valid until 10:30!).',
            it: 'Diurno (08:00–11:29 e 13:30–17:59): imposta la freccia sulla mezz’ora SUCCESSIVA → 1 ora da quel segno (arrivi 09:05 → metti 09:30 → valido fino alle 10:30!).',
            de: 'Tagregel (08:00–11:29 & 13:30–17:59): Pfeil auf den NÄCHSTEN halben Stundenstrich stellen → 1 Stunde ab dort (Ankunft 09:05 → 09:30 → bis 10:30!).',
          },
          {
            en: 'Lunch bonus (11:30–13:29): Place the disc → allowed to stay until 14:30!',
            it: 'Pausa pranzo (11:30–13:29): esponi il disco → puoi restare fino alle 14:30!',
            de: 'Mittagsbonus (11:30–13:29): Parkscheibe einstellen → Parkieren bis 14:30 erlaubt!',
          },
          {
            en: 'Evening & Overnight: Arriving 18:00–18:59 STILL requires the disc (enforcement runs until 19:00) and allows staying until 09:00 next morning! Between 19:00–07:59 no disc is needed if you leave before 08:00 (if staying past 08:00, set disc to 08:00 → valid until 09:00). Sundays & public holidays: free all day!',
            it: 'Sera e notte: arrivando tra 18:00 e 18:59 il disco È ANCORA OBBLIGATORIO (controllo fino alle 19:00) e permette di restare fino alle 09:00! Tra 19:00 e 07:59 non serve disco se riparti prima delle 08:00 (altrimenti imposta 08:00 → fino alle 09:00). Domenica e festivi: libero tutto il giorno!',
            de: 'Abend & Nacht: Bei Ankunft 18:00–18:59 ist die Parkscheibe WEITERHIN PFLICHT (Kontrolle bis 19:00) und gilt bis 09:00! Von 19:00–07:59 keine Scheibe nötig bei Wegfahrt vor 08:00 (sonst auf 08:00 stellen → bis 09:00). Sonn- & Feiertage frei!',
          },
        ],
      },
      {
        heading: {
          en: 'Yellow Curb Markings & Sidewalk Clearance',
          it: 'Linee gialle al bordo e spazio su marciapiede',
          de: 'Gelbe Randmarkierungen & Trottoir',
        },
        body: {
          en: 'Continuous yellow curb line (SSV 6.25) = No Stopping (Halteverbot). Dashed yellow line with X’s (6.22) = No Parking (brief loading/passengers allowed). Yellow zigzag (6.21) = Bus/tram stop (no parking/loading; brief passenger stop only if no bus is impeded). On a sidewalk (VRV Art. 41 Abs. 1bis), cars may only PARK where explicitly signed/marked; without signs, only brief stopping for loading/passengers is allowed if ≥ 1.50 m remains free for pedestrians.',
          it: 'Linea gialla continua (6.25) = Divieto di fermata. Linea gialla con X (6.22) = Divieto di parcheggio. Zig-zag giallo (6.21) = Fermata bus/tram (vietati parcheggio e carico merci; breve fermata passeggeri solo senza intralciare bus). Sul marciapiede (ONC art. 41 cpv. 1bis) le auto possono PARCHEGGIARE solo dove segnalato; senza cartelli solo breve fermata carico/passeggeri lasciando ≥ 1,50 m ai pedoni.',
          de: 'Durchgezogene gelbe Linie (6.25) = Halteverbot. Gelbe X-Linie (6.22) = Parkverbot. Gelbe Zickzacklinie (6.21) = Haltestelle (Parkieren & Güterumschlag verboten; kurzes Ein-/Aussteigen nur ohne Busbehinderung). Auf dem Trottoir (VRV Art. 41 Abs. 1bis) dürfen Autos nur an signalisierten Stellen parkieren; sonst nur kurz zum Güterumschlag/Ein- und Aussteigen, sofern mind. 1.50 m für Fussgänger frei bleiben.',
        },
      },
    ],
    swissWatchOut: {
      en: 'On priority roads (Hauptstrassen) OUTSIDE built-up areas, parking on the roadway is strictly prohibited even without a No Parking sign! Also never leave less than 3 m clear width next to a solid centerline (Sicherheitslinie).',
      it: 'Sulle strade principali FUORI dagli abitati è sempre vietato parcheggiare sulla carreggiata anche senza cartello! Inoltre lascia sempre almeno 3 m di spazio accanto a una linea continua.',
      de: 'Auf Hauptstrassen AUSSERORTS ist das Parkieren auf der Fahrbahn immer verboten! Neben einer Sicherheitslinie müssen zudem mindestens 3 m Durchfahrtsbreite frei bleiben.',
    },
    relatedSigns: ['prohib-no-stopping', 'prohib-no-parking', 'info-blue-zone', 'prohib-all-vehicles'],
    videoPlanned: {
      en: 'Planned v2 video: Setting the Swiss Blue Zone parking disc and reading yellow curb markings.',
      it: 'Video v2 previsto: Impostazione del disco orario svizzero e lettura delle linee gialle.',
      de: 'Geplantes v2-Video: Parkscheibe in der Blauen Zone richtig einstellen & gelbe Linien erkennen.',
    },
  },
  {
    id: 'alpine',
    order: 7,
    icon: 'Mountain',
    legalRefs: ['SVG Art. 45', 'VRV Art. 38–39', 'SSV Art. 45'],
    estimatedMinutes: 5,
    title: {
      en: 'Mountain Roads, PostAuto & Tunnel Safety',
      it: 'Strade di montagna, AutoPostale e gallerie',
      de: 'Bergstrassen, PostAuto & Tunnelsicherheit',
    },
    subtitle: {
      en: 'Narrow alpine encounters, uphill vs heavy-vehicle priority, snow chains, and Swiss tunnel emergency procedure.',
      it: 'Incontri su strade alpine strette, precedenza in salita e mezzi pesanti, catene da neve e sicurezza in galleria.',
      de: 'Kreuzen auf engen Bergstrassen, Bergwärts- & Schwerverkehrs-Vortritt, Schneeketten & Tunnelverhalten.',
    },
    sections: [
      {
        heading: {
          en: 'Passing on Steep & Narrow Mountain Roads',
          it: 'Incrocio su strade di montagna strette e ripide',
          de: 'Kreuzen auf steilen & engen Bergstrassen',
        },
        body: {
          en: 'When two vehicles cannot pass side by side on a steep mountain road (VRV Art. 38):',
          it: 'Quando due veicoli non riescono a incrociarsi su una strada ripida di montagna (ONC art. 38):',
          de: 'Wenn das Kreuzen auf einer steilen, engen Strasse nicht möglich ist (VRV Art. 38):',
        },
        bullets: [
          {
            en: 'Same vehicle class: The DESCENDING (downhill) vehicle must reverse so the ascending vehicle can continue — UNLESS the ascending vehicle is close to a passing bay.',
            it: 'Stessa categoria: il veicolo in DISCESA deve fare retromarcia — SALVO che chi sale sia vicino a una piazzola di scambio.',
            de: 'Gleichartige Fahrzeuge: Das ABWÄRTS fahrende Fahrzeug muss zurücksetzen — ausser das aufwärts fahrende steht nahe bei einer Ausweichstelle.',
          },
          {
            en: 'Different vehicle classes: Single vehicles yield to vehicle combinations (with trailer), and lighter vehicles yield to heavier vehicles (trucks, coaches, buses) — regardless of uphill/downhill!',
            it: 'Categorie diverse: i veicoli singoli cedono ai complessi con rimorchio, e i veicoli più leggeri cedono ai più pesanti (camion, autobus) — indipendentemente dalla salita/discesa!',
            de: 'Verschiedenartige Fahrzeuge: Einzelfahrzeuge weichen Anhängerzügen, leichtere Fahrzeuge weichen schwereren (LKW, Busse) aus — unabhängig von bergauf/bergab!',
          },
          {
            en: 'Mountain Postal Roads (SSV 4.05, yellow horn): You MUST obey all signals and instructions of the PostAuto / public bus driver!',
            it: 'Strade postali di montagna (corno giallo): DEVI obbedire alle indicazioni degli autisti di AutoPostale/bus di linea!',
            de: 'Bergpoststrassen (gelbes Posthorn): Weisungen der Fahrer öffentlicher Linienbusse (PostAuto) sind zwingend zu befolgen!',
          },
        ],
      },
      {
        heading: {
          en: 'Tunnel Driving & Emergency Rules (Gotthard, Seelisberg, etc.)',
          it: 'Guida e sicurezza in galleria (San Gottardo, ecc.)',
          de: 'Richtiges Verhalten im Tunnel',
        },
        body: {
          en: 'Switzerland has hundreds of road tunnels — strict tunnel discipline saves lives:',
          it: 'La Svizzera conta centinaia di gallerie — seguire le regole salva la vita:',
          de: 'Die Schweiz zählt Hunderte Strassentunnels — korrektes Verhalten rettet Leben:',
        },
        bullets: [
          {
            en: 'Lights: Switch on LOW-BEAM headlights (Abblendlicht) BEFORE entering — daytime running lights leave your rear lights off!',
            it: 'Luci: Accendi gli ANABBAGLIANTI PRIMA di entrare — le luci diurne lasciano spenti i fari posteriori!',
            de: 'Licht: VOR der Einfahrt ABBLENDLICHT einschalten — Tagfahrlicht beleuchtet das Heck nicht!',
          },
          {
            en: 'Traffic jam in tunnel: Switch on hazard lights, keep ≥ 5 m distance from the car ahead, turn off engine, stay in car and listen to radio unless instructed to evacuate.',
            it: 'Coda in galleria: 4 frecce, almeno 5 m dal veicolo davanti, spegni il motore, resta in auto e ascolta la radio (salvo incendio/evacuazione).',
            de: 'Stau im Tunnel: Warnblinker an, mind. 5 m Abstand, Motor abstellen, im Fahrzeug bleiben und Radio hören.',
          },
          {
            en: 'Fire in tunnel: Stop immediately, turn off engine, LEAVE THE KEY IN THE IGNITION (so rescuers can move the car), and walk immediately to the nearest green emergency exit!',
            it: 'Incendio in galleria: fermati subito, spegni il motore, LASCIA LE CHIAVI NEL QUADRO e raggiungi a piedi l’uscita di emergenza verde più vicina!',
            de: 'Brand im Tunnel: Sofort anhalten, Motor aus, ZÜNDSCHLÜSSEL STECKEN LASSEN und unverzüglich zum nächsten grünen Notausgang gehen!',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'In a tunnel fire, ALWAYS leave the ignition key inside the car (unlocked) when evacuating on foot so firefighters can clear the roadway if needed — and never try to turn around in a tunnel!',
      it: 'In caso di incendio in galleria, LASCIA SEMPRE le chiavi inserite nell’auto non chiusa a chiave prima di evacuare — e non tentare mai di fare inversione!',
      de: 'Bei Tunnelbrand immer den Schlüssel im unverschlossenen Auto lassen und sofort zu Fuss Richtung Notausgang flüchten — niemals im Tunnel wenden!',
    },
    relatedSigns: ['info-mountain-post', 'info-tunnel', 'warning-steep-descent', 'mand-snow-chains', 'prio-oncoming'],
    relatedScenario: 'mountain-pass',
    videoPlanned: {
      en: 'Planned v2 video: Alpine PostAuto passing bay encounter and Gotthard tunnel safety walkthrough.',
      it: 'Video v2 previsto: Incontro alpino con AutoPostale e procedura di sicurezza in galleria.',
      de: 'Geplantes v2-Video: Begegnung mit dem PostAuto am Pass & Sicherheitsverhalten im Tunnel.',
    },
  },
  {
    id: 'safety',
    order: 8,
    icon: 'ShieldAlert',
    legalRefs: ['SVG Art. 31, 41, 51', 'VRV Art. 12, 23, 30', 'VZV Art. 24a'],
    estimatedMinutes: 5,
    title: {
      en: 'Safety, Alcohol Limits, Lights & Breakdowns',
      it: 'Sicurezza, limiti alcol, luci e panne',
      de: 'Sicherheit, Alkohol, Licht & Pannen',
    },
    subtitle: {
      en: '0.5‰ vs 0.1‰ probation rules, mandatory daytime lights, stopping distance formulas, and warning triangle rules.',
      it: 'Limiti 0,5‰ vs 0,1‰ in prova, luci diurne obbligatorie, formule spazio di arresto e triangolo di soccorso.',
      de: '0.5‰ vs. 0.1‰ auf Probe, Tagfahrlichtpflicht, Anhalteweg-Formel & Pannendreieck.',
    },
    sections: [
      {
        heading: {
          en: 'Alcohol, Fatigue & Novice Probation (Führerausweis auf Probe)',
          it: 'Alcol, stanchezza e patente in prova (3 anni)',
          de: 'Alkohol, Müdigkeit & Führerausweis auf Probe',
        },
        body: {
          en: 'Switzerland enforces strict fitness-to-drive limits:',
          it: 'La Svizzera applica limiti severi sull’idoneità alla guida:',
          de: 'In der Schweiz gelten strikte Grenzen zur Fahrfähigkeit:',
        },
        bullets: [
          {
            en: 'Standard drivers: Max 0.5‰ blood alcohol (0.25 mg/L breath). At 0.8‰ or above, it is a qualified severe offense with mandatory license withdrawal.',
            it: 'Conducenti esperti: Max 0,5‰ nel sangue (0,25 mg/l nell’aria espirata). Da 0,8‰ in su è infrazione grave qualificata con ritiro obbligatorio.',
            de: 'Erfahrene Fahrer: Max. 0.5‰ (0.25 mg/l Atemalkohol). Ab 0.8‰ liegt eine qualifizierte Trunkenheit mit zwingendem Ausweisentzug vor.',
          },
          {
            en: 'Zero-tolerance (0.1‰ / 0.05 mg/L): Applies to novice drivers during the 3-year probation period, learner drivers, accompanying persons, driving instructors, and professional drivers.',
            it: 'Tolleranza zero (0,1‰ / 0,05 mg/l): Vale per neopatentati (3 anni di prova), allievi conducenti, accompagnatori e autisti professionali.',
            de: 'Alkoholverbot (0.1‰ / 0.05 mg/l): Gilt für Neulenker (3 Jahre Probezeit), Fahrschüler, Begleitpersonen und Berufschauffeure.',
          },
          {
            en: 'Distraction: Holding a phone to call, text, or read while driving (even stopped at a red light!) is prohibited and fined.',
            it: 'Distrazione: Tenere il cellulare in mano durante la guida (anche fermi al semaforo rosso!) è vietato e sanzionato.',
            de: 'Ablenkung: Handy am Steuer in der Hand halten (auch am Rotlicht!) ist verboten und gibt eine Ordnungsbusse oder Anzeige.',
          },
        ],
      },
      {
        heading: {
          en: 'Daytime Lights, Following Distance & Stopping Formula',
          it: 'Luci diurne, distanza di sicurezza e spazio di arresto',
          de: 'Tagfahrlicht, Sicherheitsabstand & Anhalteweg',
        },
        body: {
          en: 'Key rules tested frequently in Swiss theory exams:',
          it: 'Regole chiave molto frequenti agli esami teorici svizzeri:',
          de: 'Wichtige Faustregeln für die Schweizer Theorieprüfung:',
        },
        bullets: [
          {
            en: 'Mandatory Daytime Lights: Since 2014, motor vehicles MUST drive with daytime running lights or low-beam headlights at all times during the day (and since April 1, 2022, daytime front lights are also mandatory for all e-bikes and e-scooters!).',
            it: 'Luci diurne obbligatorie: dal 2014 gli autoveicoli DEVONO circolare sempre con luci diurne o anabbaglianti anche di giorno (e dal 1° aprile 2022 luce anteriore diurna obbligatoria anche per tutte le e-bike e monopattini elettrici!).',
            de: 'Tagfahrlichtpflicht: Seit 2014 müssen Motorfahrzeuge auch tagsüber zwingend mit Tagfahrlicht oder Abblendlicht fahren (seit 1.4.2022 gilt die Lichtpflicht am Tag auch für alle E-Bikes und E-Trottinetts!).',
          },
          {
            en: 'Safe Following Distance: Use the «2-second rule» (or «half speedometer in meters», e.g. at 120 km/h keep at least 60 m — roughly 2 seconds!).',
            it: 'Distanza di sicurezza: Regola dei «2 secondi» (o «metà del tachimetro in metri», es. a 120 km/h almeno 60 m).',
            de: 'Sicherheitsabstand: «2-Sekunden-Regel» (bzw. «halber Tacho in Metern», z.B. bei 120 km/h mind. 60 m).',
          },
          {
            en: 'Stopping Distance Formula (dry road): Reaction distance = (speed ÷ 10) × 3; Normal braking = (speed ÷ 10)²; Emergency braking = ((speed ÷ 10)²) ÷ 2. Example at 50 km/h: 15 m reaction + 12.5 m emergency braking ≈ 27.5 m!',
            it: 'Formula spazio di arresto (asciutto): Reazione = (v ÷ 10) × 3; Frenata normale = (v ÷ 10)²; Frenata d’emergenza = ((v ÷ 10)²) ÷ 2. A 50 km/h: 15 m + 12,5 m = 27,5 m!',
            de: 'Anhalteweg-Formel (trocken): Reaktionsweg = (v ÷ 10) × 3; Normalbremsung = (v ÷ 10)²; Notbremsung = ((v ÷ 10)²) ÷ 2. Bei 50 km/h: 15 m + 12.5 m = 27.5 m!',
          },
        ],
      },
      {
        heading: {
          en: 'Breakdown & Warning Triangle (Pannendreieck)',
          it: 'Panne e triangolo di soccorso',
          de: 'Panne & Pannendreieck',
        },
        body: {
          en: 'In Switzerland (VRV Art. 23 Abs. 1–2), the warning triangle MUST be stored easily accessible inside the vehicle (ideally in the passenger cabin — NEVER buried under luggage in the trunk!). Place it at least 50 m behind your vehicle on regular roads, and at least 100 m behind on motorways or high-speed roads (right edge / hard shoulder). Put on hazard lights and wait BEHIND the guardrail on motorways!',
          it: 'In Svizzera (ONC art. 23 cpv. 1–2) il triangolo di soccorso DEVE essere facilmente accessibile nel veicolo (idealmente nell’abitacolo — MAI sepolto sotto i bagagli nel bagagliaio!). Posizionalo almeno a 50 m su strade normali e almeno a 100 m in autostrada/strade veloci. In autostrada attendi DIETRO il guardrail!',
          de: 'In der Schweiz (VRV Art. 23 Abs. 1–2) MUSS das Pannendreieck im Fahrzeug leicht erreichbar mitgeführt werden (ideal im Innenraum — nie unter Gepäck im Kofferraum vergraben!). Aufstellabstand: mind. 50 m auf normalen Strassen, mind. 100 m auf Autobahnen/Schnellstrassen. Auf Autobahnen hinter der Leitplanke warten!',
        },
      },
    ],
    swissWatchOut: {
      en: 'High-visibility vests are strongly recommended (and mandatory in neighboring countries like Italy/Germany/France/Austria), whereas in Switzerland the legally mandatory item you MUST keep easily accessible in the vehicle is the Warning Triangle (Pannendreieck)!',
      it: 'Il giubbotto riflettente è fortemente consigliato (e obbligatorio nei paesi vicini), mentre in Svizzera l’oggetto legalmente obbligatorio da tenere facilmente accessibile nel veicolo è il Triangolo di soccorso!',
      de: 'Warnwesten sind sehr empfohlen (und im Ausland Pflicht), in der Schweiz ist gesetzlich das leicht erreichbar im Fahrzeug mitgeführte Pannendreieck obligatorisch!',
    },
    relatedSigns: ['warning-slippery', 'warning-animals', 'info-tunnel'],
    videoPlanned: {
      en: 'Planned v2 video: Highway breakdown procedure and dry vs wet stopping distance visual demo.',
      it: 'Video v2 previsto: Procedura di panne in autostrada e confronto spazi di frenata asciutto/bagnato.',
      de: 'Geplantes v2-Video: Richtiges Verhalten bei Autobahn-Panne & Bremsweg-Vergleich.',
    },
  },
  {
    id: 'signals',
    order: 9,
    icon: 'TrafficCone',
    legalRefs: ['SSV Art. 66–71', 'SSV Art. 72–79a'],
    estimatedMinutes: 6,
    title: {
      en: 'Road Markings, Traffic Lights & Police Signals',
      it: 'Segnaletica orizzontale, semafori e cenni di polizia',
      de: 'Markierungen, Lichtsignale & Polizeizeichen',
    },
    subtitle: {
      en: 'Solid/dashed/double lines, Sperrfläche, shark teeth, Red+Amber, green arrows, overhead Autobahn lights & police hand signals.',
      it: 'Linee continue/doppie, zone vietate, denti di squalo, rosso+giallo, frecce verdi, segnali autostradali e cenni della polizia.',
      de: 'Sicherheits-/Doppellinie, Sperrfläche, Haifischzähne, Rot+Gelb, Grünpfeil, Autobahn-Spursignale & Polizeizeichen.',
    },
    sections: [
      {
        heading: {
          en: 'Road Markings: White, Yellow & Orange (SSV Art. 72–79a)',
          it: 'Segnaletica orizzontale: bianco, giallo e arancione',
          de: 'Markierungen: Weiss, Gelb & Orange (SSV Art. 72–79a)',
        },
        body: {
          en: 'Painted lines on Swiss roads carry binding legal force — and color immediately tells you their role:',
          it: 'Le linee dipinte sulle strade svizzere hanno pieno valore legale e il colore ne indica subito la funzione:',
          de: 'Strassenmarkierungen sind rechtlich verbindlich — die Farbe zeigt sofort ihre Bedeutung:',
        },
        bullets: [
          {
            en: 'Sicherheitslinie (Solid white line, 6.01): STRICTLY forbidden to cross or straddle. Leitlinie (Dashed white, 6.03): may be crossed when safe. Vorwarnlinie (long dashes): warns a solid line is coming immediately!',
            it: 'Linea di sicurezza continua bianca (6.01): VIETATO superarla o cavalcarla. Linea guida tratteggiata (6.03): attraversabile in sicurezza. Linea di preavviso (tratti lunghi): annuncia una linea continua imminente!',
            de: 'Sicherheitslinie (durchgezogen weiss, 6.01): Überfahren & Überqueren verboten! Leitlinie (gestrichelt, 6.03): bei freier Sicht überfahrbar. Vorwarnlinie (lange Striche): kündigt sofortige Sicherheitslinie an!',
          },
          {
            en: 'Doppellinie (Double line, 6.04): Solid + dashed side-by-side → you may ONLY cross from the side where the DASHED line is closest to you (never from the solid side!). Double solid = forbidden for both directions.',
            it: 'Linea doppia (6.04): continua + tratteggiata affiancate → puoi superare SOLO dal lato della linea TRATTEGGIATA (mai dal lato continuo!). Doppia continua = vietata a entrambi i sensi.',
            de: 'Doppellinie (6.04): Sicherheits- neben Leitlinie → Überfahren NUR von der Seite erlaubt, auf der die gestrichelte Linie liegt! Doppelte Sicherheitslinie = beidseitig verboten.',
          },
          {
            en: 'Sperrfläche (Hatched white diagonal area, 6.24): Strictly forbidden to drive over or stop on. Wartelinie / Shark Teeth (6.13): row of white triangles indicating Give Way (Kein Vortritt), whereas Haltelinie (6.10) is a solid bar for Stop/red light.',
            it: 'Superficie vietata al traffico (tratteggio obliquo bianco, 6.24): vietato transitarvi o fermarsi. Denti di squalo (6.13): triangoli bianchi di Dare precedenza; linea di arresto (6.10): barra continua per Stop/semaforo.',
            de: 'Sperrfläche (schräg schraffiert, 6.24): Befahren und Halten verboten! Wartelinie / Haifischzähne (6.13): weisse Dreiecke für «Kein Vortritt»; Haltelinie (6.10): durchgehender Querbalken für Stop/Rotlicht.',
          },
          {
            en: 'Yellow & Orange Markings: Yellow = buses (Busstreifen), cyclists (Radstreifen: dashed may be crossed only if no cyclist is impeded; solid never), pedestrians (zebra), and parking bans. ORANGE = temporary roadworks markings — they OVERRIDE white markings!',
            it: 'Linee gialle e arancioni: Giallo = corsie bus, corsie ciclabili, strisce pedonali e divieti di sosta. ARANCIONE = segnaletica provvisoria di cantiere — PREVALE sulle linee bianche!',
            de: 'Gelb & Orange: Gelb = Busstreifen, Radstreifen, Fussgängerstreifen & Park-/Halteverbote. ORANGE = temporäre Baustellenmarkierungen — sie GEHEN weissen Markierungen VOR!',
          },
        ],
      },
      {
        heading: {
          en: 'Traffic Lights, Green Arrows & Motorway Overhead Signals (SSV Art. 68–71)',
          it: 'Semafori, frecce verdi e segnali luminosi autostradali',
          de: 'Lichtsignale, Grünpfeile & Autobahn-Spursignale',
        },
        body: {
          en: 'Pay close attention to the exact Swiss light phases:',
          it: 'Presta attenzione al significato preciso delle fasi semaforiche svizzere:',
          de: 'Achte genau auf die Schweizer Lichtsignal-Phasen:',
        },
        bullets: [
          {
            en: 'Red + Amber simultaneously: «Get ready» — you may prepare to move off, but you must NOT cross the stop line until Green appears!',
            it: 'Rosso + Giallo insieme: «Preparati» — puoi prepararti a partire, ma NON puoi superare la linea di arresto prima del Verde!',
            de: 'Rot + Gelb gleichzeitig: «Abfahrbereit machen» — erst bei Grün losfahren (Haltelinie noch nicht überfahren)!',
          },
          {
            en: 'Solid Green circle vs. Green Arrow: With a GREEN ARROW, your turning direction is protected (no conflicting oncoming traffic or green pedestrian crossings). With a SOLID GREEN circle, turning left MUST yield to oncoming traffic, and turning left/right MUST yield to pedestrians with green on the cross street!',
            it: 'Verde tondo vs. Freccia verde: con FRECCIA VERDE la svolta è protetta (nessun traffico opposto né pedoni col verde). Con VERDE TONDO, svoltando a sinistra devi cedere a chi viene di fronte e, svoltando, cedere ai pedoni col verde sulla via trasversale!',
            de: 'Volles Grün vs. Grünpfeil: Ein grüner Pfeil sichert die Abbiegerichtung (kein Gegenverkehr/Grün für Fussgänger). Bei vollem rundem Grün haben Gegenverkehr (beim Linksabbiegen) und grüne Fussgänger auf der Querstrasse Vortritt!',
          },
          {
            en: 'Flashing Amber: Lights are inactive or caution mode — priority signs (Stop / Give Way / Main Road) or Rechtsvortritt apply again! At pedestrian crossings, flashing amber warns of crossing pedestrians.',
            it: 'Giallo lampeggiante: semaforo inattivo o cautela — tornano validi i segnali di precedenza (Stop/Dare precedenza) o la precedenza da destra!',
            de: 'Gelb blinkend: Anlage ausser Betrieb bzw. Warnung — es gelten wieder die Vortrittssignale oder Rechtsvortritt!',
          },
          {
            en: 'Autobahn Overhead Lane Signals & Tram Signals: Red «X» = lane closed; Green downward arrow = lane open; Flashing amber diagonal arrow = change into the indicated lane immediately. White bar/dot lights control trams and buses only.',
            it: 'Segnali a portale in autostrada e tram: «X» rossa = corsia chiusa; freccia verde in giù = corsia aperta; freccia gialla lampeggiante = spostati subito nella corsia indicata. Barre/punti bianchi valgono solo per tram e bus.',
            de: 'Autobahn-Lichtsignale & Tram: Rotes «X» = Spur gesperrt; grüner Pfeil = Spur frei; gelb blinkender Schrägpfeil = sofort in angezeigte Spur wechseln. Weisse Balken/Punkte gelten nur für Tram & Bus.',
          },
        ],
      },
      {
        heading: {
          en: 'Police Hand Signals (Highest Priority — SSV Art. 66–67)',
          it: 'Cenni degli agenti di polizia (Massima priorità)',
          de: 'Zeichen der Polizei (Höchste Priorität — SSV Art. 66–67)',
        },
        body: {
          en: 'Police instructions ALWAYS override traffic lights, priority signs, and road markings:',
          it: 'Gli ordini della polizia PREVALGONO sempre su semafori, cartelli e linee stradali:',
          de: 'Weisungen der Polizei gehen Lichtsignalen, Signalen und Regeln immer vor:',
        },
        bullets: [
          {
            en: 'One arm raised vertically: STOP for ALL directions (equivalent to amber/red; vehicles already inside the intersection clear it immediately).',
            it: 'Un braccio alzato verticalmente: ALT per TUTTE le direzioni (chi è già nell’incrocio lo libera subito).',
            de: 'Ein Arm senkrecht nach oben: HALT für ALLE Richtungen (wer schon in der Kreuzung ist, räumt sie sofort).',
          },
          {
            en: 'One or both arms extended horizontally: STOP for traffic approaching the officer’s chest or back; GO for traffic moving parallel to the extended arm(s)!',
            it: 'Uno o entrambi i bracci tesi orizzontalmente: ALT per chi vede il petto o la schiena dell’agente; AVANTI per il traffico parallelo alle braccia tese!',
            de: 'Ein oder beide Arme waagrecht ausgestreckt: HALT für Verkehr gegen Brust oder Rücken; FREIE FAHRT für Verkehr parallel zu den ausgestreckten Armen!',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'Temporary roadwork markings in Switzerland are ORANGE (SSV Art. 72 Abs. 2) — not yellow! Whenever orange lines conflict with permanent white lines in a construction zone, ALWAYS follow the orange lines.',
      it: 'In Svizzera la segnaletica provvisoria di cantiere è ARANCIONE (OSStr art. 72 cpv. 2), non gialla! Quando le linee arancioni contrastano con quelle bianche, segui SEMPRE quelle arancioni.',
      de: 'Baustellenmarkierungen sind in der Schweiz ORANGE (SSV Art. 72 Abs. 2) — bei Widerspruch zwischen weissen und orangen Linien gelten immer die ORANGEN Markierungen!',
    },
    relatedSigns: [
      'warning-traffic-lights',
      'supp-bike-right-on-red',
      'warning-rail-barriers',
      'prio-st-andrews-cross',
      'warning-roadworks',
    ],
    relatedScenario: 'traffic-lights',
    videoPlanned: {
      en: 'Planned v2 video: Police directing a busy Swiss intersection + reading double lines and Autobahn overhead red-X signals.',
      it: 'Video v2 previsto: Polizia che dirige un incrocio svizzero + lettura di linee doppie e segnali autostradali.',
      de: 'Geplantes v2-Video: Polizei regelt Kreuzung + Doppellinien & Autobahn-Spursignale.',
    },
  },
  {
    id: 'special',
    order: 10,
    icon: 'CloudFog',
    legalRefs: ['SVG Art. 29–30, 51', 'VRV Art. 3a, 5, 23, 30, 54–56, 72'],
    estimatedMinutes: 6,
    title: {
      en: 'Fog Lights, Accidents, Child Seats, Winter & E-Bikes',
      it: 'Fendinebbia, incidenti, seggiolini, inverno ed e-bike',
      de: 'Nebellicht, Unfälle, Kindersitze, Winter & E-Bikes',
    },
    subtitle: {
      en: 'Rear fog light (< 50 m), high beams (200 m), accident & parked-car rules, child seats (12 yrs / 150 cm), winter ice, towing & 2022–2025 e-bike laws.',
      it: 'Retronebbia (< 50 m), abbaglianti (200 m), obblighi d’incidente, seggiolini (12 anni / 150 cm), neve, traino e nuove norme e-bike 2022–2025.',
      de: 'Nebelschlusslicht (< 50 m), Fernlicht (200 m), Unfallpflichten, Kindersitz (12 J. / 150 cm), Schnee, Abschleppen & E-Bike-Regeln 2022–2025.',
    },
    sections: [
      {
        heading: {
          en: 'Fog Lights & High Beams (VRV Art. 30)',
          it: 'Luci fendinebbia e abbaglianti (ONC art. 30)',
          de: 'Nebellichter & Fernlicht (VRV Art. 30)',
        },
        body: {
          en: 'Misusing fog lights and high beams is one of the most frequent real-world mistakes in Switzerland:',
          it: 'L’uso scorretto di fendinebbia e abbaglianti è uno degli errori più comuni sulle strade svizzere:',
          de: 'Falscher Einsatz von Nebelschlusslicht und Fernlicht gehört zu den häufigsten Fehlern:',
        },
        bullets: [
          {
            en: 'Rear Fog Light (Nebelschlusslicht, VRV Art. 30 Abs. 4): ONLY allowed when visibility is significantly impaired due to fog, heavy snow, or spray (Swiss rule of thumb: BELOW 50 meters)! Switch it off immediately once visibility improves — it dazzles drivers behind you.',
            it: 'Retronebbia (fendinebbia posteriore, ONC art. 30 cpv. 4): consentito SOLO quando la visibilità è notevolmente ridotta per nebbia, fitta neve o pioggia battente (regola pratica: SOTTO i 50 metri)! Spegnilo appena la visibilità migliora.',
            de: 'Nebelschlusslicht (VRV Art. 30 Abs. 4): NUR erlaubt, wenn die Sichtweite wegen Nebel, Schneetreiben oder starkem Regen erheblich eingeschränkt ist (Faustregel: UNTER 50 Meter)! Sofort ausschalten, sobald die Sicht besser wird.',
          },
          {
            en: 'Front Fog Lights (Nebellichter): Allowed in fog, snow, or heavy rain — and also at night on narrow, winding roads.',
            it: 'Fendinebbia anteriori: consentiti con nebbia, neve o forte pioggia — e di notte su strade tortuose.',
            de: 'Nebellichter vorne: Erlaubt bei Nebel, Schneetreiben, starkem Regen sowie nachts auf kurvenreichen Strassen.',
          },
          {
            en: 'High Beams (Fernlicht, VRV Art. 30 Abs. 3): Must be dimmed in good time (rule of thumb: at least 200 m before oncoming vehicles), when following closely behind another vehicle, or on continuously lit built-up roads.',
            it: 'Abbaglianti (ONC art. 30 cpv. 3): da spegnere per tempo (regola pratica: almeno 200 m prima dei veicoli incrociati), quando segui da vicino un altro veicolo o in abitati illuminati in modo continuo.',
            de: 'Fernlicht (VRV Art. 30 Abs. 3): Rechtzeitig abblenden (Faustregel: mind. 200 m vor Gegenverkehr), beim nahen Nachfahren sowie auf zusammenhängend beleuchteten Strassen innerorts.',
          },
        ],
      },
      {
        heading: {
          en: 'Accident Obligations & Swiss Emergency Numbers (SVG Art. 51)',
          it: 'Obblighi in caso di incidente e numeri d’emergenza',
          de: 'Verhalten bei Unfällen & Notrufnummern (SVG Art. 51)',
        },
        body: {
          en: 'If involved in or witnessing an accident, follow this exact Swiss sequence:',
          it: 'In caso di incidente (coinvolto o testimone), segui questa sequenza esatta:',
          de: 'Bei einem Unfall gilt diese verbindliche Reihenfolge:',
        },
        bullets: [
          {
            en: '1. Secure the scene (hazard lights, warning triangle ≥ 50 m / ≥ 100 m on motorways) → 2. Render first aid to injured → 3. Alert services: Police 117 · Ambulance 144 · Fire 118 · European Emergency 112.',
            it: '1. Metti in sicurezza (4 frecce, triangolo ≥ 50 m / ≥ 100 m in autostrada) → 2. Soccorri eventuali feriti → 3. Chiama: Polizia 117 · Ambulanza 144 · Pompieri 118 · Emergenza UE 112.',
            de: '1. Unfallstelle sichern (Warnblinker, Pannendreieck ≥ 50/100 m) → 2. Verletzten helfen → 3. Alarmieren: Polizei 117 · Sanität 144 · Feuerwehr 118 · Euronotruf 112.',
          },
          {
            en: 'Personal injury: ALWAYS call the police (except minor scrapes) and do NOT move vehicles / alter accident traces unless strictly needed for rescue or traffic safety.',
            it: 'Danni a persone: chiama SEMPRE la polizia (salvo lievissime escoriazioni) e non modificare le tracce salvo necessità di soccorso o sicurezza.',
            de: 'Personenschaden: Immer Polizei rufen (ausser bei kleinsten Schürfungen) und Unfallspuren nicht verändern (ausser zur Rettung/Sicherung).',
          },
          {
            en: 'Property damage / Parked car hit: If you cannot notify the owner immediately, leaving a note under the windshield is NOT legally sufficient in Switzerland — you MUST report it to the police immediately!',
            it: 'Danno a cose / auto parcheggiata: se non trovi subito il proprietario, lasciare un biglietto sul parabrezza NON basta legalmente in Svizzera — DEVI avvisare subito la polizia!',
            de: 'Sachschaden / parkiertes Auto gestreift: Kann der Geschädigte nicht sofort erreicht werden, reicht ein Zettel an der Windschutzscheibe NICHT — die Polizei MUSS unverzüglich informiert werden!',
          },
        ],
      },
      {
        heading: {
          en: 'Child Seats, Winter Ice, Loads, Towing & Breakdown Bays',
          it: 'Seggiolini, neve/ghiaccio, carichi, traino e piazzole',
          de: 'Kindersitze, Winter, Ladung, Abschleppen & Pannenbucht',
        },
        body: {
          en: 'Essential everyday compliance rules under SVG & VRV:',
          it: 'Regole pratiche essenziali secondo LCStr e ONC:',
          de: 'Wichtige Alltagsregeln nach SVG & VRV:',
        },
        bullets: [
          {
            en: 'Child Seats (VRV Art. 3a Abs. 4): Mandatory ECE-approved child seat/booster until age 12 OR 150 cm tall (whichever is reached FIRST). ALWAYS deactivate the front passenger airbag when mounting a rear-facing infant seat!',
            it: 'Seggiolini bambini (ONC art. 3a cpv. 4): obbligatori fino a 12 anni OPPURE 150 cm di statura (vale il limite raggiunto per PRIMO). Disattiva SEMPRE l’airbag anteriore con ovetto rivolto all’indietro!',
            de: 'Kindersitze (VRV Art. 3a Abs. 4): Obligatorisch bis 12 Jahre ODER 150 cm Körpergrösse (was ZUERST erreicht wird). Bei rückwärtsgerichteter Babyschale vorne zwingend den Beifahrer-Airbag deaktivieren!',
          },
          {
            en: 'Winter Snow & Ice (SVG Art. 29): Before driving, clear ALL snow and ice from windshield, side/rear windows, mirrors, lights, roof, and license plates. Driving with a small scraped «peephole» (Guckloch) causes license withdrawal!',
            it: 'Neve e ghiaccio (LCStr art. 29): prima di partire libera TUTTI i vetri, specchietti, fari, tetto e targhe! Guidare con una piccola finestrella raschiata comporta il ritiro della patente!',
            de: 'Schnee & Eis (SVG Art. 29): Vor Fahrtantritt Scheiben, Spiegel, Lichter, Dach und Kontrollschilder komplett befreien — «Guckloch-Fahren» führt zum Führerausweisentzug!',
          },
          {
            en: 'Overhanging Loads, Towing & Breakdown Bays: Rear loads protruding > 1 m must be clearly marked (VRV Art. 58 Abs. 2bis); general vehicle max height = 4.0 m, width = 2.55 m. Towing (VRV Art. 5 & 72): max 40 km/h, rope ≤ 8 m (marked in center) / tow bar ≤ 5 m, forbidden on Autobahnen except to exit immediately. Inside a signed breakdown bay (SSV 4.16), no warning triangle is required (VRV Art. 23 Abs. 2)!',
            it: 'Carichi sporgenti, traino e piazzole: sporgenze posteriori > 1 m vanno segnalate (ONC art. 58 cpv. 2bis); limiti generali: altezza 4,0 m, larghezza 2,55 m. Traino (ONC art. 5 e 72): max 40 km/h, fune ≤ 8 m / barra ≤ 5 m, vietato in autostrada salvo uscire subito. In una piazzola d’emergenza segnalata (4.16) non serve il triangolo!',
            de: 'Ladung, Abschleppen & Pannenbucht: Ladung über 1 m nach hinten markieren (VRV Art. 58 Abs. 2bis); max. Höhe 4.0 m, Breite 2.55 m. Abschleppen (VRV Art. 5 & 72): max. 40 km/h, Seil ≤ 8 m (in der Mitte markiert) / Stange ≤ 5 m, auf Autobahnen nur bis zur nächsten Ausfahrt. In einer signalisierten Pannenbucht (SSV 4.16) ist kein Pannendreieck nötig!',
          },
        ],
      },
      {
        heading: {
          en: '2022–2025 Swiss E-Bike & Micro-Mobility Reforms (ASTRA)',
          it: 'Riforme svizzere E-Bike e micromobilità 2022–2025 (USTRA)',
          de: 'Schweizer E-Bike- & Mikromobilitätsregeln 2022–2025 (ASTRA)',
        },
        body: {
          en: 'Important recent updates every driver sharing Swiss streets with e-bikes and e-scooters must know:',
          it: 'Aggiornamenti recenti fondamentali per chi condivide le strade svizzere con e-bike e monopattini elettrici:',
          de: 'Wichtige Neuerungen im Schweizer Strassenverkehr für das Miteinander mit E-Bikes & E-Trottinetts:',
        },
        bullets: [
          {
            en: 'Daytime Lights (since April 1, 2022): ALL e-bikes (25 & 45 km/h) and e-scooters must ride with a lit front light even during daylight!',
            it: 'Luci diurne (dal 1° aprile 2022): TUTTE le e-bike (25 e 45 km/h) e i monopattini elettrici devono circolare con luce anteriore accesa anche di giorno!',
            de: 'Tagfahrlichtpflicht (seit 1.4.2022): ALLE E-Bikes (25 & 45 km/h) sowie E-Trottinetts müssen auch tagsüber mit eingeschaltetem Frontlicht fahren!',
          },
          {
            en: 'Fast S-Pedelecs (45 km/h, yellow plate): Must be equipped with a speedometer (mandatory for new models since April 2024; retrofit deadline for older models) and respect Tempo-20/30 speed limits!',
            it: 'E-bike veloci (45 km/h, targa gialla): obbligo di tachimetro (dal 2024 per le nuove, con adeguamento per le vecchie) e rispetto dei limiti nelle zone 20 e 30!',
            de: 'Schnelle E-Bikes (45 km/h, gelbes Schild): Tacho-Pflicht (ab April 2024 für neue Modelle, Nachrüstfrist für ältere) — müssen Tempo-20/30 strikt einhalten!',
          },
          {
            en: 'July 1, 2025 Updates: Standing e-scooters (max 20 km/h, single rider, forbidden on sidewalks) and seated electric scooters (max 25 km/h, passenger allowed if equipped & rider ≥ 16) plus heavy cargo e-bikes (up to 450 kg / up to 4 children) follow unified bicycle-sign rules on Swiss roads.',
            it: 'Novità dal 1° luglio 2025: monopattini elettrici in piedi (max 20 km/h, 1 persona, vietati sui marciapiedi), scooter elettrici seduti (max 25 km/h, passeggero consentito se omologato e conducente ≥ 16 anni) e cargo e-bike pesanti (fino a 450 kg / 4 bambini) seguono la segnaletica ciclabile.',
            de: 'Regeln ab 1. Juli 2025: Steh-E-Trottinetts (max. 20 km/h, 1 Person, Trottoir verboten), Sitz-E-Trottinetts (max. 25 km/h, Mitfahrer ab 16 J. erlaubt falls zugelassen) sowie schwere Cargo-E-Bikes (bis 450 kg / 4 Kinder) unterliegen einheitlich den Velo-Signalen.',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'Hit a parked car in a Swiss parking lot and can’t find the owner? NEVER just leave your phone number under the wiper — under SVG Art. 51 Abs. 3 you MUST call the police (117) immediately, or it is prosecuted as leaving the scene of an accident (Führerflucht)!',
      it: 'Hai strisciato un’auto parcheggiata in Svizzera e non trovi il proprietario? NON lasciare solo un biglietto sul parabrezza: secondo la LCStr art. 51 cpv. 3 DEVI avvisare subito la polizia (117), altrimenti rischi denuncia per fuga dopo incidente!',
      de: 'Parkiertes Auto gestreift und Besitzer nicht auffindbar? NIEMALS nur einen Zettel hinter den Scheibenwischer klemmen — nach SVG Art. 51 Abs. 3 MUSS sofort die Polizei (117) informiert werden, sonst droht eine Anzeige wegen Führerflucht!',
    },
    relatedSigns: [
      'info-breakdown-bay',
      'prohib-max-weight',
      'prohib-max-height',
      'mand-snow-chains',
      'warning-other-danger',
    ],
    relatedScenario: 'road-markings',
    videoPlanned: {
      en: 'Planned v2 video: Rear fog light 50 m visibility test, Swiss accident securing checklist & child-seat airbag check.',
      it: 'Video v2 previsto: Test visibilità 50 m per retronebbia, messa in sicurezza incidente e controllo airbag seggiolino.',
      de: 'Geplantes v2-Video: 50-Meter-Sichtweite für Nebelschlusslicht, Unfallstelle sichern & Kindersitz-Check.',
    },
  },
  {
    id: 'vehicle',
    order: 11,
    icon: 'Car',
    legalRefs: ['SVG Art. 29', 'VRV Art. 57–58', 'VTS Art. 33 & 58', 'VZV Art. 3'],
    estimatedMinutes: 6,
    title: {
      en: 'Dashboard Lights, Vehicle Fitness & Documents',
      it: 'Spie del cruscotto, idoneità veicolo e documenti',
      de: 'Kontrollleuchten, Betriebssicherheit & Papiere',
    },
    subtitle: {
      en: 'Red vs. amber vs. blue dashboard lights, MFK inspections, tire tread, documents, and Cat. B weight/trailer rules (incl. 4.25 t e-vans).',
      it: 'Spie rosse, gialle e blu, collaudo MFK, battistrada, documenti e limiti peso/rimorchi Cat. B (incl. furgoni elettrici 4,25 t).',
      de: 'Rote, gelbe & blaue Kontrollleuchten, MFK-Intervalle, Reifenprofil, Ausweise & Kat.-B-Gewichte (inkl. 4.25 t E-Lieferwagen).',
    },
    sections: [
      {
        heading: {
          en: 'Dashboard Warning Light Color Code (Kontrollleuchten)',
          it: 'Codice colori delle spie del cruscotto',
          de: 'Farbcode der Kontrollleuchten im Cockpit',
        },
        body: {
          en: 'Official Swiss asa theory exams test your reaction to dashboard indicators using a strict traffic-light color logic:',
          it: 'Gli esami ufficiali svizzeri asa verificano la tua reazione alle spie del cruscotto secondo una logica semaforica precisa:',
          de: 'An der offiziellen asa-Theorieprüfung werden Kontrollleuchten nach dem klaren Ampel-Prinzip abgefragt:',
        },
        bullets: [
          {
            en: 'RED (Stop Immediately!): Oil pressure, brake system/fluid fault, battery/alternator, engine overheating, or open seatbelt/door. Pull over safely at once and switch off the engine where appropriate — continuing risks severe mechanical damage or brake failure.',
            it: 'ROSSO (Fermati subito!): Pressione olio, guasto freni/liquido freni, batteria/alternatore, surriscaldamento motore o cintura/porta aperta. Fermati in sicurezza al più presto e spegni il motore se necessario!',
            de: 'ROT (Sofort anhalten!): Öldruck, Bremsanlage/Bremsflüssigkeit, Batterie/Alternator, Motorüberhitzung oder Gurt/Türe offen. Umgehend sicher anhalten und Motor ggf. abstellen!',
          },
          {
            en: 'AMBER / YELLOW (Check Promptly / Caution): Check Engine (MIL), ABS fault, ESP/traction intervention, TPMS tire pressure, low fuel reserve, or active rear fog light. Drive carefully and have faults checked at a workshop promptly.',
            it: 'GIALLO / AMBRA (Controlla al più presto / Attenzione): Avaria motore (MIL), guasto ABS, intervento ESP, pressione pneumatici TPMS, riserva carburante o retronebbia acceso. Guida con prudenza e fai controllare in officina.',
            de: 'GELB / ORANGE (Bald prüfen / Achtung): Motorkontrollleuchte (MIL), ABS-Störung, ESP, Reifendruck (TPMS), Tankreserve oder Nebelschlusslicht aktiv. Vorsichtig weiterfahren und rasch in der Werkstatt prüfen lassen.',
          },
          {
            en: 'GREEN & BLUE (Information): Green = active normal functions (low beam, turn signals, cruise control, front fog lights). BLUE = High beams (Fernlicht) are switched ON — dip immediately for oncoming or preceding traffic!',
            it: 'VERDE E BLU (Informazione): Verde = funzioni attive (anabbaglianti, frecce, cruise control, fendinebbia anteriori). BLU = Abbaglianti ACCESI — disattivali subito incrociando o seguendo altri veicoli!',
            de: 'GRÜN & BLAU (Information): Grün = normale Funktionen aktiv (Abblendlicht, Blinker, Tempomat, Nebelscheinwerfer). BLAU = Fernlicht EIN — bei Gegenverkehr oder Vorausfahrenden sofort abblenden!',
          },
        ],
      },
      {
        heading: {
          en: 'Mandatory Documents, Tires & MFK Inspection',
          it: 'Documenti obbligatori, pneumatici e collaudo MFK',
          de: 'Mitführpflicht, Reifenprofil & MFK-Prüfung',
        },
        body: {
          en: 'Under SVG Art. 29, the driver is always legally responsible for ensuring the vehicle is roadworthy before every trip:',
          it: 'Secondo la LCStr art. 29, il conducente è sempre legalmente responsabile della sicurezza di funzionamento del veicolo prima di ogni viaggio:',
          de: 'Gemäss SVG Art. 29 trägt immer die lenkende Person die Verantwortung für die Betriebssicherheit vor jeder Fahrt:',
        },
        bullets: [
          {
            en: 'Mandatory Documents (SVG Art. 10 Abs. 4): Always carry your Driving License (Führerausweis) AND Vehicle Registration (Fahrzeugausweis). Forgetting either brings an Ordnungsbusse (CHF 20 each).',
            it: 'Documenti obbligatori: porta sempre con te la licenza di condurre (Führerausweis) E la licenza di circolazione (Fahrzeugausweis). Dimenticarli comporta una multa disciplinare (CHF 20 ciascuno).',
            de: 'Mitführpflicht: Führerausweis UND Fahrzeugausweis müssen immer im Original mitgeführt werden (Ordnungsbusse je CHF 20 bei Vergessen).',
          },
          {
            en: 'Tires & Brakes (VTS Art. 58): Legal minimum tread depth is 1.6 mm across the main grooves; in winter, at least 4 mm winter tires are strongly recommended (driving on summer tires in snow risks liability and license withdrawal!).',
            it: 'Pneumatici e freni (OETV art. 58): profondità minima legale del battistrada 1,6 mm; in inverno sono fortemente raccomandati pneumatici invernali con almeno 4 mm (gomme estive sulla neve = rischio responsabilità e ritiro patente!).',
            de: 'Reifen & Bremsen (VTS Art. 58): Gesetzliche Mindestprofiltiefe 1.6 mm; im Winter dringend Winterreifen mit mind. 4 mm empfohlen (Sommerreifen auf Schnee führen zu Mithaftung & Ausweisentzug!).',
          },
          {
            en: 'Periodic Inspection (MFK / Collaudo, VTS Art. 33): Passenger cars undergo official cantonal inspection first after 5 years, second after 3 years, and then every 2 years.',
            it: 'Collaudo periodico (MFK, OETV art. 33): le autovetture vengono controllate dall’ufficio della circolazione la prima volta dopo 5 anni, poi dopo 3 anni e successivamente ogni 2 anni.',
            de: 'Periodische Nachprüfung (MFK, VTS Art. 33): Personenwagen erstmals nach 5 Jahren, dann nach 3 Jahren und danach alle 2 Jahre.',
          },
        ],
      },
      {
        heading: {
          en: 'Category B Weights, Trailers & 2026 Zero-Emission 4.25 t Vans',
          it: 'Pesi Cat. B, rimorchi e furgoni elettrici 4,25 t (2026)',
          de: 'Kategorie-B-Gewichte, Anhänger & 4.25 t E-Lieferwagen (2026)',
        },
        body: {
          en: 'Know exactly what your Swiss Category B license entitles you to drive:',
          it: 'Ecco esattamente quali veicoli e rimorchi puoi guidare con la patente svizzera di categoria B:',
          de: 'Das darfst du mit dem Schweizer Führerausweis der Kategorie B lenken:',
        },
        bullets: [
          {
            en: 'Standard Cat. B (VZV Art. 3): Motor vehicles ≤ 3,500 kg gross weight and ≤ 8 passenger seats (9 including driver), plus a trailer ≤ 750 kg — OR a heavier trailer (> 750 kg) as long as the combined gross weight of car + trailer does not exceed 3,500 kg.',
            it: 'Cat. B standard (OAC art. 3): autoveicoli fino a 3’500 kg di peso totale e max 8 passeggeri (9 con conducente), più un rimorchio ≤ 750 kg — oppure un rimorchio > 750 kg purché il peso totale del convoglio non superi 3’500 kg.',
            de: 'Standard Kat. B (VZV Art. 3): Motorwagen bis 3’500 kg Gesamtgewicht und max. 8 Sitzplätze ausser dem Fahrersitz, plus Anhänger ≤ 750 kg — oder schwererer Anhänger, sofern das Gesamtzugsgewicht ≤ 3’500 kg bleibt.',
          },
          {
            en: 'Zero-Emission Delivery Vans up to 4.25 t (ASTRA, expanded Oct. 2026): Electric/hydrogen vans from 3.5 t up to 4.25 t (where extra mass comes from the battery/zero-emission drive) may be driven with Cat. B in Swiss domestic traffic, up to 120 km/h on motorways, exempt from «No Trucks» (SSV 2.07) and tachograph.',
            it: 'Furgoni a zero emissioni fino a 4,25 t (USTRA, esteso ott. 2026): i furgoni elettrici/idrogeno tra 3,5 e 4,25 t (peso extra dovuto alle batterie) si guidano in Svizzera con Cat. B, fino a 120 km/h in autostrada, esentati da «Divieto autocarri» (2.07) e tachigrafo.',
            de: 'Emissionsfreie Lieferwagen bis 4.25 t (ASTRA, ab Okt. 2026 erweitert): Elektro-/Wasserstoff-Lieferwagen von 3.5 bis 4.25 t (Mehrgewicht durch Antrieb) dürfen im CH-Binnenverkehr mit Kat. B bis 120 km/h auf Autobahnen, ohne LKW-Verbot (2.07) & ohne Fahrtschreiber gefahren werden.',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'If the RED brake or oil pressure light illuminates while driving, NEVER «just drive home» — pull over immediately at the next safe spot. And remember: a BLUE indicator on your dash always means your high beams are dazzling other road users!',
      it: 'Se durante la guida si accende la spia ROSSA dei freni o della pressione olio, NON continuare fino a casa: fermati subito nel primo punto sicuro. E ricorda: una spia BLU sul cruscotto indica sempre che hai gli abbaglianti accesi!',
      de: 'Leuchtet während der Fahrt die ROTE Brems- oder Öldrucklampe auf, NIEMALS einfach weiterfahren — sofort sicher anhalten! Und merke: Eine BLAUE Leuchte im Cockpit bedeutet immer, dass dein Fernlicht andere blendet!',
    },
    relatedSigns: [
      'prohib-max-weight',
      'prohib-max-axle-weight',
      'prohib-max-width',
      'prohib-max-height',
      'prohib-max-length',
      'prohib-no-trailers',
    ],
    videoPlanned: {
      en: 'Offline explainer video: Red/Amber/Blue dashboard warning lights, documents & Cat. B weights.',
      it: 'Video esplicativo offline: Spie rosse/gialle/blu, documenti obbligatori e pesi Cat. B.',
      de: 'Offline-Erklärvideo: Rote/Gelbe/Blaue Kontrollleuchten, Ausweise & Kat.-B-Gewichte.',
    },
  },
  {
    id: 'eco',
    order: 12,
    icon: 'Leaf',
    legalRefs: ['VRV Art. 33', 'VAF (SR 741.59, 2025)', 'SVG Art. 25a–25h'],
    estimatedMinutes: 5,
    title: {
      en: 'Eco-Drive, Noise Rules & Automated Driving (2025–2026)',
      it: 'Eco-Drive, norme sul rumore e guida automatizzata (2025–2026)',
      de: 'Eco-Drive, Lärmregeln & Automatisiertes Fahren (2025–2026)',
    },
    subtitle: {
      en: 'Fuel-saving Eco-Drive habits, 2025 ASTRA vehicle noise penalties, and the Swiss VAF framework for Level 3 Motorway Pilot & automated parking.',
      it: 'Tecniche Eco-Drive, sanzioni USTRA 2025 contro il rumore e ordinanza svizzera OGA per pilota autostradale Livello 3 e parcheggio automatizzato.',
      de: 'Sparsames Eco-Drive, verschärfte ASTRA-Lärmbussen 2025 & Schweizer VAF-Regeln für Autobahnpilot (Stufe 3) und automatisiertes Parkieren.',
    },
    sections: [
      {
        heading: {
          en: 'Eco-Drive: Smart, Calm & Economical Driving',
          it: 'Eco-Drive: guida fluida, previdente ed economica',
          de: 'Eco-Drive: Vorausschauend & sparsam fahren',
        },
        body: {
          en: 'Eco-Drive reduces fuel consumption by 10–15%, cuts CO₂ and noise, and is actively tested in Swiss VKU and theory exams:',
          it: 'Lo stile Eco-Drive riduce i consumi del 10–15%, abbassa CO₂ e rumore ed è oggetto d’esame in Svizzera:',
          de: 'Eco-Drive senkt den Verbrauch um 10–15 %, reduziert Lärm sowie CO₂ und wird an der CH-Prüfung gezielt abgefragt:',
        },
        bullets: [
          {
            en: 'Upshift Early & Cruise in High Gear: Shift up around 2,000–2,500 rpm (skip gears when appropriate) and maintain steady speed in the highest comfortable gear.',
            it: 'Cambia marcia presto: passa alla marcia superiore attorno a 2’000–2’500 giri/min e mantieni velocità costante con la marcia più alta possibile.',
            de: 'Früh hochschalten: Bei ca. 2’000–2’500 U/min hochschalten (Gänge auch überspringen) und möglichst im hohen Gang gleichmässig rollen.',
          },
          {
            en: 'Anticipate & Coast in Gear: Look far ahead; lift off the accelerator early while staying in gear (overrun fuel cut-off = zero fuel consumption, or regenerative braking in EVs/hybrids).',
            it: 'Anticipa e sfrutta il rilascio: guarda lontano e rilascia presto l’acceleratore lasciando la marcia inserita (cut-off = consumo zero, o rigenerazione sulle auto elettriche/ibride).',
            de: 'Vorausschauen & Schubabschaltung nutzen: Früh vom Gas gehen und im Gang ausrollen (0 l Verbrauch bzw. Rekuperation bei E-Autos/Hybriden).',
          },
          {
            en: 'Cut Drag & Idle Waste: Check tire pressure monthly, remove unused roof boxes/ski racks (up to +20% consumption), and switch off the engine at barriers, traffic jams, or long stops (VRV Art. 33).',
            it: 'Riduci attriti e soste a motore acceso: controlla la pressione gomme, rimuovi portasci/box tetto inutilizzati (fino a +20% consumi) e spegni il motore a passaggi a livello o code ferme (ONC art. 33).',
            de: 'Ballast & Leerlauf vermeiden: Reifendruck prüfen, unbenutzte Dachboxen/Skiträger abmontieren (bis +20 % Verbrauch) und Motor an Barrieren/Staus abstellen (VRV Art. 33).',
          },
        ],
      },
      {
        heading: {
          en: 'Avoidable Vehicle Noise (VRV Art. 33 — 2025 ASTRA Crackdown)',
          it: 'Rumori evitabili del veicolo (ONC art. 33 — Stretta USTRA 2025)',
          de: 'Vermeidbarer Fahrzeuglärm (VRV Art. 33 — Verschärfung 2025)',
        },
        body: {
          en: 'Switzerland enforces strict quiet-driving rules — especially in towns and at night:',
          it: 'La Svizzera applica norme severe contro i rumori inutili, soprattutto negli abitati e di notte:',
          de: 'Die Schweiz ahndet unnötigen Fahrzeuglärm streng — besonders in Wohngebieten und nachts:',
        },
        bullets: [
          {
            en: 'Forbidden Actions: Unnecessary engine idling (e.g. warming up the car in winter), revving at high RPM in low gears, slamming doors/trunks loudly at night, or repeatedly circling residential blocks.',
            it: 'Comportamenti vietati: lasciare il motore acceso da fermi (es. per scaldare l’auto d’inverno), sgasare in marce basse, sbattere portiere di notte o girare inutilmente nei quartieri.',
            de: 'Verboten: Unnötiges Warmlaufenlassen im Stand (z. B. beim Eiskratzen), Hochdrehen in tiefen Gängen, lautes Türenschlagen nachts oder unnötiges Herumfahren im Quartier.',
          },
          {
            en: 'Since January 1, 2025: Deliberately producing exhaust backfiring («pops & bangs») or driving with a manipulated exhaust carries dramatically higher penalties — fines up to CHF 10,000!',
            it: 'Dal 1° gennaio 2025: provocare deliberatamente scoppiettii allo scarico o circolare con scarichi manipolati comporta sanzioni severissime — multe fino a CHF 10’000!',
            de: 'Seit 1. Januar 2025: Absichtliches Auspuffknallen («Backfire») und manipulierte Schalldämpfer werden massiv härter bestraft — Bussen bis CHF 10’000!',
          },
        ],
      },
      {
        heading: {
          en: 'Automated Driving Rules (VAF — In Force Since March 1, 2025)',
          it: 'Guida automatizzata in Svizzera (OGA — in vigore dal 1° marzo 2025)',
          de: 'Automatisiertes Fahren in der Schweiz (VAF — seit 1. März 2025)',
        },
        body: {
          en: 'Switzerland’s Automated Driving Ordinance (VAF) introduced three legal categories of automated driving — now tested on the 2027 asa exam:',
          it: 'L’Ordinanza svizzera sulla guida automatizzata (OGA) disciplina tre casi legali — ora presenti anche nell’esame teorico asa 2027:',
          de: 'Die Verordnung über das automatisierte Fahren (VAF) regelt drei Anwendungsfälle — neu auch Stoff der asa-Prüfung 2027:',
        },
        bullets: [
          {
            en: '1. Motorway Pilot (Level 3 / Autobahnpilot): On Swiss Autobahnen with an officially type-approved Level 3 system, drivers may release the steering wheel and stop continuously monitoring traffic — BUT must stay ready to take back control promptly when alerted (e.g. roadworks or motorway end).',
            it: '1. Pilota autostradale (Livello 3 / Autobahnpilot): in autostrada con un sistema di Livello 3 omologato puoi lasciare il volante e non sorvegliare continuamente il traffico, MA devi restare pronto a riprendere subito il controllo su richiesta del sistema.',
            de: '1. Autobahnpilot (Stufe 3): Auf Autobahnen darf bei einem typengenehmigten Stufe-3-System das Lenkrad losgelassen und der Verkehr vorübergehend nicht dauernd überwacht werden — du musst aber jederzeit bereit sein, bei Aufforderung rasch zu übernehmen.',
          },
          {
            en: '2. Automated Valet Parking: Driverless parking from a drop-off zone is allowed ONLY in specifically equipped and officially signed parking facilities.',
            it: '2. Parcheggio automatizzato (Valet Parking): il parcheggio senza conducente è consentito SOLO in autosili o aree appositamente attrezzate e segnalate.',
            de: '2. Automatisiertes Parkieren: Führerloses Einparken ab einer Übergabezone ist NUR in speziell ausgerüsteten und entsprechend signalisierten Parkhäusern/Flächen zulässig.',
          },
          {
            en: '3. Driverless Vehicles: Fully driverless shuttles/delivery vehicles may operate only on canton-approved routes under continuous remote operator supervision.',
            it: '3. Veicoli senza conducente: navette o veicoli completamente autonomi possono circolare solo su tratte approvate dal Cantone sotto supervisione costante di un operatore remoto.',
            de: '3. Führerlose Fahrzeuge: Komplett fahrerlose Fahrzeuge dürfen nur auf kantonal genehmigten Strecken unter ständiger Überwachung durch einen Remote-Operator verkehren.',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: 'Normal Driver Assistance Systems (Level 2: Adaptive Cruise Control + Lane Keeping Assist) are NOT an Autobahnpilot! With Level 2 systems you MUST keep supervising the road continuously and keep your hands ready on the wheel at all times.',
      it: 'I normali sistemi di assistenza (Livello 2: Cruise Control adattivo + mantenimento corsia) NON sono un Autobahnpilot! Con il Livello 2 resti responsabile al 100% e devi sorvegliare costantemente la strada con le mani pronte sul volante.',
      de: 'Normale Fahrassistenzsysteme (Stufe 2: Adaptiver Tempomat + Spurhalteassistent) sind KEIN Autobahnpilot! Bei Stufe 2 bleibt die volle Verantwortung beim Lenker — Verkehr stets überwachen und Hände am Lenkrad behalten!',
    },
    relatedSigns: ['info-ev-charging', 'info-parking-garage', 'info-autobahn', 'prohib-end-speed-50'],
    videoPlanned: {
      en: 'Offline explainer video: Eco-Drive shifting, 2025 noise rules & Level 3 vs Level 2 automation.',
      it: 'Video esplicativo offline: Eco-Drive, regole rumore 2025 e differenza Livello 3 vs Livello 2.',
      de: 'Offline-Erklärvideo: Eco-Drive, Lärmregeln 2025 & Unterschied Autobahnpilot (Stufe 3) vs. Stufe 2.',
    },
  },
  {
    id: 'maneuvers',
    order: 13,
    icon: 'Compass',
    legalRefs: ['SVG Art. 15a, 31 & 35', 'VRV Art. 10–12', 'VZV Art. 27a–27g'],
    estimatedMinutes: 6,
    title: {
      en: 'Overtaking, Driving Physics & Probation / WAB',
      it: 'Sorpasso, fisica di guida e patente di prova / WAB',
      de: 'Überholen, Fahrphysik & Probezeit / WAB',
    },
    subtitle: {
      en: 'Strict Swiss overtaking prohibitions, curve forces & aquaplaning (VKU), fatigue/drugs, 2-phase WAB probation, and the 2027 55-question asa exam.',
      it: 'Divieti di sorpasso svizzeri, fisica in curva e aquaplaning (VKU), stanchezza/droghe, patente di prova con corso WAB ed esame asa 2027 da 55 domande.',
      de: 'Strenge CH-Überholverbote, Fliehkraft & Aquaplaning (VKU), Müdigkeit/Drogen, 2-Phasen-Probezeit mit WAB-Kurs & asa-Prüfung 2027 (55 Fragen).',
    },
    sections: [
      {
        heading: {
          en: 'Overtaking Rules & Strict Prohibitions (SVG Art. 35)',
          it: 'Regole e divieti rigorosi di sorpasso (LCStr art. 35)',
          de: 'Überholregeln & strikte Überholverbote (SVG Art. 35)',
        },
        body: {
          en: 'Overtaking is one of the highest-risk maneuvers on Swiss country roads. You may overtake ONLY when ALL safety conditions are met:',
          it: 'Il sorpasso è una delle manovre più rischiose sulle strade extraurbane svizzere. Puoi sorpassare SOLO se ricorrono TUTTE queste condizioni:',
          de: 'Überholen zählt ausserorts zu den riskantesten Manövern. Du darfst NUR überholen, wenn ALLE Bedingungen erfüllt sind:',
        },
        bullets: [
          {
            en: 'Required Conditions: Clear visibility of the entire overtaking distance, sufficient speed advantage WITHOUT exceeding the speed limit, no oncoming traffic endangered, no following driver already signaling/overtaking, and safe space to merge back in.',
            it: 'Condizioni obbligatorie: visibilità libera sull’intero tratto, sufficiente differenza di velocità SENZA superare il limite, nessun pericolo per il traffico contrario, nessuno dietro che sta già sorpassando e spazio sicuro per rientrare.',
            de: 'Voraussetzungen: Ganze Überholstrecke überschaubar, genügender Geschwindigkeitsüberschuss OHNE Tempolimit zu überschreiten, kein Gegenverkehr gefährdet, niemand hinter dir schert aus und sicheres Wiedereinbiegen möglich.',
          },
          {
            en: 'Strictly Forbidden: Immediately before blind crests/curves, right before pedestrian crossings or railway crossings, at unclear intersections, or across a solid Sicherheitslinie (SSV 6.01).',
            it: 'Severamente vietato: prima di dossi o curve cieche, subito prima di strisce pedonali o passaggi a livello, a incroci poco visibili o oltrepassando una linea continua di sicurezza (6.01).',
            de: 'Strikt verboten: Vor unübersichtlichen Kuppen/Kurven, unmittelbar vor Fussgängerstreifen oder Bahnübergängen, bei unklaren Verzweigungen oder über eine Sicherheitslinie (6.01).',
          },
          {
            en: 'When Being Overtaken (SVG Art. 35 Abs. 7): Keep well to the right and NEVER increase your speed!',
            it: 'Quando vieni sorpassato (LCStr art. 35 cpv. 7): tieni bene la destra e NON accelerare MAI!',
            de: 'Wenn du überholt wirst (SVG Art. 35 Abs. 7): Rechts fahren und NIEMALS die Geschwindigkeit erhöhen!',
          },
        ],
      },
      {
        heading: {
          en: 'Driving Physics, Aquaplaning & Human Factors (VKU)',
          it: 'Fisica di guida, aquaplaning e fattori umani (VKU)',
          de: 'Fahrphysik, Aquaplaning & Faktor Mensch (VKU)',
        },
        body: {
          en: 'Core VKU physical & medical principles tested directly on the 2027 asa exam:',
          it: 'Principi fondamentali di fisica e idoneità alla guida (VKU) testati direttamente nell’esame asa 2027:',
          de: 'Zentrale VKU-Grundlagen zu Physik & Fahrfähigkeit — direkt prüfungsrelevant ab 2027:',
        },
        bullets: [
          {
            en: 'Double Speed = 4× Forces: Doubling your speed quadruples BOTH your braking distance AND the centrifugal force pushing you out of a curve (e.g. 100 vs. 50 km/h = 4× sideways force!).',
            it: 'Velocità doppia = forze 4 volte maggiori: raddoppiando la velocità si quadruplicano SIA lo spazio di frenata SIA la forza centrifuga in curva!',
            de: 'Doppeltes Tempo = 4-fache Kräfte: Verdoppelst du das Tempo, vervierfachen sich SOWOHL der Bremsweg ALS AUCH die Fliehkraft in der Kurve!',
          },
          {
            en: 'Aquaplaning: High speed + standing water + low tire tread creates a water wedge under the tires. Reaction: take your foot off the gas, declutch (or coast), hold the steering wheel straight — NEVER slam the brakes or steer abruptly!',
            it: 'Aquaplaning: alta velocità + acqua + battistrada basso formano un cuscino d’acqua sotto le ruote. Reazione: togli il piede dal gas, premi la frizione (o lascia scorrere), tieni il volante dritto — MAI frenate brusche o sterzate!',
            de: 'Aquaplaning: Hohes Tempo + stehendes Wasser + wenig Profil heben die Reifen auf einen Wasserkeil. Reaktion: Fuss vom Gas, auskuppeln, Lenkrad gerade halten — NIEMALS abrupt bremsen oder stark lenken!',
          },
          {
            en: 'Fatigue, Drugs & Medications (SVG Art. 31 Abs. 2): Microsleep (Sekundenschlaf) is deadly — only a real break/power nap helps (not loud music or open windows!). Switzerland applies ZERO TOLERANCE for THC, cocaine, amphetamines, and impairing medications.',
            it: 'Stanchezza, droghe e farmaci (LCStr art. 31 cpv. 2): contro il colpo di sonno aiuta solo fermarsi a riposare (non musica o finestrini!). In Svizzera vale TOLLERANZA ZERO per THC, cocaina, anfetamine e farmaci che alterano i riflessi.',
            de: 'Müdigkeit, Drogen & Medikamente (SVG Art. 31 Abs. 2): Bei Sekundenschlaf-Gefahr hilft nur eine echte Pause/Kurzschlaf! Für THC, Kokain, Amphetamine und beeinträchtigende Medikamente gilt in der Schweiz NULLTOLERANZ.',
          },
        ],
      },
      {
        heading: {
          en: '2-Phase Probation License (Führerausweis auf Probe) & WAB Course',
          it: 'Patente in prova (2 fasi) e corso obbligatorio WAB',
          de: 'Führerausweis auf Probe (2-Phasen) & WAB-Kurs',
        },
        body: {
          en: 'Every new Category B driver in Switzerland enters the 2-phase probationary system (SVG Art. 15a):',
          it: 'Ogni neopatentato di categoria B in Svizzera entra nel sistema in due fasi con patente in prova (LCStr art. 15a):',
          de: 'Alle Neulenkenden der Kategorie B erhalten zunächst den Führerausweis auf Probe (SVG Art. 15a):',
        },
        bullets: [
          {
            en: '3-Year Probation + 1-Day WAB Course: You have a 0.1‰ alcohol cap for 3 years AND must complete the mandatory 1-day practical WAB course (Weiterausbildung) within the FIRST 12 months.',
            it: '3 anni di prova + corso WAB di 1 giorno: limite alcolico 0,1‰ per 3 anni E obbligo di frequentare il corso pratico WAB (1 giornata) entro i PRIMI 12 mesi.',
            de: '3 Jahre Probezeit + 1-tägiger WAB-Kurs: 0.1 ‰ Alkoholverbot während 3 Jahren UND obligatorischer 1-tägiger WAB-Kurs innerhalb der ERSTEN 12 Monate.',
          },
          {
            en: '1st Serious/Moderate Offense: License withdrawal + probation extended by +1 year.',
            it: '1ª infrazione medio-grave/grave: ritiro della patente + prolungamento della prova di +1 anno.',
            de: '1. mittelschwere/schwere Widerhandlung: Ausweisentzug + Verlängerung der Probezeit um +1 Jahr.',
          },
          {
            en: '2nd Withdrawal Offense: Permanent ANNULMENT of the probationary license! You face at least a 1-year waiting period, a mandatory traffic-psychology assessment, and must restart the entire learner/exam process.',
            it: '2ª infrazione con ritiro: ANNULLAMENTO definitivo della patente in prova! Almeno 1 anno di attesa, perizia psicologica del traffico e nuovo percorso completo da zero.',
            de: '2. Widerhandlung mit Entzug: Definitive ANNULLIERUNG des Führerausweises auf Probe! Mind. 1 Jahr Sperrfrist, verkehrspsychologisches Gutachten und kompletter Neubeginn.',
          },
        ],
      },
    ],
    swissWatchOut: {
      en: '2027 Swiss Theory Exam Reform (asa): Since January 1, 2027, the official Cat. B exam consists of 55 questions in 45 minutes (max 17 error points out of 165) and integrates VKU perception/physics topics plus automated driving — and VKU must be taken BEFORE the theory exam!',
      it: 'Riforma esame teorico svizzero 2027 (asa): dal 1° gennaio 2027 l’esame Cat. B prevede 55 domande in 45 minuti (max 17 punti errore su 165) includendo temi VKU e guida automatizzata — inoltre il VKU va frequentato PRIMA dell’esame teorico!',
      de: 'asa-Theorieprüfung ab 2027: Seit 1. Januar 2027 umfasst die Prüfung 55 Fragen in 45 Minuten (max. 17 Fehlerpunkte von 165) inkl. VKU-Themen & Fahrassistenz — zudem wird der VKU neu VOR der Theorieprüfung absolviert!',
    },
    relatedSigns: [
      'prohib-no-overtaking',
      'prohib-no-overtaking-trucks',
      'warning-gravel',
      'warning-crosswind',
      'supp-ice-snow',
      'supp-wet-road',
    ],
    videoPlanned: {
      en: 'Offline explainer video: Overtaking checklist, curve/aquaplaning physics & 2-phase WAB probation.',
      it: 'Video esplicativo offline: Checklist sorpasso, fisica in curva/aquaplaning e patente di prova WAB.',
      de: 'Offline-Erklärvideo: Überhol-Checkliste, Kurvenphysik/Aquaplaning & 2-Phasen-WAB-Regeln.',
    },
  },
];

export const LESSON_MAP = Object.fromEntries(THEORY_LESSONS.map((l) => [l.id, l])) as Record<
  TheoryLesson['id'],
  TheoryLesson
>;
