import type { QuizQuestion } from '../types';

export const QUESTIONS_PART_2: QuizQuestion[] = [
  // === VULNERABLE USERS: TRAMS, BUSES, PEDESTRIANS, CYCLISTS (7 questions) ===
  {
    id: 'q-vul-1',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'warning-tram',
    scenarioId: 'tram-priority',
    prompt: {
      en: 'At an unmarked intersection, a Swiss tram approaches from your LEFT while you drive straight. Who has priority?',
      it: 'A un incrocio senza segnali, un tram svizzero arriva dalla tua SINISTRA mentre tu prosegui dritto. Chi ha la precedenza?',
      de: 'An einer unmarkierten Kreuzung kommt ein Schweizer Tram von LINKS, während du geradeaus fährst. Wer hat Vortritt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You, because of right-before-left.',
          it: 'Tu, per la precedenza da destra.',
          de: 'Du, wegen des Rechtsvortritts.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The tram — trams have priority over motor vehicles even when approaching from the left.',
          it: 'Il tram — ha precedenza sugli autoveicoli anche quando arriva da sinistra.',
          de: 'Das Tram — Strassenbahnen haben selbst von links Vortritt vor Autos.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Whoever reaches the rails first.',
          it: 'Chi raggiunge per primo i binari.',
          de: 'Wer die Gleise zuerst erreicht.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under SVG Art. 38, trams always have priority over other road users — unless the tram itself faces a Stop, Give Way, or red light.',
      it: 'Secondo la LCStr art. 38 il tram ha sempre precedenza sugli altri veicoli, salvo che il tram abbia Stop, Dare precedenza o semaforo rosso.',
      de: 'Nach SVG Art. 38 hat das Tram grundsätzlich Vortritt vor allen anderen Fahrzeugen — ausser das Tram hat selbst Stop, Kein Vortritt oder Rotlicht.',
    },
    legalRef: 'SVG Art. 38 Abs. 1',
  },
  {
    id: 'q-vul-2',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'On which side must you normally overtake a moving tram in Switzerland?',
      it: 'Da quale lato devi normalmente sorpassare un tram in movimento in Svizzera?',
      de: 'Auf welcher Seite muss ein fahrendes Tram in der Schweiz im Normalfall überholt werden?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'On the RIGHT (and only on the left if space on the right is insufficient and oncoming traffic is completely clear).',
          it: 'Sulla DESTRA (e a sinistra solo se a destra manca spazio e la corsia opposta è libera).',
          de: 'RECHTS (links nur, wenn rechts zu wenig Platz ist und der Gegenverkehr nicht behindert wird).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Always on the left, just like cars.',
          it: 'Sempre a sinistra, come le automobili.',
          de: 'Immer links, genau wie Autos.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Overtaking a moving tram is always forbidden.',
          it: 'Sorpassare un tram in movimento è sempre vietato.',
          de: 'Das Überholen eines fahrenden Trams ist immer verboten.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Moving trams are overtaken on the RIGHT! However, if a tram stops at a stop WITHOUT a safety island and passengers step onto the road, you MUST stop and wait!',
      it: 'Il tram in marcia si sorpassa sulla DESTRA! Ma se si ferma a una fermata senza salvagente per far salire/scendere passeggeri, DEVI fermarti!',
      de: 'Fahrende Trams werden RECHTS überholt. Hält das Tram an einer Haltestelle ohne Schutzinsel, musst du für ein-/aussteigende Fahrgäste zwingend anhalten!',
    },
    legalRef: 'SVG Art. 38 Abs. 2 · VRV Art. 25 Abs. 3',
  },
  {
    id: 'q-vul-3',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Inside a built-up area (innerorts), a scheduled public bus at a marked bus stop turns on its LEFT indicator to pull back into traffic. What must you do?',
      it: 'In un centro abitato, un autobus di linea fermo alla fermata mette la freccia a SINISTRA per reimmettersi nel traffico. Cosa devi fare?',
      de: 'Innerorts blinkt ein öffentlicher Linienbus an einer markierten Haltestelle LINKS, um wieder auszufahren. Wie musst du reagieren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Accelerate quickly to pass before the bus pulls out.',
          it: 'Accelerare per superarlo prima che esca.',
          de: 'Schnell vorbeifahren, bevor der Bus anfährt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Slow down and, if necessary, stop to let the bus pull out.',
          it: 'Rallentare e, se necessario, fermarti per lasciar uscire l’autobus.',
          de: 'Geschwindigkeit mässigen und nötigenfalls anhalten, um dem Bus das Ausfahren zu ermöglichen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Nothing — the bus must wait until all cars have passed.',
          it: 'Nulla — l’autobus deve attendere che passino tutte le auto.',
          de: 'Nichts — der Bus muss warten, bis alle Autos vorbei sind.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Inside built-up areas, VRV Art. 17 Abs. 5 obliges drivers to facilitate the departure of scheduled public buses signaling left from marked bus stops!',
      it: 'Nei centri abitati l’ONC art. 17 cpv. 5 obbliga ad agevolare l’uscita degli autobus di linea che segnalano a sinistra dalla fermata.',
      de: 'Innerorts schreibt VRV Art. 17 Abs. 5 vor, Linienbussen beim Ausfahren aus gekennzeichneten Haltestellen den Vortritt zu ermöglichen!',
    },
    legalRef: 'VRV Art. 17 Abs. 5',
  },
  {
    id: 'q-vul-4',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'warning-pedestrian',
    prompt: {
      en: 'A wide pedestrian crossing has a raised central traffic island. A pedestrian steps onto the FAR half (coming from your left). When must you stop?',
      it: 'Un ampio passaggio pedonale ha un’isola salvagente centrale. Un pedone entra nella metà LONTANA (da sinistra). Quando devi fermarti?',
      de: 'Ein breiter Fussgängerstreifen hat eine Mittelinsel. Ein Fussgänger betritt die linke Hälfte. Was gilt rechtlich?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Each half separated by a central island counts as its own crossing — slow down and be ready to stop as the pedestrian approaches your half.',
          it: 'Ogni metà separata dall’isola conta come attraversamento separato — rallenta e fermati quando il pedone sta per impegnare la tua metà.',
          de: 'Jede durch eine Mittelinsel getrennte Hälfte gilt als eigener Streifen — Tempo mässigen und anhalten, sobald der Fussgänger deine Hälfte überqueren will.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You may drive at full speed until the pedestrian actually steps in front of your bumper.',
          it: 'Puoi passare a piena velocità finché non mette piede davanti al cofano.',
          de: 'Du darfst ungebremst fahren, bis der Fussgänger direkt vor dir steht.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Pedestrians have no priority on crossings with a central island.',
          it: 'I pedoni non hanno precedenza sulle strisce con isola centrale.',
          de: 'Auf Streifen mit Mittelinsel haben Fussgänger keinen Vortritt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Under VRV Art. 6 Abs. 2, when a central island divides a pedestrian crossing, each half is legally separate — still, approach cautiously so you stop smoothly as the pedestrian nears the island!',
      it: 'Secondo l’ONC art. 6 cpv. 2, le due metà separate dall’isola sono indipendenti, ma occorre avvicinarsi con cautela per fermarsi appena il pedone raggiunge l’isola.',
      de: 'Gemäss VRV Art. 6 Abs. 2 gilt jede Hälfte bei einer Mittelinsel als separater Übergang — dennoch bremsbereit bleiben!',
    },
    legalRef: 'VRV Art. 6 Abs. 2',
  },
  {
    id: 'q-vul-5',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You see a small black plaque with a yellow bicycle and right arrow mounted next to a red traffic light. What does it mean?',
      it: 'Vedi una piccola targhetta nera con bici gialla e freccia a destra accanto a un semaforo rosso. Cosa significa?',
      de: 'Neben einer roten Ampel hängt eine kleine schwarze Tafel mit gelbem Velo und Pfeil nach rechts. Was bedeutet sie?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Cars and bicycles may both turn right on red.',
          it: 'Sia auto sia biciclette possono svoltare a destra col rosso.',
          de: 'Autos und Velos dürfen bei Rot rechts abbiegen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'ONLY cyclists, e-bikes, and mopeds may turn right on red — and they must yield to pedestrians and cross traffic.',
          it: 'SOLO ciclisti, e-bike e ciclomotori possono svoltare a destra col rosso, dando precedenza a pedoni e traffico trasversale.',
          de: 'NUR Velos, E-Bikes und Mofas dürfen bei Rot rechts abbiegen — sie haben dabei keinen Vortritt (Fussgänger & Querverkehr beachten).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Cyclists have priority over green cross-traffic when turning right.',
          it: 'I ciclisti hanno precedenza sul traffico con il verde.',
          de: 'Velos haben beim Rechtsabbiegen Vortritt vor dem Querverkehr.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Introduced in Switzerland on 01.01.2021 (SSV 5.18): this plaque applies to bicycles, e-bikes, and mopeds, who may turn right carefully on red while yielding to everyone else.',
      it: 'Introdotta in Svizzera dal 1.1.2021 (OSStr 5.18): vale per bici, e-bike e ciclomotori, che possono svoltare a destra col rosso senza precedenza.',
      de: 'Seit 2021 in der Schweiz gültig (SSV 5.18): Gilt für Velos, E-Bikes und Mofas, die bei Rot ohne Vortritt vorsichtig rechts abbiegen dürfen.',
    },
    legalRef: 'SSV Art. 69a (since 2021)',
  },
  {
    id: 'q-vul-6',
    topic: 'vulnerable',
    points: 3,
    multiSelect: true,
    signId: 'warning-children',
    prompt: {
      en: 'You see children playing near the sidewalk ahead. What does the Swiss «Trust Principle» (Vertrauensgrundsatz) require here?',
      it: 'Vedi bambini che giocano vicino al marciapiede. Cosa richiede il principio svizzero dell’affidamento (Vertrauensgrundsatz)?',
      de: 'Du siehst Kinder nahe am Trottoir spielen. Was verlangt der Vertrauensgrundsatz (SVG Art. 26)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'The Trust Principle does NOT apply to children — expect them to run onto the road unexpectedly.',
          it: 'Il principio dell’affidamento NON vale per i bambini: attenditi comportamenti imprevisti.',
          de: 'Der Vertrauensgrundsatz gilt bei Kindern NICHT — rechne jederzeit mit unvorsichtigem Verhalten.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Reduce speed early and be ready to brake immediately.',
          it: 'Riduci la velocità per tempo e resta pronto a frenare subito.',
          de: 'Tempo frühzeitig reduzieren und jederzeit bremsbereit bleiben.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Maintain 50 km/h as long as the children are still on the sidewalk.',
          it: 'Mantieni i 50 km/h finché i bambini restano sul marciapiede.',
          de: '50 km/h beibehalten, solange die Kinder auf dem Trottoir sind.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'SVG Art. 26 Abs. 2 explicitly requires special caution toward children, elderly, and infirm people — you cannot assume they will follow traffic rules!',
      it: 'La LCStr art. 26 cpv. 2 impone particolare prudenza verso bambini, anziani e persone con disabilità.',
      de: 'SVG Art. 26 Abs. 2 verlangt besondere Vorsicht gegenüber Kindern, Gebrechlichen und älteren Menschen.',
    },
    legalRef: 'SVG Art. 26 Abs. 2',
  },
  {
    id: 'q-vul-7',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'mand-cycle-path',
    prompt: {
      en: 'How does a blue «Cycle Path» sign (Radweg, SSV 2.60) differ from a yellow dashed cycle lane (Radstreifen) painted on the road?',
      it: 'In cosa differisce la «Pista ciclabile» blu (2.60) dalla corsia ciclabile gialla tratteggiata dipinta sulla strada?',
      de: 'Wie unterscheidet sich der blaue Radweg (SSV 2.60) vom gelben Radstreifen auf der Fahrbahn?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Cars may NEVER drive on a dedicated Cycle Path, whereas a dashed yellow cycle lane on the road may be briefly crossed only if no cyclist is impeded.',
          it: 'Le auto non possono MAI guidare su una Pista ciclabile, mentre una corsia gialla tratteggiata può essere sfiorata solo senza ostacolare alcun ciclista.',
          de: 'Autos dürfen den separaten Radweg NIE befahren; ein gestrichelter gelber Radstreifen darf nur kurz überfahren werden, wenn kein Velo behindert wird.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Cars may park on both at night.',
          it: 'Le auto possono parcheggiare su entrambe di notte.',
          de: 'Autos dürfen nachts auf beiden parkieren.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'There is no legal difference.',
          it: 'Non c’è alcuna differenza legale.',
          de: 'Es gibt keinen rechtlichen Unterschied.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Separate Cycle Paths (blue sign) are completely off-limits to cars. Dashed yellow bike lanes (Radstreifen) on the roadway may only be crossed (e.g. turning/passing) if zero cyclists are endangered or impeded — and NEVER parked on!',
      it: 'Le piste ciclabili (segnale blu) sono totalmente vietate alle auto; le corsie gialle tratteggiate si possono attraversare solo senza intralciare ciclisti (mai parcheggiarvi!).',
      de: 'Radwege sind für Autos tabu; gelb gestrichelte Radstreifen dürfen nur ohne Behinderung von Velos überfahren und nie beparkt werden.',
    },
    legalRef: 'VRV Art. 40',
  },

  // === PARKING & BLUE ZONE (6 questions) ===
  {
    id: 'q-prk-1',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    signId: 'info-blue-zone',
    prompt: {
      en: 'You park in a Swiss Blue Zone on Tuesday at 09:10. Where must you set the arrow on your blue parking disc, and until when can you stay?',
      it: 'Parcheggi in una Zona Blu svizzera martedì alle 09:10. Dove imposti la freccia del disco orario blu e fino a che ora puoi restare?',
      de: 'Du parkierst am Dienstag um 09:10 in einer Schweizer Blauen Zone. Wie stellst du die Parkscheibe ein und bis wann darfst du bleiben?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Set to 09:00 → stay until 10:00.',
          it: 'Imposti 09:00 → resti fino alle 10:00.',
          de: 'Auf 09:00 stellen → bis 10:00 bleiben.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Set to 09:30 (next half-hour) → stay until 10:30.',
          it: 'Imposti 09:30 (mezz’ora successiva) → resti fino alle 10:30.',
          de: 'Auf 09:30 (nächster halber Stundenstrich) → bis 10:30 bleiben.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Set to 09:10 → stay until 10:10.',
          it: 'Imposti 09:10 → resti fino alle 10:10.',
          de: 'Auf 09:10 stellen → bis 10:10 bleiben.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Always set the Swiss parking disc arrow to the NEXT half-hour mark following your arrival (09:10 → 09:30). You then get 1 full hour from that mark (until 10:30)! Remember: Blue Zone enforcement runs Mon–Sat 08:00–19:00.',
      it: 'Imposta sempre la freccia sulla mezz’ora SUCCESSIVA all’arrivo (09:10 → 09:30): hai diritto a 1 ora piena da quel punto (fino alle 10:30)! Ricorda: la Zona Blu vale lun–sab 08:00–19:00.',
      de: 'Der Pfeil wird auf den nächsten halben Stundenstrich nach Ankunft gestellt (09:10 → 09:30); ab dort gilt 1 Stunde (bis 10:30)! Die Blaue Zone gilt Mo–Sa 08:00–19:00.',
    },
    legalRef: 'SSV Art. 48a · Anhang 3 Ziff. 1',
  },
  {
    id: 'q-prk-2',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    signId: 'info-blue-zone',
    prompt: {
      en: 'You arrive in a Swiss Blue Zone at 11:40 on a Thursday. Until what time may you legally park there?',
      it: 'Arrivi in una Zona Blu svizzera alle 11:40 di giovedì. Fino a che ora puoi parcheggiare legalmente?',
      de: 'Du kommst am Donnerstag um 11:40 in einer Blauen Zone an. Bis wann darfst du legal parkieren?',
    },
    options: [
      { id: 'a', text: { en: '13:00', it: '13:00', de: '13:00' } },
      { id: 'b', text: { en: '14:30', it: '14:30', de: '14:30' } },
      { id: 'c', text: { en: '13:30', it: '13:30', de: '13:30' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Blue Zone lunch rule: arriving between 11:30 and 13:29 with the parking disc displayed allows you to stay until 14:30!',
      it: 'Regola pausa pranzo della Zona Blu: arrivando tra le 11:30 e le 13:29 con disco orario esposto puoi restare fino alle 14:30!',
      de: 'Mittagsregel der Blauen Zone: Bei Ankunft zwischen 11:30 und 13:29 mit eingestellter Parkscheibe darfst du bis 14:30 parkieren!',
    },
    legalRef: 'SSV Art. 48a · Anhang 3 Ziff. 1',
  },
  {
    id: 'q-prk-3',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    signId: 'prohib-no-parking',
    prompt: {
      en: 'What is still permitted next to this sign (SSV 2.50, single red diagonal slash)?',
      it: 'Cosa è ancora permesso accanto a questo segnale (OSStr 2.50, una sola barra rossa)?',
      de: 'Was ist bei diesem Signal (SSV 2.50, ein roter Schrägstrich) noch erlaubt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Nothing — not even stopping for 10 seconds.',
          it: 'Nulla — nemmeno fermarsi per 10 secondi.',
          de: 'Nichts — nicht einmal 10 Sekunden anhalten.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Brief stopping to let passengers enter/exit or to load/unload goods without obstructing traffic.',
          it: 'Breve fermata per far salire/scendere passeggeri o caricare/scaricare merci senza intralciare il traffico.',
          de: 'Kurzes Halten zum Ein-/Aussteigenlassen oder Güterumschlag, sofern der Verkehr nicht behindert wird.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Parking for up to 15 minutes with hazard lights on.',
          it: 'Parcheggiare fino a 15 minuti con le 4 frecce.',
          de: 'Bis zu 15 Minuten mit Warnblinker parkieren.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Single diagonal slash = Parkverbot (No Parking): brief stops for passengers or loading/unloading are allowed. Crossed X (SSV 2.49) = Halteverbot (No Stopping at all).',
      it: 'Una barra sola = Divieto di parcheggio (breve fermata per passeggeri o carico/scarico permessa). Doppia barra X = Divieto di fermata.',
      de: 'Ein Strich = Parkverbot (kurzes Halten zum Ein-/Aussteigen oder Güterumschlag erlaubt). Kreuz (X) = absolutes Halteverbot.',
    },
    legalRef: 'SSV Art. 30 · VRV Art. 19',
  },
  {
    id: 'q-prk-4',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    signId: 'info-pedestrian-crossing',
    prompt: {
      en: 'What is the minimum prohibited distance for stopping or parking BEFORE a pedestrian crossing (in your direction of travel)?',
      it: 'Qual è la distanza minima in cui sono vietate fermata e parcheggio PRIMA di un passaggio pedonale (nel senso di marcia)?',
      de: 'Wie gross ist der Mindestabstand für das Halte- und Parkverbot VOR einem Fussgängerstreifen (in Fahrtrichtung)?',
    },
    options: [
      { id: 'a', text: { en: '3 meters', it: '3 metri', de: '3 Meter' } },
      { id: 'b', text: { en: '5 meters', it: '5 metri', de: '5 Meter' } },
      { id: 'c', text: { en: '10 meters', it: '10 metri', de: '10 Meter' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Stopping and parking are strictly prohibited within 5 meters BEFORE a pedestrian crossing so approaching drivers can see waiting pedestrians clearly.',
      it: 'Fermata e parcheggio sono vietati entro 5 metri PRIMA delle strisce pedonali per non oscurare i pedoni in attesa.',
      de: 'Innerhalb von 5 Metern VOR einem Fussgängerstreifen gilt absolutes Halte- und Parkverbot (Sichtschutz für Fussgänger!).',
    },
    legalRef: 'VRV Art. 18 Abs. 2 lit. e',
  },
  {
    id: 'q-prk-5',
    topic: 'parking',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which statements about yellow curb markings in Switzerland are TRUE?',
      it: 'Quali affermazioni sulle linee gialle al bordo strada in Svizzera sono VERE?',
      de: 'Welche Aussagen zu gelben Randmarkierungen in der Schweiz stimmen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'A continuous yellow line along the curb means NO STOPPING (Halteverbot).',
          it: 'Una linea gialla continua al bordo indica DIVIETO DI FERMATA.',
          de: 'Eine durchgezogene gelbe Linie am Rand bedeutet Halteverbot.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'A yellow line with crosses (X) means NO PARKING (Parkverbot — brief loading allowed).',
          it: 'Una linea gialla con croci (X) indica DIVIETO DI PARCHEGGIO (breve carico/scarico permesso).',
          de: 'Eine gelbe Linie mit Kreuzen (X) bedeutet Parkverbot (kurzes Halten erlaubt).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'A yellow zigzag line allows parking for up to 10 minutes with hazard lights on.',
          it: 'Una linea gialla a zig-zag consente il parcheggio fino a 10 minuti con le 4 frecce accese.',
          de: 'Auf einer gelben Zickzacklinie darf man bis zu 10 Minuten mit Warnblinker parkieren.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Continuous yellow line (6.25) = Halteverbot; Yellow X-line (6.22) = Parkverbot. On a yellow zigzag line (6.21, SSV Art. 79a Abs. 3), parking and goods loading are forbidden — brief stopping is ONLY permitted to let passengers enter/exit if no public bus or tram is impeded!',
      it: 'Linea gialla continua (6.25) = divieto di fermata; linea gialla con X (6.22) = divieto di parcheggio. Sulla linea a zig-zag (6.21, OSStr art. 79a cpv. 3) sono vietati parcheggio e carico merci — una breve fermata è ammessa solo per passeggeri se nessun bus/tram viene ostacolato!',
      de: 'Durchgezogene gelbe Linie (6.25) = Halteverbot; gelbe X-Linie (6.22) = Parkverbot. Auf gelber Zickzacklinie (6.21, SSV Art. 79a Abs. 3) gelten Park- und Güterumschlagverbot — kurzes Ein-/Aussteigenlassen von Personen ist nur erlaubt, wenn kein Linienbus/Tram behindert wird!',
    },
    legalRef: 'SSV Art. 79a Abs. 1–3',
  },
  {
    id: 'q-prk-6',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'On a main priority road (Hauptstrasse) OUTSIDE a built-up area, there is no «No Parking» sign. May you park on the roadway?',
      it: 'Su una strada principale (Hauptstrasse) FUORI da un centro abitato non c’è alcun divieto di parcheggio. Puoi parcheggiare sulla carreggiata?',
      de: 'Auf einer Hauptstrasse AUSSERORTS steht kein Parkverbotssignal. Darfst du auf der Fahrbahn parkieren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No — parking on the roadway of a main road outside built-up areas is ALWAYS forbidden.',
          it: 'No — parcheggiare sulla carreggiata di una strada principale fuori dagli abitati è SEMPRE vietato.',
          de: 'Nein — das Parkieren auf der Fahrbahn von Hauptstrassen ausserorts ist immer verboten.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Yes, if the road is straight and visible for 100 meters.',
          it: 'Sì, se la strada è diritta e visibile per 100 metri.',
          de: 'Ja, wenn die Sicht mindestens 100 Meter beträgt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, during daytime only.',
          it: 'Sì, ma solo di giorno.',
          de: 'Ja, aber nur tagsüber.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'VRV Art. 19 Abs. 2 lit. b strictly forbids parking on the roadway of priority/main roads outside built-up areas!',
      it: 'L’ONC art. 19 cpv. 2 lett. b vieta sempre il parcheggio sulla carreggiata delle strade principali fuori dagli abitati.',
      de: 'VRV Art. 19 Abs. 2 lit. b verbietet das Parkieren auf Hauptstrassen ausserorts generell.',
    },
    legalRef: 'VRV Art. 19 Abs. 2 lit. b',
  },

  // === ALPINE & TUNNELS (6 questions) ===
  {
    id: 'q-alp-1',
    topic: 'alpine',
    points: 3,
    multiSelect: false,
    signId: 'info-mountain-post',
    scenarioId: 'mountain-pass',
    prompt: {
      en: 'You are driving UPHILL on a narrow Mountain Postal Road (SSV 4.05) and meet a yellow PostAuto driving DOWNHILL. Who has priority?',
      it: 'Stai SALENDO su una stretta strada postale di montagna (4.05) e incontri un AutoPostale giallo in DISCESA. Chi ha la precedenza?',
      de: 'Du fährst auf einer engen Bergpoststrasse (SSV 4.05) BERGAUF und begegnest einem talwärts fahrenden PostAuto. Wer hat Vortritt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You, because ascending vehicles always have priority.',
          it: 'Tu, perché chi sale ha sempre la precedenza.',
          de: 'Du, da bergwärts fahrende Fahrzeuge immer Vortritt haben.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The PostAuto — heavier vehicles / scheduled mountain buses have priority over passenger cars, and you must obey the bus driver’s instructions.',
          it: 'L’AutoPostale — i veicoli più pesanti / bus di linea hanno precedenza sulle auto e devi seguire le indicazioni dell’autista.',
          de: 'Das PostAuto — schwere Fahrzeuge / Linienbusse haben Vorrang vor Personenwagen, und Weisungen des Chauffeurs sind verbindlich.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Whichever driver honks first.',
          it: 'Chi suona per primo il clacson.',
          de: 'Wer zuerst hupt.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Heavier vehicles have priority over lighter ones regardless of direction, and on Mountain Postal Roads the instructions of PostAuto drivers are legally binding!',
      it: 'I veicoli più pesanti prevalgono sui leggeri indipendentemente dalla direzione, e sulle strade postali di montagna le indicazioni dell’autista sono vincolanti!',
      de: 'Schwere Fahrzeuge haben Vorrang vor leichteren, und auf Bergpoststrassen müssen die Zeichen des PostAuto-Chauffeurs zwingend befolgt werden!',
    },
    legalRef: 'SVG Art. 45 · VRV Art. 38',
  },
  {
    id: 'q-alp-2',
    topic: 'alpine',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Two passenger cars meet on a steep, narrow mountain road (neither is near a passing bay). Which driver must back up?',
      it: 'Due automobili si incontrano su una strada di montagna stretta e ripida (nessuna vicino a una piazzola). Chi deve fare retromarcia?',
      de: 'Zwei Personenwagen begegnen sich auf einer steilen, engen Bergstrasse (keiner steht bei einer Ausweichstelle). Wer muss zurücksetzen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'The DESCENDING (downhill) car.',
          it: 'L’auto in DISCESA.',
          de: 'Das ABWÄRTS fahrende Auto.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The ASCENDING (uphill) car.',
          it: 'L’auto in SALITA.',
          de: 'Das AUFWÄRTS fahrende Auto.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'The car on the valley side.',
          it: 'L’auto sul lato valle.',
          de: 'Das Auto auf der Talseite.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Between equal vehicles on a steep road, the descending car must reverse (restarting uphill on a steep grade is much harder) — unless the uphill car is right next to a passing bay.',
      it: 'Tra veicoli della stessa categoria su strada ripida, chi scende deve fare retromarcia (salvo che chi sale sia proprio vicino a una piazzola).',
      de: 'Bei gleichartigen Fahrzeugen muss das talwärts fahrende zurücksetzen (ausser das bergwärts fahrende steht nahe einer Ausweichstelle).',
    },
    legalRef: 'VRV Art. 38 Abs. 1',
  },
  {
    id: 'q-alp-3',
    topic: 'alpine',
    points: 3,
    multiSelect: true,
    signId: 'info-tunnel',
    prompt: {
      en: 'You are about to enter a well-lit Swiss road tunnel during a sunny afternoon. Which actions are mandatory?',
      it: 'Stai per entrare in una galleria svizzera ben illuminata in un pomeriggio di sole. Quali azioni sono obbligatorie?',
      de: 'Du fährst an einem sonnigen Nachmittag in einen gut beleuchteten Schweizer Tunnel ein. Was ist Pflicht?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Switch on LOW-BEAM headlights (Abblendlicht) — daytime running lights are NOT enough!',
          it: 'Accendere gli ANABBAGLIANTI — le luci diurne NON bastano!',
          de: 'ABBLENDLICHT einschalten — Tagfahrlicht genügt NICHT!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Take off dark sunglasses before entering.',
          it: 'Togliere gli occhiali da sole scuri prima di entrare.',
          de: 'Dunkle Sonnenbrille rechtzeitig abnehmen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Daytime running lights are sufficient if the tunnel is well illuminated.',
          it: 'Le luci diurne bastano se la galleria è ben illuminata.',
          de: 'Tagfahrlicht reicht aus, wenn der Tunnel hell beleuchtet ist.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Under VRV Art. 30 Abs. 1 & Art. 39 Abs. 2, low-beam headlights are ALWAYS mandatory in tunnels — even well-lit ones — because daytime running lights usually do not illuminate rear taillights!',
      it: 'Secondo l’ONC art. 30 cpv. 1 e art. 39 cpv. 2 gli anabbaglianti sono SEMPRE obbligatori in galleria (le luci diurne lasciano spenti i fari posteriori!).',
      de: 'In Tunnels ist gemäss VRV Art. 30 Abs. 1 & Art. 39 Abs. 2 immer Abblendlicht Pflicht — beim Tagfahrlicht bleiben die Rückleuchten aus!',
    },
    legalRef: 'VRV Art. 30 Abs. 1 · Art. 39 Abs. 2',
  },
  {
    id: 'q-alp-4',
    topic: 'alpine',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'A fire breaks out ahead of you inside a long Swiss tunnel and traffic stops. What must you do?',
      it: 'Scoppia un incendio davanti a te in una lunga galleria svizzera e il traffico si blocca. Cosa devi fare?',
      de: 'Vor dir bricht in einem langen Tunnel ein Brand aus und der Verkehr steht still. Wie verhältst du dich richtig?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Stop, switch on hazard lights, turn off the engine, and LEAVE THE KEY IN THE IGNITION.',
          it: 'Fermati, accendi le 4 frecce, spegni il motore e LASCIA LE CHIAVI NEL QUADRO.',
          de: 'Anhalten, Warnblinker an, Motor abstellen und ZÜNDSCHLÜSSEL STECKEN LASSEN.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Leave the car unlocked and evacuate immediately on foot toward the nearest green emergency exit.',
          it: 'Lascia l’auto aperta ed evacua subito a piedi verso l’uscita di emergenza verde più vicina.',
          de: 'Auto unverschlossen verlassen und sofort zu Fuss zum nächsten grünen Notausgang gehen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Make a U-turn and drive back out of the tunnel.',
          it: 'Fai inversione a U ed esci guidando dalla galleria.',
          de: 'Wenden und aus dem Tunnel zurückfahren.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Never U-turn in a tunnel! Leave your car unlocked with the key inside so emergency crews can move vehicles out of the way, and immediately walk to the nearest emergency exit.',
      it: 'Mai fare inversione in galleria! Lascia le chiavi nell’auto aperta per i soccorritori ed evacua a piedi verso l’uscita verde.',
      de: 'Niemals im Tunnel wenden! Schlüssel stecken lassen, Fahrzeug unverschlossen abstellen und sofort Richtung Notausgang flüchten.',
    },
    legalRef: 'VRV Art. 39 · ASTRA Tunnel Safety',
  },
  {
    id: 'q-alp-5',
    topic: 'alpine',
    points: 3,
    multiSelect: false,
    signId: 'mand-snow-chains',
    prompt: {
      en: 'You have brand-new winter tires and encounter this sign (SSV 2.48) with NO supplementary plate below it. May you continue without snow chains?',
      it: 'Hai gomme invernali nuove e trovi questo segnale (2.48) SENZA pannello aggiuntivo. Puoi proseguire senza catene da neve?',
      de: 'Du hast neue Winterreifen und siehst dieses Signal (SSV 2.48) OHNE Zusatztafel. Darfst du ohne Schneeketten weiterfahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, winter tires with ≥ 4 mm tread replace snow chains.',
          it: 'Sì, le gomme invernali con ≥ 4 mm sostituiscono le catene.',
          de: 'Ja, Winterreifen mit mind. 4 mm Profil ersetzen Schneeketten.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — snow chains are mandatory on at least two driven wheels (recommended max speed 50 km/h).',
          it: 'No — le catene sono obbligatorie su almeno due ruote motrici (velocità massima consigliata 50 km/h).',
          de: 'Nein — Schneeketten auf mind. zwei Antriebsrädern sind Pflicht (empfohlene Höchstgeschwindigkeit 50 km/h).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, if you drive an all-wheel-drive (4x4) car.',
          it: 'Sì, se guidi un’auto 4x4.',
          de: 'Ja, wenn du ein Allradfahrzeug (4x4) fährst.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 2.48 requires snow chains for ALL multi-track motor vehicles — even with winter tires or 4x4 — unless a white plate underneath explicitly says «4x4 ausgenommen»!',
      it: 'Il segnale 2.48 impone le catene a tutti gli autoveicoli (anche con gomme invernali o 4x4), salvo pannello integrativo «4x4 esclusi»!',
      de: 'SSV 2.48 verpflichtet alle mehrspurigen Fahrzeuge zu Schneeketten — auch 4x4, ausser die Zusatztafel «4x4 ausgenommen» ist angebracht!',
    },
    legalRef: 'SSV Art. 29 Abs. 1',
  },
  {
    id: 'q-alp-6',
    topic: 'alpine',
    points: 3,
    multiSelect: false,
    signId: 'prio-oncoming',
    prompt: {
      en: 'You approach a narrow bridge with this round sign (SSV 3.09: red arrow pointing up, black arrow pointing down). Who must wait?',
      it: 'Ti avvicini a un ponte stretto con questo segnale rotondo (3.09: freccia rossa verso l’alto, nera verso il basso). Chi deve attendere?',
      de: 'Du näherst dich einer schmalen Brücke mit diesem runden Signal (SSV 3.09: roter Pfeil nach oben, schwarzer nach unten). Wer muss warten?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You must yield and wait for oncoming vehicles.',
          it: 'Devi dare la precedenza e attendere i veicoli che arrivano di fronte.',
          de: 'Du musst warten und dem Gegenverkehr den Vortritt lassen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Oncoming vehicles must wait for you.',
          it: 'I veicoli in senso inverso devono aspettare te.',
          de: 'Der Gegenverkehr muss auf dich warten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only trucks must wait.',
          it: 'Solo i camion devono attendere.',
          de: 'Nur Lastwagen müssen warten.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Easy rule: Your direction is the arrow pointing UP (on the right). Here it is RED (in a red-bordered prohibition circle) = YOU yield to oncoming traffic!',
      it: 'Regola semplice: la tua direzione è la freccia verso l’ALTO (a destra). Qui è ROSSA = TU dai precedenza al traffico in senso inverso!',
      de: 'Merkregel: Dein Pfeil zeigt nach OBEN (rechts). Hier ist er ROT im Verbotssignal = DU musst dem Gegenverkehr den Vortritt lassen!',
    },
    legalRef: 'SSV Art. 42 Abs. 1',
  },

  // === SAFETY, ALCOHOL, LIGHTS & BREAKDOWNS (7 questions) ===
  {
    id: 'q-saf-1',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What is the maximum blood alcohol limit in Switzerland for a novice driver during their 3-year probation period (Führerausweis auf Probe)?',
      it: 'Qual è il limite massimo di alcolemia in Svizzera per un neopatentato durante i 3 anni di patente in prova?',
      de: 'Welcher Alkoholgrenzwert gilt in der Schweiz für Neulenker während der 3-jährigen Probezeit?',
    },
    options: [
      { id: 'a', text: { en: '0.5‰ (0.25 mg/L)', it: '0,5‰ (0,25 mg/l)', de: '0.5‰ (0.25 mg/l)' } },
      { id: 'b', text: { en: '0.1‰ (0.05 mg/L — effectively alcohol ban)', it: '0,1‰ (0,05 mg/l — divieto di alcol)', de: '0.1‰ (0.05 mg/l — faktisches Alkoholverbot)' } },
      { id: 'c', text: { en: '0.3‰ (0.15 mg/L)', it: '0,3‰ (0,15 mg/l)', de: '0.3‰ (0.15 mg/l)' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'While experienced private drivers have a 0.5‰ limit, novice drivers (3-year probation), learners, accompanying persons, and professional drivers face a strict 0.1‰ limit!',
      it: 'Per i conducenti esperti il limite è 0,5‰, ma per neopatentati (3 anni), allievi, accompagnatori e professionisti vale il limite rigido dello 0,1‰!',
      de: 'Für Neulenker in der Probezeit, Fahrschüler, Begleitpersonen und Berufschauffeure gilt das strikte Alkoholverbot ab 0.1‰ (0.05 mg/l)!',
    },
    legalRef: 'VRV Art. 2a',
  },
  {
    id: 'q-saf-2',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Where MUST the warning triangle (Pannendreieck) be stored in a car in Switzerland, and how far behind must it be placed on a motorway?',
      it: 'Dove DEVE essere tenuto il triangolo di soccorso in auto in Svizzera, e a che distanza va collocato in autostrada?',
      de: 'Wo MUSS das Pannendreieck im Auto mitgeführt werden und in welchem Mindestabstand wird es auf der Autobahn aufgestellt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Anywhere in the trunk; place at least 50 m behind on motorways.',
          it: 'Ovunque nel bagagliaio; almeno a 50 m in autostrada.',
          de: 'Beliebig im Kofferraum; auf Autobahnen mind. 50 m entfernt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Easily accessible inside the vehicle (ideally in the cabin, never buried under luggage); place at least 100 m behind on motorways (≥ 50 m on regular roads).',
          it: 'Facilmente accessibile nel veicolo (idealmente nell’abitacolo, mai sepolto sotto i bagagli); almeno a 100 m in autostrada (≥ 50 m su strade normali).',
          de: 'Leicht erreichbar im Fahrzeug (ideal im Innenraum, nie unter Gepäck vergraben); auf Autobahnen mind. 100 m entfernt (mind. 50 m auf normalen Strassen).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Not required if the car has functioning hazard lights.',
          it: 'Non obbligatorio se le 4 frecce funzionano.',
          de: 'Nicht nötig, wenn die Warnblinkanlage funktioniert.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'VRV Art. 23 Abs. 1–2 requires the warning triangle to be easily accessible inside the vehicle (not trapped under luggage) and placed ≥ 50 m behind on normal roads / ≥ 100 m on fast roads & motorways.',
      it: 'L’ONC art. 23 cpv. 1–2 prescrive il triangolo facilmente accessibile nel veicolo, da collocare ad almeno 50 m su strade normali e almeno 100 m in autostrada.',
      de: 'Gemäss VRV Art. 23 Abs. 1–2 muss das Pannendreieck leicht erreichbar im Fahrzeug liegen und mind. 50 m (normal) bzw. mind. 100 m (Autobahn/Schnellstrasse) entfernt aufgestellt werden.',
    },
    legalRef: 'VRV Art. 23 Abs. 1–2',
  },
  {
    id: 'q-saf-3',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Using the standard Swiss stopping-distance rule of thumb on a dry road at 50 km/h, roughly how long is your TOTAL stopping distance during an emergency stop?',
      it: 'Usando la formula svizzera su strada asciutta a 50 km/h, qual è all’incirca lo spazio TOTALE di arresto in frenata d’emergenza?',
      de: 'Wie lang ist nach der Faustformel der ungefähre ANHALTEWEG bei einer Notbremsung auf trockener Strasse bei 50 km/h?',
    },
    options: [
      { id: 'a', text: { en: 'About 15 m', it: 'Circa 15 m', de: 'Ca. 15 m' } },
      { id: 'b', text: { en: 'About 27.5 m (15 m reaction + 12.5 m emergency braking)', it: 'Circa 27,5 m (15 m reazione + 12,5 m frenata d’emergenza)', de: 'Ca. 27.5 m (15 m Reaktionsweg + 12.5 m Notbremsweg)' } },
      { id: 'c', text: { en: 'About 40 m', it: 'Circa 40 m', de: 'Ca. 40 m' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Reaction distance = (50/10)×3 = 15 m. Normal braking = (50/10)² = 25 m; Emergency braking = 25 / 2 = 12.5 m. Total emergency stopping distance = 15 + 12.5 = 27.5 m! (Normal stop = 40 m).',
      it: 'Reazione = (50/10)×3 = 15 m. Frenata normale = 5² = 25 m; frenata d’emergenza = 25/2 = 12,5 m. Totale emergenza = 27,5 m!',
      de: 'Reaktionsweg = (50/10)×3 = 15 m; Notbremsweg = (50/10)² ÷ 2 = 12.5 m → Anhalteweg bei Notbremsung = 27.5 m!',
    },
    legalRef: 'Swiss Theory Physics Standard',
  },
  {
    id: 'q-saf-4',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'At 120 km/h on a Swiss Autobahn, what minimum following distance behind the vehicle ahead is recommended by Swiss safety rules?',
      it: 'A 120 km/h su un’autostrada svizzera, qual è la distanza minima di sicurezza consigliata dal veicolo che precede?',
      de: 'Welcher Mindestabstand zum vorausfahrenden Fahrzeug gilt bei 120 km/h auf der Autobahn als sicher?',
    },
    options: [
      { id: 'a', text: { en: 'At least 20 meters (0.6 seconds)', it: 'Almeno 20 metri (0,6 secondi)', de: 'Mindestens 20 Meter (0.6 Sekunden)' } },
      { id: 'b', text: { en: 'At least 60 meters («2-second rule» / half speedometer)', it: 'Almeno 60 metri (regola dei «2 secondi» / metà tachimetro)', de: 'Mindestens 60 Meter («2-Sekunden-Regel» / halber Tacho)' } },
      { id: 'c', text: { en: 'At least 25 meters (1 second)', it: 'Almeno 25 metri (1 secondo)', de: 'Mindestens 25 Meter (1 Sekunde)' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'At 120 km/h you cover 33.3 meters every second! Keeping at least 2 seconds (~66 m, or rule-of-thumb «half speedometer» = 60 m) prevents tailgating fines and pile-ups. Below 0.6 seconds triggers license revocation!',
      it: 'A 120 km/h percorri 33,3 m al secondo! Mantieni almeno 2 secondi (~60–66 m): scendere sotto 0,6 secondi comporta il ritiro della patente!',
      de: 'Bei 120 km/h legst du 33.3 m pro Sekunde zurück! Die 2-Sekunden-Regel bzw. halber Tacho (mind. 60 m) schützt vor Unfällen und Ausweisentzug (< 0.6 s)!',
    },
    legalRef: 'SVG Art. 34 Abs. 4 · VRV Art. 12',
  },
  {
    id: 'q-saf-5',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Are daytime running lights (or low beams) mandatory during bright daylight in Switzerland?',
      it: 'Le luci diurne (o gli anabbaglianti) sono obbligatorie in pieno giorno in Svizzera?',
      de: 'Ist das Fahren mit Tagfahrlicht (oder Abblendlicht) bei hellem Tageslicht in der Schweiz obligatorisch?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes — mandatory year-round for all motor vehicles (except historic pre-1970 vehicles).',
          it: 'Sì — obbligatorie tutto l’anno per tutti gli autoveicoli (salvo veicoli storici ante 1970).',
          de: 'Ja — ganzjährig Pflicht für alle Motorfahrzeuge (ausser Oldtimer vor 1970).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Only on Autobahnen and outside built-up areas.',
          it: 'Solo in autostrada e fuori dagli abitati.',
          de: 'Nur auf Autobahnen und ausserorts.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only between October and March.',
          it: 'Solo tra ottobre e marzo.',
          de: 'Nur zwischen Oktober und März.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Since January 1, 2014, driving with lights on during the day is mandatory everywhere in Switzerland all year round (40 CHF fine if omitted) — and since April 1, 2022, daytime front lights are also mandatory for all e-bikes and e-scooters!',
      it: 'Dal 1° gennaio 2014 circolare con le luci accese di giorno è obbligatorio tutto l’anno ovunque in Svizzera (multa 40 CHF) — e dal 1° aprile 2022 anche per tutte le e-bike e monopattini elettrici!',
      de: 'Seit 2014 gilt in der Schweiz ganzjährig und überall die Lichtpflicht am Tag (40 CHF Ordnungsbusse) — und seit 1.4.2022 auch für alle E-Bikes und E-Trottinetts!',
    },
    legalRef: 'SVG Art. 41 Abs. 1 · VRV Art. 30 Abs. 1–2',
  },
  {
    id: 'q-saf-6',
    topic: 'safety',
    points: 3,
    multiSelect: true,
    signId: 'warning-animals',
    prompt: {
      en: 'At dusk on a country road, a deer suddenly stands frozen in your headlights. What should you do?',
      it: 'Al tramonto su una strada extraurbana un capriolo rimane immobile nei tuoi fari. Cosa devi fare?',
      de: 'In der Dämmerung steht plötzlich ein Reh im Lichtkegel auf der Landstrasse. Wie reagierst du richtig?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Switch off high beams (dim lights), brake firmly, and honk.',
          it: 'Togli gli abbaglianti (abbassa le luci), frena con decisione e suona il clacson.',
          de: 'Abblenden, kräftig bremsen und hupen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'If a collision still occurs, secure the scene and ALWAYS notify the police (mandatory in Switzerland!).',
          it: 'Se avviene comunque una collisione, metti in sicurezza e avvisa SEMPRE la polizia (obbligatorio in Svizzera!).',
          de: 'Bei einem Zusammenstoss Unfallstelle sichern und ZWINGEND die Polizei verständigen (Meldepflicht!).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Swerve sharply into the oncoming lane to avoid hitting the animal at any cost.',
          it: 'Sterza bruscamente nella corsia opposta per evitare l’animale a ogni costo.',
          de: 'Um jeden Preis scharf auf die Gegenfahrbahn ausweichen.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'High beams blind and freeze wildlife — dimming + braking + honking gives the animal a chance to flee. Never swerve blindly into oncoming traffic or trees, and ALWAYS report a wildlife collision to Swiss police!',
      it: 'Gli abbaglianti paralizzano la fauna selvatica: abbassa le luci, frena e suona. Mai sterzare contromano, e in Svizzera l’incidente con selvaggina va sempre denunciato alla polizia!',
      de: 'Fernlicht blendet Wildtiere: abblenden, bremsen, hupen — nie blind in den Gegenverkehr ausweichen! Wildunfälle sind in der Schweiz meldepflichtig.',
    },
    legalRef: 'SVG Art. 51 Abs. 3 · VRV Art. 56',
  },
  {
    id: 'q-saf-7',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You are waiting at a red traffic light. May you pick up your smartphone to read or reply to a quick text message?',
      it: 'Sei fermo a un semaforo rosso. Puoi prendere in mano lo smartphone per leggere o rispondere a un breve messaggio?',
      de: 'Du stehst an einer roten Ampel. Darfst du kurz das Smartphone in die Hand nehmen, um eine Nachricht zu lesen oder zu tippen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, because the car is not moving.',
          it: 'Sì, perché l’auto è ferma.',
          de: 'Ja, weil das Auto steht.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — waiting at a traffic light is still participating in traffic; handling a phone is forbidden.',
          it: 'No — fermarsi al semaforo fa comunque parte della circolazione; usare il telefono in mano è vietato.',
          de: 'Nein — auch beim Warten am Rotlicht nimmst du am Verkehr teil; Handybedienung bleibt verboten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, as long as the handbrake is engaged.',
          it: 'Sì, purché sia inserito il freno a mano.',
          de: 'Ja, sofern die Handbremse angezogen ist.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under Swiss Supreme Court rulings and VRV Art. 3, stopping at a red light or in a traffic jam is still active driving — only hands-free use without distraction is permitted.',
      it: 'Secondo la giurisprudenza svizzera e l’ONC art. 3, l’attesa al semaforo o in coda è comunque guida attiva: vietato usare il telefono in mano!',
      de: 'Auch am Rotlicht oder im Stau bist du im Verkehr (VRV Art. 3) — Handy in der Hand halten und tippen bleibt verboten!',
    },
    legalRef: 'SVG Art. 31 · VRV Art. 3 Abs. 1',
  },

  // === BONUS CROSS-TOPIC EXAM QUESTIONS (58 total across Part 1 + Part 2) ===
  {
    id: 'q-bon-1',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    signId: 'prohib-no-entry',
    prompt: {
      en: 'You see this round red sign with a white horizontal bar (SSV 2.02) at the mouth of a street. What does it indicate?',
      it: 'Vedi questo segnale rosso rotondo con barra bianca orizzontale (2.02) all’imbocco di una via. Cosa indica?',
      de: 'Du siehst diese rote Scheibe mit weissem Querbalken (SSV 2.02) an einer Strasseneinfahrt. Was bedeutet sie?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No entry from your direction (expect oncoming one-way traffic).',
          it: 'Divieto d’accesso dalla tua direzione (possibili veicoli in senso unico opposto).',
          de: 'Einfahrt aus deiner Richtung verboten (Gegenverkehr aus Einbahnstrasse möglich).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Road closed in both directions.',
          it: 'Strada chiusa in entrambe le direzioni.',
          de: 'Strasse in beiden Richtungen gesperrt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Toll road ahead.',
          it: 'Strada a pedaggio.',
          de: 'Mautpflichtige Strasse.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 2.02 prohibits entry from your side (typically the exit of a one-way street). SSV 2.01 (white circle with red border) closes a road in BOTH directions.',
      it: 'Il segnale 2.02 vieta l’accesso dal tuo lato (uscita di senso unico); il cerchio bianco con bordo rosso (2.01) vieta entrambi i sensi.',
      de: 'SSV 2.02 verbietet die Einfahrt aus deiner Richtung; SSV 2.01 (weisse Scheibe) verbietet beide Richtungen.',
    },
    legalRef: 'SSV Art. 18 Abs. 3',
  },
  {
    id: 'q-bon-2',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    signId: 'prohib-no-overtaking',
    prompt: {
      en: 'In a «No Overtaking» zone (SSV 2.44) with a dashed centerline and clear visibility, may you overtake a cyclist?',
      it: 'In una zona con «Divieto di sorpasso» (2.44), linea tratteggiata e buona visibilità, puoi sorpassare un ciclista?',
      de: 'Darfst du bei «Überholen verboten» (SSV 2.44), gestrichelter Linie und guter Sicht ein Velo überholen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes — SSV 2.44 only forbids overtaking multi-track motor vehicles and trams.',
          it: 'Sì — il divieto 2.44 vieta solo il sorpasso di veicoli a motore a più tracce e tram.',
          de: 'Ja — SSV 2.44 verbietet nur das Überholen mehrspuriger Motorfahrzeuge und Trams.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — overtaking any moving vehicle is forbidden.',
          it: 'No — è vietato sorpassare qualsiasi veicolo in movimento.',
          de: 'Nein — das Überholen jeglicher Fahrzeuge ist verboten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only if you honk first.',
          it: 'Solo suonando prima il clacson.',
          de: 'Nur nach vorherigem Hupen.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 2.44 prohibits overtaking multi-track motor vehicles and trams — single-track vehicles (bicycles, mopeds, solo motorcycles) may still be safely overtaken if no solid line is crossed.',
      it: 'Il segnale 2.44 vieta il sorpasso di autoveicoli a più tracce e tram: bici, ciclomotori e moto senza sidecar si possono sorpassare in sicurezza senza linea continua.',
      de: 'SSV 2.44 betrifft nur mehrspurige Motorfahrzeuge und Trams; einspurige Fahrzeuge (Velos, Mofas, Solo-Motorräder) dürfen ohne Sicherheitslinie überholt werden.',
    },
    legalRef: 'SSV Art. 26 Abs. 1',
  },
  {
    id: 'q-bon-3',
    topic: 'alpine',
    points: 3,
    multiSelect: false,
    signId: 'warning-steep-descent',
    prompt: {
      en: 'You are driving down a long 10% Swiss mountain pass descent. How should you control your speed?',
      it: 'Scendi lungo un lungo passo alpino svizzero al 10% di pendenza. Come controlli la velocità?',
      de: 'Du fährst eine lange Schweizer Passstrasse mit 10% Gefälle hinunter. Wie regulierst du das Tempo richtig?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Keep your foot lightly on the brake pedal continuously.',
          it: 'Tieni il piede leggermente premuto sul freno in modo continuo.',
          de: 'Fuss dauerhaft leicht auf dem Bremspedal halten.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Shift into a lower gear (or regenerative B-mode) to use engine braking and avoid overheating the brakes.',
          it: 'Scala in una marcia bassa (o modalità B rigenerativa) per usare il freno motore ed evitare il surriscaldamento dei freni.',
          de: 'In einen tiefen Gang (oder Rekuperationsmodus B) schalten, um die Motorbremse zu nutzen und Bremsfading zu vermeiden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Coast in neutral (N) to save fuel.',
          it: 'Scendi in folle (N) per risparmiare carburante.',
          de: 'Im Leerlauf (N) rollen lassen, um Treibstoff zu sparen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Continuous braking overheats brake discs/fluid (brake fading!), and coasting in neutral removes engine braking and control. Always shift down early on steep alpine descents.',
      it: 'Frenare continuamente surriscalda i freni (fading) e scendere in folle è pericolosissimo: scala sempre in una marcia bassa!',
      de: 'Dauerbremsen führt zu überhitzten Bremsen (Fading), Rollen im Leerlauf ist gefährlich — immer frühzeitig herunterschalten!',
    },
    legalRef: 'Alpine Driving Safety Best Practice',
  },
  {
    id: 'q-bon-4',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'How much minimum clear roadway width must remain when parking next to a solid white centerline (Sicherheitslinie)?',
      it: 'Quanta larghezza minima libera della corsia deve restare parcheggiando accanto a una linea continua bianca?',
      de: 'Wie viel freie Durchfahrtsbreite muss neben einer weissen Sicherheitslinie beim Parkieren mindestens verbleiben?',
    },
    options: [
      { id: 'a', text: { en: '2.0 meters', it: '2,0 metri', de: '2.0 Meter' } },
      { id: 'b', text: { en: '3.0 meters', it: '3,0 metri', de: '3.0 Meter' } },
      { id: 'c', text: { en: '4.5 meters', it: '4,5 metri', de: '4.5 Meter' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under VRV Art. 18 Abs. 2 lit. c, stopping and parking next to a solid centerline (Sicherheitslinie) is forbidden unless at least 3 meters of clear passage width remains!',
      it: 'Secondo l’ONC art. 18 cpv. 2 lett. c, è vietato fermarsi/parcheggiare accanto a una linea continua se non restano liberi almeno 3 metri!',
      de: 'Neben Sicherheitslinien ist Halten und Parkieren verboten, wenn nicht mindestens 3 Meter Durchfahrtsbreite frei bleiben (VRV Art. 18 Abs. 2 lit. c)!',
    },
    legalRef: 'VRV Art. 18 Abs. 2 lit. c',
  },
  {
    id: 'q-bon-5',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Outside built-up areas (Ausserorts), what is the general Swiss speed limit on a normal country road (not an Autostrasse)?',
      it: 'Fuori dagli abitati, qual è il limite generale svizzero su una normale strada extraurbana (non semiautostrada)?',
      de: 'Welche generelle Höchstgeschwindigkeit gilt ausserorts auf einer normalen Schweizer Landstrasse (keine Autostrasse)?',
    },
    options: [
      { id: 'a', text: { en: '80 km/h', it: '80 km/h', de: '80 km/h' } },
      { id: 'b', text: { en: '90 km/h', it: '90 km/h', de: '90 km/h' } },
      { id: 'c', text: { en: '100 km/h', it: '100 km/h', de: '100 km/h' } },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Switzerland’s general limit outside built-up areas is 80 km/h (unlike 90 km/h in Italy or 100 km/h in Germany)!',
      it: 'Il limite generale svizzero fuori dagli abitati è 80 km/h (diverso dai 90 km/h in Italia o 100 km/h in Germania)!',
      de: 'Ausserorts gilt in der Schweiz generell 80 km/h (anders als 100 km/h in Deutschland oder 90 km/h in Italien)!',
    },
    legalRef: 'VRV Art. 4a Abs. 1 lit. b',
  },
  {
    id: 'q-bon-6',
    topic: 'safety',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What is the minimum legal tire tread depth for tires in Switzerland (and the recommended minimum for winter tires)?',
      it: 'Qual è la profondità minima legale del battistrada in Svizzera (e il minimo raccomandato per le gomme invernali)?',
      de: 'Wie gross ist die gesetzliche Mindestprofiltiefe für Reifen in der Schweiz (und die Empfehlung für Winterreifen)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: '1.6 mm legal minimum (4 mm strongly recommended for winter tires).',
          it: '1,6 mm minimo legale (4 mm fortemente raccomandati per gomme invernali).',
          de: '1.6 mm gesetzliches Minimum (4 mm empfohlen für Winterreifen).',
        },
      },
      {
        id: 'b',
        text: {
          en: '3.0 mm legal minimum for all tires.',
          it: '3,0 mm minimo legale per tutte le gomme.',
          de: '3.0 mm gesetzliches Minimum für alle Reifen.',
        },
      },
      {
        id: 'c',
        text: {
          en: '1.0 mm legal minimum.',
          it: '1,0 mm minimo legale.',
          de: '1.0 mm gesetzliches Minimum.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Swiss law (VTS Art. 58) requires at least 1.6 mm tread depth across the main grooves, while TCS and Swiss police strongly recommend at least 4 mm for winter tires in snow.',
      it: 'La legge svizzera (OETV art. 58) impone almeno 1,6 mm, mentre per gomme invernali sono fortemente raccomandati almeno 4 mm.',
      de: 'Gesetzlich sind mindestens 1.6 mm vorgeschrieben (VTS Art. 58); für Winterreifen werden mindestens 4 mm dringend empfohlen.',
    },
    legalRef: 'VTS Art. 58 Abs. 4',
  },
];
