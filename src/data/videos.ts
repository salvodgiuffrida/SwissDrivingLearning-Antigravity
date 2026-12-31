import type { LocalizedText, TopicId } from '../types';

export interface VideoCue {
  start: number;
  end: number;
  badge: string;
  headline: LocalizedText;
  narration: LocalizedText;
}

export interface LessonVideo {
  topicId: TopicId;
  src: string;
  poster: string;
  durationSec: number;
  legalTag: string;
  cues: VideoCue[];
}

export const LESSON_VIDEOS: LessonVideo[] = [
  {
    topicId: 'speeds',
    src: './videos/speeds.mp4',
    poster: './videos/speeds.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 32 · VRV Art. 4a',
    cues: [
      {
        start: 0,
        end: 5,
        badge: '50 · 80 · 100 · 120',
        headline: {
          en: '4 General Swiss Speed Limits',
          it: 'I 4 limiti generali svizzeri',
          de: 'Die 4 generellen Tempolimiten',
        },
        narration: {
          en: 'In Switzerland, general speed limits are 50 in built-up areas, 80 outside towns, 100 on Autostrassen, and 120 on Autobahnen.',
          it: 'In Svizzera i limiti generali sono 50 negli abitati, 80 fuori località, 100 sulle semiautostrade e 120 in autostrada.',
          de: 'In der Schweiz gelten generell 50 innerorts, 80 ausserorts, 100 auf Autostrassen und 120 auf Autobahnen.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '30 vs 20 ZONE',
        headline: {
          en: 'Tempo-30 vs. 20 km/h Encounter Zone',
          it: 'Zona 30 vs. Zona d’incontro 20 km/h',
          de: 'Tempo-30- vs. Begegnungszone (20 km/h)',
        },
        narration: {
          en: 'In a Tempo-30 zone, pedestrians cross anywhere without priority. In a 20 km/h Encounter Zone, pedestrians have right of way everywhere!',
          it: 'In Zona 30 i pedoni attraversano ovunque senza precedenza. Nella Zona d’incontro a 20 km/h i pedoni hanno precedenza ovunque!',
          de: 'In der Tempo-30-Zone queren Fussgänger ohne Vortritt. In der Begegnungszone mit 20 km/h haben Fussgänger überall Vortritt!',
        },
      },
      {
        start: 10,
        end: 15,
        badge: '+21 km/h = Withdrawal',
        headline: {
          en: 'Strict Swiss Speeding Penalties',
          it: 'Sanzioni svizzere rigorose',
          de: 'Strenge Schweizer Bussen & Entzug',
        },
        narration: {
          en: 'Remember: Freie Fahrt never means unlimited speed, and exceeding 50 km/h innerorts by 21 km/h already triggers mandatory license withdrawal.',
          it: 'Ricorda: Fine limitazioni ripristina il limite generale, e superare i 50 km/h nell’abitato di 21 km/h comporta già il ritiro della patente.',
          de: 'Merke: Freie Fahrt bedeutet nie unbegrenztes Tempo, und ab +21 km/h innerorts folgt zwingend mindestens 1 Monat Ausweisentzug.',
        },
      },
    ],
  },
  {
    topicId: 'priority',
    src: './videos/priority.mp4',
    poster: './videos/priority.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 36 · SSV Art. 36–39',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Police > Lights > Signs > Right',
        headline: {
          en: 'The 4-Level Swiss Traffic Hierarchy',
          it: 'Gerarchia svizzera a 4 livelli',
          de: 'Die 4-stufige Vortrittshierarchie',
        },
        narration: {
          en: 'Always obey the strict Swiss hierarchy: Police override traffic lights, lights override priority signs, and unmarked junctions use right-before-left.',
          it: 'Segui sempre la gerarchia svizzera: Polizia prima dei semafori, semafori prima dei cartelli, e agli incroci non regolati vale la destra.',
          de: 'Es gilt stets: Polizei vor Lichtsignalen, Lichtsignale vor Vortrittssignalen, und an unmarkierten Verzweigungen gilt Rechtsvortritt.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'SSV 3.06 · Rechtsvortritt',
        headline: {
          en: 'Yielding to Traffic from the Right',
          it: 'Precedenza da destra agli incroci',
          de: 'Rechtsvortritt im Quartier',
        },
        narration: {
          en: 'At unmarked intersections and when exiting a paved dead-end street, vehicles from the right have priority—except over a continuous sidewalk or driveway.',
          it: 'Agli incroci non segnalati e uscendo da una strada senza uscita asfaltata vale la destra, salvo marciapiede continuo o uscita privata.',
          de: 'Bei unmarkierten Kreuzungen und auch aus asphaltierten Sackgassen gilt Rechtsvortritt — nicht jedoch über ein durchgezogenes Trottoir.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'SSV 5.09 · Blink!',
        headline: {
          en: 'Bending Priority Roads & Stop Lines',
          it: 'Strada principale che curva e Stop',
          de: 'Abknickende Hauptstrasse & Stop',
        },
        narration: {
          en: 'At STOP signs, bring all wheels to a full standstill. When following a bending priority road, always signal in the direction of the bend.',
          it: 'Allo STOP ferma completamente le ruote. Seguendo una strada principale che curva, metti sempre la freccia nella direzione della curva.',
          de: 'Bei STOP müssen alle Räder stillstehen. Wer einer abknickenden Hauptstrasse folgt, muss zwingend in diese Richtung blinken.',
        },
      },
    ],
  },
  {
    topicId: 'roundabouts',
    src: './videos/roundabouts.mp4',
    poster: './videos/roundabouts.jpg',
    durationSec: 15,
    legalTag: 'VRV Art. 41b · SSV 2.41.1',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Yield Left · No Entry Signal',
        headline: {
          en: 'Entering a Swiss Roundabout',
          it: 'Ingresso in una rotonda svizzera',
          de: 'Einfahren in den Schweizer Kreisel',
        },
        narration: {
          en: 'Always yield to vehicles already circulating from your left. Entering a Swiss roundabout requires no left or entry indicator.',
          it: 'Dai sempre precedenza ai veicoli già in rotonda da sinistra. Entrando in una rotonda svizzera non si mette la freccia a sinistra.',
          de: 'Gewähre Fahrzeugen von links im Kreisel immer Vortritt. Beim Einfahren in einen Schweizer Kreisel wird nicht geblinkt.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Cyclist in Center Lane',
        headline: {
          en: 'Respect Cyclists Inside the Circle',
          it: 'Rispetta i ciclisti nella rotonda',
          de: 'Velos dürfen in der Spurmitte fahren',
        },
        narration: {
          en: 'Cyclists are legally permitted to ride in the center of the lane inside roundabouts. Stay patiently behind them and never overtake.',
          it: 'I ciclisti hanno diritto di circolare al centro della corsia in rotonda. Resta dietro di loro e non sorpassarli mai.',
          de: 'Velofahrer dürfen im Kreisel ausdrücklich in der Fahrbahnmitte fahren. Bleib geduldig dahinter und überhole niemals im Kreisel.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Signal RIGHT on Exit',
        headline: {
          en: 'Signal Right & Watch Yellow Crossings',
          it: 'Freccia a destra e strisce gialle',
          de: 'Rechts blinken & Zebrastreifen beachten',
        },
        narration: {
          en: 'Turn on your right indicator right before your exit and slow down for pedestrians waiting on the yellow crossing immediately outside.',
          it: 'Attiva la freccia a destra subito prima di uscire e rallenta per i pedoni sulle strisce gialle subito all’uscita.',
          de: 'Blinke kurz vor deiner Ausfahrt rechts und fahre mässig schnell aus, um Fussgängern am gelben Streifen Vortritt zu geben.',
        },
      },
    ],
  },
  {
    topicId: 'motorways',
    src: './videos/motorways.mp4',
    poster: './videos/motorways.jpg',
    durationSec: 15,
    legalTag: 'VRV Art. 8 & 35–36 (2021)',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Rettungsgasse (2021)',
        headline: {
          en: 'Emergency Corridor at Walking Speed',
          it: 'Corsia d’emergenza a passo d’uomo',
          de: 'Rettungsgasse ab Schrittgeschwindigkeit',
        },
        narration: {
          en: 'As soon as motorway traffic slows to walking speed, form a Rettungsgasse: the leftmost lane moves left, and all other lanes move right!',
          it: 'Appena il traffico autostradale procede a passo d’uomo, forma la Rettungsgasse: corsia più a sinistra a sinistra, tutte le altre a destra!',
          de: 'Sobald der Autobahnverkehr auf Schrittgeschwindigkeit stockt: Linke Spur ganz nach links, alle anderen Spuren nach rechts!',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Zipper Merge (SSV 4.77)',
        headline: {
          en: 'Mandatory 1-by-1 Zipper Merge',
          it: 'Principio della cerniera 1-a-1',
          de: 'Obligatorischer Reissverschluss',
        },
        narration: {
          en: 'When a lane ends, drive to the end of the closing lane and merge alternately one by one. Note: zipper merge does not apply on entry ramps.',
          it: 'Quando chiude una corsia, avanza fino alla fine e immettiti 1-a-1. Attenzione: non vale sulle rampe di ingresso in autostrada.',
          de: 'Bei Spurabbau bis ganz nach vorne fahren und 1:1 einfädeln. Wichtig: Gilt nicht für Autobahn-Einfahrten!',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Rechtsvorbeifahren · Lane 3 > 100',
        headline: {
          en: 'Passing on Right & 3rd Lane Rule',
          it: 'Superamento a destra e 3ª corsia',
          de: 'Rechtsvorbeifahren & 3. Spur (> 100)',
        },
        narration: {
          en: 'Passive passing on the right alongside a left-lane queue is allowed, but active right overtaking is illegal. Lane 3 requires > 100 km/h eligibility.',
          it: 'Il superamento passivo a destra accanto a una colonna è legale, ma il sorpasso attivo a destra è vietato. 3ª corsia solo per veicoli > 100 km/h.',
          de: 'Passives Rechtsvorbeifahren an einer Kolonne ist erlaubt, aktives Rechtsüberholen verboten. 3. Spur nur für Fahrzeuge über 100 km/h.',
        },
      },
    ],
  },
  {
    topicId: 'vulnerable',
    src: './videos/vulnerable.mp4',
    poster: './videos/vulnerable.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 26, 33, 38 · VRV Art. 17, 25',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Tram Priority (SVG Art. 38)',
        headline: {
          en: 'Trams Have Priority & Pass on Right',
          it: 'Precedenza al Tram e sorpasso a destra',
          de: 'Tram hat Vortritt & rechts überholen',
        },
        narration: {
          en: 'Swiss trams have priority even from the left. Overtake moving trams on the right, and stop whenever passengers board without a safety island.',
          it: 'Il tram ha precedenza anche da sinistra. Sorpassalo a destra in movimento e fermati se salgono passeggeri senza salvagente.',
          de: 'Trams haben selbst von links Vortritt. Fahrende Trams rechts überholen und an Haltestellen ohne Schutzinsel zwingend anhalten.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Yellow Zebra Crossing',
        headline: {
          en: 'Pedestrian Crossings & Children',
          it: 'Strisce gialle e bambini',
          de: 'Gelbe Zebrastreifen & Kinder',
        },
        narration: {
          en: 'Slow down early for waiting pedestrians, never overtake near a crossing, and always expect unpredictable moves from children.',
          it: 'Rallenta per tempo davanti ai pedoni in attesa, mai sorpassare sulle strisce e massima cautela con i bambini.',
          de: 'Frühzeitig für wartende Fussgänger anhalten, nie vor dem Streifen überholen und bei Kindern immer bremsbereit bleiben.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'City Buses & Bike Right-on-Red',
        headline: {
          en: 'Public Buses & Cyclist Right-on-Red',
          it: 'Autobus urbani e bici col rosso',
          de: 'Linienbusse & Velo-Rechtsabbiegen',
        },
        narration: {
          en: 'Inside towns, let signaling public buses leave stops. Watch for bicycles and mopeds legally turning right on red where plaque 5.18 is mounted.',
          it: 'Negli abitati lascia uscire i bus che segnalano a sinistra, e osserva bici e ciclomotori che possono svoltare a destra col rosso con la targhetta 5.18.',
          de: 'Innerorts blinkende Linienbusse ausfahren lassen und bei Tafel 5.18 auf rechtsabbiegende Velos und Mofas bei Rot achten.',
        },
      },
    ],
  },
  {
    topicId: 'parking',
    src: './videos/parking.mp4',
    poster: './videos/parking.jpg',
    durationSec: 15,
    legalTag: 'SSV Art. 48a, 79a · VRV Art. 18–19',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Blue Zone · 08:00–19:00',
        headline: {
          en: 'Swiss Blue Zone Disc Rules',
          it: 'Regole del disco orario Zona Blu',
          de: 'Blaue Zone: Mo–Sa 08:00–19:00',
        },
        narration: {
          en: 'Blue Zones enforce Mon–Sat from 08:00 to 19:00! Set the blue disc to the next half-hour for 1 full hour. Arrive 11:30–13:29 to stay until 14:30.',
          it: 'La Zona Blu vale lun–sab dalle 08:00 alle 19:00! Imposta la freccia sulla mezz’ora successiva per 1 ora; tra 11:30 e 13:29 vale fino alle 14:30.',
          de: 'Die Blaue Zone gilt Mo–Sa von 08:00 bis 19:00! Pfeil auf den nächsten halben Stundenstrich für 1 Stunde; Ankunft 11:30–13:29 gilt bis 14:30.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '5 m · 3 m · 20/50 m',
        headline: {
          en: 'Critical Stopping & Parking Distances',
          it: 'Distanze minime di fermata e sosta',
          de: 'Wichtige Mindestabstände',
        },
        narration: {
          en: 'No stopping within 5 m before crossings or intersections, or leaving under 3 m beside a solid line. No parking within 20 m or 50 m of railway crossings.',
          it: 'Vietato fermarsi entro 5 m prima di strisce o incroci o con meno di 3 m dalla linea continua; niente parcheggio entro 20 o 50 m dai binari.',
          de: 'Kein Halten 5 m vor Streifen/Kreuzungen oder bei unter 3 m neben Sicherheitslinien; Parkverbot 20 m innerorts / 50 m ausserorts bei Bahnübergängen.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Yellow Curb Lines (SSV 79a)',
        headline: {
          en: 'Yellow Solid, X-Line & Zigzag Stops',
          it: 'Linee gialle continua, X e zig-zag',
          de: 'Gelbe Linien & Zickzack-Haltestelle',
        },
        narration: {
          en: 'Solid yellow means no stopping; yellow X means no parking; on yellow zigzag bus stops only brief passenger stops without impeding buses are allowed.',
          it: 'Gialla continua = divieto fermata; gialla con X = divieto parcheggio; sullo zig-zag solo breve salita/discesa passeggeri senza ostacolare bus.',
          de: 'Durchgezogene gelbe Linie = Halteverbot; gelbe X-Linie = Parkverbot; Zickzack = nur kurzes Ein-/Aussteigen ohne Busbehinderung.',
        },
      },
    ],
  },
  {
    topicId: 'alpine',
    src: './videos/alpine.mp4',
    poster: './videos/alpine.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 45 · VRV Art. 30, 38–39',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Uphill vs. PostAuto (SSV 4.05)',
        headline: {
          en: 'Narrow Alpine Passes & PostAuto',
          it: 'Passi alpini stretti e AutoPostale',
          de: 'Enge Bergstrassen & PostAuto',
        },
        narration: {
          en: 'Between equal cars on steep roads, the downhill car reverses. However, heavy buses and Swiss PostAutos have priority—always obey the driver’s signals!',
          it: 'Tra due auto su strada ripida chi scende arretra, ma i bus pesanti e l’AutoPostale hanno sempre priorità: segui sempre i cenni dell’autista!',
          de: 'Zwischen zwei Autos setzt der Talfahrer zurück. Schwere Busse und PostAutos haben aber Vorrang — Weisungen des Chauffeurs sind verbindlich!',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Tunnel = Low Beam ON!',
        headline: {
          en: 'Swiss Tunnel Lights & Jam Safety',
          it: 'Anabbaglianti e sicurezza in galleria',
          de: 'Abblendlicht & Stau im Tunnel',
        },
        narration: {
          en: 'Switch on low-beam headlights before every tunnel—daytime running lights are not enough! In a jam, keep 5 meters distance and switch off your engine.',
          it: 'Accendi gli anabbaglianti prima di ogni galleria: le luci diurne non bastano! In coda mantieni 5 metri e spegni il motore.',
          de: 'Vor jedem Tunnel zwingend Abblendlicht einschalten — Tagfahrlicht genügt nicht! Im Stau mind. 5 m Abstand halten und Motor abstellen.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Fire = Leave Key · Snow Chains',
        headline: {
          en: 'Tunnel Fire & Mandatory Snow Chains',
          it: 'Incendio in galleria e catene da neve',
          de: 'Tunnelbrand & Schneekettenpflicht',
        },
        narration: {
          en: 'In a tunnel fire, leave the key in the unlocked car and walk to the green exit. When SSV 2.48 is posted, mount snow chains even with winter tires.',
          it: 'In caso d’incendio lascia le chiavi nell’auto aperta ed evacua verso l’uscita verde. Con segnale 2.48 monta le catene anche con gomme invernali.',
          de: 'Bei Tunnelbrand Schlüssel im unverschlossenen Auto lassen und zum grünen Notausgang gehen. Bei SSV 2.48 sind Schneeketten auch mit Winterreifen Pflicht.',
        },
      },
    ],
  },
  {
    topicId: 'safety',
    src: './videos/safety.mp4',
    poster: './videos/safety.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 31, 41 · VRV Art. 2a, 12, 23',
    cues: [
      {
        start: 0,
        end: 5,
        badge: '0.5‰ vs 0.1‰ Probation',
        headline: {
          en: 'Alcohol Limits & No Phone at Red',
          it: 'Limiti alcol e divieto cellulare',
          de: 'Alkoholgrenzen & Handyverbot',
        },
        narration: {
          en: 'Standard limit is 0.5 per mille, but novice drivers during the 3-year probation, learners, and pros face 0.1 per mille. Never hold a phone even at red lights.',
          it: 'Il limite standard è 0,5‰, ma neopatentati (3 anni), allievi e professionisti hanno 0,1‰. Mai tenere il telefono in mano, nemmeno al rosso.',
          de: 'Standardgrenze ist 0.5‰, aber für Neulenker (3 Jahre Probezeit), Fahrschüler und Profis gilt 0.1‰. Auch am Rotlicht gilt Handyverbot.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '2-Second Rule · Stopping Math',
        headline: {
          en: 'Following Distance & Daytime Lights',
          it: 'Distanza di sicurezza e luci diurne',
          de: '2-Sekunden-Regel & Tagfahrlicht',
        },
        narration: {
          en: 'Keep at least 2 seconds behind the car ahead (60 m at 120 km/h). Daytime lights are mandatory year-round for cars, motorcycles, e-bikes, and e-scooters.',
          it: 'Mantieni almeno 2 secondi (60 m a 120 km/h). Le luci diurne sono obbligatorie tutto l’anno per auto, moto, e-bike e monopattini.',
          de: 'Mindestens 2 Sekunden Abstand halten (60 m bei 120 km/h). Tagfahrlicht ist ganzjährig Pflicht für Autos, Motorräder, E-Bikes & E-Trottinetts.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Triangle: 50 m / 100 m',
        headline: {
          en: 'Breakdown & Warning Triangle Rules',
          it: 'Panne e triangolo di soccorso',
          de: 'Panne & Pannendreieck richtig stellen',
        },
        narration: {
          en: 'Keep your warning triangle easily accessible, place it 50 m behind on regular roads or 100 m on motorways, and wait safely behind the guardrail.',
          it: 'Tieni il triangolo facilmente accessibile, posizionalo a 50 m su strade normali o 100 m in autostrada e attendi dietro il guardrail.',
          de: 'Pannendreieck leicht erreichbar mitführen, 50 m (normal) bzw. 100 m (Autobahn) dahinter aufstellen und hinter der Leitplanke warten.',
        },
      },
    ],
  },
  {
    topicId: 'signals',
    src: './videos/signals.mp4',
    poster: './videos/signals.jpg',
    durationSec: 15,
    legalTag: 'SSV Art. 66–78',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Doppellinie · Sperrfläche · Orange',
        headline: {
          en: 'Road Markings & Orange Roadworks',
          it: 'Linee doppie, Sperrfläche e arancione',
          de: 'Markierungen & orange Baustellenlinien',
        },
        narration: {
          en: 'Cross a double line only from the dashed side, never drive on hatched Sperrflächen, and always follow ORANGE temporary lines over white lines.',
          it: 'Supera la linea doppia solo dal lato tratteggiato, mai sulla Sperrfläche e segui sempre le linee ARANCIONI di cantiere rispetto a quelle bianche.',
          de: 'Doppellinien nur von der gestrichelten Seite überfahren, Sperrflächen meiden und in Baustellen gelten ORANGE Linien vor weissen.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Red+Amber · Solid Green vs Arrow',
        headline: {
          en: 'Traffic Lights & Overhead Autobahn X',
          it: 'Semafori, frecce e portali autostradali',
          de: 'Ampelphasen & Autobahn-Spursignale',
        },
        narration: {
          en: 'Red plus Amber means prepare, stay behind the line. Solid green left turns yield to oncoming traffic; on motorways never enter a lane under a Red X.',
          it: 'Rosso+Giallo significa prepararsi senza partire. Col verde tondo a sinistra cedi a chi viene di fronte; in autostrada mai sotto una X rossa.',
          de: 'Rot+Gelb heisst bereitmachen, noch halten. Bei rundem Grün links hat Gegenverkehr Vortritt; auf Autobahnen nie unter einem roten X fahren.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Police Hand Signals',
        headline: {
          en: 'Police Override Lights & Signs',
          it: 'I cenni della polizia prevalgono sempre',
          de: 'Polizeizeichen gehen allem vor',
        },
        narration: {
          en: 'A raised arm stops all traffic. Horizontal arms stop drivers facing chest or back, while traffic moving parallel to the arms proceeds safely.',
          it: 'Un braccio alzato ferma tutti. Braccia orizzontali fermano chi vede petto o schiena e danno via libera al traffico parallelo.',
          de: 'Hochgehobener Arm stoppt alle. Waagrechte Arme stoppen Brust-/Rückenseite, während Verkehr parallel zu den Armen freie Fahrt hat.',
        },
      },
    ],
  },
  {
    topicId: 'special',
    src: './videos/special.mp4',
    poster: './videos/special.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 29, 51 · VRV Art. 3a, 30, 72',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'Rear Fog < 50 m · High Beam 200 m',
        headline: {
          en: 'Fog Lights & High Beam Rules',
          it: 'Retronebbia (< 50 m) e abbaglianti',
          de: 'Nebelschlusslicht (< 50 m) & Fernlicht',
        },
        narration: {
          en: 'Use the rear fog light only when visibility is severely reduced—rule of thumb below 50 meters—and dim high beams around 200 meters before oncoming cars.',
          it: 'Usa il retronebbia solo con visibilità fortemente ridotta (sotto i 50 metri) e togli gli abbaglianti circa 200 metri prima dei veicoli incrociati.',
          de: 'Nebelschlusslicht nur bei stark eingeschränkter Sicht (Faustregel unter 50 m) einschalten und Fernlicht ca. 200 m vor Gegenverkehr abblenden.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '117 · 144 · 118 · Parked Car Rule',
        headline: {
          en: 'Accidents & Reporting Parked-Car Hits',
          it: 'Incidenti e danno a auto parcheggiata',
          de: 'Unfallpflichten & Parkschaden melden',
        },
        narration: {
          en: 'Secure, help, call 117 Police, 144 Ambulance, or 118 Fire. If you scratch a parked car and cannot find the owner, leaving a note is illegal—call 117!',
          it: 'Metti in sicurezza, soccorri e chiama 117, 144 o 118. Se graffi un’auto parcheggiata senza trovare il proprietario, un biglietto non basta: chiama il 117!',
          de: 'Sichern, helfen, 117 / 144 / 118 rufen. Bei einem Parkschaden ohne erreichbaren Besitzer reicht ein Zettel nicht — sofort Polizei 117 informieren!',
        },
      },
      {
        start: 10,
        end: 15,
        badge: '12 yrs / 150 cm · Winter · E-Bikes',
        headline: {
          en: 'Child Seats, Snow Clearing & E-Bikes',
          it: 'Seggiolini, neve, traino ed e-bike',
          de: 'Kindersitz, Schnee, Abschleppen & E-Bikes',
        },
        narration: {
          en: 'Child seats apply until age 12 or 150 cm; clear all snow off windows and roof; towing max is 40 km/h; and all e-bikes need daytime lights since 2022.',
          it: 'Seggiolino fino a 12 anni o 150 cm, libera tutta la neve dai vetri e tetto, traino max 40 km/h e luci diurne obbligatorie per tutte le e-bike dal 2022.',
          de: 'Kindersitz bis 12 Jahre oder 150 cm, ganzen Schnee entfernen, Abschleppen max. 40 km/h und Tagfahrlicht für alle E-Bikes seit 2022.',
        },
      },
    ],
  },
  {
    topicId: 'vehicle',
    src: './videos/vehicle.mp4',
    poster: './videos/vehicle.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 29 · VTS Art. 58 · ASTRA 2026',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'RED Stop · AMBER Check · BLUE High Beam',
        headline: {
          en: 'Dashboard Warning Light Colors',
          it: 'Colori delle spie del cruscotto',
          de: 'Farbcode der Kontrollleuchten',
        },
        narration: {
          en: 'Red warning lights like oil pressure or brakes mean stop safely immediately. Amber means inspect soon. Blue always means your high beams are switched on!',
          it: 'Le spie rosse come olio o freni impongono di fermarsi subito. Il giallo richiede un controllo presto. Il blu indica sempre gli abbaglianti accesi!',
          de: 'Rote Lampen wie Öldruck oder Bremse bedeuten sofort sicher anhalten. Gelb heisst rasch prüfen. Blau zeigt immer das eingeschaltete Fernlicht an!',
        },
      },
      {
        start: 5,
        end: 10,
        badge: 'Docs · 1.6 mm Tread · MFK 5-3-2 yrs',
        headline: {
          en: 'Documents, Tire Tread & MFK',
          it: 'Documenti, pneumatici e collaudo MFK',
          de: 'Ausweise, Reifenprofil & MFK-Intervalle',
        },
        narration: {
          en: 'Always carry your original driving license and vehicle registration. Minimum legal tire tread is 1.6 millimeters, with 4 millimeters recommended in winter.',
          it: 'Porta sempre in originale licenza di condurre e licenza di circolazione. Il battistrada minimo legale è 1,6 millimetri, consigliati almeno 4 in inverno.',
          de: 'Führer- und Fahrzeugausweis immer im Original mitführen. Das gesetzliche Mindestprofil beträgt 1.6 Millimeter, im Winter sind 4 Millimeter empfohlen.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'Cat. B ≤ 3.5 t · E-Vans ≤ 4.25 t',
        headline: {
          en: 'Cat. B Weights, Trailers & 2026 E-Vans',
          it: 'Pesi Cat. B, rimorchi e furgoni 4,25 t',
          de: 'Kat.-B-Gewichte, Anhänger & 4.25 t E-Vans',
        },
        narration: {
          en: 'Category B covers vehicles up to 3.5 tonnes plus a 750 kilogram trailer, or heavier if combined stays under 3.5 tonnes—plus zero-emission vans up to 4.25 tonnes in Switzerland.',
          it: 'La categoria B copre veicoli fino a 3,5 tonnellate più rimorchio fino a 750 kg, o oltre se il totale resta entro 3,5 t, più furgoni elettrici fino a 4,25 t in Svizzera.',
          de: 'Kategorie B gilt bis 3.5 Tonnen plus Anhänger bis 750 kg oder schwerer bei Gesamtzug bis 3.5 Tonnen — sowie emissionsfreie Lieferwagen bis 4.25 Tonnen im Binnenverkehr.',
        },
      },
    ],
  },
  {
    topicId: 'eco',
    src: './videos/eco.mp4',
    poster: './videos/eco.jpg',
    durationSec: 15,
    legalTag: 'VRV Art. 33 · VAF (SR 741.59, 2025)',
    cues: [
      {
        start: 0,
        end: 5,
        badge: '2000–2500 rpm · Coast in Gear',
        headline: {
          en: 'Swiss Eco-Drive Fuel-Saving Habits',
          it: 'Principi Eco-Drive svizzeri',
          de: 'Schweizer Eco-Drive-Grundsätze',
        },
        narration: {
          en: 'Shift up early around 2,000 to 2,500 rpm, coast in gear using fuel cut-off, remove unused roof boxes, and switch off your engine at closed rail barriers.',
          it: 'Cambia marcia presto attorno ai 2’000–2’500 giri, sfrutta il rilascio a marcia inserita, togli i portapacchi vuoti e spegni il motore ai passaggi a livello.',
          de: 'Schalte früh bei 2’000 bis 2’500 Touren hoch, rolle im Gang aus, entferne unbenutzte Dachboxen und stelle den Motor an geschlossenen Barrieren ab.',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '2025 Noise Crackdown · CHF 10’000',
        headline: {
          en: 'Avoidable Noise & 2025 Exhaust Rules',
          it: 'Rumori evitabili e stretta 2025',
          de: 'Vermeidbarer Lärm & Verschärfung 2025',
        },
        narration: {
          en: 'Warming up a parked engine or revving needlessly violates VRV Article 33. Since 2025, deliberate exhaust backfiring or manipulation carries fines up to 10,000 francs.',
          it: 'Scaldare il motore da fermi viola l’ONC articolo 33. Dal 2025 scoppiettii intenzionali e scarichi manipolati comportano multe fino a 10’000 franchi.',
          de: 'Warmlaufenlassen im Stand verstösst gegen VRV Artikel 33. Seit 2025 drohen bei absichtlichem Auspuffknallen oder Manipulation Bussen bis 10’000 Franken.',
        },
      },
      {
        start: 10,
        end: 15,
        badge: 'VAF 2025 · Level 3 vs. Level 2',
        headline: {
          en: 'Automated Driving: Level 3 vs. Level 2',
          it: 'Guida automatizzata: Livello 3 vs. 2',
          de: 'Automatisiertes Fahren: Stufe 3 vs. 2',
        },
        narration: {
          en: 'Since March 2025, approved Level 3 Motorway Pilots allow taking hands off the wheel while staying ready to resume control—but standard Level 2 lane assist requires 100 percent supervision!',
          it: 'Dal marzo 2025 i piloti autostradali Livello 3 omologati permettono di lasciare il volante restando pronti a intervenire, ma il Livello 2 richiede attenzione al 100%!',
          de: 'Seit März 2025 erlaubt ein zugelassener Stufe-3-Autobahnpilot das Loslassen bei Übernahmebereitschaft — normale Stufe-2-Assistenten erfordern aber volle Dauerüberwachung!',
        },
      },
    ],
  },
  {
    topicId: 'maneuvers',
    src: './videos/maneuvers.mp4',
    poster: './videos/maneuvers.jpg',
    durationSec: 15,
    legalTag: 'SVG Art. 15a & 35 · asa 2027 (55 Q)',
    cues: [
      {
        start: 0,
        end: 5,
        badge: 'SVG Art. 35 · Overtaking Bans',
        headline: {
          en: 'Strict Swiss Overtaking Prohibitions',
          it: 'Divieti rigorosi di sorpasso',
          de: 'Strikte Schweizer Überholverbote',
        },
        narration: {
          en: 'Never overtake before blind crests or curves, right before pedestrian or rail crossings, or across a solid Sicherheitslinie—and never accelerate when someone overtakes you!',
          it: 'Non sorpassare mai prima di dossi o curve cieche, strisce pedonali, passaggi a livello o linee continue — e non accelerare mai quando vieni sorpassato!',
          de: 'Überhole nie vor blinden Kuppen oder Kurven, vor Fussgängerstreifen, Bahnübergängen oder Sicherheitslinien — und beschleunige nie, wenn du überholt wirst!',
        },
      },
      {
        start: 5,
        end: 10,
        badge: '2× Speed = 4× Force · Aquaplaning',
        headline: {
          en: 'Curve Physics & Aquaplaning Reaction',
          it: 'Fisica in curva e reazione aquaplaning',
          de: 'Fliehkraft, Bremsweg & Aquaplaning',
        },
        narration: {
          en: 'Doubling your speed quadruples both curve centrifugal force and braking distance. If your car aquaplanes, lift off the gas, declutch, and hold the wheel straight without slamming the brakes.',
          it: 'Raddoppiare la velocità quadruplica sia forza centrifuga sia spazio di frenata. In aquaplaning togli il gas, premi la frizione e tieni dritto senza frenate brusche.',
          de: 'Doppeltes Tempo vervierfacht Fliehkraft und Bremsweg. Bei Aquaplaning sofort vom Gas, auskuppeln und Lenkrad ruhig gerade halten — nicht stark bremsen!',
        },
      },
      {
        start: 10,
        end: 15,
        badge: '3-Yr Probation · WAB ≤ 12 mo · 55 Q',
        headline: {
          en: '2-Phase WAB Probation & 2027 asa Exam',
          it: 'Patente in prova WAB ed esame asa 2027',
          de: 'Probezeit, WAB-Kurs & asa-Prüfung 2027',
        },
        narration: {
          en: 'New drivers have a 3-year probation with 0.1 per mille alcohol limit and mandatory 1-day WAB within 12 months. A second withdrawal offense annuls the license permanently!',
          it: 'I neopatentati hanno 3 anni di prova, limite 0,1 per mille e corso WAB entro 12 mesi. Una seconda infrazione con ritiro annulla definitivamente la patente!',
          de: 'Neulenkende haben 3 Jahre Probezeit mit 0.1 Promille und WAB-Pflicht innert 12 Monaten. Ein zweiter Ausweisentzug annulliert den Führerausweis definitiv!',
        },
      },
    ],
  },
];

export const LESSON_VIDEO_MAP = Object.fromEntries(
  LESSON_VIDEOS.map((v) => [v.topicId, v])
) as Record<TopicId, LessonVideo>;
