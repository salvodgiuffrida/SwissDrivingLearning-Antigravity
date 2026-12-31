import type { RoadSign } from '../types';
import { EXTRA_ROAD_SIGNS } from './signsExtra';
import { COMPLETE_ROAD_SIGNS } from './signsComplete';

const CORE_ROAD_SIGNS: RoadSign[] = [
  // === WARNING SIGNS (1.xx) ===
  {
    id: 'warning-intersection',
    ssvCode: 'SSV 3.06',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'Intersection with Right-Before-Left',
      it: 'Incrocio con precedenza da destra',
      de: 'Verzweigung mit Rechtsvortritt',
    },
    summary: {
      en: 'Warns of an intersection where traffic from the right has priority.',
      it: 'Segnala un incrocio in cui i veicoli provenienti da destra hanno la precedenza.',
      de: 'Warnt vor einer Verzweigung, bei der Fahrzeuge von rechts Vortritt haben.',
    },
    rule: {
      en: 'Slow down and check to your right carefully. Any vehicle approaching from the right has right of way unless signals or markings indicate otherwise.',
      it: 'Rallenta e controlla con attenzione a destra. I veicoli che arrivano da destra hanno precedenza salvo diversa segnalazione.',
      de: 'Geschwindigkeit mässigen und genau nach rechts schauen. Fahrzeuge von rechts haben Vortritt.',
    },
    tip: {
      en: 'Common in Swiss residential areas and Tempo-30 zones where priority is not separately marked.',
      it: 'Molto comune nelle zone residenziali svizzere e nelle zone 30 dove la precedenza non è indicata.',
      de: 'Häufig in Wohngebieten und Tempo-30-Zonen, wo der Vortritt nicht anders geregelt ist.',
    },
  },
  {
    id: 'warning-pedestrian',
    ssvCode: 'SSV 1.22',
    category: 'warning',
    topic: 'vulnerable',
    name: {
      en: 'Pedestrian Crossing Ahead',
      it: 'Passaggio pedonale',
      de: 'Fussgängerstreifen (Vorankündigung)',
    },
    summary: {
      en: 'Advance warning of a yellow-striped Swiss pedestrian crossing.',
      it: 'Presegnala un passaggio pedonale (strisce gialle in Svizzera).',
      de: 'Kündigt einen bevorstehenden Fussgängerstreifen an.',
    },
    rule: {
      en: 'Prepare to stop early. Pedestrians already on the crossing or visibly intending to cross have absolute priority.',
      it: 'Preparati a fermarti per tempo. I pedoni sulle strisce o chiaramente intenzionati ad attraversare hanno precedenza.',
      de: 'Frühzeitig bremsbereit sein. Fussgänger auf dem Streifen oder mit erkennbarer Überquerungsabsicht haben Vortritt.',
    },
    tip: {
      en: 'Never overtake another vehicle shortly before or on a pedestrian crossing!',
      it: 'Non sorpassare mai un altro veicolo poco prima o sopra le strisce pedonali!',
      de: 'Unmittelbar vor und auf einem Fussgängerstreifen gilt striktes Überholverbot!',
    },
  },
  {
    id: 'warning-children',
    ssvCode: 'SSV 1.23',
    category: 'warning',
    topic: 'vulnerable',
    name: {
      en: 'Children',
      it: 'Bambini',
      de: 'Kinder',
    },
    summary: {
      en: 'Warns of schools, playgrounds, or areas where children may unexpectedly step onto the road.',
      it: 'Avverte della presenza di scuole, parchi giochi o bambini che possono attraversare all’improvviso.',
      de: 'Warnt vor Schulen, Spielplätzen oder Orten, wo Kinder unerwartet die Fahrbahn betreten können.',
    },
    rule: {
      en: 'Under SVG Art. 26 (Trust Principle exception), you must NOT assume children will behave safely — reduce speed and stay ready to brake immediately.',
      it: 'Eccezione al principio dell’affidamento (LCStr art. 26): non contare sul comportamento prudente dei bambini; rallenta e sii pronto a frenare.',
      de: 'Kein Vertrauensgrundsatz bei Kindern (SVG Art. 26): Tempo deutlich reduzieren und jederzeit bremsbereit bleiben.',
    },
    tip: {
      en: 'Watch between parked cars and near bus stops — children are small and easily hidden.',
      it: 'Controlla tra le auto parcheggiate e vicino alle fermate bus: i bambini sono meno visibili.',
      de: 'Achte besonders auf Lücken zwischen parkierten Autos und bei Haltestellen.',
    },
  },
  {
    id: 'warning-cyclists',
    ssvCode: 'SSV 1.32',
    category: 'warning',
    topic: 'vulnerable',
    name: {
      en: 'Cyclists',
      it: 'Ciclisti',
      de: 'Radfahrer',
    },
    summary: {
      en: 'Warns of cyclists frequently entering or crossing the roadway.',
      it: 'Segnala ciclisti che si immettono o attraversano frequentemente la carreggiata.',
      de: 'Warnt vor häufig einbiegenden oder querenden Radfahrern.',
    },
    rule: {
      en: 'Keep generous lateral distance (at least 1.5 m) when overtaking cyclists and check your blind spot before turning right.',
      it: 'Mantieni un ampio margine laterale (almeno 1,5 m) nel sorpasso e controlla l’angolo morto prima di svoltare a destra.',
      de: 'Beim Überholen genügend Seitenabstand halten (mind. 1.5 m) und vor dem Rechtsabbiegen den toten Winkel prüfen.',
    },
    tip: {
      en: 'Remember fast S-Pedelecs (yellow license plate) can reach up to 45 km/h!',
      it: 'Ricorda che le e-bike veloci (targa gialla) raggiungono fino a 45 km/h!',
      de: 'Schnelle E-Bikes (gelbes Kontrollschild) fahren bis zu 45 km/h!',
    },
  },
  {
    id: 'warning-curve-right',
    ssvCode: 'SSV 1.01',
    category: 'warning',
    topic: 'alpine',
    name: {
      en: 'Dangerous Right Bend',
      it: 'Curva pericolosa a destra',
      de: 'Rechtskurve',
    },
    summary: {
      en: 'Warns of a sharp or poorly visible bend to the right.',
      it: 'Presegnala una curva stretta o con scarsa visibilità verso destra.',
      de: 'Warnt vor einer engen oder unübersichtlichen Rechtskurve.',
    },
    rule: {
      en: 'Brake BEFORE entering the curve, stay well to the right of your lane, and never overtake on blind curves.',
      it: 'Frena PRIMA di entrare in curva, tieni la destra e non sorpassare in curve cieche.',
      de: 'VOR der Kurve abbremsen, konsequent rechts fahren und in unübersichtlichen Kurven nie überholen.',
    },
    tip: {
      en: 'On Swiss pass roads, always be able to stop within half the visible distance on narrow roads.',
      it: 'Sulle strade strette di passo devi poterti fermare nella metà della distanza visibile.',
      de: 'Auf engen Bergstrassen musst du auf halbe Sichtweite anhalten können.',
    },
  },
  {
    id: 'warning-slippery',
    ssvCode: 'SSV 1.05',
    category: 'warning',
    topic: 'safety',
    name: {
      en: 'Slippery Road',
      it: 'Strada sdrucciolevole',
      de: 'Schleudergefahr',
    },
    summary: {
      en: 'Road surface may be unusually slippery when wet, leafy, or icy.',
      it: 'Fondo stradale particolarmente scivoloso in caso di pioggia, foglie o ghiaccio.',
      de: 'Fahrbahn kann bei Nässe, Laub oder Eis besonders rutschig sein.',
    },
    rule: {
      en: 'Increase following distance significantly, avoid abrupt steering or braking, and adapt speed to grip conditions.',
      it: 'Aumenta notevolmente la distanza di sicurezza ed evita frenate o sterzate brusche.',
      de: 'Sicherheitsabstand stark vergrössern, ruckartiges Lenken und Bremsen vermeiden.',
    },
    tip: {
      en: 'Bridges and shaded alpine valleys freeze first — even when air temperature is +2°C.',
      it: 'Ponti e valli alpine in ombra ghiacciano per primi anche a +2 °C.',
      de: 'Brücken und schattige Talabschnitte vereisen oft schon bei +2 °C.',
    },
  },
  {
    id: 'warning-steep-descent',
    ssvCode: 'SSV 1.10',
    category: 'warning',
    topic: 'alpine',
    name: {
      en: 'Steep Descent (10%)',
      it: 'Discesa ripida (10%)',
      de: 'Gefährliches Gefälle (10%)',
    },
    summary: {
      en: 'Indicates a steep downhill grade (here 10% = 10 m drop per 100 m).',
      it: 'Indica una discesa ripida (qui 10% = 10 m di dislivello ogni 100 m).',
      de: 'Zeigt ein starkes Gefälle an (hier 10% = 10 m Höhenunterschied auf 100 m).',
    },
    rule: {
      en: 'Shift into a lower gear early to use engine braking and prevent brake overheating (fading).',
      it: 'Scala in una marcia bassa per sfruttare il freno motore ed evitare il surriscaldamento dei freni.',
      de: 'Rechtzeitig in einen tieferen Gang schalten, um die Motorbremse zu nutzen und Bremsüberhitzung zu verhindern.',
    },
    tip: {
      en: 'In an EV or automatic, select B-mode / manual lower gear on long Swiss alpine descents.',
      it: 'Con cambio automatico o auto elettrica, usa la modalità B o le marce manuali sulle discese alpine.',
      de: 'Bei Automatik oder E-Auto auf Passabfahrten die Rekuperationsstufe (B) bzw. manuelle Gänge nutzen.',
    },
  },
  {
    id: 'warning-tram',
    ssvCode: 'SSV 1.18',
    category: 'warning',
    topic: 'vulnerable',
    name: {
      en: 'Tramway',
      it: 'Tram',
      de: 'Strassenbahn (Tram)',
    },
    summary: {
      en: 'Warns of crossing or merging tram tracks.',
      it: 'Segnala l’attraversamento o la presenza di binari del tram.',
      de: 'Warnt vor kreuzenden oder einmündenden Tramgleisen.',
    },
    rule: {
      en: 'Trams generally have priority over all road vehicles due to long braking distances and fixed rails.',
      it: 'Il tram ha generalmente precedenza su tutti i veicoli per via dei binari e dello spazio di frenata lungo.',
      de: 'Das Tram hat grundsätzlich Vortritt vor allen anderen Fahrzeugen (Schienenbindung & langer Bremsweg).',
    },
    tip: {
      en: 'In Zurich, Basel, Bern, and Geneva, trams also have priority over cars turning across tracks.',
      it: 'A Zurigo, Basilea, Berna e Ginevra il tram ha precedenza anche quando svolti attraversando i binari.',
      de: 'Auch beim Abbiegen über Gleise hat das Tram Vortritt — immer doppelt nach hinten schauen!',
    },
  },
  {
    id: 'warning-animals',
    ssvCode: 'SSV 1.24',
    category: 'warning',
    topic: 'safety',
    name: {
      en: 'Wild Animals Crossing',
      it: 'Attraversamento animali selvatici',
      de: 'Wildwechsel',
    },
    summary: {
      en: 'Warns of deer and wildlife crossing, especially at dusk and dawn.',
      it: 'Segnala il possibile attraversamento di fauna selvatica, soprattutto all’alba e al tramonto.',
      de: 'Warnt vor kreuzendem Wild, besonders in der Dämmerung und nachts.',
    },
    rule: {
      en: 'Reduce speed and scan the roadsides. If an animal stands in the headlights: dim high beams, brake firmly, and honk.',
      it: 'Riduci la velocità e osserva i bordi. Se un animale è abbagliato: togli gli abbaglianti, frena e suona il clacson.',
      de: 'Tempo reduzieren, Strassenränder beobachten. Bei Wild im Lichtkegel: abblenden, bremsen und hupen.',
    },
    tip: {
      en: 'Never swerve violently into oncoming traffic or trees; if a collision happens, you MUST notify the police.',
      it: 'Non sterzare bruscamente contromano; in caso di collisione con fauna selvatica è obbligatorio avvisare la polizia.',
      de: 'Nie unkontrolliert in den Gegenverkehr ausweichen; ein Wildunfall ist in der Schweiz meldepflichtig (Polizei).',
    },
  },
  {
    id: 'warning-two-way',
    ssvCode: 'SSV 1.26',
    category: 'warning',
    topic: 'motorways',
    name: {
      en: 'Two-Way Traffic Ahead',
      it: 'Doppio senso di circolazione',
      de: 'Gegenverkehr',
    },
    summary: {
      en: 'Indicates a one-way road or divided carriageway is changing to two-way traffic.',
      it: 'Indica il passaggio da senso unico o carreggiata separata al doppio senso di marcia.',
      de: 'Zeigt an, dass eine Einbahnstrasse oder getrennte Fahrbahn in Gegenverkehr übergeht.',
    },
    rule: {
      en: 'Keep strictly to the right lane and expect oncoming vehicles — frequent in Autostrasse transitions and tunnel roadworks.',
      it: 'Tieni rigorosamente la destra e attenditi veicoli in senso opposto — frequente in semiautostrade e cantieri.',
      de: 'Strikt rechts fahren und mit Gegenverkehr rechnen — häufig bei Autostrassen und Tunnelbaustellen.',
    },
    tip: {
      en: 'Watch out when exiting a one-way street or motorway construction crossover.',
      it: 'Presta particolare attenzione all’uscita di cantieri autostradali o gallerie a canna unica.',
      de: 'Besonders nach Baustellen-Überleitungen oder bei einspurigen Tunnelabschnitten darauf achten.',
    },
  },

  // === PROHIBITION SIGNS (2.xx) ===
  {
    id: 'prohib-no-entry',
    ssvCode: 'SSV 2.02',
    category: 'prohibition',
    topic: 'priority',
    name: {
      en: 'No Entry',
      it: 'Divieto d’accesso',
      de: 'Einfahrt verboten',
    },
    summary: {
      en: 'Entry is forbidden for all vehicles from this side (typically the end of a one-way street).',
      it: 'Accesso vietato a tutti i veicoli da questo lato (tipico di una strada a senso unico).',
      de: 'Einfahrt für alle Fahrzeuge aus dieser Richtung verboten (meist Einbahnstrasse).',
    },
    rule: {
      en: 'Do not enter. Oncoming vehicles may legally approach from the opposite direction. Check any white supplementary plate (e.g. cyclists excepted).',
      it: 'Non entrare. Possono arrivare veicoli in senso contrario. Controlla eventuali pannelli integrativi (es. ciclisti esclusi).',
      de: 'Nicht einfahren — Gegenverkehr ist erlaubt. Zusatztafeln (z.B. «Radfahrer gestattet») beachten.',
    },
    tip: {
      en: 'Unlike SSV 2.01 (white circle), this blocks entry only from your side.',
      it: 'A differenza del segnale 2.01 (cerchio bianco), vieta l’ingresso solo dal tuo lato.',
      de: 'Im Gegensatz zu SSV 2.01 (weisse Scheibe) gilt das Verbot nur aus deiner Fahrtrichtung.',
    },
  },
  {
    id: 'prohib-all-vehicles',
    ssvCode: 'SSV 2.01',
    category: 'prohibition',
    topic: 'parking',
    name: {
      en: 'General Driving Prohibition (Both Directions)',
      it: 'Divieto generale di circolazione nelle due direzioni',
      de: 'Allgemeines Fahrverbot in beiden Richtungen',
    },
    summary: {
      en: 'No vehicles of any kind may drive here in either direction.',
      it: 'Divieto di transito per tutti i veicoli in entrambe le direzioni.',
      de: 'Fahrverbot für Fahrzeuge aller Art in beiden Richtungen.',
    },
    rule: {
      en: 'Applies to cars, motorcycles, and bicycles alike (unless a supplementary plate such as «Zubringerdienst gestattet» / Residents allowed is mounted below).',
      it: 'Vale per auto, moto e biciclette (salvo pannello integrativo come «Servizio a domicilio permesso»).',
      de: 'Gilt für Autos, Motorräder und Velos (ausser eine Zusatztafel wie «Zubringerdienst gestattet» erlaubt Ausnahmen).',
    },
    tip: {
      en: 'Swiss «Zubringerdienst» means you must have a concrete destination (resident, delivery, guest) inside the street — no cutting through!',
      it: '«Servizio a domicilio» (Zubringerdienst) permette l’accesso solo per raggiungere una destinazione nella via, non per tagliare.',
      de: '«Zubringerdienst» erlaubt nur das Hineinfahren zu einem Ziel in dieser Strasse — Durchfahren ist verboten!',
    },
  },
  {
    id: 'prohib-motor-vehicles',
    ssvCode: 'SSV 2.03',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'No Motor Vehicles (Cars & Multi-Track)',
      it: 'Divieto di circolazione per autoveicoli',
      de: 'Verbot für Motorwagen',
    },
    summary: {
      en: 'Prohibits cars, vans, trucks, and other multi-track motor vehicles.',
      it: 'Vieta il transito ad automobili, furgoni, camion e altri autoveicoli.',
      de: 'Verbietet die Durchfahrt für Personenwagen, Lieferwagen, Lastwagen usw.',
    },
    rule: {
      en: 'Motorcycles (single-track) and bicycles ARE still permitted under SSV 2.03 (unlike SSV 2.13 which shows both car and motorcycle).',
      it: 'Moto (a una traccia) e biciclette POSSONO transitare con questo segnale (a differenza del segnale con auto + moto).',
      de: 'Motorräder und Velos dürfen hier weiterfahren (im Gegensatz zum Verbot für Motorwagen UND Motorräder).',
    },
    tip: {
      en: 'Classic Swiss theory exam trap: a car silhouette alone does NOT ban motorcycles!',
      it: 'Classica domanda trappola d’esame svizzero: l’icona dell’auto da sola NON vieta le moto!',
      de: 'Beliebte Prüfungsfrage: Das Autosymbol allein verbietet Motorräder NICHT!',
    },
  },
  {
    id: 'prohib-no-overtaking',
    ssvCode: 'SSV 2.44',
    category: 'prohibition',
    topic: 'motorways',
    name: {
      en: 'No Overtaking',
      it: 'Divieto di sorpasso',
      de: 'Überholen verboten',
    },
    summary: {
      en: 'Prohibits motor vehicles from overtaking multi-track motor vehicles and trams.',
      it: 'Vieta ai veicoli a motore di sorpassare autoveicoli a più tracce e tram in movimento.',
      de: 'Verbietet Motorfahrzeugen das Überholen von mehrspurigen Motorfahrzeugen und Trams.',
    },
    rule: {
      en: 'You may still overtake single-track vehicles (bicycles, mopeds, solo motorcycles) if safe and without crossing a solid line.',
      it: 'È ancora consentito sorpassare veicoli a una traccia (bici, ciclomotori, moto senza sidecar) se sicuro e senza superare linea continua.',
      de: 'Einspurige Fahrzeuge (Velos, Mofas, Solo-Motorräder) dürfen bei genügender Sicht und ohne Sicherheitslinie überholt werden.',
    },
    tip: {
      en: 'Also remember: no overtaking applies automatically without a sign before pedestrian crossings and railway crossings.',
      it: 'Ricorda che il divieto vale anche senza segnale prima dei passaggi pedonali e a livello.',
      de: 'Ohne Signal gilt Überholverbot u.a. auch vor Fussgängerstreifen und Bahnübergängen.',
    },
  },
  {
    id: 'prohib-speed-50',
    ssvCode: 'SSV 2.30',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'Maximum Speed 50 km/h',
      it: 'Velocità massima 50 km/h',
      de: 'Höchstgeschwindigkeit 50 km/h',
    },
    summary: {
      en: 'Sets the general built-up area maximum speed limit to 50 km/h.',
      it: 'Stabilisce il limite massimo di velocità a 50 km/h (generale negli abitati).',
      de: 'Legt die allgemeine Höchstgeschwindigkeit innerorts auf 50 km/h fest.',
    },
    rule: {
      en: 'Valid from the sign until an end-of-limit sign, a different speed sign, or the next intersection (except when part of a «50 Generell» built-up area limit).',
      it: 'Vale dal segnale fino alla revoca, a un nuovo limite o al prossimo incrocio (con «50 Generale» vale invece in tutto l’abitato).',
      de: 'Gilt ab dem Signal bis zur Aufhebung, einem neuen Limit oder der nächsten Verzweigung («50 Generell» gilt im gesamten Ortsgebiet).',
    },
    tip: {
      en: 'In Switzerland, exceeding 50 km/h innerorts by +21 km/h (after tolerance) already triggers a mandatory license withdrawal of at least 1 month (+25 km/h = min. 3 months)!',
      it: 'In Svizzera superare i 50 km/h nell’abitato già di +21 km/h (al netto della tolleranza) comporta il ritiro obbligatorio della patente per almeno 1 mese (+25 km/h = almeno 3 mesi)!',
      de: 'Innerorts führt eine Überschreitung bereits ab +21 km/h (nach Toleranzabzug) zwingend zu mind. 1 Monat Ausweisentzug (ab +25 km/h mind. 3 Monate)!',
    },
  },
  {
    id: 'prohib-speed-30-zone',
    ssvCode: 'SSV 2.59.1',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'Tempo-30 Zone',
      it: 'Zona 30',
      de: 'Tempo-30-Zone',
    },
    summary: {
      en: 'Maximum 30 km/h across the entire residential zone until the grey exit sign.',
      it: 'Massimo 30 km/h in tutta la zona residenziale fino al segnale grigio di fine zona.',
      de: 'Höchstgeschwindigkeit 30 km/h in der gesamten Zone bis zum grauen Endesignal.',
    },
    rule: {
      en: 'Right-before-left applies at intersections unless marked otherwise. Pedestrian crossings are usually NOT painted inside Tempo-30 zones, so pedestrians cross anywhere (without priority over cars).',
      it: 'Agli incroci vale la precedenza da destra salvo diversa segnalazione. Di norma non ci sono strisce pedonali: i pedoni possono attraversare ovunque, ma senza precedenza.',
      de: 'In der Tempo-30-Zone gilt grundsätzlich Rechtsvortritt. Fussgängerstreifen fehlen meist — Fussgänger dürfen überall queren, haben aber keinen Vortritt.',
    },
    tip: {
      en: 'Contrast this with the 20 km/h Encounter Zone (Begegnungszone), where pedestrians DO have priority everywhere!',
      it: 'Attenzione alla differenza con la Zona d’incontro (20 km/h), dove i pedoni HANNO precedenza ovunque!',
      de: 'Wichtiger Unterschied zur Begegnungszone (20 km/h): Dort haben Fussgänger überall Vortritt!',
    },
  },
  {
    id: 'prohib-no-stopping',
    ssvCode: 'SSV 2.49',
    category: 'prohibition',
    topic: 'parking',
    name: {
      en: 'No Stopping (Halteverbot)',
      it: 'Divieto di fermata',
      de: 'Halteverbot',
    },
    summary: {
      en: 'Voluntary stopping and parking are completely forbidden on this side of the road.',
      it: 'Fermata volontaria e parcheggio sono completamente vietati su questo lato della strada.',
      de: 'Freiwilliges Anhalten und Parkieren auf dieser Strassenseite verboten.',
    },
    rule: {
      en: 'You may not even stop briefly to drop off a passenger or load luggage. Only involuntary stops (traffic jam, red light, emergency) are allowed.',
      it: 'Non è permesso fermarsi nemmeno un istante per far scendere un passeggero o caricare bagagli. Valido solo l’arresto forzato (traffico, semaforo).',
      de: 'Nicht einmal kurzes Ein- oder Aussteigenlassen ist erlaubt — nur verkehrsbedingtes Anhalten (Stau, Rotlicht).',
    },
    tip: {
      en: 'Memory aid: Two crossed lines (X) = NO stopping AND NO parking. One line (/) = NO parking only.',
      it: 'Trucco: due barre incrociate (X) = né fermata né parcheggio. Una barra (/) = solo divieto di parcheggio.',
      de: 'Eselsbrücke: Kreuz (X) = weder Halten noch Parkieren. Ein Strich (/) = nur Parkverbot.',
    },
  },
  {
    id: 'prohib-no-parking',
    ssvCode: 'SSV 2.50',
    category: 'prohibition',
    topic: 'parking',
    name: {
      en: 'No Parking (Parkverbot)',
      it: 'Divieto di parcheggio',
      de: 'Parkverbot',
    },
    summary: {
      en: 'Parking is forbidden, but brief stopping to pick up/drop off passengers or load goods is allowed.',
      it: 'Parcheggio vietato, ma breve fermata per far salire/scendere passeggeri o caricare merci è permessa.',
      de: 'Parkieren verboten; kurzes Halten zum Ein-/Aussteigen oder Güterumschlag ist erlaubt.',
    },
    rule: {
      en: 'Under VRV Art. 19, you may stop briefly for passengers or loading/unloading as long as you do not obstruct traffic and leave immediately afterward.',
      it: 'Secondo l’ONC art. 19 puoi fermarti brevemente per passeggeri o carico/scarico senza intralciare il traffico.',
      de: 'Gemäss VRV Art. 19 ist kurzes Halten zum Ein-/Aussteigen oder Be-/Entladen erlaubt, sofern der Verkehr nicht behindert wird.',
    },
    tip: {
      en: 'Applies on the side of the road where the sign is placed, up to the next intersection.',
      it: 'Vale sul lato della carreggiata in cui è collocato, fino al prossimo incrocio.',
      de: 'Gilt auf der Strassenseite, wo das Signal steht, bis zur nächsten Verzweigung.',
    },
  },
  {
    id: 'prohib-end-all',
    ssvCode: 'SSV 2.58',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'End of All Restrictions (Freie Fahrt)',
      it: 'Fine di tutte le limitazioni locali',
      de: 'Freie Fahrt (Ende aller Beschränkungen)',
    },
    summary: {
      en: 'Cancels previous local speed limits and overtaking prohibitions.',
      it: 'Annulla i precedenti limiti di velocità locali e divieti di sorpasso.',
      de: 'Hebt vorangehende lokale Höchstgeschwindigkeiten und Überholverbote auf.',
    },
    rule: {
      en: 'Does NOT mean unlimited speed! General Swiss speed limits apply again immediately (50 built-up, 80 outside, 100 Autostrasse, 120 Autobahn).',
      it: 'NON significa velocità illimitata! Tornano in vigore i limiti generali svizzeri (50 abitato, 80 fuori, 100 semiautostrada, 120 autostrada).',
      de: 'Bedeutet NICHT unbegrenztes Tempo! Es gelten wieder die allgemeinen Limiten (50 / 80 / 100 / 120 km/h).',
    },
    tip: {
      en: 'A classic mix-up for drivers coming from German Autobahnen — Switzerland ALWAYS has a general limit (max 120 km/h)!',
      it: 'Errore tipico di chi guida in Germania: in Svizzera c’è SEMPRE un limite generale (max 120 km/h)!',
      de: 'Anders als in Deutschland gibt es in der Schweiz immer ein generelles Tempolimit (max. 120 km/h)!',
    },
  },

  // === MANDATORY SIGNS (2.xx Blue) ===
  {
    id: 'mand-roundabout',
    ssvCode: 'SSV 2.41.1',
    category: 'mandatory',
    topic: 'roundabouts',
    name: {
      en: 'Roundabout (Kreisverkehr)',
      it: 'Rotonda (Circolazione rotatoria)',
      de: 'Kreisverkehrsplatz',
    },
    summary: {
      en: 'Mandatory counter-clockwise circulation around the central island.',
      it: 'Obbligo di circolare in senso antiorario attorno all’isola centrale.',
      de: 'Vorgeschriebene Fahrtrichtung im Gegenuhrzeigersinn um die Mittelinsel.',
    },
    rule: {
      en: 'Always combined with Give Way (3.02): traffic inside the roundabout has priority. Do NOT signal when entering; MUST signal right before exiting.',
      it: 'Sempre abbinato a Dare la precedenza (3.02): chi è nella rotonda ha precedenza. Non mettere la freccia entrando; metti la freccia a destra uscendo.',
      de: 'Immer kombiniert mit «Kein Vortritt»: Wer im Kreisel ist, hat Vortritt. Beim Einfahren nicht blinken, beim Verlassen zwingend rechts blinken.',
    },
    tip: {
      en: 'Cyclists are explicitly allowed to ride in the middle of the lane inside Swiss roundabouts.',
      it: 'Nelle rotonde svizzere i ciclisti possono circolare al centro della corsia.',
      de: 'Velofahrer dürfen im Kreisel ausdrücklich in der Fahrbahnmitte fahren — nicht überholen!',
    },
  },
  {
    id: 'mand-right-only',
    ssvCode: 'SSV 2.32',
    category: 'mandatory',
    topic: 'priority',
    name: {
      en: 'Mandatory Direction Right',
      it: 'Direzione obbligatoria a destra',
      de: 'Fahrtrichtung rechts',
    },
    summary: {
      en: 'All vehicles must turn right before the sign.',
      it: 'Tutti i veicoli devono svoltare obbligatoriamente a destra prima del segnale.',
      de: 'Alle Fahrzeuge müssen vor dem Signal nach rechts fahren.',
    },
    rule: {
      en: 'Going straight, turning left, or making a U-turn is prohibited.',
      it: 'È vietato proseguire diritto, svoltare a sinistra o fare inversione a U.',
      de: 'Geradeausfahren, Linksabbiegen und Wenden sind untersagt.',
    },
    tip: {
      en: 'Position yourself early on the right and check mirrors + blind spot for cyclists before turning.',
      it: 'Incolonnati per tempo a destra e controlla specchietti e angolo morto per i ciclisti.',
      de: 'Rechtzeitig rechts einspuren und vor dem Abbiegen Schulterblick auf Radfahrer machen.',
    },
  },
  {
    id: 'mand-straight-or-right',
    ssvCode: 'SSV 2.40',
    category: 'mandatory',
    topic: 'priority',
    name: {
      en: 'Proceed Straight or Turn Right',
      it: 'Passaggio obbligatorio diritto o a destra',
      de: 'Geradeausfahren oder Rechtsabbiegen',
    },
    summary: {
      en: 'Vehicles may only continue straight ahead or turn right.',
      it: 'I veicoli possono solo proseguire diritto oppure svoltare a destra.',
      de: 'Fahrzeuge dürfen nur geradeaus weiterfahren oder nach rechts abbiegen.',
    },
    rule: {
      en: 'Turning left is strictly forbidden at this intersection.',
      it: 'La svolta a sinistra è rigorosamente vietata a questo incrocio.',
      de: 'Linksabbiegen ist an dieser Verzweigung verboten.',
    },
    tip: {
      en: 'Blue circular signs always tell you what you MUST do.',
      it: 'I segnali blu rotondi indicano sempre un obbligo (cosa DEVI fare).',
      de: 'Blaue runde Signale sind immer Gebote — sie schreiben vor, was du tun MUSST.',
    },
  },
  {
    id: 'mand-cycle-path',
    ssvCode: 'SSV 2.60',
    category: 'mandatory',
    topic: 'vulnerable',
    name: {
      en: 'Cycle Path',
      it: 'Pista ciclabile',
      de: 'Radweg',
    },
    summary: {
      en: 'Dedicated path mandatory for cyclists and e-bikes (and mopeds); forbidden for cars.',
      it: 'Percorso obbligatorio per ciclisti ed e-bike (e ciclomotori); vietato alle auto.',
      de: 'Obligatorischer Weg für Radfahrer, E-Bikes und Mofas; für Autos verboten.',
    },
    rule: {
      en: 'Cars must never drive or park on a cycle path. When crossing a cycle path (e.g. driveway or right turn), yield to cyclists.',
      it: 'Le auto non possono mai circolare né parcheggiare sulla pista ciclabile. Attraversandola, dai precedenza ai ciclisti.',
      de: 'Autos dürfen Radwege weder befahren noch beparken. Beim Queren haben Velos Vortritt.',
    },
    tip: {
      en: 'Different from a painted yellow bike lane (Radstreifen) on the road, which cars may briefly cross only if no cyclist is impeded.',
      it: 'Diversa dalla corsia ciclabile gialla su strada, che si può sfiorare solo senza ostacolare alcun ciclista.',
      de: 'Anders als der gelbe Radstreifen auf der Fahrbahn darf ein separater Radweg von Autos nie befahren werden.',
    },
  },
  {
    id: 'mand-snow-chains',
    ssvCode: 'SSV 2.48',
    category: 'mandatory',
    topic: 'alpine',
    name: {
      en: 'Snow Chains Mandatory',
      it: 'Catene da neve obbligatorie',
      de: 'Schneeketten obligatorisch',
    },
    summary: {
      en: 'Multi-track motor vehicles may proceed only with snow chains fitted on at least two driven wheels.',
      it: 'Gli autoveicoli possono proseguire solo con catene montate su almeno due ruote motrici.',
      de: 'Mehrspurige Motorfahrzeuge dürfen nur mit Schneeketten auf mindestens zwei Antriebsrädern weiterfahren.',
    },
    rule: {
      en: 'Even with winter tires, you MUST mount chains here unless a supplementary plate says «4x4 ausgenommen» (4x4 exempted). Recommended max speed with snow chains: 50 km/h (TCS/manufacturer guideline).',
      it: 'Anche con gomme invernali devi montare le catene, salvo pannello «4x4 esclusi». Velocità massima consigliata con catene: 50 km/h (raccomandazione TCS/produttori).',
      de: 'Auch mit Winterreifen Pflicht, ausser die Zusatztafel «4x4 ausgenommen» steht darunter. Empfohlene Höchstgeschwindigkeit mit Ketten: 50 km/h (TCS-/Herstellerempfehlung).',
    },
    tip: {
      en: 'Winter tires are not legally fixed by calendar date in Switzerland, but driving with unsuitable tires in snow makes you liable and subject to fines.',
      it: 'In Svizzera non c’è obbligo di calendario per gomme invernali, ma guidare con gomme inadatte sulla neve è sanzionato e comporta responsabilità.',
      de: 'Es gibt keine generelle Winterreifenpflicht nach Datum, aber wer mit Sommerreifen im Schnee fährt, riskiert Busse und Regress.',
    },
  },
  {
    id: 'mand-minimum-speed',
    ssvCode: 'SSV 2.31',
    category: 'mandatory',
    topic: 'motorways',
    name: {
      en: 'Minimum Speed (60 km/h)',
      it: 'Velocità minima (60 km/h)',
      de: 'Mindestgeschwindigkeit (60 km/h)',
    },
    summary: {
      en: 'Vehicles must be able and permitted to drive at least 60 km/h in good conditions.',
      it: 'I veicoli devono poter circolare ad almeno 60 km/h in condizioni normali.',
      de: 'Fahrzeuge müssen bei guten Verhältnissen mindestens 60 km/h fahren können und dürfen.',
    },
    rule: {
      en: 'Slower vehicles may not enter this road or lane. If weather, traffic, or visibility prevents driving 60 km/h, safety always overrides minimum speed.',
      it: 'I veicoli più lenti non possono accedere. In caso di traffico o maltempo, la sicurezza prevale sempre sulla velocità minima.',
      de: 'Langsamere Fahrzeuge dürfen nicht einfahren. Bei Stau, Nebel oder Glätte geht Sicherheit selbstverständlich vor.',
    },
    tip: {
      en: 'Often posted on uphill motorway lanes in Switzerland.',
      it: 'Spesso esposto sulle corsie autostradali in salita in Svizzera.',
      de: 'Oft auf Autobahn-Steigungsstrecken oder Zusatzspuren anzutreffen.',
    },
  },

  // === PRIORITY SIGNS (3.xx) ===
  {
    id: 'prio-give-way',
    ssvCode: 'SSV 3.02',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'Give Way (Kein Vortritt)',
      it: 'Dare la precedenza',
      de: 'Kein Vortritt',
    },
    summary: {
      en: 'You must yield right of way to vehicles on the intersecting road (or inside a roundabout).',
      it: 'Devi dare la precedenza ai veicoli sulla strada che incroci (o nella rotonda).',
      de: 'Du musst den Fahrzeugen auf der gekreuzten Strasse (oder im Kreisel) den Vortritt gewähren.',
    },
    rule: {
      en: 'Slow down early so oncoming priority traffic clearly sees you are yielding. Full stop is only required if traffic is approaching.',
      it: 'Rallenta per tempo così chi ha precedenza vede chiaramente che ti fermi. L’arresto completo è richiesto solo se arrivano veicoli.',
      de: 'Frühzeitig verlangsamen, damit Vortrittsberechtigte erkennen, dass du wartest. Vollständiger Halt nur bei Querverkehr.',
    },
    tip: {
      en: 'The inverted triangle shape is unique so you can recognize it even from behind or covered in snow!',
      it: 'La forma a triangolo rovesciato è unica per riconoscerlo anche da dietro o coperto di neve!',
      de: 'Die auf der Spitze stehende Dreiecksform ist einzigartig — auch bei Schnee sofort erkennbar!',
    },
  },
  {
    id: 'prio-stop',
    ssvCode: 'SSV 3.01',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'Stop',
      it: 'Stop',
      de: 'Stop',
    },
    summary: {
      en: 'Mandatory complete stop before giving way to cross traffic.',
      it: 'Arresto completo obbligatorio prima di dare la precedenza.',
      de: 'Zwingender vollständiger Halt und Vortritt gewähren.',
    },
    rule: {
      en: 'Wheels must come to a complete standstill at the white stop line (or where you have visibility if none exists), even if the road looks completely empty.',
      it: 'Le ruote devono fermarsi completamente alla linea di arresto bianca (o dove hai visibilità), anche se la strada sembra vuota.',
      de: 'Räder müssen an der Haltelinie (bzw. Sichtlinie) vollständig stillstehen — auch wenn kein Verkehr sichtbar ist.',
    },
    tip: {
      en: 'Rolling through a Stop sign in Switzerland is a serious offense and an automatic fail on practical tests.',
      it: 'Non fermarsi del tutto allo Stop in Svizzera è un’infrazione grave.',
      de: 'Ein «Roll-Stop» gilt als Missachtung des Stop-Signals und zieht eine empfindliche Busse nach sich.',
    },
  },
  {
    id: 'prio-main-road',
    ssvCode: 'SSV 3.03',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'Priority Road (Hauptstrasse)',
      it: 'Strada principale',
      de: 'Hauptstrasse',
    },
    summary: {
      en: 'You have right of way at intersections until «End of Priority Road» (3.04).',
      it: 'Hai la precedenza agli incroci fino al segnale «Fine della strada principale» (3.04).',
      de: 'Du hast an Verzweigungen Vortritt bis zum Signal «Ende der Hauptstrasse» (3.04).',
    },
    rule: {
      en: 'Parking on the roadway of a priority road is prohibited outside built-up areas (and inside built-up areas if fewer than 2 vehicles could pass side by side).',
      it: 'Fuori dagli abitati è vietato parcheggiare sulla carreggiata di una strada principale (e negli abitati se non resta spazio per l’incrocio di due veicoli).',
      de: 'Auf Hauptstrassen ausserorts ist das Parkieren auf der Fahrbahn verboten (innerorts nur wenn genügend Platz zum Kreuzen bleibt).',
    },
    tip: {
      en: 'Check supplementary plates below showing a thick bent line if the priority road curves left or right!',
      it: 'Controlla il pannello integrativo sotto: se la linea spessa svolta, la strada principale cambia direzione!',
      de: 'Achte auf Zusatztafeln mit abknickender Hauptstrasse — beim Folgen der abknickenden Hauptstrasse muss geblinkt werden!',
    },
  },
  {
    id: 'prio-end-main-road',
    ssvCode: 'SSV 3.04',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'End of Priority Road',
      it: 'Fine della strada principale',
      de: 'Ende der Hauptstrasse',
    },
    summary: {
      en: 'Your general priority ends; right-before-left or posted signs now apply.',
      it: 'Termina la precedenza generale: valgono di nuovo precedenza da destra o i segnali presenti.',
      de: 'Der Vortritt endet — es gilt wieder Rechtsvortritt oder die neue Signalisation.',
    },
    rule: {
      en: 'Be immediately alert at the upcoming intersections — vehicles coming from the right now have priority unless signed otherwise.',
      it: 'Presta subito attenzione ai prossimi incroci: chi arriva da destra ora ha precedenza.',
      de: 'An den kommenden Verzweigungen gilt wieder Rechtsvortritt, sofern nichts anderes signalisiert ist.',
    },
    tip: {
      en: 'Frequently appears right when entering a village or approaching a roundabout.',
      it: 'Appare spesso all’ingresso dei paesi o prima di una rotonda.',
      de: 'Steht oft am Dorfeingang oder vor grösseren Knotenpunkten.',
    },
  },
  {
    id: 'prio-oncoming',
    ssvCode: 'SSV 3.09',
    category: 'priority',
    topic: 'alpine',
    name: {
      en: 'Give Way to Oncoming Traffic',
      it: 'Dare la precedenza ai veicoli in senso inverso',
      de: 'Dem Gegenverkehr Vortritt lassen',
    },
    summary: {
      en: 'Narrow passage ahead: oncoming vehicles have right of way.',
      it: 'Strettoia: i veicoli che arrivano in senso contrario hanno la precedenza.',
      de: 'Engstelle voraus: Der Gegenverkehr hat Vortritt.',
    },
    rule: {
      en: 'Wait before the narrow section if an oncoming multi-track vehicle is approaching. Single-track vehicles may pass if space safely allows.',
      it: 'Attendi prima della strettoia se arriva un veicolo a più tracce in senso opposto.',
      de: 'Vor der Engstelle warten, wenn ein mehrspuriges Fahrzeug entgegenkommt.',
    },
    tip: {
      en: 'Easy visual trick: Your arrow (pointing up) is RED = you stop/yield!',
      it: 'Trucco visivo: la tua freccia (verso l’alto) è ROSSA = devi fermarti!',
      de: 'Merkhilfe: Dein Pfeil (nach oben) ist ROT = du musst warten!',
    },
  },
  {
    id: 'prio-over-oncoming',
    ssvCode: 'SSV 3.10',
    category: 'priority',
    topic: 'alpine',
    name: {
      en: 'Priority Over Oncoming Traffic',
      it: 'Precedenza rispetto ai veicoli in senso inverso',
      de: 'Vortritt gegenüber dem Gegenverkehr',
    },
    summary: {
      en: 'Narrow passage ahead: you have priority over oncoming traffic.',
      it: 'Strettoia: hai la precedenza rispetto ai veicoli che arrivano in senso opposto.',
      de: 'Engstelle voraus: Du hast Vortritt gegenüber dem Gegenverkehr.',
    },
    rule: {
      en: 'You may enter the narrow section first, but still drive cautiously in case an oncoming vehicle is already inside.',
      it: 'Puoi impegnare la strettoia per primo, ma con prudenza se un altro veicolo è già dentro.',
      de: 'Du darfst zuerst in die Engstelle einfahren — dennoch vorsichtig bleiben, falls jemand schon drin ist.',
    },
    tip: {
      en: 'Your arrow (pointing up) is WHITE on a blue square = you have priority!',
      it: 'La tua freccia (verso l’alto) è BIANCA su sfondo blu = hai la precedenza!',
      de: 'Dein Pfeil (nach oben) ist WEISS auf blauem Quadrat = du hast Vortritt!',
    },
  },

  // === INFORMATION & MOTORWAY SIGNS (4.xx) ===
  {
    id: 'info-autobahn',
    ssvCode: 'SSV 4.01',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'Motorway (Autobahn)',
      it: 'Autostrada',
      de: 'Autobahn',
    },
    summary: {
      en: 'Swiss green sign marking the start of a divided motorway — general limit 120 km/h.',
      it: 'Segnale verde svizzero di inizio autostrada — limite generale 120 km/h.',
      de: 'Grünes Signal für den Beginn der Autobahn — generell 120 km/h.',
    },
    rule: {
      en: 'Only motor vehicles capable of at least 80 km/h allowed. Swiss motorway vignette (sticker or e-vignette) mandatory. No reversing, U-turns, or stopping on the hard shoulder except emergencies.',
      it: 'Solo veicoli capaci di almeno 80 km/h. Vignetta autostradale svizzera obbligatoria. Vietati retromarcia, inversione e sosta su corsia d’emergenza (salvo panne).',
      de: 'Nur Motorfahrzeuge, die mind. 80 km/h erreichen. Autobahnvignette (Klebe- oder E-Vignette) Pflicht. Kein Wenden, Rückwärtsfahren oder Halten auf dem Pannenstreifen.',
    },
    tip: {
      en: 'Remember Swiss colors! GREEN = Autobahn/Autostrasse, BLUE = Hauptstrasse (main road), WHITE = Nebenstrasse (secondary road).',
      it: 'Ricorda i colori svizzeri: VERDE = Autostrada/Semiautostrada, BLU = Strada principale, BIANCO = Strada secondaria!',
      de: 'Schweizer Farbcode: GRÜN = Autobahn/Autostrasse, BLAU = Hauptstrasse, WEISS = Nebenstrasse.',
    },
  },
  {
    id: 'info-autostrasse',
    ssvCode: 'SSV 4.03',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'Expressway (Autostrasse / Semiautostrada)',
      it: 'Semiautostrada',
      de: 'Autostrasse',
    },
    summary: {
      en: 'Green sign with white car: general speed limit 100 km/h, often WITHOUT a central barrier!',
      it: 'Segnale verde con auto bianca: limite generale 100 km/h, spesso SENZA spartitraffico centrale!',
      de: 'Grünes Signal mit weissem Auto: generell 100 km/h, oft OHNE Mittelleitplanke!',
    },
    rule: {
      en: 'Same vehicle eligibility (≥ 80 km/h) and vignette requirements as motorways, but expect oncoming traffic separated only by a solid line (e.g., Gotthard road tunnel).',
      it: 'Stessi requisiti di accesso (≥ 80 km/h) e vignetta dell’autostrada, ma attenzione al traffico in senso contrario separato solo da linea continua.',
      de: 'Gleiche Zulassung (≥ 80 km/h) und Vignettenpflicht wie Autobahn, aber häufig Gegenverkehr ohne bauliche Trennung (z.B. Gotthardtunnel).',
    },
    tip: {
      en: 'Many drivers confuse Autostrasse (100 km/h) with Autobahn (120 km/h) — look for the car icon vs the bridge!',
      it: 'Molti confondono Semiautostrada (100 km/h) e Autostrada (120 km/h): guarda l’icona dell’auto rispetto al ponte!',
      de: 'Nicht verwechseln: Autostrasse (weisses Auto) = 100 km/h; Autobahn (Brücke) = 120 km/h!',
    },
  },
  {
    id: 'info-pedestrian-crossing',
    ssvCode: 'SSV 4.11',
    category: 'information',
    topic: 'vulnerable',
    name: {
      en: 'Location of Pedestrian Crossing',
      it: 'Ubicazione di un passaggio pedonale',
      de: 'Standort eines Fussgängerstreifens',
    },
    summary: {
      en: 'Marks the exact position of a pedestrian crossing.',
      it: 'Indica la posizione esatta di un passaggio pedonale.',
      de: 'Markiert den genauen Standort eines Fussgängerstreifens.',
    },
    rule: {
      en: 'No stopping or parking within 5 meters BEFORE the pedestrian crossing (in direction of travel) so drivers have clear sightlines to waiting pedestrians.',
      it: 'Divieto di fermata e parcheggio entro 5 metri PRIMA delle strisce pedonali (nel senso di marcia) per garantire la visibilità.',
      de: 'Innerhalb von 5 Metern VOR dem Fussgängerstreifen (in Fahrtrichtung) gilt absolutes Halte- und Parkverbot.',
    },
    tip: {
      en: 'After the crossing, parking is allowed if not otherwise signed — the 5 m ban is specifically BEFORE it!',
      it: 'Dopo le strisce (se non diversamente segnalato) la sosta è consentita: il divieto di 5 m vale PRIMA!',
      de: 'Die 5-Meter-Regel gilt vor dem Streifen in Fahrtrichtung, damit Fussgänger sichtbar bleiben.',
    },
  },
  {
    id: 'info-one-way',
    ssvCode: 'SSV 4.08',
    category: 'information',
    topic: 'priority',
    name: {
      en: 'One-Way Street',
      it: 'Strada a senso unico',
      de: 'Einbahnstrasse',
    },
    summary: {
      en: 'Traffic flows in one direction only (watch for cyclists allowed in the opposite direction!).',
      it: 'Circolazione a senso unico (attenzione a eventuali ciclisti autorizzati in senso contrario!).',
      de: 'Verkehr nur in eine Richtung (Achtung: Radfahrer im Gegenverkehr oft per Zusatztafel erlaubt!).',
    },
    rule: {
      en: 'No U-turns or reversing (except when parking). When turning left out of a one-way street, position your car all the way to the left edge of the road.',
      it: 'Vietata inversione e retromarcia (salvo manovre di parcheggio). Per svoltare a sinistra, portati sul margine sinistro della carreggiata.',
      de: 'Wenden und Rückwärtsfahren (ausser zum Parkieren) verboten. Zum Linksabbiegen ganz links einspuren!',
    },
    tip: {
      en: 'Exception to left-edge positioning: if oncoming cyclists are permitted, leave room for them on the left!',
      it: 'Eccezione: se sono ammessi ciclisti in senso contrario, lascia loro spazio a sinistra!',
      de: 'Ausnahme beim Linkseinspuren: Wenn Gegenverkehr für Velos erlaubt ist, genügend Platz lassen!',
    },
  },
  {
    id: 'info-mountain-post',
    ssvCode: 'SSV 4.05',
    category: 'information',
    topic: 'alpine',
    name: {
      en: 'Mountain Postal Road (Bergpoststrasse)',
      it: 'Strada postale di montagna',
      de: 'Bergpoststrasse',
    },
    summary: {
      en: 'Blue square with yellow Swiss Post horn — special alpine priority rules apply!',
      it: 'Quadrato blu con corno postale giallo svizzero — regole speciali di precedenza alpina!',
      de: 'Blaues Quadrat mit gelbem Posthorn — besondere Regeln für Bergstrassen!',
    },
    rule: {
      en: 'On mountain postal roads, drivers MUST follow the hand signals and instructions of public bus / PostAuto drivers when passing is tight (even reversing if instructed).',
      it: 'Sulle strade postali di montagna devi obbedire alle indicazioni degli autisti di autopostali/bus di linea nei passaggi stretti (anche facendo retromarcia).',
      de: 'Auf Bergpoststrassen sind die Zeichen und Weisungen der Fahrer öffentlicher Linienbusse (PostAuto) verbindlich — notfalls muss zurückgesetzt werden.',
    },
    tip: {
      en: 'Listen for the iconic three-tone Swiss PostAuto horn (Dü-Da-Do) before blind hairpin bends!',
      it: 'Ascolta il tipico clacson a tre toni dell’AutoPostale svizzero prima dei tornanti ciechi!',
      de: 'Höre vor unübersichtlichen Kurven auf das typische Dreiklanghorn des PostAutos (Dü-Da-Do)!',
    },
  },
  {
    id: 'info-encounter-zone',
    ssvCode: 'SSV 2.59.5',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'Encounter Zone (Begegnungszone — 20 km/h)',
      it: 'Zona d’incontro (20 km/h)',
      de: 'Begegnungszone (20 km/h)',
    },
    summary: {
      en: 'Shared space with max speed 20 km/h where pedestrians have priority everywhere.',
      it: 'Spazio condiviso con limite 20 km/h dove i pedoni hanno precedenza ovunque.',
      de: 'Gemeinsam genutzter Bereich mit Tempo 20 km/h — Fussgänger haben überall Vortritt.',
    },
    rule: {
      en: 'Pedestrians may use the entire roadway and have priority over vehicles, though they must not unnecessarily obstruct cars. Parking is allowed ONLY in marked bays.',
      it: 'I pedoni possono usare l’intera carreggiata e hanno precedenza (senza ostacolare inutilmente i veicoli). Parcheggio consentito SOLO negli stalli segnati.',
      de: 'Fussgänger dürfen die ganze Fläche benützen und haben Vortritt, dürfen Fahrzeuge aber nicht unnötig behindern. Parkieren nur in markierten Feldern.',
    },
    tip: {
      en: 'Very common in Swiss old towns (Altstadt / Centro storico) and around train stations.',
      it: 'Molto diffusa nei centri storici svizzeri e vicino alle stazioni ferroviarie.',
      de: 'Sehr verbreitet in Schweizer Altstädten und rund um Bahnhöfe.',
    },
  },
  {
    id: 'info-tunnel',
    ssvCode: 'SSV 4.07',
    category: 'information',
    topic: 'alpine',
    name: {
      en: 'Tunnel',
      it: 'Galleria',
      de: 'Tunnel',
    },
    summary: {
      en: 'Marks the entrance of a road tunnel — special lighting & safety rules apply.',
      it: 'Segnala l’ingresso di una galleria — valgono regole specifiche di luci e sicurezza.',
      de: 'Kennzeichnet einen Strassentunnel — besondere Licht- und Sicherheitsregeln.',
    },
    rule: {
      en: 'Switch on LOW-BEAM headlights (Abblendlicht) — daytime running lights are NOT sufficient! Remove sunglasses, tune radio for traffic info, never U-turn or reverse, and keep generous safety distance.',
      it: 'Accendi gli ANABBAGLIANTI — le luci diurne NON bastano! Togli gli occhiali da sole, mai inversione o retromarcia, mantieni ampia distanza di sicurezza.',
      de: 'ABBLENDLICHT einschalten — Tagfahrlicht genügt NICHT! Sonnenbrille abnehmen, nie wenden oder rückwärtsfahren, grossen Abstand halten.',
    },
    tip: {
      en: 'In a tunnel traffic jam: turn on hazard lights, keep ≥ 5 m from the car ahead, and turn off your engine if stopped longer.',
      it: 'In caso di coda in galleria: 4 frecce, mantieni almeno 5 m dal veicolo davanti e spegni il motore se la sosta si prolunga.',
      de: 'Bei Stau im Tunnel: Warnblinker an, mind. 5 m Abstand zum Vorderfahrzeug, Motor abstellen.',
    },
  },
  {
    id: 'info-blue-zone',
    ssvCode: 'SSV 4.18',
    category: 'information',
    topic: 'parking',
    name: {
      en: 'Parking with Disc (Blue Zone)',
      it: 'Parcheggio con disco orario (Zona blu)',
      de: 'Parkieren mit Parkscheibe (Blaue Zone)',
    },
    summary: {
      en: 'Free time-limited parking using the blue Swiss parking disc (Mon–Sat, 08:00–19:00).',
      it: 'Parcheggio gratuito a tempo con disco orario blu svizzero (lun–sab, 08:00–19:00).',
      de: 'Zeitlich beschränktes Parkieren mit blauer Parkscheibe (Mo–Sa, 08:00–19:00).',
    },
    rule: {
      en: 'Mon–Sat 08:00–19:00: Set arrow to the NEXT half-hour after arrival → 1 full hour from that mark (e.g. 09:10 → set 09:30 → valid until 10:30). Arrival 11:30–13:29 → valid until 14:30. Arrival 18:00–18:59 → disc still required, valid until 09:00 next morning. 19:00–07:59: free without disc if leaving before 08:00.',
      it: 'Lun–sab 08:00–19:00: imposta la freccia sulla mezz’ora SUCCESSIVA all’arrivo → 1 ora da quel segno (es. 09:10 → 09:30 → fino alle 10:30). Arrivo 11:30–13:29 → fino alle 14:30. Arrivo 18:00–18:59 → disco comunque obbligatorio, valido fino alle 09:00. Dalle 19:00 alle 07:59: libero senza disco se riparti prima delle 08:00.',
      de: 'Mo–Sa 08:00–19:00: Pfeil auf den NÄCHSTEN halben Stundenstrich stellen → 1 Stunde ab dort (z.B. 09:10 → 09:30 → bis 10:30). Ankunft 11:30–13:29 → bis 14:30. Ankunft 18:00–18:59 → Parkscheibe weiterhin Pflicht, gültig bis 09:00. 19:00–07:59: ohne Scheibe frei bei Wegfahrt vor 08:00.',
    },
    tip: {
      en: 'Adjusting the disc forward without driving away is illegal in Switzerland!',
      it: 'Spostare avanti il disco orario senza aver lasciato il parcheggio è illegale in Svizzera!',
      de: 'Das Weiterstellen der Parkscheibe ohne Wegfahren ist verboten und wird gebüsst!',
    },
  },
  {
    id: 'info-dead-end',
    ssvCode: 'SSV 4.09',
    category: 'information',
    topic: 'priority',
    name: {
      en: 'Dead End (Sackgasse)',
      it: 'Strada senza uscita',
      de: 'Sackgasse',
    },
    summary: {
      en: 'The road does not continue for vehicles (may still have a footpath/bike passage).',
      it: 'La strada non prosegue per i veicoli (può avere passaggio pedonale/ciclabile).',
      de: 'Die Strasse führt für Fahrzeuge nicht weiter (Fuss-/Velodurchgang evtl. vorhanden).',
    },
    rule: {
      en: 'Normal traffic rules and right-before-left still apply inside a dead-end street — it is NOT treated as a private driveway.',
      it: 'All’interno e all’uscita di una strada senza uscita valgono le normali regole (inclusa precedenza da destra): NON è un’uscita privata.',
      de: 'Auch bei der Ausfahrt aus einer Sackgasse gilt grundsätzlich Rechtsvortritt — sie gilt nicht als Ausfahrt aus einem Grundstück!',
    },
    tip: {
      en: 'Popular theory question: Exiting a dead-end street gives you Rechtsvortritt unless a Give Way / Stop sign or continuous sidewalk (Trottoirüberfahrt) says otherwise!',
      it: 'Domanda d’esame classica: uscendo da una strada senza uscita hai precedenza da destra salvo segnale contrario o marciapiede continuo!',
      de: 'Prüfungsklassiker: Wer aus einer Sackgasse kommt, hat Rechtsvortritt (ausser bei Trottoirüberfahrt oder «Kein Vortritt»)!',
    },
  },
];

export const ROAD_SIGNS: RoadSign[] = [
  ...CORE_ROAD_SIGNS,
  ...EXTRA_ROAD_SIGNS,
  ...COMPLETE_ROAD_SIGNS,
];

export const SIGN_MAP = Object.fromEntries(ROAD_SIGNS.map((s) => [s.id, s])) as Record<
  RoadSign['id'],
  RoadSign
>;
