import type { QuizQuestion } from '../types';

export const QUESTIONS_PART_4: QuizQuestion[] = [
  // === VEHICLE, DASHBOARD LIGHTS, DOCS & WEIGHTS (vehicle) ===
  {
    id: 'q-veh-1',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'While driving, the RED oil pressure or brake system warning light illuminates on your dashboard. What must you do?',
      it: 'Durante la guida si accende la spia ROSSA della pressione olio o dell’impianto frenante. Come devi comportarti?',
      de: 'Während der Fahrt leuchtet die ROTE Öldruck- oder Bremsanlage-Kontrollleuchte auf. Was müssen Sie tun?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Stop safely as soon as possible and switch off the engine / do not continue driving until resolved.',
          it: 'Fermarsi in sicurezza al più presto e spegnere il motore / non proseguire finché il guasto non è risolto.',
          de: 'So rasch wie möglich sicher anhalten, Motor ggf. abstellen und nicht einfach weiterfahren.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Continue driving calmly to your destination and schedule a service next week.',
          it: 'Proseguire tranquillamente fino a destinazione e fissare un controllo la settimana seguente.',
          de: 'Ruhig bis ans Ziel weiterfahren und nächste Woche eine Werkstatt aufsuchen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only stop if an acoustic beep also sounds.',
          it: 'Fermarsi solo se suona anche un segnale acustico.',
          de: 'Nur anhalten, wenn zusätzlich ein Warnton ertönt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'RED dashboard lights signal an immediate safety or major damage hazard (SVG Art. 29). Pull over safely at once!',
      it: 'Le spie ROSSE indicano un pericolo immediato per la sicurezza o gravi danni meccanici (LCStr art. 29). Fermati subito in sicurezza!',
      de: 'ROTE Kontrollleuchten warnen vor akuter Gefahr für Sicherheit oder Motor (SVG Art. 29) — sofort sicher anhalten!',
    },
    legalRef: 'SVG Art. 29',
  },
  {
    id: 'q-veh-2',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'A BLUE headlight indicator light is glowing on your instrument cluster. What does it mean?',
      it: 'Sul cruscotto è accesa una spia luminosa BLU. Che cosa indica?',
      de: 'Im Cockpit leuchtet eine BLAUE Kontrollleuchte. Was bedeutet das?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Your low beams (daytime lights) are active.',
          it: 'Gli anabbaglianti sono accesi.',
          de: 'Das Abblendlicht ist eingeschaltet.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Your high beams (Fernlicht) are switched ON — dip immediately for oncoming or preceding traffic.',
          it: 'Gli abbaglianti sono ACCESI — spegnili subito incrociando o seguendo altri veicoli.',
          de: 'Das Fernlicht ist EINGESCHALTET — bei Gegenverkehr oder Vorausfahrenden sofort abblenden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Your rear fog light is switched ON.',
          it: 'Il retronebbia è acceso.',
          de: 'Das Nebelschlusslicht ist eingeschaltet.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Standard color code: Green = low beam / normal info, Amber = caution / rear fog, BLUE = High beams active.',
      it: 'Codice colori standard: Verde = anabbaglianti, Giallo = attenzione / retronebbia, BLU = Abbaglianti accesi.',
      de: 'Farbcode im Cockpit: Grün = Abblendlicht, Gelb = Warnung / Nebelschlusslicht, BLAU = Fernlicht EIN.',
    },
    legalRef: 'VRV Art. 30 · VTS',
  },
  {
    id: 'q-veh-3',
    topic: 'vehicle',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which documents MUST you always carry in original when driving a car in Switzerland?',
      it: 'Quali documenti DEVI sempre portare in originale quando guidi un’auto in Svizzera?',
      de: 'Welche Ausweise müssen Sie bei einer Autofahrt in der Schweiz immer im Original mitführen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Driving license (Führerausweis / Licenza di condurre)',
          it: 'Licenza di condurre (Führerausweis)',
          de: 'Führerausweis',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Vehicle registration document (Fahrzeugausweis / Licenza di circolazione)',
          it: 'Licenza di circolazione (Fahrzeugausweis)',
          de: 'Fahrzeugausweis',
        },
      },
      {
        id: 'c',
        text: {
          en: 'The original purchase invoice of the vehicle',
          it: 'La fattura originale di acquisto del veicolo',
          de: 'Den Original-Kaufvertrag des Fahrzeugs',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Both your Driving License and the Vehicle Registration must always be carried (CHF 20 Ordnungsbusse per missing document).',
      it: 'Sia la licenza di condurre sia la licenza di circolazione vanno sempre portate con sé (multa CHF 20 ciascuna se dimenticate).',
      de: 'Führerausweis UND Fahrzeugausweis sind stets mitzuführen (je CHF 20 Ordnungsbusse bei Vergessen).',
    },
    legalRef: 'SVG Art. 10 Abs. 4',
  },
  {
    id: 'q-veh-4',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What is the legal minimum tire tread depth for passenger cars in Switzerland?',
      it: 'Qual è la profondità minima legale del battistrada per le autovetture in Svizzera?',
      de: 'Wie gross ist die gesetzliche Mindestprofiltiefe für Personenwagen-Reifen in der Schweiz?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: '1.0 mm',
          it: '1,0 mm',
          de: '1.0 mm',
        },
      },
      {
        id: 'b',
        text: {
          en: '1.6 mm (though ≥ 4 mm is strongly recommended for winter tires)',
          it: '1,6 mm (mentre per gli pneumatici invernali si raccomandano ≥ 4 mm)',
          de: '1.6 mm (für Winterreifen werden jedoch mind. 4 mm dringend empfohlen)',
        },
      },
      {
        id: 'c',
        text: {
          en: '3.0 mm year-round by law',
          it: '3,0 mm tutto l’anno per legge',
          de: 'Gesetzlich 3.0 mm das ganze Jahr über',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under VTS Art. 58 Abs. 4, the legal minimum tread depth is 1.6 mm. Below 4 mm, winter tires rapidly lose snow/slush traction.',
      it: 'Secondo l’OETV art. 58 cpv. 4 il minimo legale è 1,6 mm; sotto i 4 mm le gomme invernali perdono rapidamente aderenza su neve.',
      de: 'Gemäss VTS Art. 58 Abs. 4 beträgt das gesetzliche Minimum 1.6 mm; Winterreifen sollten mind. 4 mm aufweisen.',
    },
    legalRef: 'VTS Art. 58 Abs. 4',
  },
  {
    id: 'q-veh-5',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    signId: 'prohib-max-width',
    prompt: {
      en: 'You see this sign (2.0 m) above the left lane of a Swiss motorway roadworks zone. Your SUV body is 1.88 m wide, but 2.12 m including mirrors. May you use this lane?',
      it: 'Vedi questo segnale (2,0 m) sulla corsia sinistra di un cantiere autostradale. Il tuo SUV è largo 1,88 m di carrozzeria ma 2,12 m inclusi gli specchietti. Puoi usarla?',
      de: 'Dieses Signal (2.0 m) gilt auf der linken Autobahn-Baustellenspur. Ihr SUV ist 1.88 m breit, mit Spiegeln aber 2.12 m. Dürfen Sie dort fahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, because mirrors do not count toward maximum width.',
          it: 'Sì, perché gli specchietti non contano nella larghezza massima.',
          de: 'Ja, weil Aussenspiegel bei der Höchstbreite nicht mitzählen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No! SSV 2.18 applies to your ACTUAL total width including side mirrors (2.12 m > 2.0 m) — stay in the right lane.',
          it: 'No! Il segnale 2.18 riguarda la larghezza EFFETTIVA inclusi gli specchietti (2,12 m > 2,0 m) — resta sulla corsia destra.',
          de: 'Nein! SSV 2.18 gilt für die tatsächliche Gesamtbreite inkl. Aussenspiegel (2.12 m > 2.0 m) — rechts bleiben!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, as long as you fold the mirrors in while overtaking.',
          it: 'Sì, purché si richiudano gli specchietti durante il sorpasso.',
          de: 'Ja, wenn man die Spiegel während des Überholens einklappt.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 2.18 restricts actual vehicle width INCLUDING mirrors and load. Folding mirrors while driving is illegal (SVG Art. 29).',
      it: 'Il segnale 2.18 si riferisce alla larghezza effettiva inclusi gli specchietti. Guidare con specchietti chiusi è vietato.',
      de: 'SSV 2.18 gilt inkl. Aussenspiegel und Ladung. Mit eingeklappten Spiegeln zu fahren ist unzulässig.',
    },
    legalRef: 'SSV Art. 21 (2.18)',
  },
  {
    id: 'q-veh-6',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    signId: 'prohib-max-axle-weight',
    prompt: {
      en: 'What does this Swiss prohibition sign (SSV 2.17) restrict?',
      it: 'Che cosa limita questo segnale di divieto svizzero (OSStr 2.17)?',
      de: 'Was beschränkt dieses Schweizer Verbotssignal (SSV 2.17)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Total vehicle gross weight of 2 tonnes.',
          it: 'Il peso totale del veicolo a 2 tonnellate.',
          de: 'Das Gesamtgewicht des Fahrzeugs auf 2 Tonnen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Actual load on any SINGLE AXLE may not exceed 2 tonnes.',
          it: 'Il carico effettivo su ogni SINGOLO ASSE non può superare 2 tonnellate.',
          de: 'Die tatsächliche Belastung auf einer EINZELNEN ACHSE darf 2 Tonnen nicht überschreiten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Maximum trailer tow weight of 2 tonnes.',
          it: 'Il peso massimo rimorchiabile di 2 tonnellate.',
          de: 'Die maximale Anhängelast von 2 Tonnen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 2.17 («Achsdruck») shows an axle with two wheels beneath the number and limits the actual load per single axle.',
      it: 'Il segnale 2.17 mostra un asse con due ruote sotto la cifra e limita il peso effettivo per singolo asse.',
      de: 'SSV 2.17 («Achsdruck») zeigt eine Achse mit zwei Rädern und begrenzt das tatsächliche Gewicht je Einzelachse.',
    },
    legalRef: 'SSV Art. 20 Abs. 2 (2.17)',
  },
  {
    id: 'q-veh-7',
    topic: 'vehicle',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which vehicle combinations are you legally allowed to drive in Switzerland with a standard Category B license?',
      it: 'Quali veicoli o combinazioni puoi guidare legalmente in Svizzera con una normale patente di categoria B?',
      de: 'Welche Fahrzeuge bzw. Kombinationen dürfen Sie in der Schweiz mit dem Führerausweis Kategorie B fahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'A 2,200 kg car towing a 750 kg trailer.',
          it: 'Un’auto da 2’200 kg con un rimorchio da 750 kg.',
          de: 'Einen PW (2’200 kg) mit einem Anhänger von 750 kg.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'A 2,100 kg car towing a 1,300 kg caravan (combined gross weight 3,400 kg ≤ 3,500 kg).',
          it: 'Un’auto da 2’100 kg con roulotte da 1’300 kg (peso totale convoglio 3’400 kg ≤ 3’500 kg).',
          de: 'Einen PW (2’100 kg) mit Wohnwagen 1’300 kg (Gesamtzugsgewicht 3’400 kg ≤ 3’500 kg).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'An electric zero-emission delivery van of 4.0 t in Swiss domestic traffic (extra weight due to battery).',
          it: 'Un furgone elettrico a zero emissioni da 4,0 t nel traffico interno svizzero (peso extra dovuto alla batteria).',
          de: 'Einen emissionsfreien Elektro-Lieferwagen mit 4.0 t im CH-Binnenverkehr (Mehrgewicht durch Batterie).',
        },
      },
      {
        id: 'd',
        text: {
          en: 'A 2,800 kg SUV towing a 1,500 kg horse trailer (combined 4,300 kg).',
          it: 'Un SUV da 2’800 kg con rimorchio cavalli da 1’500 kg (totale 4’300 kg).',
          de: 'Einen SUV (2’800 kg) mit Pferdeanhänger 1’500 kg (gesamt 4’300 kg).',
        },
      },
    ],
    correctIds: ['a', 'b', 'c'],
    explanation: {
      en: 'Cat. B allows trailers ≤ 750 kg, OR > 750 kg if combined ≤ 3.5 t (so d requires BE), PLUS domestically zero-emission delivery vans up to 4.25 t (ASTRA 2026).',
      it: 'La Cat. B consente rimorchi ≤ 750 kg, o > 750 kg se totale ≤ 3,5 t (d richiede BE), più in Svizzera furgoni elettrici fino a 4,25 t (USTRA 2026).',
      de: 'Kat. B erlaubt Anhänger ≤ 750 kg oder > 750 kg bei Gesamtzugsgewicht ≤ 3.5 t (d braucht BE) sowie im CH-Binnenverkehr E-Lieferwagen bis 4.25 t.',
    },
    legalRef: 'VZV Art. 3 · ASTRA 2026',
  },
  {
    id: 'q-veh-8',
    topic: 'vehicle',
    points: 3,
    multiSelect: false,
    signId: 'prohib-max-length',
    prompt: {
      en: 'Your car is 4.7 m long and you are towing a 5.8 m caravan. You encounter SSV 2.20 showing «10 m». May you proceed?',
      it: 'La tua auto è lunga 4,7 m e traini una roulotte di 5,8 m. Incontri il segnale 2.20 «10 m». Puoi proseguire?',
      de: 'Ihr Auto ist 4.7 m lang und zieht einen 5.8 m Wohnwagen. Vor Ihnen steht SSV 2.20 «10 m». Dürfen Sie weiterfahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, because neither the car nor the caravan individually exceeds 10 m.',
          it: 'Sì, perché né l’auto né la roulotte singolarmente superano i 10 m.',
          de: 'Ja, weil weder Auto noch Wohnwagen einzeln länger als 10 m sind.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No! SSV 2.20 applies to the TOTAL length of vehicle + trailer (4.7 + 5.8 = 10.5 m > 10 m).',
          it: 'No! Il 2.20 si applica alla lunghezza TOTALE di auto + rimorchio (4,7 + 5,8 = 10,5 m > 10 m).',
          de: 'Nein! SSV 2.20 gilt für die GESAMTLÄNGE der Fahrzeugkombination (10.5 m > 10 m).',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Maximum Length (SSV 2.20) always measures the entire vehicle combination including trailers and protruding loads.',
      it: 'La lunghezza massima (2.20) comprende sempre l’intero convoglio (veicolo + rimorchio + carico).',
      de: 'Die Höchstlänge (SSV 2.20) gilt stets für den gesamten Zug inkl. Anhänger und Ladung.',
    },
    legalRef: 'SSV Art. 21 Abs. 3 (2.20)',
  },

  // === ECO-DRIVE, NOISE & AUTOMATED DRIVING (eco) ===
  {
    id: 'q-eco-1',
    topic: 'eco',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which driving habits follow Swiss Eco-Drive principles and reduce fuel consumption & emissions?',
      it: 'Quali abitudini seguono i principi Eco-Drive svizzeri riducendo consumi ed emissioni?',
      de: 'Welche Verhaltensweisen entsprechen den Schweizer Eco-Drive-Grundsätzen und senken Verbrauch & Emissionen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Upshifting early (around 2,000–2,500 rpm) and cruising smoothly in high gears.',
          it: 'Passare presto alla marcia superiore (2’000–2’500 giri/min) e guidare in modo fluido con marce alte.',
          de: 'Früh hochschalten (ca. 2’000–2’500 U/min) und gleichmässig in hohen Gängen rollen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Looking far ahead and lifting off the accelerator early while staying in gear (fuel cut-off / regen).',
          it: 'Guardare lontano e rilasciare presto il gas con marcia inserita (cut-off / rigenerazione).',
          de: 'Vorausschauend früh vom Gas gehen und im Gang ausrollen (Schubabschaltung / Rekuperation).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Removing unused roof boxes and ski racks, and switching off the engine at closed rail barriers.',
          it: 'Rimuovere box tetto/portasci inutilizzati e spegnere il motore ai passaggi a livello chiusi.',
          de: 'Unbenutzte Dachboxen/Skiträger abmontieren und den Motor an geschlossenen Barrieren abstellen.',
        },
      },
      {
        id: 'd',
        text: {
          en: 'Warming up the engine while parked for 5 minutes before driving off in winter.',
          it: 'Lasciare scaldare il motore da fermo per 5 minuti prima di partire in inverno.',
          de: 'Den Motor im Winter 5 Minuten im Stand warmlaufen lassen.',
        },
      },
    ],
    correctIds: ['a', 'b', 'c'],
    explanation: {
      en: 'Early upshifting, coasting in gear, removing roof drag, and shutting off the engine when stopped save 10–15% fuel. Warming up a stationary engine is illegal in Switzerland (VRV Art. 33)!',
      it: 'Cambiare presto, sfruttare il rilascio, rimuovere i portapacchi e spegnere il motore da fermi fa risparmiare 10–15%. Scaldare il motore da fermi è vietato in Svizzera (ONC art. 33)!',
      de: 'Früh hochschalten, Schubabschaltung, Dachlast entfernen und Motor abstellen sparen 10–15 %. Warmlaufenlassen im Stand ist nach VRV Art. 33 verboten!',
    },
    legalRef: 'VRV Art. 33',
  },
  {
    id: 'q-eco-2',
    topic: 'eco',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Under Switzerland’s 2025 automated driving rules (VAF), what is permitted when an officially approved Level 3 Motorway Pilot (Autobahnpilot) is active on a motorway?',
      it: 'Secondo l’ordinanza svizzera 2025 sulla guida automatizzata (OGA), cosa è consentito con un Pilota Autostradale Livello 3 omologato attivo in autostrada?',
      de: 'Was ist gemäss der Schweizer VAF (seit März 2025) erlaubt, wenn ein zugelassener Autobahnpilot (Stufe 3) auf der Autobahn aktiviert ist?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You may sleep or move to the passenger seat until your exit.',
          it: 'Puoi dormire o spostarti sul sedile passeggero fino alla tua uscita.',
          de: 'Sie dürfen schlafen oder sich bis zur Ausfahrt auf den Beifahrersitz setzen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You may release the steering wheel and stop monitoring traffic continuously, BUT must stay ready to take back control promptly when prompted.',
          it: 'Puoi lasciare il volante e non sorvegliare continuamente il traffico, MA devi restare pronto a riprendere subito il controllo su richiesta.',
          de: 'Sie dürfen das Lenkrad loslassen und den Verkehr vorübergehend nicht dauernd überwachen, müssen aber jederzeit bereit sein, bei Aufforderung rasch zu übernehmen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Nothing changes — hands must remain glued to the steering wheel at all times.',
          it: 'Non cambia nulla — le mani devono restare sempre sul volante.',
          de: 'Es ändert sich nichts — die Hände müssen immer fest am Lenkrad bleiben.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Since March 1, 2025 (VAF), approved Level 3 Motorway Pilots allow hands-off driving without constant monitoring, provided the driver stays ready to resume control promptly when alerted.',
      it: 'Dal 1° marzo 2025 (OGA), con un sistema Livello 3 omologato puoi lasciare il volante ma devi restare vigile e pronto a riprendere il controllo.',
      de: 'Seit 1. März 2025 (VAF) erlaubt ein zugelassener Stufe-3-Autobahnpilot das Loslassen des Lenkrads bei ständiger Übernahmebereitschaft.',
    },
    legalRef: 'VAF (SR 741.59, 2025)',
  },
  {
    id: 'q-eco-3',
    topic: 'eco',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Your car has standard Adaptive Cruise Control (ACC) + Lane Keeping Assist (Level 2 driver assistance). May you read messages on your phone while driving on the Autobahn?',
      it: 'La tua auto ha Cruise Control Adattivo (ACC) + mantenimento corsia (assistenza Livello 2). Puoi leggere messaggi sul telefono in autostrada?',
      de: 'Ihr Auto hat einen adaptiven Tempomat (ACC) + Spurhalteassistent (Stufe 2). Dürfen Sie auf der Autobahn Nachrichten am Handy lesen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, since March 2025 all cars with lane keeping count as automated.',
          it: 'Sì, dal marzo 2025 tutte le auto con mantenimento corsia sono considerate automatizzate.',
          de: 'Ja, seit März 2025 gelten alle Autos mit Spurhalteassistent als automatisiert.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'NO! Level 2 driver-assistance systems are NOT an approved Level 3 Autobahnpilot — you remain 100% responsible and must watch the road continuously.',
          it: 'NO! I sistemi di assistenza Livello 2 NON sono un Autobahnpilot Livello 3 — devi sorvegliare costantemente la strada!',
          de: 'NEIN! Normale Stufe-2-Assistenzsysteme sind KEIN Autobahnpilot — Sie tragen 100 % Verantwortung und müssen den Verkehr dauernd überwachen!',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Crucial 2027 asa exam distinction: Level 2 assistance only supports the driver; hands-off/non-monitoring applies EXCLUSIVELY to type-approved Level 3 systems under VAF.',
      it: 'Distinzione chiave esame asa 2027: i sistemi Livello 2 assistono soltanto; solo i sistemi Livello 3 omologati rientrano nella deroga OGA.',
      de: 'Wichtige Unterscheidung an der Prüfung 2027: Stufe 2 unterstützt nur — erst ein typengenehmigter Stufe-3-Autobahnpilot entbindet von der Dauerüberwachung.',
    },
    legalRef: 'SVG Art. 31 · VAF (2025)',
  },
  {
    id: 'q-eco-4',
    topic: 'eco',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Which statement about avoidable vehicle noise in Switzerland (VRV Art. 33 & 2025 ASTRA update) is CORRECT?',
      it: 'Quale affermazione sul rumore evitabile dei veicoli in Svizzera (ONC art. 33 e stretta 2025) è CORRETTA?',
      de: 'Welche Aussage zu vermeidbarem Fahrzeuglärm in der Schweiz (VRV Art. 33 & Verschärfung 2025) stimmt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Deliberate exhaust backfiring («pops & bangs») and manipulated exhausts are strictly illegal and can incur fines up to CHF 10,000.',
          it: 'Scoppiettii intenzionali allo scarico e scarichi manipolati sono vietati e comportano multe fino a CHF 10’000.',
          de: 'Absichtliches Auspuffknallen und manipulierte Auspuffanlagen sind verboten und werden mit Bussen bis CHF 10’000 bestraft.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Revving the engine in neutral is permitted during daytime hours (07:00–22:00).',
          it: 'Sgasare in folle è permesso nelle ore diurne (07:00–22:00).',
          de: 'Hochdrehen im Leerlauf ist tagsüber zwischen 07:00 und 22:00 Uhr erlaubt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Leaving the engine idling while scraping ice off the car is allowed when below 0 °C.',
          it: 'Lasciare acceso il motore mentre si raschia il ghiaccio è permesso sotto 0 °C.',
          de: 'Warmlaufenlassen beim Eiskratzen ist unter 0 °C erlaubt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'VRV Art. 33 prohibits all avoidable noise (including idling while scraping ice and revving), and since Jan 1, 2025 deliberate exhaust noise carries fines up to CHF 10,000.',
      it: 'L’ONC art. 33 vieta ogni rumore evitabile (incluso scaldare il motore da fermi) e dal 2025 gli scoppiettii/scarichi manipolati portano multe fino a CHF 10’000.',
      de: 'VRV Art. 33 verbietet jeden vermeidbaren Lärm; seit 1.1.2025 drohen bei manipulierten Auspuffen/Knallen Bussen bis CHF 10’000.',
    },
    legalRef: 'VRV Art. 33 (2025)',
  },
  {
    id: 'q-eco-5',
    topic: 'eco',
    points: 3,
    multiSelect: false,
    signId: 'info-ev-charging',
    prompt: {
      en: 'You drive a fully electric car with 85% battery and do NOT plug it in. May you park in a space marked with this EV charging sign?',
      it: 'Guidi un’auto 100% elettrica con l’85% di batteria e NON la colleghi alla colonnina. Puoi parcheggiare nello stallo con questo segnale?',
      de: 'Sie fahren ein reines Elektroauto mit 85 % Akku, stecken es aber NICHT an. Dürfen Sie auf diesem Ladeplatz parkieren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, because any electric vehicle may park there.',
          it: 'Sì, perché qualsiasi auto elettrica può parcheggiarvi.',
          de: 'Ja, weil jedes Elektroauto dort parkieren darf.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No! Charging bays (SSV 5.42) are reserved exclusively for electric vehicles actively plugged in and charging.',
          it: 'No! Gli stalli di ricarica (5.42) sono riservati solo ai veicoli elettrici effettivamente in carica.',
          de: 'Nein! Ladeplätze (SSV 5.42) dürfen ausschliesslich während des aktiven Ladevorgangs benutzt werden.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under SSV Art. 65 Abs. 13, EV charging spaces are reserved strictly for the duration of active charging — even an EV parked without charging can be fined!',
      it: 'Secondo l’OSStr art. 65 cpv. 13, gli stalli con simbolo ricarica valgono solo durante la ricarica attiva!',
      de: 'Gemäss SSV Art. 65 Abs. 13 sind Ladeplätze strikt für das aktive Laden reserviert — auch ungeladene E-Autos werden gebüsst!',
    },
    legalRef: 'SSV Art. 65 Abs. 13 (5.42)',
  },
  {
    id: 'q-eco-6',
    topic: 'eco',
    points: 3,
    multiSelect: false,
    signId: 'prohib-water-pollutants',
    prompt: {
      en: 'What does this Swiss prohibition sign (SSV 2.11) forbid?',
      it: 'Che cosa vieta questo segnale svizzero (OSStr 2.11)?',
      de: 'Was verbietet dieses Schweizer Signal (SSV 2.11)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Washing cars near a river.',
          it: 'Lavare l’auto vicino a un fiume.',
          de: 'Autowaschen in Gewässernähe.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Entry for vehicles carrying water-polluting cargo (protecting Swiss groundwater/drinking water zones).',
          it: 'L’accesso ai veicoli che trasportano merci inquinanti per le acque (zone di protezione delle falde).',
          de: 'Die Einfahrt für Fahrzeuge mit wassergefährdender Ladung (Grundwasserschutzzone).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Driving through flooded underpasses.',
          it: 'Attraversare sottopassi allagati.',
          de: 'Durchfahren überfluteter Unterführungen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 2.11 shows an orange tank vehicle over blue waves and prohibits cargo capable of polluting drinking water.',
      it: 'Il segnale 2.11 mostra una cisterna arancione su onde blu e protegge le falde acquifere potabili.',
      de: 'SSV 2.11 (oranger Tank über blauen Wellen) schützt Grundwasser- und Trinkwasserzonen.',
    },
    legalRef: 'SSV Art. 19 Abs. 1 (2.11)',
  },

  // === OVERTAKING, PHYSICS & PROBATION/WAB (maneuvers) ===
  {
    id: 'q-man-1',
    topic: 'maneuvers',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Where is overtaking STRICTLY PROHIBITED under Swiss law (SVG Art. 35)?',
      it: 'Dove è SEVERAMENTE VIETATO sorpassare secondo la legge svizzera (LCStr art. 35)?',
      de: 'Wo ist das Überholen nach Schweizer Gesetz (SVG Art. 35) STRIKT VERBOTEN?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Approaching blind hill crests or blind bends.',
          it: 'In prossimità di dossi o curve senza visibilità.',
          de: 'Vor unübersichtlichen Kuppen oder Kurven.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Immediately before pedestrian crossings or railway level crossings.',
          it: 'Subito prima di passaggi pedonali o passaggi a livello.',
          de: 'Unmittelbar vor Fussgängerstreifen oder Bahnübergängen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Crossing a solid white Sicherheitslinie (SSV 6.01).',
          it: 'Oltrepassando una linea continua di sicurezza (6.01).',
          de: 'Durch Überfahren einer Sicherheitslinie (SSV 6.01).',
        },
      },
      {
        id: 'd',
        text: {
          en: 'Passing a slow tractor on a straight road with clear sight and a dashed Leitlinie.',
          it: 'Sorpassando un trattore lento su un rettilineo con ampia visibilità e linea tratteggiata.',
          de: 'Beim Überholen eines langsamen Traktors auf übersichtlicher Gerader mit gestrichelter Leitlinie.',
        },
      },
    ],
    correctIds: ['a', 'b', 'c'],
    explanation: {
      en: 'Overtaking is strictly barred at blind crests/curves, right before pedestrian or rail crossings, and over solid lines.',
      it: 'È vietato sorpassare prima di dossi/curve cieche, passaggi pedonali/a livello e oltrepassando linee continue.',
      de: 'Überholen ist vor blinden Kuppen/Kurven, unmittelbar vor Fussgängerstreifen/Bahnübergängen und über Sicherheitslinien strikt verboten.',
    },
    legalRef: 'SVG Art. 35 Abs. 4',
  },
  {
    id: 'q-man-2',
    topic: 'maneuvers',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You enter a curve at 80 km/h instead of 40 km/h (double the speed). How does the centrifugal force pushing your car outward change?',
      it: 'Affronti una curva a 80 km/h invece che a 40 km/h (velocità doppia). Come cambia la forza centrifuga che spinge l’auto verso l’esterno?',
      de: 'Sie fahren mit 80 km/h statt 40 km/h (doppeltes Tempo) in eine Kurve. Wie verändert sich die Fliehkraft?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'It doubles (2×).',
          it: 'Raddoppia (2×).',
          de: 'Sie verdoppelt sich (2×).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'It quadruples (4×) — just like braking distance!',
          it: 'Si quadruplica (4×) — esattamente come lo spazio di frenata!',
          de: 'Sie vervierfacht sich (4×) — genau wie der Bremsweg!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'It stays roughly the same if you have ABS and ESP.',
          it: 'Resta circa uguale se l’auto ha ABS ed ESP.',
          de: 'Sie bleibt dank ABS und ESP etwa gleich.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Both centrifugal force and braking distance increase with the SQUARE of speed (v²). Doubling speed = 4× force! ESP cannot override physics.',
      it: 'Sia la forza centrifuga sia lo spazio di frenata crescono con il QUADRATO della velocità (v²): velocità doppia = forza 4×!',
      de: 'Fliehkraft und Bremsweg wachsen quadratisch (v²): Doppeltes Tempo = 4-fache Fliehkraft! Auch ESP kann die Physik nicht aufheben.',
    },
    legalRef: 'VKU Fahrphysik · SVG Art. 32',
  },
  {
    id: 'q-man-3',
    topic: 'maneuvers',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'In heavy rain your car suddenly starts aquaplaning (steering feels light and tires lose grip on water). What is the ONLY correct immediate reaction?',
      it: 'Sotto forte pioggia l’auto va improvvisamente in aquaplaning (sterzo leggero, perdita di aderenza). Qual è l’UNICA reazione immediata corretta?',
      de: 'Bei Starkregen gerät Ihr Auto plötzlich in Aquaplaning (Lenkung wird leicht, Reifen verlieren Haftung). Wie reagieren Sie richtig?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Slam the brakes hard and steer sharply toward the shoulder.',
          it: 'Frenare a fondo e sterzare bruscamente verso la corsia d’emergenza.',
          de: 'Vollbremsung einleiten und kräftig Richtung Pannenstreifen lenken.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Take your foot off the accelerator, declutch/coast, and hold the steering wheel steady and straight until the tires regain grip.',
          it: 'Togliere il piede dal gas, premere la frizione (o lasciar scorrere) e tenere il volante fermo e dritto finché le ruote riprendono aderenza.',
          de: 'Fuss vom Gas, auskuppeln bzw. ausrollen lassen und Lenkrad ruhig geradeaus halten, bis die Reifen wieder greifen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Accelerate briskly so the tires cut through the water layer.',
          it: 'Accelerare deciso per far tagliare lo strato d’acqua alle gomme.',
          de: 'Kurz beschleunigen, um den Wasserfilm zu durchbrechen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'During aquaplaning, braking or abrupt steering causes an immediate spin the moment grip returns. Coast straight and smoothly!',
      it: 'In aquaplaning frenare o sterzare fa sbandare violentemente non appena torna aderenza. Rilascia il gas e tieni dritto!',
      de: 'Bei Aquaplaning führen Bremsen oder Lenkbewegungen beim Wiedereinsetzen der Haftung sofort zum Schleudern.',
    },
    legalRef: 'VKU Fahrphysik · SVG Art. 32',
  },
  {
    id: 'q-man-4',
    topic: 'maneuvers',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which rules apply to the Swiss 2-phase probationary license (Führerausweis auf Probe, SVG Art. 15a)?',
      it: 'Quali regole valgono per la patente svizzera in prova in 2 fasi (LCStr art. 15a)?',
      de: 'Welche Regeln gelten für den Schweizer Führerausweis auf Probe (SVG Art. 15a)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Probation lasts 3 years with a strict 0.1‰ alcohol limit.',
          it: 'Il periodo di prova dura 3 anni con limite alcolico di 0,1‰.',
          de: 'Die Probezeit dauert 3 Jahre mit striktem 0.1-‰-Alkoholverbot.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You must complete the mandatory 1-day WAB course within the first 12 months.',
          it: 'Devi frequentare il corso obbligatorio WAB (1 giornata) entro i primi 12 mesi.',
          de: 'Der obligatorische 1-tägige WAB-Kurs muss innerhalb der ersten 12 Monate absolviert werden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'A 1st withdrawal offense extends probation by +1 year; a 2nd withdrawal offense permanently ANNULS the license.',
          it: 'La 1ª infrazione con ritiro prolunga la prova di +1 anno; la 2ª ANNULLA definitivamente la patente.',
          de: 'Beim 1. Ausweisentzug verlängert sich die Probezeit um 1 Jahr; beim 2. Entzug wird der Ausweis annulliert.',
        },
      },
      {
        id: 'd',
        text: {
          en: 'Probationary drivers may not drive on motorways faster than 100 km/h.',
          it: 'I neopatentati non possono superare i 100 km/h in autostrada.',
          de: 'Neulenkende dürfen auf Autobahnen maximal 100 km/h fahren.',
        },
      },
    ],
    correctIds: ['a', 'b', 'c'],
    explanation: {
      en: 'Switzerland does NOT impose a special lower motorway speed limit on new drivers, but enforces 3-year probation, 0.1‰ BAC, 1-day WAB within 12 months, +1 yr extension, and annulment on 2nd withdrawal.',
      it: 'In Svizzera non c’è un limite autostradale ridotto per neopatentati, ma vigono 3 anni di prova, 0,1‰, corso WAB entro 12 mesi, +1 anno alla 1ª e annullamento alla 2ª infrazione con ritiro.',
      de: 'Es gibt in der Schweiz kein tieferes Autobahn-Tempolimit für Neulenkende, aber 3 Jahre Probezeit, 0.1 ‰, WAB innert 12 Monaten, +1 Jahr bzw. Annullierung beim 2. Entzug.',
    },
    legalRef: 'SVG Art. 15a · VZV Art. 27a',
  },
  {
    id: 'q-man-5',
    topic: 'maneuvers',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Another car is overtaking you on a Swiss country road. What does SVG Art. 35 Abs. 7 require you to do?',
      it: 'Un’altra auto ti sta sorpassando su una strada extraurbana svizzera. Cosa ti impone la LCStr art. 35 cpv. 7?',
      de: 'Ein anderes Auto überholt Sie ausserorts. Was schreibt SVG Art. 35 Abs. 7 vor?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Keep well to the right and NEVER increase your speed.',
          it: 'Tenere bene la destra e NON aumentare MAI la velocità.',
          de: 'Gut rechts fahren und die Geschwindigkeit NIEMALS erhöhen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Accelerate slightly so the overtaker pulls back behind you instead.',
          it: 'Accelerare leggermente affinché chi sorpassa rientri dietro di te.',
          de: 'Leicht beschleunigen, damit der Überholende wieder hinter Ihnen einspurt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Turn on your left blinker to warn oncoming traffic.',
          it: 'Accendere la freccia sinistra per avvisare chi arriva di fronte.',
          de: 'Links blinken, um den Gegenverkehr zu warnen.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Accelerating while being overtaken is strictly forbidden and extremely dangerous — keep right and maintain or gently ease speed if needed.',
      it: 'Accelerare durante un sorpasso altrui è severamente vietato e molto pericoloso — tieni la destra e mantieni o riduci la velocità.',
      de: 'Wer überholt wird, darf die Geschwindigkeit niemals erhöhen und muss rechts fahren!',
    },
    legalRef: 'SVG Art. 35 Abs. 7',
  },

  // === NEW OFFICIAL SSV SIGN QUESTIONS (Across Topics) ===
  {
    id: 'q-sgn-new-1',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'prohib-end-speed-50',
    prompt: {
      en: 'Previously you passed BOTH «50» and «No Overtaking». Now you pass this sign (SSV 2.53). Which rule ends here?',
      it: 'In precedenza hai incontrato SIA «50» SIA «Divieto di sorpasso». Ora superi questo segnale (2.53). Quale regola termina qui?',
      de: 'Zuvor passierten Sie SOWOHL «50» ALS AUCH «Überholen verboten». Jetzt kommt dieses Signal (SSV 2.53). Was endet hier?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'ONLY the 50 km/h speed limit ends — the No Overtaking prohibition remains in force!',
          it: 'Termina SOLO il limite di 50 km/h — il divieto di sorpasso resta in vigore!',
          de: 'NUR die Höchstgeschwindigkeit 50 endet — das Überholverbot bleibt weiterhin gültig!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Both 50 km/h and No Overtaking end simultaneously.',
          it: 'Terminano contemporaneamente sia il 50 km/h sia il divieto di sorpasso.',
          de: 'Sowohl 50 km/h als auch das Überholverbot werden gleichzeitig aufgehoben.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 2.53 ends ONLY the named speed limit. Only «Freie Fahrt» (SSV 2.58, blank circle with diagonal bars) cancels all prior speed + overtaking prohibitions together.',
      it: 'Il segnale 2.53 revoca SOLO il limite indicato; solo il 2.58 («Fine limitazioni») annulla insieme limiti e divieti di sorpasso.',
      de: 'SSV 2.53 hebt nur das genannte Tempo auf. Alle Verbote gemeinsam hebt nur «Freie Fahrt» (SSV 2.58) auf.',
    },
    legalRef: 'SSV Art. 32 Abs. 1 (2.53)',
  },
  {
    id: 'q-sgn-new-2',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'prohib-pedestrian-zone',
    prompt: {
      en: 'How does this Pedestrian Zone (SSV 2.59.3) differ from an Encounter Zone (20 km/h)?',
      it: 'In cosa differisce questa Zona pedonale (2.59.3) dalla Zona d’incontro (20 km/h)?',
      de: 'Wie unterscheidet sich diese Fussgängerzone (SSV 2.59.3) von einer Begegnungszone (20 km/h)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Regular motor vehicles are NOT allowed to enter at all; exempted vehicles (e.g. deliveries) may drive only at walking pace (Schrittgeschwindigkeit).',
          it: 'Le auto normali NON possono entrare; i veicoli autorizzati (es. consegne) procedono solo a passo d’uomo.',
          de: 'Normale Motorfahrzeuge dürfen gar nicht einfahren; ausnahmsweise berechtigte Fahrzeuge dürfen nur im Schritttempo fahren.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Cars may drive through freely at up to 20 km/h.',
          it: 'Le auto possono transitare liberamente fino a 20 km/h.',
          de: 'Autos dürfen frei mit bis zu 20 km/h durchfahren.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Pedestrians must yield to cars inside a Pedestrian Zone.',
          it: 'I pedoni devono dare precedenza alle auto nella Zona pedonale.',
          de: 'Fussgänger müssen Autos in der Fussgängerzone Vortritt gewähren.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'In a Pedestrian Zone (SSV 2.59.3), general motor traffic is banned. Authorized access is restricted to walking pace with full pedestrian priority.',
      it: 'Nella Zona pedonale (2.59.3) il traffico motorizzato è vietato; eventuali veicoli autorizzati procedono a passo d’uomo.',
      de: 'In der Fussgängerzone (SSV 2.59.3) herrscht Fahrverbot für Motorfahrzeuge; Ausnahmen fahren nur im Schritttempo.',
    },
    legalRef: 'SSV Art. 22c (2.59.3)',
  },
  {
    id: 'q-sgn-new-3',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'mand-bus-lane',
    prompt: {
      en: 'You are stuck in city traffic next to a yellow-marked lane signed with SSV 2.64. May you use it to reach your right turn 200 m ahead?',
      it: 'Sei in coda in città accanto a una corsia gialla con segnale 2.64. Puoi usarla per raggiungere la svolta a destra tra 200 m?',
      de: 'Sie stehen im Stadtstau neben einer gelb markierten Spur mit Signal 2.64. Dürfen Sie sie 200 m weit bis zur Rechtsabbiegung nutzen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No! Bus lanes (SSV 2.64) are reserved for public buses — you may only cross a dashed section right at the turn if permitted by markings.',
          it: 'No! La corsia bus (2.64) è riservata agli autobus — puoi attraversarla solo sul tratto tratteggiato subito prima della svolta.',
          de: 'Nein! Busfahrbahnen (SSV 2.64) gehören dem Linienbus — höchstens ein kurz gestrichelter Abbiegebereich darf gequert werden.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Yes, if no bus is visible in your rear-view mirror.',
          it: 'Sì, se non vedi alcun bus nello specchietto retrovisore.',
          de: 'Ja, solange kein Bus im Rückspiegel sichtbar ist.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Driving in a reserved Bus Lane (SSV 2.64) is prohibited even when no bus is nearby.',
      it: 'Circolare sulla corsia bus (2.64) è vietato anche quando non c’è alcun autobus in vista.',
      de: 'Das Befahren einer Busfahrbahn (SSV 2.64) ist auch dann verboten, wenn gerade kein Bus kommt.',
    },
    legalRef: 'SSV Art. 34 (2.64)',
  },
  {
    id: 'q-sgn-new-4',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    signId: 'prio-double-st-andrews',
    prompt: {
      en: 'You are waiting at this Double St. Andrew’s Cross (SSV 3.23) and a train passes from left to right. What must you watch out for immediately after?',
      it: 'Sei fermo davanti a questa Doppia Croce di Sant’Andrea (3.23) e un treno passa da sinistra a destra. A cosa devi prestare subito attenzione?',
      de: 'Sie warten vor diesem Doppelten Andreaskreuz (SSV 3.23) und ein Zug fährt vorbei. Worauf müssen Sie sofort achten?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'A SECOND train may immediately approach on another track — stay stopped until red flashing lights turn off completely and both sides are clear!',
          it: 'Può arrivare subito un SECONDO treno su un altro binario — resta fermo finché le luci rosse si spengono completamente e controlli entrambi i lati!',
          de: 'Auf einem zweiten Gleis kann sofort ein GEGENZUG kommen — stehen bleiben, bis alle Blinklichter erloschen und beide Richtungen frei sind!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You may drive across immediately behind the last carriage.',
          it: 'Puoi attraversare subito dietro l’ultimo vagone.',
          de: 'Sie dürfen sofort hinter dem letzten Wagen losfahren.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 3.23 indicates a multi-track railway crossing. Never pull out right behind the first train — watch for a second train from the opposite direction!',
      it: 'La doppia croce (3.23) segnala due o più binari: il rischio di un secondo treno è elevatissimo!',
      de: 'SSV 3.23 warnt vor zwei oder mehr Gleisen — das sofortige Losfahren nach dem ersten Zug ist lebensgefährlich!',
    },
    legalRef: 'SSV Art. 93 (3.23) · VRV Art. 24',
  },
  {
    id: 'q-sgn-new-5',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    signId: 'supp-length',
    prompt: {
      en: 'You see «Slippery Road» with this supplementary plaque (↑ 2 km ↑, SSV 5.03) beneath it. What does the plaque mean?',
      it: 'Vedi «Strada sdrucciolevole» con questo pannello integrativo (↑ 2 km ↑, 5.03). Che cosa significa?',
      de: 'Unter «Schleudergefahr» hängt diese Zusatztafel (↑ 2 km ↑, SSV 5.03). Was bedeutet sie?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'The hazard begins in 2 km.',
          it: 'Il pericolo inizia tra 2 km.',
          de: 'Die Gefahr beginnt erst in 2 km.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The hazard applies IMMEDIATELY over a stretch of 2 km (Streckenlänge).',
          it: 'Il pericolo vige DA SUBITO per un tratto lungo 2 km (estensione).',
          de: 'Die Gefahr gilt AB SOFORT auf einer Streckenlänge von 2 km.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Two upward arrows (SSV 5.03) = LENGTH of section starting immediately. No arrows (SSV 5.01, e.g. «200 m») = distance UNTIL it begins.',
      it: 'Due frecce verso l’alto (5.03) = estensione del tratto da subito. Senza frecce (5.01) = distanza fino all’inizio.',
      de: 'Zwei Pfeile nach oben (5.03) = Streckenlänge ab sofort. Ohne Pfeile (5.01) = Distanz bis zum Beginn.',
    },
    legalRef: 'SSV Art. 64 Abs. 2 (5.03)',
  },
  {
    id: 'q-sgn-new-6',
    topic: 'vulnerable',
    points: 3,
    multiSelect: false,
    signId: 'mand-separated-cycle-foot',
    prompt: {
      en: 'What does the VERTICAL dividing line on this blue sign (SSV 2.63) indicate?',
      it: 'Che cosa indica la linea divisoria VERTICALE su questo segnale blu (2.63)?',
      de: 'Was bedeutet die SENKRECHTE Trennlinie auf diesem blauen Signal (SSV 2.63)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Cyclists and pedestrians share one single mixed surface.',
          it: 'Ciclisti e pedoni condividono un’unica superficie mista.',
          de: 'Velos und Fussgänger teilen sich gemeinsam eine gemischte Fläche.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Separated paths: cyclists must use the left lane and pedestrians the right lane as shown.',
          it: 'Percorsi separati: i ciclisti usano il lato sinistro e i pedoni il lato destro come indicato.',
          de: 'Getrennte Verkehrsflächen: Velos fahren auf der gezeigten linken, Fussgänger gehen auf der rechten Seite.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Vertical line (SSV 2.63) = separated side-by-side lanes; NO dividing line with stacked symbols (Swiss SSV 2.63.1) = shared single surface.',
      it: 'Linea verticale (2.63) = corsie separate affiancate; NESSUNA linea con simboli sovrapposti (2.63.1 svizzero) = percorso condiviso.',
      de: 'Senkrechter Strich (2.63) = getrennte Flächen; KEINE Trennlinie (übereinander, CH SSV 2.63.1) = gemeinsamer Weg.',
    },
    legalRef: 'SSV Art. 33 Abs. 4 (2.63)',
  },
  {
    id: 'q-sgn-new-7',
    topic: 'parking',
    points: 3,
    multiSelect: false,
    signId: 'supp-delivery-exempt',
    prompt: {
      en: 'A residential street has a «No Motor Vehicles» sign with «Zubringerdienst gestattet» below it. May you drive through it as a shortcut to avoid main-road traffic?',
      it: 'Una via residenziale ha divieto di transito con pannello «Zubringerdienst gestattet» (servizio a domicilio). Puoi usarla come scorciatoia per evitare il traffico?',
      de: 'Eine Quartierstrasse zeigt Fahrverbot mit «Zubringerdienst gestattet». Dürfen Sie dort abkürzen, um Stau auf der Hauptstrasse zu umgehen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No! Through-traffic / shortcutting is strictly prohibited — only trips with a destination inside the restricted street are allowed.',
          it: 'No! Il traffico di transito / scorciatoia è vietato — può entrare solo chi ha una destinazione in quella via.',
          de: 'Nein! Schleich-/Durchgangsverkehr ist strikt verboten — erlaubt sind nur Fahrten mit Ziel innerhalb der Strasse.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Yes, if you drive under 20 km/h.',
          it: 'Sì, purché si guidi sotto i 20 km/h.',
          de: 'Ja, sofern man unter 20 km/h fährt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: '«Zubringerdienst gestattet» permits only residents, visitors, and deliveries with a destination in that street — never shortcutting through.',
      it: '«Servizio a domicilio / Zubringerdienst» autorizza solo chi deve recarsi a un indirizzo in quella strada, mai il semplice transito.',
      de: 'Zubringerdienst erlaubt nur Fahrten zu Grundstücken/Personen in dieser Strasse — Durchfahren zum Abkürzen wird gebüsst!',
    },
    legalRef: 'SSV Art. 17 Abs. 3',
  },
  {
    id: 'q-sgn-new-8',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'info-end-village-main',
    prompt: {
      en: 'You leave a town passing this crossed BLUE village sign (SSV 4.28), with no other speed limit posted. What road type are you on and what general speed limit applies?',
      it: 'Esci da un paese superando questo cartello BLU barrato (4.28), senza altri limiti. Su che strada ti trovi e qual è il limite generale?',
      de: 'Sie verlassen eine Ortschaft bei dieser durchgestrichenen BLAUEN Tafel (SSV 4.28) ohne weiteres Temposignal. Welche Strasse & welches Limit gelten?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Main road (Hauptstrasse) outside built-up area — general limit 80 km/h.',
          it: 'Strada principale fuori dall’abitato — limite generale 80 km/h.',
          de: 'Hauptstrasse ausserorts — generelle Höchstgeschwindigkeit 80 km/h.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Autostrasse — general limit 100 km/h.',
          it: 'Semiautostrada — limite generale 100 km/h.',
          de: 'Autostrasse — generelle Höchstgeschwindigkeit 100 km/h.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Secondary road (Nebenstrasse) — general limit 60 km/h.',
          it: 'Strada secondaria — limite generale 60 km/h.',
          de: 'Nebenstrasse — generelle Höchstgeschwindigkeit 60 km/h.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Swiss color code: BLUE village sign = Main Road (Hauptstrasse). Outside built-up areas, the general limit is 80 km/h.',
      it: 'Codice colori svizzero: cartello BLU = strada principale. Fuori dall’abitato vige il limite generale di 80 km/h.',
      de: 'Schweizer Farbcode: BLAU = Hauptstrasse. Ausserorts gilt generell 80 km/h.',
    },
    legalRef: 'SSV Art. 50 (4.28) · VRV Art. 4a',
  },
  {
    id: 'q-sgn-new-9',
    topic: 'maneuvers',
    points: 3,
    multiSelect: false,
    signId: 'warning-gravel',
    prompt: {
      en: 'You encounter this warning sign (SSV 1.12, Loose Gravel). How should you adjust your driving?',
      it: 'Incontri questo segnale di pericolo (1.12, Ghiaia/Pietrisco). Come devi adattare la guida?',
      de: 'Sie begegnen diesem Gefahrensignal (SSV 1.12, Rollsplitt). Wie passen Sie Ihre Fahrweise an?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Slow down markedly, increase distance to the car ahead, and avoid abrupt braking or steering.',
          it: 'Rallentare decisamente, aumentare la distanza dal veicolo davanti ed evitare frenate o sterzate brusche.',
          de: 'Tempo deutlich reduzieren, grossen Abstand halten und abruptes Bremsen oder Lenken vermeiden.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Keep full speed and follow closely so gravel flies underneath your car.',
          it: 'Mantenere alta velocità e stare vicino all’auto davanti.',
          de: 'Tempo halten und dicht auffahren, damit kein Splitt auf die Scheibe fliegt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Loose gravel drastically reduces grip and sends stones flying into windshields — slow down and keep a large gap.',
      it: 'Il pietrisco riduce drasticamente l’aderenza e proietta sassolini sui parabrezza — rallenta e aumenta la distanza!',
      de: 'Rollsplitt verlängert den Bremsweg massiv und verursacht Steinschlag — langsam fahren & viel Abstand!',
    },
    legalRef: 'SSV Art. 8 Abs. 2 (1.12)',
  },
  {
    id: 'q-sgn-new-10',
    topic: 'maneuvers',
    points: 3,
    multiSelect: false,
    signId: 'supp-wet-road',
    prompt: {
      en: 'On a Swiss Autobahn you see «100» with «Bei Nässe» underneath. Rain stopped 5 minutes ago, but cars ahead still kick up spray from a continuous water film. Does 100 km/h apply?',
      it: 'In autostrada svizzera vedi «100» con sotto «Bei Nässe» (su bagnato). Ha smesso di piovere da 5 minuti ma c’è un velo d’acqua continuo con spruzzi. Vale il 100 km/h?',
      de: 'Auf der Autobahn steht «100» mit «Bei Nässe». Es regnet seit 5 Min. nicht mehr, aber ein geschlossener Wasserfilm wirbelt Gischt auf. Gilt 100 km/h?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes! «Bei Nässe» applies whenever a continuous water film covers the asphalt — even after rain has stopped.',
          it: 'Sì! Vale finché c’è un velo d’acqua continuo sull’asfalto — anche se ha già smesso di piovere.',
          de: 'Ja! «Bei Nässe» gilt immer bei geschlossenem Wasserfilm auf der Fahrbahn — auch nach dem Regen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No, it only applies while raindrops are actively falling.',
          it: 'No, vale solo mentre piove attivamente.',
          de: 'Nein, es gilt nur während es aktiv regnet.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Aquaplaning risk depends on the water film on the asphalt, not whether rain is still falling — whenever spray is kicked up, 100 km/h applies!',
      it: 'Il rischio aquaplaning dipende dal velo d’acqua sull’asfalto, non dalla pioggia in atto — con spruzzi vale il limite ridotto!',
      de: 'Entscheidend ist der geschlossene Wasserfilm (Gischt), nicht der aktuelle Regenfall — das Limit gilt also weiter!',
    },
    legalRef: 'SSV Art. 64 · SVG Art. 32',
  },
];
