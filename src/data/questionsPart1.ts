import type { QuizQuestion } from '../types';

export const QUESTIONS_PART_1: QuizQuestion[] = [
  // === SPEEDS (7 questions) ===
  {
    id: 'q-spd-1',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'info-autostrasse',
    prompt: {
      en: 'You pass this green sign with a white car symbol. What is the general maximum speed limit for a passenger car?',
      it: 'Superi questo segnale verde con il simbolo di un’auto bianca. Qual è il limite generale di velocità per un’automobile?',
      de: 'Du fährst an diesem grünen Signal mit weissem Auto vorbei. Welche generelle Höchstgeschwindigkeit gilt für Personenwagen?',
    },
    options: [
      { id: 'a', text: { en: '80 km/h', it: '80 km/h', de: '80 km/h' } },
      { id: 'b', text: { en: '100 km/h', it: '100 km/h', de: '100 km/h' } },
      { id: 'c', text: { en: '120 km/h', it: '120 km/h', de: '120 km/h' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 4.03 marks an Autostrasse (expressway), where the general Swiss speed limit is 100 km/h — NOT 120 km/h (which applies only to Motorways / Autobahn, SSV 4.01).',
      it: 'Il segnale 4.03 indica una Semiautostrada, dove il limite generale è 100 km/h (120 km/h vale solo in Autostrada, 4.01).',
      de: 'SSV 4.03 kennzeichnet eine Autostrasse: Hier gilt generell 100 km/h (120 km/h gilt nur auf Autobahnen, SSV 4.01).',
    },
    legalRef: 'VRV Art. 4a Abs. 1',
  },
  {
    id: 'q-spd-2',
    topic: 'speeds',
    points: 3,
    multiSelect: true,
    signId: 'info-encounter-zone',
    prompt: {
      en: 'Which rules apply inside a Swiss Encounter Zone (Begegnungszone)?',
      it: 'Quali regole valgono in una Zona d’incontro svizzera (Begegnungszone)?',
      de: 'Welche Regeln gelten in einer Schweizer Begegnungszone?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Maximum speed is 20 km/h.',
          it: 'Velocità massima 20 km/h.',
          de: 'Höchstgeschwindigkeit beträgt 20 km/h.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Pedestrians have right of way everywhere on the street.',
          it: 'I pedoni hanno la precedenza ovunque sulla strada.',
          de: 'Fussgänger haben überall auf der Strasse Vortritt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Parking is allowed anywhere along the curb if space permits.',
          it: 'Il parcheggio è consentito ovunque sul bordo se c’è spazio.',
          de: 'Parkieren ist überall am Rand erlaubt, sofern genug Platz bleibt.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'In an Encounter Zone, max speed is 20 km/h and pedestrians have priority everywhere — however, parking is strictly restricted to specifically marked bays!',
      it: 'Nella Zona d’incontro il limite è 20 km/h e i pedoni hanno precedenza ovunque, ma il parcheggio è permesso SOLO negli stalli appositamente marcati!',
      de: 'In der Begegnungszone gilt Tempo 20 km/h und Fussgängervortritt überall — parkiert werden darf jedoch nur in markierten Feldern!',
    },
    legalRef: 'SSV Art. 22b',
  },
  {
    id: 'q-spd-3',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'prohib-end-all',
    prompt: {
      en: 'You are driving on a Swiss Autobahn and pass this sign after a roadworks 80 km/h zone. What speed applies now?',
      it: 'Sei su un’autostrada svizzera e superi questo segnale dopo un cantiere a 80 km/h. Che limite vale ora?',
      de: 'Du fährst auf einer Schweizer Autobahn und passierst dieses Signal nach einer 80er-Baustelle. Welches Tempo gilt nun?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No speed limit (recommended 130 km/h).',
          it: 'Nessun limite di velocità (consigliati 130 km/h).',
          de: 'Keine Geschwindigkeitsbegrenzung (Richtgeschwindigkeit 130 km/h).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The general Swiss motorway speed limit of 120 km/h.',
          it: 'Il limite generale autostradale svizzero di 120 km/h.',
          de: 'Die generelle Schweizer Autobahn-Höchstgeschwindigkeit von 120 km/h.',
        },
      },
      {
        id: 'c',
        text: {
          en: '100 km/h until a 120 sign appears.',
          it: '100 km/h finché non compare il cartello 120.',
          de: '100 km/h, bis ein 120er-Signal erscheint.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV 2.58 ends local restrictions and restores the general Swiss speed limit for that road type (120 km/h on Autobahn, 100 km/h on Autostrasse, 80 km/h outside towns, 50 km/h in towns).',
      it: 'Il segnale 2.58 revoca i limiti locali e ripristina il limite generale svizzero (120 km/h in autostrada).',
      de: '«Freie Fahrt» (SSV 2.58) hebt lokale Beschränkungen auf; es gilt sofort wieder die generelle Schweizer Limite (120 km/h auf Autobahnen).',
    },
    legalRef: 'SSV Art. 32',
  },
  {
    id: 'q-spd-4',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'prohib-speed-30-zone',
    prompt: {
      en: 'Inside a Swiss Tempo-30 Zone without painted pedestrian crossings, do pedestrians crossing the street have right of way over cars?',
      it: 'In una Zona 30 svizzera senza strisce pedonali, i pedoni che attraversano la strada hanno la precedenza sulle auto?',
      de: 'Haben Fussgänger beim Überqueren der Fahrbahn in einer Tempo-30-Zone ohne Fussgängerstreifen Vortritt vor Autos?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, pedestrians always have priority everywhere in a Tempo-30 zone.',
          it: 'Sì, i pedoni hanno sempre precedenza ovunque in Zona 30.',
          de: 'Ja, Fussgänger haben in Tempo-30-Zonen überall Vortritt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — they may cross anywhere, but they do NOT have priority over vehicles (unlike in a 20 km/h Encounter Zone).',
          it: 'No — possono attraversare ovunque, ma NON hanno precedenza sui veicoli (diversamente dalla Zona d’incontro a 20 km/h).',
          de: 'Nein — sie dürfen überall queren, haben aber KEINEN Vortritt vor Fahrzeugen (anders als in der Begegnungszone).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Pedestrians are not allowed to cross outside intersections in a Tempo-30 zone.',
          it: 'I pedoni non possono attraversare fuori dagli incroci in Zona 30.',
          de: 'Fussgänger dürfen in Tempo-30-Zonen nur an Kreuzungen queren.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'In a Tempo-30 zone, pedestrians may cross anywhere but must yield to vehicles. Only in a 20 km/h Begegnungszone (or on marked crossings) do pedestrians have priority.',
      it: 'In Zona 30 i pedoni possono attraversare ovunque ma senza precedenza. Solo nella Zona d’incontro (20 km/h) o sulle strisce hanno precedenza.',
      de: 'In der Tempo-30-Zone haben Fussgänger beim Queren ausserhalb von Streifen keinen Vortritt — diesen gibt es nur in der Begegnungszone (20 km/h).',
    },
    legalRef: 'SSV Art. 22a',
  },
  {
    id: 'q-spd-5',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Since January 1, 2021, what is the maximum speed on Swiss Autobahnen for a passenger car (≤ 3.5 t) towing a trailer up to 3.5 t trailer gross weight (if vehicle, trailer, and tires are rated for 100 km/h)?',
      it: 'Dal 1° gennaio 2021, qual è la velocità massima in autostrada svizzera per un’automobile (≤ 3,5 t) con rimorchio fino a 3,5 t di peso totale del rimorchio (se veicolo, rimorchio e gomme sono idonei per 100 km/h)?',
      de: 'Welche Höchstgeschwindigkeit gilt seit 1.1.2021 auf Schweizer Autobahnen für ein Auto (≤ 3.5 t) mit Anhänger bis 3.5 t Gesamtgewicht (sofern Fahrzeug, Anhänger & Reifen für 100 km/h geeignet sind)?',
    },
    options: [
      { id: 'a', text: { en: '80 km/h', it: '80 km/h', de: '80 km/h' } },
      { id: 'b', text: { en: '100 km/h', it: '100 km/h', de: '100 km/h' } },
      { id: 'c', text: { en: '120 km/h', it: '120 km/h', de: '120 km/h' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Since 01.01.2021, light motor vehicles (≤ 3.5 t) towing a trailer up to 3.5 t trailer weight may drive up to 100 km/h on Autobahnen and Autostrassen if vehicle, trailer, and tires are rated for 100 km/h.',
      it: 'Dal 1.1.2021 gli autoveicoli leggeri (≤ 3,5 t) con rimorchio fino a 3,5 t possono circolare fino a 100 km/h su autostrade e semiautostrade se tecnicamente idonei.',
      de: 'Seit 2021 sind für leichte Motorwagen (≤ 3.5 t) mit Anhänger bis 3.5 t Gesamtgewicht auf Autobahnen und Autostrassen 100 km/h erlaubt (sofern technisch geeignet).',
    },
    legalRef: 'VRV Art. 5 Abs. 2 lit. c',
  },
  {
    id: 'q-spd-6',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    signId: 'prohib-motor-vehicles',
    prompt: {
      en: 'Who is still allowed to drive past this sign (SSV 2.03)?',
      it: 'Chi può ancora transitare oltre questo segnale (OSStr 2.03)?',
      de: 'Wer darf an diesem Signal (SSV 2.03) trotzdem vorbeifahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Solo motorcycles, mopeds, and bicycles.',
          it: 'Moto senza sidecar, ciclomotori e biciclette.',
          de: 'Solo-Motorräder, Mofas und Fahrräder.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Only bicycles (motorcycles are prohibited too).',
          it: 'Solo biciclette (anche le moto sono vietate).',
          de: 'Nur Fahrräder (Motorräder sind ebenfalls verboten).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Electric cars.',
          it: 'Auto elettriche.',
          de: 'Elektroautos.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 2.03 («Verbot für Motorwagen») bans multi-track motor vehicles (cars, vans, trucks, EVs) — single-track vehicles like motorcycles, mopeds, and bicycles ARE allowed!',
      it: 'Il segnale 2.03 vieta gli autoveicoli a più tracce (auto, furgoni, camion, auto elettriche), ma consente moto, ciclomotori e biciclette!',
      de: 'SSV 2.03 verbietet nur mehrspurige Motorwagen (inkl. E-Autos). Einspurige Motorräder, Mofas und Velos dürfen weiterfahren!',
    },
    legalRef: 'SSV Art. 19 Abs. 1 lit. a',
  },
  {
    id: 'q-spd-7',
    topic: 'speeds',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'On a narrow, winding country road where two cars cannot easily pass side by side, within what distance must you be able to stop?',
      it: 'Su una strada stretta e tortuosa dove due auto non si incrociano agevolmente, entro quale spazio devi poterti fermare?',
      de: 'Innerhalb welcher Distanz musst du auf einer schmalen, unübersichtlichen Strasse anhalten können?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Within the full visible distance.',
          it: 'Entro l’intera distanza visibile.',
          de: 'Innerhalb der gesamten überblickbaren Strecke.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Within HALF the visible distance.',
          it: 'Entro la METÀ della distanza visibile.',
          de: 'Innerhalb der HALBEN überblickbaren Strecke.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Within 50 meters.',
          it: 'Entro 50 metri.',
          de: 'Innerhalb von 50 Metern.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'If the road is too narrow for two oncoming vehicles to pass safely, both drivers need stopping room — so each must be able to stop within HALF the visible distance!',
      it: 'Se due veicoli non passano affiancati, entrambi necessitano di spazio per frenare: devi quindi poterti fermare nella METÀ della distanza visibile!',
      de: 'Können zwei Fahrzeuge nicht gefahrlos kreuzen, muss jeder innerhalb der halben Sichtweite anhalten können!',
    },
    legalRef: 'VRV Art. 4 Abs. 1',
  },

  // === PRIORITY (7 questions) ===
  {
    id: 'q-pri-1',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    scenarioId: 'right-before-left',
    prompt: {
      en: 'At an unmarked intersection (Rechtsvortritt): Green is at the top going down, Red is on the right going left, Blue is at the bottom going up. What is the correct passing order?',
      it: 'A un incrocio non regolato (precedenza da destra): Verde scende dall’alto, Rossa viene da destra, Blu sale dal basso. Qual è l’ordine corretto?',
      de: 'An einer unmarkierten Kreuzung (Rechtsvortritt): Grün fährt von oben nach unten, Rot von rechts nach links, Blau von unten nach oben. Wer fährt in welcher Reihenfolge?',
    },
    options: [
      { id: 'a', text: { en: 'Blue → Red → Green', it: 'Blu → Rossa → Verde', de: 'Blau → Rot → Grün' } },
      { id: 'b', text: { en: 'Green → Red → Blue', it: 'Verde → Rossa → Blu', de: 'Grün → Rot → Blau' } },
      { id: 'c', text: { en: 'Red → Blue → Green', it: 'Rossa → Blu → Verde', de: 'Rot → Blau → Grün' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Green has nobody on its right, so Green goes 1st. Once Green clears, Red’s right side is clear (2nd), and finally Blue goes 3rd.',
      it: 'Verde ha la destra libera e passa per 1ª; poi si libera la destra della Rossa (2ª); infine passa la Blu (3ª).',
      de: 'Grün hat rechts frei und fährt zuerst; danach wird rechts für Rot frei (2.) und zuletzt fährt Blau (3.).',
    },
    legalRef: 'SVG Art. 36 Abs. 2',
  },
  {
    id: 'q-pri-2',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'At an intersection, the traffic light shows GREEN for you, while a «STOP» sign is mounted on the same pole. What do you do?',
      it: 'A un incrocio il semaforo è VERDE per te, ma sullo stesso palo c’è un segnale «STOP». Cosa fai?',
      de: 'An einer Kreuzung zeigt die Ampel GRÜN, am selben Mast hängt aber ein «STOP»-Signal. Wie verhältst du dich?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Stop completely because a Stop sign is always mandatory.',
          it: 'Ti fermi completamente perché lo Stop è sempre obbligatorio.',
          de: 'Vollständig anhalten, da Stop immer gilt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Proceed cautiously without stopping — active traffic lights override priority signs.',
          it: 'Prosegui con prudenza senza fermarti — i semafori attivi prevalgono sui cartelli di precedenza.',
          de: 'Vorsichtig weiterfahren ohne Halt — funktionierende Lichtsignale gehen Vortrittssignalen vor.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yield to vehicles from the right.',
          it: 'Dai precedenza ai veicoli provenienti da destra.',
          de: 'Fahrzeugen von rechts den Vortritt lassen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Swiss traffic hierarchy: Police > Traffic Lights > Priority Signs > General Rules. The Stop sign only takes effect if the traffic light is switched off or flashing amber.',
      it: 'Gerarchia svizzera: Polizia > Semafori > Segnali di precedenza > Regole generali. Lo Stop vale solo a semaforo spento o giallo lampeggiante.',
      de: 'Vortrittshierarchie: Polizei > Lichtsignale > Vortrittssignale > Regeln. Das Stop-Signal gilt nur bei ausgeschalteter oder gelb blinkender Ampel.',
    },
    legalRef: 'SSV Art. 68 Abs. 1',
  },
  {
    id: 'q-pri-3',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    signId: 'info-dead-end',
    prompt: {
      en: 'A car exits a paved dead-end street (Sackgasse) from your right onto an unmarked residential road (no Give Way sign, no continuous sidewalk). Who has right of way?',
      it: 'Un’auto esce da destra da una strada senza uscita asfaltata su una via residenziale senza segnali (né marciapiede continuo). Chi ha precedenza?',
      de: 'Ein Auto fährt von rechts aus einer asphaltierten Sackgasse in eine unmarkierte Quartierstrasse (kein «Kein Vortritt», kein durchgezogenes Trottoir). Wer hat Vortritt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'The car exiting the dead-end street (Rechtsvortritt applies!).',
          it: 'L’auto che esce dalla strada senza uscita (vale la precedenza da destra!).',
          de: 'Das Auto aus der Sackgasse (es gilt Rechtsvortritt!).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You, because dead-end streets are always subordinate like private driveways.',
          it: 'Tu, perché le strade senza uscita sono sempre subordinate come uscite private.',
          de: 'Du, da Sackgassen immer wie Grundstücksausfahrten untergeordnet sind.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Whoever arrives at the intersection first.',
          it: 'Chi arriva per primo all’incrocio.',
          de: 'Wer zuerst an der Verzweigung ankommt.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Classic Swiss exam question: A paved Sackgasse is a normal public road, NOT a private exit — so Rechtsvortritt applies unless a Give Way sign or continuous sidewalk (Trottoirüberfahrt) removes priority.',
      it: 'Classica domanda d’esame: una strada senza uscita asfaltata è una normale strada pubblica, quindi vale la precedenza da destra salvo segnale contrario o marciapiede continuo.',
      de: 'Prüfungsklassiker: Eine asphaltierte Sackgasse ist eine reguläre Strasse — daher gilt Rechtsvortritt (ausser bei «Kein Vortritt» oder Trottoirüberfahrt).',
    },
    legalRef: 'VRV Art. 15 Abs. 3',
  },
  {
    id: 'q-pri-4',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    signId: 'prio-main-road',
    prompt: {
      en: 'You are on a priority road that bends sharply to the RIGHT (shown by a supplementary plate with a thick bent line). You want to FOLLOW the priority road to the right. Must you signal?',
      it: 'Sei su una strada principale che curva a DESTRA (pannello integrativo). Vuoi SEGUIRE la strada principale verso destra. Devi mettere la freccia?',
      de: 'Du fährst auf einer nach RECHTS abknickenden Hauptstrasse (Zusatztafel) und willst ihr nach rechts folgen. Musst du blinken?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'No, because you remain on the priority road.',
          it: 'No, perché rimani sulla strada principale.',
          de: 'Nein, da du auf der Hauptstrasse bleibst.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Yes, you MUST signal right when following a bending priority road.',
          it: 'Sì, DEVI mettere la freccia a destra seguendo una strada principale che svolta.',
          de: 'Ja, beim Folgen einer abknickenden Hauptstrasse MUSS geblinkt werden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only if other cars are waiting behind you.',
          it: 'Solo se ci sono altre auto dietro di te.',
          de: 'Nur wenn Fahrzeuge hinter dir warten.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Every change of direction requires signaling — including following a bending priority road! Conversely, if you go straight ahead (leaving the bending priority road), do NOT signal.',
      it: 'Ogni cambio di direzione richiede la freccia, incluso seguire una strada principale che svolta! Se invece prosegui dritto, non metti la freccia.',
      de: 'Jede Richtungsänderung ist anzuzeigen — auch das Folgen einer abknickenden Hauptstrasse! Wer geradeaus fährt, blinkt nicht.',
    },
    legalRef: 'SVG Art. 39 · VRV Art. 28',
  },
  {
    id: 'q-pri-5',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What color are direction signs for Main Roads (Hauptstrassen) in Switzerland?',
      it: 'Di che colore sono i cartelli di direzione per le Strade Principali (Hauptstrassen) in Svizzera?',
      de: 'Welche Farbe haben Wegweiser für Hauptstrassen in der Schweiz?',
    },
    options: [
      { id: 'a', text: { en: 'Yellow', it: 'Giallo', de: 'Gelb' } },
      { id: 'b', text: { en: 'Blue', it: 'Blu', de: 'Blau' } },
      { id: 'c', text: { en: 'White', it: 'Bianco', de: 'Weiss' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'In Switzerland: GREEN = Motorway/Autostrasse, BLUE = Main road (Hauptstrasse), WHITE = Secondary road (Nebenstrasse).',
      it: 'In Svizzera: VERDE = Autostrada/Semiautostrada, BLU = Strada principale, BIANCO = Strada secondaria.',
      de: 'Schweizer Farbcode: GRÜN = Autobahn/Autostrasse, BLAU = Hauptstrasse, WEISS = Nebenstrasse.',
    },
    legalRef: 'SSV Art. 51 Abs. 1',
  },
  {
    id: 'q-pri-6',
    topic: 'priority',
    points: 3,
    multiSelect: true,
    signId: 'info-one-way',
    prompt: {
      en: 'You are driving down a Swiss one-way street (SSV 4.08) with NO supplementary sign for cyclists. Which statements are correct?',
      it: 'Percorri una strada a senso unico svizzera (OSStr 4.08) SENZA pannello aggiuntivo per ciclisti. Quali affermazioni sono corrette?',
      de: 'Du fährst durch eine Einbahnstrasse (SSV 4.08) OHNE Zusatztafel für Velos. Welche Aussagen treffen zu?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'When turning left at the end, position your car all the way on the left edge of the road.',
          it: 'Per svoltare a sinistra alla fine, portati completamente sul margine sinistro.',
          de: 'Zum Linksabbiegen ganz am linken Fahrbahnrand einspuren.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Reversing is only allowed for parking maneuvers.',
          it: 'La retromarcia è permessa solo per manovre di parcheggio.',
          de: 'Rückwärtsfahren ist nur beim Parkieren gestattet.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'U-turns are allowed if the street is wide enough.',
          it: 'L’inversione a U è permessa se la strada è abbastanza larga.',
          de: 'Wenden ist erlaubt, wenn die Strasse breit genug ist.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'In a one-way street, U-turns are strictly forbidden. Position on the far left to turn left (unless oncoming cyclists are permitted), and only reverse when parking.',
      it: 'Nel senso unico l’inversione è sempre vietata. Per svoltare a sinistra ti sposti sul lato sinistro e puoi fare retromarcia solo per parcheggiare.',
      de: 'In Einbahnstrassen ist Wenden verboten; zum Linksabbiegen ganz links einspuren (ausser bei Gegenverkehr für Velos) und rückwärts nur zum Parkieren.',
    },
    legalRef: 'VRV Art. 13 & Art. 17',
  },
  {
    id: 'q-pri-7',
    topic: 'priority',
    points: 3,
    multiSelect: false,
    signId: 'prio-stop',
    prompt: {
      en: 'At a STOP sign with a completely clear view and zero traffic in sight, what must you do?',
      it: 'A un segnale STOP con visibilità perfetta e nessun veicolo in vista, cosa devi fare?',
      de: 'Bei einem STOP-Signal mit völlig freier Sicht und ohne Verkehr — was ist vorgeschrieben?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Slow down to walking speed (5 km/h) and roll through carefully.',
          it: 'Rallentare a passo d’uomo (5 km/h) e passare con prudenza.',
          de: 'Auf Schrittgeschwindigkeit abbremsen und vorsichtig durchrollen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Bring all wheels to a complete standstill at the stop line.',
          it: 'Fermare completamente le ruote alla linea di arresto.',
          de: 'Das Fahrzeug an der Haltelinie vollständig zum Stillstand bringen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Stop only if a white stop line is painted on the road.',
          it: 'Fermarsi solo se è dipinta la linea bianca di arresto.',
          de: 'Nur anhalten, wenn eine weisse Haltelinie markiert ist.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'STOP always means a complete standstill of the wheels at the stop line (or at the visibility line if no line is painted), even when the road is empty.',
      it: 'STOP impone sempre l’arresto completo delle ruote alla linea di arresto (o al punto di visibilità se assente), anche a strada deserta.',
      de: 'STOP verlangt zwingend den vollständigen Stillstand der Räder an der Haltelinie (oder Sichtlinie), auch bei leerer Strasse.',
    },
    legalRef: 'SSV Art. 36 Abs. 1',
  },

  // === ROUNDABOUTS (6 questions) ===
  {
    id: 'q-rnd-1',
    topic: 'roundabouts',
    points: 3,
    multiSelect: false,
    signId: 'mand-roundabout',
    scenarioId: 'roundabout',
    prompt: {
      en: 'You are entering a single-lane Swiss roundabout and plan to take the 3rd exit (turning left overall). How should you use your turn signals?',
      it: 'Entri in una rotonda svizzera a corsia unica e vuoi prendere la 3ª uscita (svolta a sinistra). Come usi le frecce?',
      de: 'Du fährst in einen einspurigen Schweizer Kreisel ein und willst die 3. Ausfahrt (links) nehmen. Wie blinkst du korrekt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Signal left while entering and circulating, then signal right before exiting.',
          it: 'Freccia a sinistra entrando e circolando, poi freccia a destra prima di uscire.',
          de: 'Beim Einfahren und im Kreisel links blinken, vor der Ausfahrt rechts.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Do NOT signal when entering; signal RIGHT just before your exit.',
          it: 'NON mettere la freccia entrando; metti la freccia a DESTRA subito prima di uscire.',
          de: 'Beim Einfahren NICHT blinken; kurz vor dem Verlassen RECHTS blinken.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Signal right on entry and keep it on until exiting.',
          it: 'Freccia a destra all’ingresso fino all’uscita.',
          de: 'Schon beim Einfahren rechts blinken.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under VRV Art. 41b, you do NOT signal when entering a Swiss roundabout — you signal RIGHT shortly before leaving it (and when changing lanes inside multi-lane roundabouts).',
      it: 'Secondo l’ONC art. 41b non si segnala entrando nella rotonda: si mette la freccia a DESTRA solo prima di uscire.',
      de: 'Gemäss VRV Art. 41b wird beim Einfahren nicht geblinkt; beim Verlassen des Kreisels muss rechts geblinkt werden.',
    },
    legalRef: 'VRV Art. 41b Abs. 2',
  },
  {
    id: 'q-rnd-2',
    topic: 'roundabouts',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Inside a single-lane roundabout, a cyclist rides in the middle of the lane in front of you. How must you react?',
      it: 'In una rotonda a corsia unica, un ciclista pedala al centro della corsia davanti a te. Come ti comporti?',
      de: 'In einem einspurigen Kreisel fährt ein Velofahrer vor dir in der Spurmitte. Wie verhältst du dich?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Honk briefly because cyclists must stay on the far right edge.',
          it: 'Suoni brevemente perché i ciclisti devono stare sul margine destro.',
          de: 'Kurz hupen, da Velos ganz rechts fahren müssen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Stay patiently behind the cyclist — cyclists are legally allowed to ride in the middle of a roundabout.',
          it: 'Resti pazientemente dietro — in Svizzera i ciclisti hanno diritto di stare al centro della corsia in rotonda.',
          de: 'Geduldig dahinter bleiben — Velofahrer dürfen im Kreisel ausdrücklich in der Fahrbahnmitte fahren.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Overtake quickly on the inside next to the central island.',
          it: 'Sorpassi velocemente all’interno vicino all’isola centrale.',
          de: 'Zügig innen neben der Mittelinsel überholen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'VRV Art. 41b explicitly allows cyclists to deviate from keeping right inside roundabouts to remain visible and avoid being cut off by exiting vehicles.',
      it: 'L’ONC art. 41b consente esplicitamente ai ciclisti di circolare al centro della corsia nelle rotonde per evitare di essere tagliati fuori.',
      de: 'VRV Art. 41b erlaubt Velofahrern im Kreisel vom Rechtsfahrgebot abzuweichen — niemals im Kreisel überholen!',
    },
    legalRef: 'VRV Art. 41b Abs. 3',
  },
  {
    id: 'q-rnd-3',
    topic: 'roundabouts',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'You are exiting a Swiss roundabout and see a pedestrian waiting at the yellow pedestrian crossing immediately after the exit. What applies?',
      it: 'Stai uscendo da una rotonda svizzera e vedi un pedone in attesa sulle strisce gialle subito dopo l’uscita. Cosa vale?',
      de: 'Du verlässt einen Kreisel und siehst einen Fussgänger am gelben Fussgängerstreifen direkt an der Ausfahrt. Was gilt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You must stop and let the pedestrian cross.',
          it: 'Devi fermarti e far attraversare il pedone.',
          de: 'Du musst anhalten und den Fussgänger passieren lassen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Signal right clearly and exit at moderate speed so you can stop smoothly without causing a rear-end collision.',
          it: 'Metti la freccia a destra ed esci a velocità moderata per fermarti dolcemente senza tamponamenti.',
          de: 'Rechtzeitig rechts blinken und mit mässigem Tempo ausfahren, um sanft anhalten zu können.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'You have priority over the pedestrian because stopping blocks the roundabout.',
          it: 'Hai precedenza sul pedone perché fermarti bloccherebbe la rotonda.',
          de: 'Du hast Vortritt vor dem Fussgänger, um den Kreisel nicht zu blockieren.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Pedestrians at marked crossings ALWAYS have priority over exiting roundabout traffic! Exit at moderate speed with your right indicator on so following drivers anticipate a possible stop.',
      it: 'I pedoni sulle strisce hanno SEMPRE precedenza sui veicoli in uscita dalla rotonda! Esci piano con freccia a destra.',
      de: 'Fussgänger am Streifen haben immer Vortritt! Langsam ausfahren und frühzeitig rechts blinken.',
    },
    legalRef: 'SVG Art. 33 Abs. 2',
  },
  {
    id: 'q-rnd-4',
    topic: 'roundabouts',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You are approaching a roundabout and intend to take the very FIRST exit to the right. Do you signal right BEFORE entering?',
      it: 'Ti avvicini a una rotonda e vuoi prendere subito la PRIMA uscita a destra. Metti la freccia a destra PRIMA di entrare?',
      de: 'Du näherst dich einem Kreisel und willst gleich die ERSTE Ausfahrt rechts nehmen. Blinkst du schon VOR dem Einfahren rechts?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Entering itself requires no signal; signal right for exiting (only on very small roundabouts is signaling right upon entry tolerated when the immediate 1st exit is unmistakable).',
          it: 'Per entrare non si segnala; si mette la freccia a destra per uscire (solo in rotonde molto piccole è tollerata all’ingresso se l’uscita immediata alla 1ª uscita è inequivocabile).',
          de: 'Für das Einfahren wird nicht geblinkt; rechts blinken für die Ausfahrt (nur bei sehr kleinen Kreiseln beim Einfahren toleriert, wenn die sofortige 1. Ausfahrt eindeutig gemeint ist).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'You must signal left first, then right.',
          it: 'Devi mettere prima la freccia a sinistra e poi a destra.',
          de: 'Zuerst links, dann rechts blinken.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'You never need to signal at all if taking the first exit.',
          it: 'Non serve mai mettere la freccia se prendi la prima uscita.',
          de: 'Bei der ersten Ausfahrt muss gar nicht geblinkt werden.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Even for the first exit, exiting MUST be indicated with your right blinker, while entering itself does not require an entry signal.',
      it: 'Anche per la prima uscita, l’uscita DEVE essere segnalata con la freccia a destra; l’ingresso in sé non si segnala.',
      de: 'Auch bei der ersten Ausfahrt muss das Ausfahren zwingend rechts geblinkt werden — das Einfahren selbst wird nicht angezeigt.',
    },
    legalRef: 'VRV Art. 41b Abs. 2',
  },
  {
    id: 'q-rnd-5',
    topic: 'roundabouts',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Inside a two-lane roundabout, you are on the inner (left) lane and want to move to the outer (right) lane to exit. Who has priority?',
      it: 'In una rotonda a due corsie sei nella corsia interna (sinistra) e vuoi spostarti su quella esterna (destra) per uscire. Chi ha precedenza?',
      de: 'In einem zweispurigen Kreisel fährst du innen (links) und willst zum Ausfahren auf die äussere (rechte) Spur wechseln. Wer hat Vortritt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You have priority because you are exiting.',
          it: 'Hai precedenza tu perché stai uscendo.',
          de: 'Du hast Vortritt, weil du ausfahren willst.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Vehicles already driving on the outer (right) lane — changing lanes never gives priority! Do an extra lap if needed.',
          it: 'I veicoli già sulla corsia esterna (destra) — cambiare corsia non dà mai precedenza! Se necessario fai un giro in più.',
          de: 'Fahrzeuge auf der äusseren Spur — Spurwechsel gibt nie Vortritt! Notfalls eine Ehrenrunde drehen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Both cars must apply the zipper merge.',
          it: 'Entrambe le auto applicano il principio della cerniera.',
          de: 'Beide Autos wenden das Reissverschlussprinzip an.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Changing lanes inside a multi-lane roundabout follows standard lane-change rules: signal right, check mirrors & blind spot, and yield to vehicles on the outer lane. Never cut across — simply go around once more if blocked!',
      it: 'Il cambio corsia in rotonda segue le regole normali: freccia, specchietto, angolo morto e precedenza a chi è già sulla corsia esterna. Se bloccato, fai un giro in più!',
      de: 'Beim Spurwechsel im Kreisel gilt kein Vortritt: Rechts blinken, Schulterblick und Verkehr auf der Aussenspur durchlassen — notfalls noch eine Runde fahren!',
    },
    legalRef: 'SVG Art. 44 Abs. 1',
  },
  {
    id: 'q-rnd-6',
    topic: 'roundabouts',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'A roundabout has NO «Give Way» (inverted triangle) sign at the entrances — only the blue circular roundabout arrows sign. Who has priority?',
      it: 'Una rotonda NON ha il segnale «Dare precedenza» agli ingressi, ma solo il cartello blu rotondo di circolazione rotatoria. Chi ha precedenza?',
      de: 'Ein Kreisel hat an den Einfahrten KEIN «Kein Vortritt»-Signal, sondern nur das blaue Kreisverkehrs-Gebot. Wer hat Vortritt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Vehicles already inside the roundabout always have priority automatically.',
          it: 'I veicoli già dentro hanno sempre precedenza automaticamente.',
          de: 'Fahrzeuge im Kreisel haben automatisch immer Vortritt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Right-before-left (Rechtsvortritt) applies — vehicles entering from the right have priority!',
          it: 'Vale la precedenza da destra — chi entra da destra ha la precedenza!',
          de: 'Es gilt Rechtsvortritt — einfahrende Fahrzeuge von rechts haben Vortritt!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Public transport only.',
          it: 'Solo il trasporto pubblico.',
          de: 'Nur öffentliche Busse.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'In Switzerland, circulating traffic ONLY has priority because «Kein Vortritt» (SSV 3.02) is posted at the entries. Without it (rare legacy squares), standard Rechtsvortritt applies!',
      it: 'In Svizzera chi è in rotonda ha precedenza solo grazie al segnale «Dare precedenza» agli ingressi; senza di esso vale la precedenza da destra!',
      de: 'Ohne das Signal «Kein Vortritt» (SSV 3.02) an den Einfahrten gilt grundsätzlich Rechtsvortritt!',
    },
    legalRef: 'SSV Art. 24 Abs. 4',
  },

  // === MOTORWAYS (6 questions) ===
  {
    id: 'q-mot-1',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    scenarioId: 'emergency-corridor',
    prompt: {
      en: 'Traffic slows to walking speed on a 3-lane Swiss Autobahn. Where must you form the Emergency Corridor (Rettungsgasse)?',
      it: 'Il traffico rallenta a passo d’uomo su un’autostrada svizzera a 3 corsie. Dove va formata la corsia di emergenza (Rettungsgasse)?',
      de: 'Der Verkehr stockt auf einer 3-spurigen Autobahn auf Schrittgeschwindigkeit. Wo wird die Rettungsgasse gebildet?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Between the leftmost lane and the middle lane (left lane moves left; middle & right lanes move right).',
          it: 'Tra la corsia più a sinistra e quella centrale (sinistra → a sinistra; centrale e destra → a destra).',
          de: 'Zwischen äusserster linker und mittlerer Spur (links nach links; Mitte & rechts nach rechts).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Between the middle lane and the right lane.',
          it: 'Tra la corsia centrale e la corsia destra.',
          de: 'Zwischen mittlerer und rechter Spur.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Keep the hard shoulder clear; emergency vehicles always drive there.',
          it: 'Lasciare libera solo la corsia di emergenza laterale: i soccorsi passano sempre lì.',
          de: 'Nur den Pannenstreifen freihalten; dort fahren Einsatzfahrzeuge immer.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Mandatory since 2021: ALWAYS between the leftmost lane and the lane immediately to its right — regardless of whether there are 2, 3, or 4 lanes! Hard shoulders are often blocked or absent.',
      it: 'Obbligatorio dal 2021: SEMPRE tra la corsia più a sinistra e quella immediatamente a destra (con 2, 3 o 4 corsie). La corsia d’emergenza laterale può essere ostruita o assente.',
      de: 'Pflicht seit 2021: Immer zwischen der äussersten linken Spur und der Spur rechts daneben — egal ob 2-, 3- oder 4-spurig!',
    },
    legalRef: 'VRV Art. 36 Abs. 7',
  },
  {
    id: 'q-mot-2',
    topic: 'motorways',
    points: 3,
    multiSelect: true,
    scenarioId: 'zipper-merge',
    prompt: {
      en: 'When does the mandatory Swiss Zipper Merge (Reissverschlussprinzip) apply?',
      it: 'Quando si applica il principio obbligatorio della cerniera (Reissverschlussprinzip)?',
      de: 'Wann gilt in der Schweiz das gesetzliche Reissverschlussprinzip?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'When a motorway lane is closed due to roadworks or an obstacle and two lanes narrow to one.',
          it: 'Quando una corsia autostradale è chiusa per cantiere o ostacolo e due corsie si restringono a una.',
          de: 'Wenn auf Autobahnen oder mehrspurigen Strassen eine Spur abgebaut wird (z.B. Baustelle).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Vehicles on the closing lane should drive up to the merge point and merge 1-by-1.',
          it: 'I veicoli sulla corsia che chiude avanzano fino al restringimento e si immettono 1-a-1.',
          de: 'Fahrzeuge auf der endenden Spur fahren bis zur Verengung vor und fädeln 1:1 ein.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'When entering a motorway from an on-ramp acceleration lane.',
          it: 'Quando si entra in autostrada da una rampa di accelerazione.',
          de: 'Beim Einfahren auf die Autobahn über den Beschleunigungsstreifen.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Zipper merge is mandatory at lane drops (a & b), NOT on motorway entry acceleration lanes (where traffic already on the motorway keeps priority!).',
      it: 'Il principio della cerniera vale al restringimento di corsie (a e b), NON sulle corsie di accelerazione in entrata!',
      de: 'Das Reissverschlussprinzip gilt beim Spurabbau (a & b), NICHT auf Autobahn-Einfahrten!',
    },
    legalRef: 'VRV Art. 8 Abs. 5',
  },
  {
    id: 'q-mot-3',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Under the 2021 Swiss motorway rules, when is passing on the right (Rechtsvorbeifahren) legal?',
      it: 'Secondo le regole svizzere dal 2021, quando è legale superare sulla destra in autostrada (Rechtsvorbeifahren)?',
      de: 'Wann ist das Rechtsvorbeifahren auf Schweizer Autobahnen seit 2021 erlaubt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Whenever a single slow driver blocks the left lane — you may pull right, pass them, and move back left.',
          it: 'Ogni volta che un singolo guidatore lento occupa la corsia sinistra — puoi passare a destra e rientrare.',
          de: 'Immer wenn ein einzelnes langsames Auto links fährt — kurz rechts ausschwenken und wieder nach links.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'When a parallel queue/column has formed on the left or middle lane(s) — staying in your right lane without cutting out and back in.',
          it: 'Quando si è formata una colonna sulla corsia sinistra o centrale — restando sulla tua corsia destra senza manovra di sorpasso.',
          de: 'Bei Kolonnenbildung auf der linken/mittleren Spur — indem du mit gebotener Vorsicht auf deiner rechten Spur bleibst (kein aktives Ausschwenken!).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Never — passing on the right is forbidden under all circumstances.',
          it: 'Mai — superare a destra è vietato in ogni circostanza.',
          de: 'Nie — Rechtsvorbeifahren ist ausnahmslos verboten.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Passive «Rechtsvorbeifahren» alongside a queue on the left/middle lane is legal since 2021. Active «Rechtsüberholen» (swinging right around a single car and cutting back left) remains a severe offense!',
      it: 'Il superamento passivo a destra accanto a una colonna a sinistra è legale dal 2021. Il sorpasso attivo a destra rientrando a sinistra resta una grave infrazione!',
      de: 'Passives Rechtsvorbeifahren an einer Kolonne ist seit 2021 erlaubt. Aktives Rechtsüberholen (Ausschwenken & Wiedereinbiegen) bleibt schwer verboten!',
    },
    legalRef: 'VRV Art. 36 Abs. 5 lit. a',
  },
  {
    id: 'q-mot-4',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    signId: 'info-autobahn',
    prompt: {
      en: 'On a 3-lane Swiss Autobahn, which vehicles are allowed to use the leftmost (3rd) lane?',
      it: 'Su un’autostrada svizzera a 3 corsie, quali veicoli possono usare la corsia più a sinistra (3ª corsia)?',
      de: 'Welche Fahrzeuge dürfen auf einer 3-spurigen Schweizer Autobahn die äusserste linke (3.) Spur benützen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Only vehicles legally permitted to drive faster than 100 km/h.',
          it: 'Solo i veicoli legalmente autorizzati a superare i 100 km/h.',
          de: 'Nur Motorfahrzeuge, die mehr als 100 km/h fahren dürfen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'All motor vehicles allowed on motorways (≥ 80 km/h), including cars with trailers.',
          it: 'Tutti i veicoli ammessi in autostrada (≥ 80 km/h), incluse auto con rimorchio.',
          de: 'Alle für die Autobahn zugelassenen Fahrzeuge (≥ 80 km/h), inkl. Autos mit Anhänger.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only emergency vehicles and motorcycles.',
          it: 'Solo veicoli di soccorso e motociclette.',
          de: 'Nur Einsatzfahrzeuge und Motorräder.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Under VRV Art. 36 Abs. 6, the 3rd (leftmost) lane is restricted to vehicles permitted > 100 km/h. Even with the 2021 100 km/h light-trailer rule, cars with trailers may NOT use lane 3!',
      it: 'Secondo l’ONC art. 36 cpv. 6, la 3ª corsia è riservata a veicoli autorizzati oltre i 100 km/h: auto con rimorchio (max 100 km/h) e camion non possono usarla!',
      de: 'Die äusserste linke Spur ist Fahrzeugen vorbehalten, die über 100 km/h fahren dürfen — Autos mit Anhänger (max. 100 km/h) dürfen dort nicht fahren!',
    },
    legalRef: 'VRV Art. 36 Abs. 6',
  },
  {
    id: 'q-mot-5',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You accidentally miss your exit on a Swiss Autobahn. What is the ONLY legal action?',
      it: 'Manchi per sbaglio la tua uscita su un’autostrada svizzera. Qual è l’UNICA azione legale?',
      de: 'Du verpasst versehentlich deine Autobahnausfahrt. Was ist einzig erlaubt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Reverse carefully along the hard shoulder with hazard lights on.',
          it: 'Fare retromarcia sulla corsia d’emergenza con le 4 frecce.',
          de: 'Mit Warnblinker vorsichtig auf dem Pannenstreifen zurücksetzen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Continue driving calmly to the next motorway exit.',
          it: 'Proseguire con calma fino alla prossima uscita autostradale.',
          de: 'Ruhig bis zur nächsten Autobahnausfahrt weiterfahren.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Use a service maintenance crossing in the central median.',
          it: 'Usare un varco di servizio nello spartitraffico centrale.',
          de: 'Eine Dienstüberfahrt in der Mittelleitplanke nutzen.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Reversing or making a U-turn on a motorway is extremely dangerous and strictly forbidden in Switzerland (severe offense). Always drive to the next exit.',
      it: 'Retromarcia o inversione in autostrada sono gravissime e pericolosissime: prosegui sempre fino all’uscita successiva.',
      de: 'Rückwärtsfahren oder Wenden auf der Autobahn ist lebensgefährlich und eine schwere Widerhandlung — immer bis zur nächsten Ausfahrt fahren!',
    },
    legalRef: 'VRV Art. 36 Abs. 1–2',
  },
  {
    id: 'q-mot-6',
    topic: 'motorways',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What minimum top speed must a motor vehicle be legally capable of to enter a Swiss Autobahn or Autostrasse?',
      it: 'Quale velocità minima deve poter raggiungere un veicolo a motore per accedere ad autostrade o semiautostrade svizzere?',
      de: 'Welche bauartbedingte Mindestgeschwindigkeit braucht ein Fahrzeug, um auf Schweizer Autobahnen oder Autostrassen zu fahren?',
    },
    options: [
      { id: 'a', text: { en: '60 km/h', it: '60 km/h', de: '60 km/h' } },
      { id: 'b', text: { en: '80 km/h', it: '80 km/h', de: '80 km/h' } },
      { id: 'c', text: { en: '100 km/h', it: '100 km/h', de: '100 km/h' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'In Switzerland (unlike Germany’s 60 km/h), motor vehicles must be capable and permitted to reach at least 80 km/h to use Autobahnen and Autostrassen.',
      it: 'In Svizzera (a differenza dei 60 km/h in Germania) i veicoli devono poter raggiungere almeno 80 km/h per accedere ad autostrade e semiautostrade.',
      de: 'In der Schweiz müssen Motorfahrzeuge mindestens 80 km/h erreichen können und dürfen (nicht 60 km/h wie in Deutschland!).',
    },
    legalRef: 'VRV Art. 35 Abs. 1',
  },
];
