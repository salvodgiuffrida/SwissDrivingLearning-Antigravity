import type { RoadSign } from '../types';

export const EXTRA_ROAD_SIGNS: RoadSign[] = [
  // === EXTRA WARNING SIGNS (1.xx) ===
  {
    id: 'warning-steep-ascent',
    ssvCode: 'SSV 1.11',
    category: 'warning',
    topic: 'alpine',
    name: {
      en: 'Steep Ascent (12%)',
      it: 'Salita ripida (12%)',
      de: 'Starke Steigung (12%)',
    },
    summary: {
      en: 'Indicates a steep uphill gradient (here 12% = 12 m rise per 100 m).',
      it: 'Indica una salita ripida (qui 12% = 12 m di dislivello ogni 100 m).',
      de: 'Zeigt eine starke Steigung an (hier 12% = 12 m Höhenunterschied auf 100 m).',
    },
    rule: {
      en: 'Shift down early to keep smooth traction, watch for slow heavy vehicles ahead, and remember uphill vehicles have priority over descending vehicles of the same class on narrow mountain roads.',
      it: 'Scala marcia per tempo per avere trazione, attenzione ai mezzi pesanti lenti e ricorda che su strade strette chi sale ha precedenza su chi scende (stessa categoria).',
      de: 'Rechtzeitig herunterschalten, auf langsame Schwerfahrzeuge achten — auf engen Bergstrassen hat das bergwärts fahrende Fahrzeug Vortritt vor gleichartigen Talfahrern.',
    },
    tip: {
      en: 'Read the slope left-to-right: rising = ascent (1.11), dropping = descent (1.10).',
      it: 'Leggi sempre da sinistra a destra: sale = salita (1.11), scende = discesa (1.10).',
      de: 'Immer von links nach rechts lesen: aufwärts = Steigung (1.11), abwärts = Gefälle (1.10).',
    },
  },
  {
    id: 'warning-narrows',
    ssvCode: 'SSV 1.07',
    category: 'warning',
    topic: 'priority',
    name: {
      en: 'Road Narrows Both Sides',
      it: 'Strettoia simmetrica',
      de: 'Verengung',
    },
    summary: {
      en: 'The carriageway narrows significantly on both sides ahead.',
      it: 'La carreggiata si restringe sensibilmente su entrambi i lati.',
      de: 'Die Fahrbahn verengt sich beidseitig erheblich.',
    },
    rule: {
      en: 'Reduce speed, keep right, and do not overtake inside the narrowed section. Neither side automatically gets priority unless SSV 3.09 / 3.10 is posted.',
      it: 'Rallenta, tieni la destra e non sorpassare nella strettoia. Nessuno ha precedenza automatica salvo segnali 3.09 / 3.10.',
      de: 'Tempo reduzieren, rechts fahren und nicht überholen. Es gilt kein automatischer Vortritt, ausser SSV 3.09 / 3.10 ist signalisiert.',
    },
    tip: {
      en: 'Be prepared to stop within half the visible distance if two cars cannot pass side by side!',
      it: 'Preparati a fermarti entro metà della distanza visibile se due auto non passano affiancate!',
      de: 'Auf halbe Sichtweite anhalten können, falls das Kreuzen nicht möglich ist!',
    },
  },
  {
    id: 'warning-uneven',
    ssvCode: 'SSV 1.06',
    category: 'warning',
    topic: 'safety',
    name: {
      en: 'Uneven Road',
      it: 'Strada deformata',
      de: 'Unebene Fahrbahn',
    },
    summary: {
      en: 'Warns of potholes, frost heaves, speed humps, or rough road surfaces.',
      it: 'Avverte di buche, avvallamenti, dossi o fondo stradale irregolare.',
      de: 'Warnt vor Bodenwellen, Schlaglöchern, Frostaufbrüchen oder Schwellen.',
    },
    rule: {
      en: 'Reduce speed in time to avoid losing steering control, damaging suspension, or destabilizing trailers and motorcycles.',
      it: 'Riduci la velocità per tempo per non perdere il controllo dello sterzo o sbilanciare moto e rimorchi.',
      de: 'Geschwindigkeit rechtzeitig mässigen, um Schleudern, Schäden oder Aufschaukeln von Anhängern zu vermeiden.',
    },
    tip: {
      en: 'Common in spring on Swiss alpine roads after snowmelt frost damage.',
      it: 'Frequente in primavera sulle strade alpine svizzere dopo il disgelo.',
      de: 'Häufig im Frühling auf Bergstrassen nach Frostschäden oder vor Bodenschwellen.',
    },
  },
  {
    id: 'warning-roadworks',
    ssvCode: 'SSV 1.14',
    category: 'warning',
    topic: 'motorways',
    name: {
      en: 'Roadworks (Baustelle)',
      it: 'Lavori in corso',
      de: 'Baustelle',
    },
    summary: {
      en: 'Warns of construction workers, machinery, narrowed lanes, or temporary speed limits.',
      it: 'Segnala operai, macchinari, corsie ristrette o limiti temporanei di velocità.',
      de: 'Warnt vor Arbeitern, Baumaschinen, verengten Spuren und temporären Tempolimiten.',
    },
    rule: {
      en: 'Slow down immediately, follow orange temporary lane markings (which override white markings!), and watch for zipper merges if a lane closes.',
      it: 'Rallenta subito, segui le linee arancioni provvisorie (che prevalgono su quelle bianche!) e applica la cerniera se chiude una corsia.',
      de: 'Sofort verlangsamen, orange Baustellenmarkierungen beachten (gehen weissen Linien vor!) und bei Spurabbau Reissverschluss anwenden.',
    },
    tip: {
      en: 'In Switzerland, temporary roadwork markings are ORANGE (SSV Art. 72 Abs. 2) — not yellow like Germany.',
      it: 'In Svizzera la segnaletica orizzontale provvisoria di cantiere è ARANCIONE (OSStr art. 72 cpv. 2)!',
      de: 'Temporäre Baustellenmarkierungen sind in der Schweiz ORANGE (SSV Art. 72 Abs. 2).',
    },
  },
  {
    id: 'warning-rail-barriers',
    ssvCode: 'SSV 1.15',
    category: 'warning',
    topic: 'signals',
    name: {
      en: 'Level Crossing with Barriers',
      it: 'Passaggio a livello con barriere',
      de: 'Schranken (Bahnübergang)',
    },
    summary: {
      en: 'Warns of a railway crossing equipped with gates or half-barriers.',
      it: 'Presegnala un passaggio a livello munito di barriere o semibarriere.',
      de: 'Warnt vor einem Bahnübergang mit Schranken oder Halbschranken.',
    },
    rule: {
      en: 'Never drive around half-barriers or enter when red lights flash or barriers start closing! Never overtake immediately before or on a railway crossing.',
      it: 'Non aggirare mai le semibarriere e non impegnare il passaggio con luci rosse accese! Divieto di sorpasso prima e sopra i binari.',
      de: 'Niemals Halbschranken umfahren oder bei rotem Blinklicht einfahren! Vor und auf Bahnübergängen gilt Überholverbot.',
    },
    tip: {
      en: 'Turn off your engine while waiting at closed barriers to reduce emissions (VRV Art. 33).',
      it: 'Spegni il motore in attesa davanti alle barriere chiuse per evitare emissioni inutili (ONC art. 33).',
      de: 'Bei geschlossenen Schranken Motor abstellen (VRV Art. 33 — unnötiger Lärm/Abgase).',
    },
  },
  {
    id: 'warning-rail-no-barriers',
    ssvCode: 'SSV 1.16',
    category: 'warning',
    topic: 'signals',
    name: {
      en: 'Level Crossing without Barriers',
      it: 'Passaggio a livello senza barriere',
      de: 'Bahnübergang ohne Schranken',
    },
    summary: {
      en: 'Warns of an unguarded railway crossing — trains always have absolute priority!',
      it: 'Presegnala un passaggio a livello privo di barriere — i treni hanno precedenza assoluta!',
      de: 'Warnt vor einem unbeschrankten Bahnübergang — Schienenfahrzeuge haben immer Vortritt!',
    },
    rule: {
      en: 'Slow down drastically, look BOTH left and right carefully (and listen!), and cross only if you can clear the tracks completely without stopping.',
      it: 'Rallenta drasticamente, guarda con cura a destra e sinistra e attraversa solo se puoi liberare completamente i binari.',
      de: 'Tempo stark reduzieren, genau nach links und rechts schauen und nur überqueren, wenn die Gleise sofort geräumt werden können.',
    },
    tip: {
      en: 'Remember the parking ban: no parking within 20 m (innerorts) / 50 m (ausserorts) of railway crossings!',
      it: 'Ricorda il divieto di parcheggio: 20 m nell’abitato / 50 m fuori dai passaggi a livello!',
      de: 'Parkverbot beachten: 20 m innerorts / 50 m ausserorts vor und nach Bahnübergängen!',
    },
  },
  {
    id: 'warning-traffic-lights',
    ssvCode: 'SSV 1.27',
    category: 'warning',
    topic: 'signals',
    name: {
      en: 'Traffic Lights Ahead',
      it: 'Semaforo',
      de: 'Lichtsignale',
    },
    summary: {
      en: 'Advance warning of traffic signals ahead (often after a curve or at construction sites).',
      it: 'Presegnala un impianto semaforico (spesso dopo una curva o presso un cantiere).',
      de: 'Kündigt eine Lichtsignalanlage an (oft nach Kurven oder bei Baustellen).',
    },
    rule: {
      en: 'Be prepared to stop smoothly — active traffic lights override priority signs (Stop / Give Way / Priority Road).',
      it: 'Preparati a fermarti dolcemente — i semafori attivi prevalgono sui segnali di precedenza.',
      de: 'Bremsbereit bleiben — funktionierende Lichtsignale gehen Vortrittssignalen immer vor.',
    },
    tip: {
      en: 'Outside built-up areas, this sign is normally placed 150–250 m before the lights.',
      it: 'Fuori dagli abitati è normalmente posto 150–250 m prima del semaforo.',
      de: 'Ausserorts steht das Signal meist 150–250 m vor der Ampel.',
    },
  },
  {
    id: 'warning-falling-rocks',
    ssvCode: 'SSV 1.13',
    category: 'warning',
    topic: 'alpine',
    name: {
      en: 'Falling Rocks',
      it: 'Caduta massi',
      de: 'Steinschlag',
    },
    summary: {
      en: 'Warns of stones falling from slopes or already lying on the roadway.',
      it: 'Avverte del pericolo di caduta pietre o massi già presenti sulla carreggiata.',
      de: 'Warnt vor herabfallenden Steinen oder bereits auf der Fahrbahn liegendem Geröll.',
    },
    rule: {
      en: 'Stay alert, adapt speed so you can stop before debris on the road, and do NOT stop or park in a rockfall zone.',
      it: 'Resta vigile, modera la velocità per fermarti davanti a eventuali detriti e NON fermarti né parcheggiare nella zona.',
      de: 'Aufmerksam fahren, auf Sicht bremsen können und im Steinschlaggebiet nicht anhalten oder parkieren.',
    },
    tip: {
      en: 'Highest risk after heavy rain, thaw cycles, or thunderstorms in alpine gorges.',
      it: 'Rischio massimo dopo forti piogge, disgelo o temporali nelle gole alpine.',
      de: 'Besonders hoch nach Starkregen, Tauwetter oder Gewittern in Alpentälern.',
    },
  },
  {
    id: 'warning-other-danger',
    ssvCode: 'SSV 1.30',
    category: 'warning',
    topic: 'safety',
    name: {
      en: 'Other Danger',
      it: 'Altri pericoli',
      de: 'Andere Gefahren',
    },
    summary: {
      en: 'General hazard warning — always read the white supplementary plate underneath!',
      it: 'Pericolo generico — leggi sempre il pannello integrativo bianco sottostante!',
      de: 'Allgemeine Gefahrenstelle — immer die weisse Zusatztafel darunter beachten!',
    },
    rule: {
      en: 'Indicates an unusual hazard for which no dedicated pictogram exists (e.g., «Unfall» / accident, «Ölspur» / oil slick, «Ausfahrt» / heavy machinery). Slow down and stay ready to brake.',
      it: 'Segnala un pericolo particolare senza simbolo dedicato (es. incidente, macchia d’olio, uscita mezzi). Rallenta e sii pronto a frenare.',
      de: 'Warnt vor Gefahren ohne eigenes Symbol (z.B. Unfall, Ölspur, Holzfällarbeiten). Tempo mässigen und bremsbereit sein.',
    },
    tip: {
      en: 'Used frequently by Swiss police/road services with temporary folding signs.',
      it: 'Molto usato da polizia e manutenzione stradale svizzera con segnali mobili.',
      de: 'Wird oft von Polizei und Strassenunterhalt als Faltsignal aufgestellt.',
    },
  },
  {
    id: 'warning-traffic-jam',
    ssvCode: 'SSV 1.31',
    category: 'warning',
    topic: 'motorways',
    name: {
      en: 'Traffic Jam Ahead (Stau)',
      it: 'Colonna / Coda',
      de: 'Stau',
    },
    summary: {
      en: 'Warns of stationary or slow-moving queues ahead (especially before tunnels and exits).',
      it: 'Presegnala code ferme o a passo d’uomo (soprattutto prima di gallerie e svincoli).',
      de: 'Warnt vor stehenden oder stockenden Fahrzeugkolonnen (v.a. vor Tunnels & Ausfahrten).',
    },
    rule: {
      en: 'Reduce speed early, switch on hazard lights if braking sharply at the tail of a queue on motorways, and form the Emergency Corridor (Rettungsgasse) as soon as traffic slows to walking speed!',
      it: 'Rallenta per tempo, accendi le 4 frecce se freni bruscamente in coda in autostrada e forma subito la Rettungsgasse a passo d’uomo!',
      de: 'Frühzeitig abbremsen, am Stauende Warnblinker setzen und ab Schrittgeschwindigkeit sofort die Rettungsgasse bilden!',
    },
    tip: {
      en: 'Standard around Gotthard, Gubrist, and Baregg bottlenecks — keep extra distance.',
      it: 'Molto frequente prima del San Gottardo o attorno a Zurigo — mantieni ampia distanza.',
      de: 'Besonders vor Gotthard, Gubrist und Baregg sofort bremsbereit sein!',
    },
  },

  // === EXTRA PROHIBITION & ZONE SIGNS (2.xx) ===
  {
    id: 'prohib-cars-and-motos',
    ssvCode: 'SSV 2.13',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'No Motor Vehicles & No Motorcycles',
      it: 'Divieto per autoveicoli e motocicli',
      de: 'Verbot für Motorwagen und Motorräder',
    },
    summary: {
      en: 'Prohibits BOTH cars/multi-track motor vehicles AND motorcycles.',
      it: 'Vieta il transito SIA agli autoveicoli SIA ai motocicli.',
      de: 'Verbietet SOWOHL Motorwagen ALS AUCH Motorräder.',
    },
    rule: {
      en: 'Unlike SSV 2.03 (car only), this sign bans cars, trucks, AND motorcycles. Bicycles, slow e-bikes (≤ 25 km/h), and mopeds with engine off (or permitted by rule) remain allowed.',
      it: 'A differenza del segnale 2.03 (solo auto), vieta auto, camion E moto. Restano ammesse biciclette e ciclomotori leggeri.',
      de: 'Im Gegensatz zu SSV 2.03 (nur Auto) sind hier auch Motorräder verboten; Velos und leichte E-Bikes bleiben gestattet.',
    },
    tip: {
      en: 'Compare carefully with SSV 2.03 (car alone) on Swiss exams!',
      it: 'Confrontalo sempre con il segnale 2.03 (solo auto) agli esami svizzeri!',
      de: 'Prüfungsklassiker: Genau unterscheiden zwischen 2.03 (nur Auto) und 2.13 (Auto + Motorrad)!',
    },
  },
  {
    id: 'prohib-no-motorcycles',
    ssvCode: 'SSV 2.04',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'No Motorcycles',
      it: 'Divieto per motocicli',
      de: 'Verbot für Motorräder',
    },
    summary: {
      en: 'Prohibits motorcycles (cars and bicycles remain permitted).',
      it: 'Vieta il transito ai motocicli (auto e biciclette sono ammesse).',
      de: 'Verbietet Motorräder (Autos und Velos bleiben gestattet).',
    },
    rule: {
      en: 'Applies to all motorcycles (with or without sidecar). Pushing a motorcycle with the engine turned off is permitted as a pedestrian.',
      it: 'Vale per tutti i motocicli; condurre la moto a mano a motore spento è consentito.',
      de: 'Gilt für alle Motorräder; Schieben mit abgestelltem Motor ist gestattet.',
    },
    tip: {
      en: 'Often posted in noise-sensitive Swiss residential streets or narrow old-town alleys.',
      it: 'Frequente in zone residenziali svizzere sensibili al rumore.',
      de: 'Oft in lärmsensiblen Wohnquartieren oder schmalen Gassen.',
    },
  },
  {
    id: 'prohib-no-bicycles',
    ssvCode: 'SSV 2.05',
    category: 'prohibition',
    topic: 'vulnerable',
    name: {
      en: 'No Bicycles & Mopeds',
      it: 'Divieto per velocipedi e ciclomotori',
      de: 'Verbot für Fahrräder und Motorfahrräder',
    },
    summary: {
      en: 'Prohibits bicycles, e-bikes, e-scooters, and mopeds.',
      it: 'Vieta il transito a biciclette, e-bike, monopattini elettrici e ciclomotori.',
      de: 'Verbietet Fahrräder, E-Bikes, E-Trottinetts und Mofas.',
    },
    rule: {
      en: 'Riders may not cycle here (they must dismount and push if pedestrian access is allowed). Often placed at tunnel portals or busy bypasses.',
      it: 'Non è consentito pedalare (solo condurre a mano se i pedoni sono ammessi). Frequente prima di gallerie o tangenziali.',
      de: 'Fahren verboten (Schieben nur erlaubt, wenn Fussgänger zugelassen sind). Oft vor Tunnels oder Umfahrungsstrassen.',
    },
    tip: {
      en: 'Under the 2025 Swiss rules, «bicycle» signs also cover light e-scooters and motorized bicycles.',
      it: 'Con le norme svizzere 2025 i segnali per biciclette coprono anche e-bike e monopattini elettrici.',
      de: 'Seit Juli 2025 gilt das Velo-Symbol auch einheitlich für E-Bikes und E-Trottinetts.',
    },
  },
  {
    id: 'prohib-no-trucks',
    ssvCode: 'SSV 2.07',
    category: 'prohibition',
    topic: 'motorways',
    name: {
      en: 'No Trucks (> 3.5 t)',
      it: 'Divieto per autocarri (> 3,5 t)',
      de: 'Verbot für Lastwagen (> 3.5 t)',
    },
    summary: {
      en: 'Prohibits heavy goods motor vehicles with a permitted gross weight over 3.5 tonnes.',
      it: 'Vieta il transito agli autocarri con peso totale ammesso superiore a 3,5 tonnellate.',
      de: 'Gilt für schwere Motorwagen zum Sachentransport über 3.5 t Gesamtgewicht.',
    },
    rule: {
      en: 'Passenger cars, light vans (≤ 3.5 t), and buses/coaches for passenger transport are still permitted!',
      it: 'Automobili, furgoni leggeri (≤ 3,5 t) e autobus per passeggeri possono comunque transitare!',
      de: 'Personenwagen, Lieferwagen (≤ 3.5 t) und Gesellschaftswagen (Reisebusse) dürfen weiterfahren!',
    },
    tip: {
      en: 'Exam detail: Heavy buses/coaches (> 3.5 t) are NOT banned by SSV 2.07 because it applies only to goods transport!',
      it: 'Dettaglio d’esame: gli autobus di linea/turistici NON sono vietati dal segnale 2.07!',
      de: 'Prüfungsdetail: Reisebusse über 3.5 t sind vom Lastwagenverbot (2.07) NICHT betroffen!',
    },
  },
  {
    id: 'prohib-no-pedestrians',
    ssvCode: 'SSV 2.15',
    category: 'prohibition',
    topic: 'vulnerable',
    name: {
      en: 'No Pedestrians',
      it: 'Divieto per pedoni',
      de: 'Verbot für Fussgänger',
    },
    summary: {
      en: 'Entry prohibited for pedestrians (including inline skaters & skateboards).',
      it: 'Accesso vietato ai pedoni (inclusi pattini e skateboard).',
      de: 'Zutritt für Fussgänger (inkl. fahrzeugähnliche Geräte wie Trottinetts ohne Motor) verboten.',
    },
    rule: {
      en: 'Common at tunnels without walkways, motorway ramps, and industrial access roads.',
      it: 'Comune presso gallerie senza marciapiede, rampe autostradali e vie industriali.',
      de: 'Häufig bei Tunnels ohne Gehweg, Autobahnzufahrten und Werkstrassen.',
    },
    tip: {
      en: 'Drivers must still stay alert in case someone ignores the sign.',
      it: 'Resta comunque vigile nel caso qualcuno non rispetti il divieto.',
      de: 'Als Fahrer trotzdem aufmerksam bleiben, falls jemand das Verbot missachtet.',
    },
  },
  {
    id: 'prohib-max-weight',
    ssvCode: 'SSV 2.16',
    category: 'prohibition',
    topic: 'special',
    name: {
      en: 'Maximum Weight (3.5 t)',
      it: 'Peso massimo (3,5 t)',
      de: 'Höchstgewicht (3.5 t)',
    },
    summary: {
      en: 'Prohibits vehicles or combinations whose ACTUAL operating weight exceeds the stated limit.',
      it: 'Vieta i veicoli o complessi il cui peso EFFETTIVO supera il limite indicato.',
      de: 'Verbietet Fahrzeuge oder Kombinationen, deren TATSÄCHLICHES Betriebsgewicht den Wert überschreitet.',
    },
    rule: {
      en: 'Key Swiss distinction: SSV 2.16 refers to ACTUAL current weight (Betriebsgewicht) — NOT the maximum permitted weight on the registration card!',
      it: 'Distinzione chiave: il segnale 2.16 si riferisce al peso EFFETTIVO al momento del transito, non al peso massimo a libretto!',
      de: 'Wichtige Unterscheidung: Massgebend ist das tatsächliche Betriebsgewicht (inkl. Ladung), nicht das zulässige Gesamtgewicht im Ausweis!',
    },
    tip: {
      en: 'Frequently placed before older wooden/stone bridges in Swiss valleys.',
      it: 'Frequente prima di ponti storici o di montagna nelle valli svizzere.',
      de: 'Häufig vor älteren Brücken oder schmalen Gemeindestassen.',
    },
  },
  {
    id: 'prohib-max-height',
    ssvCode: 'SSV 2.19',
    category: 'prohibition',
    topic: 'special',
    name: {
      en: 'Maximum Height (3.5 m)',
      it: 'Altezza massima (3,5 m)',
      de: 'Höchsthöhe (3.5 m)',
    },
    summary: {
      en: 'Prohibits vehicles whose total height INCLUDING roof racks/loads exceeds the limit.',
      it: 'Vieta i veicoli la cui altezza totale, COMPRESO il carico sul tetto, supera il limite.',
      de: 'Verbietet Fahrzeuge, deren Gesamthöhe INKLUSIVE Dachladung den Wert überschreitet.',
    },
    rule: {
      en: 'Always remember roof boxes, bicycles on roof racks, or rented moving vans before entering underpasses and underground parking garages! General Swiss legal vehicle height limit without sign is 4.0 m.',
      it: 'Ricorda sempre box da tetto, bici sul tetto o furgoni a noleggio prima di sottopassi e garage! Limite generale svizzero senza segnale: 4,0 m.',
      de: 'Immer an Dachboxen, Veloträger oder Miet-Lieferwagen denken! Generelle Maximalhöhe in der Schweiz ohne Signal: 4.0 m.',
    },
    tip: {
      en: 'Top & bottom inward triangles = Height (2.19); Left & right triangles = Width (2.18).',
      it: 'Triangoli sopra e sotto = Altezza (2.19); triangoli ai lati = Larghezza (2.18).',
      de: 'Dreiecke oben & unten = Höhe (2.19); Dreiecke links & rechts = Breite (2.18).',
    },
  },
  {
    id: 'prohib-no-left-turn',
    ssvCode: 'SSV 2.43',
    category: 'prohibition',
    topic: 'priority',
    name: {
      en: 'No Left Turn',
      it: 'Divieto di svolta a sinistra',
      de: 'Abbiegen nach links verboten',
    },
    summary: {
      en: 'Turning left at the upcoming intersection is prohibited.',
      it: 'È vietato svoltare a sinistra al prossimo incrocio.',
      de: 'Linksabbiegen an der nächsten Verzweigung ist verboten.',
    },
    rule: {
      en: 'Continue straight or turn right (if permitted). Note: SSV 2.43 bans left turns — and in Switzerland a No Left Turn sign does NOT automatically ban U-turns unless turning left is the only way, though U-turning across oncoming lanes there is usually prohibited too.',
      it: 'Prosegui dritto o svolta a destra (se consentito). Nota: il divieto di svolta a destra è 2.42, quello a sinistra è 2.43.',
      de: 'Geradeaus oder rechts fahren (sofern erlaubt). Merke: 2.42 = Rechtsabbiegen verboten, 2.43 = Linksabbiegen verboten.',
    },
    tip: {
      en: 'Common on Swiss avenues with central tram tracks to keep trams moving freely.',
      it: 'Molto diffuso sui viali svizzeri con binari del tram centrali.',
      de: 'Häufig auf städtischen Achsen mit Tramtrassee, um Rückstaus zu verhindern.',
    },
  },
  {
    id: 'prohib-no-uturn',
    ssvCode: 'SSV 2.46',
    category: 'prohibition',
    topic: 'priority',
    name: {
      en: 'No U-Turn (Wenden verboten)',
      it: 'Divieto di inversione di marcia',
      de: 'Wenden verboten',
    },
    summary: {
      en: 'Making a U-turn on the road is prohibited at this point or over the signed distance.',
      it: 'Inversione di marcia (a U) vietata in questo punto o sul tratto indicato.',
      de: 'Das Wenden ist an dieser Stelle oder auf der angegebenen Strecke verboten.',
    },
    rule: {
      en: 'You may still turn left into a side street or driveway unless SSV 2.43 (No Left Turn) is posted! U-turns are also banned without a sign on Autobahnen, Autostrassen, one-way streets, and in tunnels.',
      it: 'Puoi comunque svoltare a sinistra in una via laterale (salvo segnale 2.43)! L’inversione è vietata anche senza segnale in autostrada, sensi unici e gallerie.',
      de: 'Linksabbiegen in Seitenstrassen bleibt erlaubt (ausser 2.43 steht dort)! Ohne Signal ist Wenden u.a. auf Autobahnen, Einbahnstrassen und in Tunnels verboten.',
    },
    tip: {
      en: 'If a supplementary distance plaque (e.g. «500 m») sits below, the ban applies over that entire stretch.',
      it: 'Se sotto c’è un pannello con frecce e distanza (es. «500 m»), vale per tutto il tratto.',
      de: 'Mit Zusatztafel (z.B. «500 m» mit Pfeilen) gilt das Verbot auf dem gesamten Abschnitt.',
    },
  },
  {
    id: 'prohib-no-overtaking-trucks',
    ssvCode: 'SSV 2.45',
    category: 'prohibition',
    topic: 'motorways',
    name: {
      en: 'No Overtaking for Trucks (> 3.5 t)',
      it: 'Divieto di sorpasso per autocarri (> 3,5 t)',
      de: 'Überholen für Lastwagen verboten',
    },
    summary: {
      en: 'Prohibits heavy goods vehicles (> 3.5 t) from overtaking multi-track motor vehicles and trams.',
      it: 'Vieta agli autocarri (> 3,5 t) di sorpassare autoveicoli a più tracce e tram.',
      de: 'Untersagt schweren Sachentransport-Motorwagen (> 3.5 t) das Überholen mehrspuriger Fahrzeuge.',
    },
    rule: {
      en: 'Passenger cars (even with trailers!) and coaches/buses ARE still allowed to overtake here!',
      it: 'Le automobili (anche con rimorchio!) e gli autobus POSSONO continuare a sorpassare!',
      de: 'Personenwagen (auch mit Anhänger!) und Gesellschaftswagen/Busse DÜRFEN hier weiterhin überholen!',
    },
    tip: {
      en: 'Very common on uphill sections of Swiss Autobahnen to prevent «elephant races» between trucks.',
      it: 'Molto comune sulle salite delle autostrade svizzere.',
      de: 'Häufig auf Autobahn-Steigungen, um Elefantenrennen zu verhindern.',
    },
  },
  {
    id: 'prohib-end-30-zone',
    ssvCode: 'SSV 2.59.2',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'End of Tempo-30 Zone',
      it: 'Fine Zona 30',
      de: 'Ende der Tempo-30-Zone',
    },
    summary: {
      en: 'Marks the exit from a 30 km/h zone — general built-up speed (50 km/h) applies again.',
      it: 'Segnala l’uscita dalla Zona 30 — torna il limite generale di 50 km/h nell’abitato.',
      de: 'Hebt die Tempo-30-Zone auf — es gilt wieder das allgemeine Limit (innerorts 50 km/h).',
    },
    rule: {
      en: 'Greyed-out zone sign crossed by diagonal black stripes. Do not accelerate to 50 km/h until you have actually passed the sign!',
      it: 'Segnale di zona grigio barrato in diagonale: accelera a 50 km/h solo dopo aver superato il cartello!',
      de: 'Ausgegrautes Zonensignal mit Schrägbalken: Erst nach dem Passieren des Signals auf 50 km/h beschleunigen!',
    },
    tip: {
      en: 'Often placed directly before merging onto a priority road (look for Give Way / shark teeth!).',
      it: 'Spesso collocato appena prima dell’immissione su una strada principale (controlla i denti di squalo!).',
      de: 'Steht häufig direkt vor der Einmündung in eine Hauptstrasse (auf «Kein Vortritt» achten!).',
    },
  },
  {
    id: 'prohib-end-encounter-zone',
    ssvCode: 'SSV 2.59.6',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'End of Encounter Zone',
      it: 'Fine Zona d’incontro',
      de: 'Ende der Begegnungszone',
    },
    summary: {
      en: 'Ends the 20 km/h shared space and general pedestrian-everywhere priority.',
      it: 'Termina la zona condivisa a 20 km/h e la precedenza pedonale su tutta la strada.',
      de: 'Beendet die 20-km/h-Begegnungszone und den generellen Fussgängervortritt.',
    },
    rule: {
      en: 'General speed limit (typically 50 km/h innerorts) or the next signed zone applies once you pass this sign.',
      it: 'Torna in vigore il limite generale (di solito 50 km/h) o la nuova zona segnalata.',
      de: 'Nach diesem Signal gelten wieder die allgemeinen Regeln (meist 50 km/h innerorts).',
    },
    tip: {
      en: 'Watch out for pedestrians who may still be lingering near the boundary of the zone.',
      it: 'Fai comunque attenzione ai pedoni vicino al confine della zona.',
      de: 'Am Zonenrand trotzdem noch auf querende Fussgänger achten!',
    },
  },

  // === EXTRA MANDATORY SIGNS (2.xx Blue) ===
  {
    id: 'mand-straight-only',
    ssvCode: 'SSV 2.36',
    category: 'mandatory',
    topic: 'priority',
    name: {
      en: 'Proceed Straight Ahead Only',
      it: 'Direzione obbligatoria diritto',
      de: 'Geradeausfahren',
    },
    summary: {
      en: 'Vehicles must continue straight — turning left or right is forbidden.',
      it: 'I veicoli devono proseguire solo diritto — vietato svoltare a destra o sinistra.',
      de: 'Fahrzeuge dürfen weder nach rechts noch nach links abbiegen.',
    },
    rule: {
      en: 'Do not confuse with One-Way Street (SSV 4.08, which is a BLUE SQUARE)! A blue CIRCLE with an upward arrow means you MUST go straight at the intersection.',
      it: 'Non confonderlo con il Senso Unico (4.08, che è un QUADRATO blu)! Il CERCHIO blu con freccia in alto impone di andare solo diritto.',
      de: 'Nicht verwechseln mit Einbahnstrasse (SSV 4.08, blaues QUADRAT)! Der blaue KREIS (2.36) gebietet striktes Geradeausfahren.',
    },
    tip: {
      en: 'Classic visual distinction: Round blue = Mandatory action; Square blue = Information!',
      it: 'Distinzione visiva classica: Blu rotondo = Obbligo; Blu quadrato = Indicazione!',
      de: 'Grundregel: Rund & blau = Gebot; Eckig & blau = Hinweis!',
    },
  },
  {
    id: 'mand-pass-right',
    ssvCode: 'SSV 2.34',
    category: 'mandatory',
    topic: 'priority',
    name: {
      en: 'Keep Right (Pass Obstacle on Right)',
      it: 'Passaggio obbligatorio a destra',
      de: 'Hindernis rechts umfahren',
    },
    summary: {
      en: 'You must pass the traffic island, bollard, or obstacle strictly on its RIGHT side.',
      it: 'Devi superare l’isola spartitraffico o l’ostacolo obbligatoriamente sulla DESTRA.',
      de: 'Das Hindernis (z.B. Mittelinsel) muss zwingend rechts umfahren werden.',
    },
    rule: {
      en: 'Always mounted on pedestrian refuges, roundabout islands, and construction dividers. Passing on the left is illegal (SSV 2.35 points down-left for keeping left).',
      it: 'Collocato su isole salvagente, rotonde e cantieri. Passare a sinistra è vietato (2.35 indica sinistra).',
      de: 'Steht auf Schutzinseln, Kreiseln und Baustellen. Links vorbeifahren ist verboten (2.35 zeigt nach links unten).',
    },
    tip: {
      en: 'Watch for pedestrians standing on the central island right next to this sign!',
      it: 'Occhio ai pedoni fermi sull’isola salvagente proprio accanto a questo segnale!',
      de: 'Achte bei Schutzinseln immer auf wartende Fussgänger direkt neben dem Signal!',
    },
  },
  {
    id: 'mand-footpath',
    ssvCode: 'SSV 2.61',
    category: 'mandatory',
    topic: 'vulnerable',
    name: {
      en: 'Footpath (Fussweg)',
      it: 'Strada pedonale / Sentiero',
      de: 'Fussweg',
    },
    summary: {
      en: 'Reserved strictly for pedestrians — forbidden for cars, motorcycles, and adult cyclists.',
      it: 'Riservato ai pedoni — vietato ad auto, moto e ciclisti (salvo bambini fino a 12 anni).',
      de: 'Ausschliesslich für Fussgänger — für Autos, Motorräder und erwachsene Radfahrer verboten.',
    },
    rule: {
      en: 'Since 2021, children up to age 12 may ride bicycles on footpaths and sidewalks if no cycle path/lane exists (VRV Art. 41 Abs. 4), always yielding to pedestrians!',
      it: 'Dal 2021 i bambini fino a 12 anni possono andare in bici su marciapiedi e sentieri pedonali in assenza di pista ciclabile, dando sempre precedenza ai pedoni!',
      de: 'Seit 2021 dürfen Kinder bis 12 Jahre auf Trottoirs und Fusswegen Velo fahren, sofern kein Radweg vorhanden ist — stets mit Rücksicht auf Fussgänger!',
    },
    tip: {
      en: 'Watch out for kids on bikes crossing driveways along footpaths/sidewalks!',
      it: 'Attenzione ai bambini in bici che attraversano le uscite dai passi carrai!',
      de: 'Bei Ausfahrten immer auf Kinder auf Velos entlang von Trottoirs achten!',
    },
  },
  {
    id: 'mand-shared-cycle-foot',
    ssvCode: 'SSV 2.63.1',
    category: 'mandatory',
    topic: 'vulnerable',
    name: {
      en: 'Shared Cycle & Footpath',
      it: 'Pista ciclabile e pedonale comune',
      de: 'Gemeinsamer Rad- und Fussweg',
    },
    summary: {
      en: 'Shared path without separation — cyclists and pedestrians share the space with mutual respect.',
      it: 'Percorso condiviso senza separazione — ciclisti e pedoni convivono con rispetto reciproco.',
      de: 'Gemeinsame Verkehrsfläche ohne Trennung — gegenseitige Rücksichtnahme Pflicht.',
    },
    rule: {
      en: 'Cyclists MUST adapt speed to pedestrians and use their bell early; motor vehicles are strictly prohibited. (Contrast with SSV 2.63 which has a vertical white line separating bikes and pedestrians!)',
      it: 'I ciclisti DEVONO adeguare la velocità ai pedoni; vietato ai veicoli a motore. (Diverso da 2.63 che ha una linea verticale di separazione!)',
      de: 'Velos müssen ihr Tempo den Fussgängern anpassen; Autos verboten. (SSV 2.63 mit senkrechtem Strich trennt beide Flächen!)',
    },
    tip: {
      en: 'Remember the SSV difference: 2.63 = vertical divider (separated); 2.63.1 = stacked symbols, no divider (shared).',
      it: 'Differenza OSStr: 2.63 = linea verticale (separati); 2.63.1 = simboli sovrapposti (comune).',
      de: 'Merke: 2.63 = Trennstrich (getrennt); 2.63.1 = übereinander ohne Strich (gemeinsam).',
    },
  },

  // === EXTRA PRIORITY SIGNS (3.xx) ===
  {
    id: 'prio-subordinate-intersection',
    ssvCode: 'SSV 3.05',
    category: 'priority',
    topic: 'priority',
    name: {
      en: 'Priority at Next Intersection Only',
      it: 'Incrocio con strada senza precedenza',
      de: 'Verzweigung mit Strasse ohne Vortritt',
    },
    summary: {
      en: 'Grants you right of way ONLY at the very next intersection — not along the whole road!',
      it: 'Ti dà la precedenza SOLO al prossimo incrocio — non su tutta la strada!',
      de: 'Gibt dir NUR an der unmittelbar nächsten Verzweigung Vortritt — keine Hauptstrasse!',
    },
    rule: {
      en: 'Unlike the yellow diamond Hauptstrasse (3.03), priority ends immediately after this single intersection — expect Rechtsvortritt again at the following junction!',
      it: 'Diversamente dal rombo giallo (3.03), la precedenza finisce subito dopo questo singolo incrocio!',
      de: 'Anders als bei der Hauptstrasse (3.03) gilt der Vortritt nur für diese eine Verzweigung — danach wieder Rechtsvortritt!',
    },
    tip: {
      en: 'Classic exam contrast: 3.03 (yellow diamond) = ongoing priority; 3.05 (triangle arrow) = single intersection only.',
      it: 'Confronto d’esame: 3.03 (rombo giallo) = precedenza continua; 3.05 (triangolo) = solo questo incrocio.',
      de: 'Wichtiger Unterschied: 3.03 = durchgehender Vortritt; 3.05 = nur nächste Kreuzung.',
    },
  },
  {
    id: 'prio-st-andrews-cross',
    ssvCode: 'SSV 3.22',
    category: 'priority',
    topic: 'signals',
    name: {
      en: 'St. Andrew’s Cross (Railway Priority)',
      it: 'Croce di Sant’Andrea (Precedenza treni)',
      de: 'Einfaches Andreaskreuz',
    },
    summary: {
      en: 'Marks an immediate single-track railway crossing — trains ALWAYS have absolute priority!',
      it: 'Segnala un passaggio a livello immediato a un binario — i treni hanno precedenza assoluta!',
      de: 'Kennzeichnet einen einspurigen Bahnübergang — Schienenfahrzeuge haben absoluten Vortritt!',
    },
    rule: {
      en: 'Stop before the St. Andrew’s cross whenever a train approaches, red lights flash, or traffic ahead prevents you from clearing the tracks completely. (Double cross = SSV 3.23 for multi-track crossings — watch for a second train!)',
      it: 'Fermati prima della croce se arriva un treno, lampeggia il rosso o la coda impedisce di liberare i binari (doppia croce 3.23 = più binari!).',
      de: 'Vor dem Andreaskreuz halten bei nahendem Zug, Rotlicht oder Rückstau auf den Gleisen (doppeltes Kreuz 3.23 = mehrere Gleise!).',
    },
    tip: {
      en: 'A red-and-white St. Andrew’s cross is legally a PRIORITY sign (3.xx) in Switzerland!',
      it: 'In Svizzera la Croce di Sant’Andrea è classificata come segnale di PRECEDENZA (3.xx)!',
      de: 'Das Andreaskreuz zählt in der Schweiz offiziell zu den Vortrittssignalen (SSV 3.22)!',
    },
  },

  // === EXTRA INFORMATION SIGNS (4.xx) ===
  {
    id: 'info-end-autobahn',
    ssvCode: 'SSV 4.02',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'End of Motorway (Ende der Autobahn)',
      it: 'Fine autostrada',
      de: 'Ende der Autobahn',
    },
    summary: {
      en: 'Motorway rules and the 120 km/h limit end here — expect 80 km/h (or signed limit) and intersections!',
      it: 'Terminano le regole autostradali e il limite 120 km/h — torna 80 km/h (o limite indicato) e possibili incroci!',
      de: 'Autobahnregeln und 120 km/h enden — ab hier gelten wieder 80 km/h ausserorts (bzw. signalisiertes Limit) & Kreuzungen!',
    },
    rule: {
      en: 'Slow down smoothly before passing the sign! Many drivers suffer «speed blindness» after long Autobahn stretches and enter roundabouts or 50 km/h villages too fast.',
      it: 'Rallenta gradualmente prima del segnale: dopo molti km in autostrada si tende a sottovalutare la velocità!',
      de: 'Rechtzeitig Tempo abbauen — nach langen Autobahnfahrten unterschätzt man oft die eigene Geschwindigkeit!',
    },
    tip: {
      en: 'Watch immediately for oncoming traffic, cyclists, and pedestrian crossings.',
      it: 'Attenzione subito a traffico opposto, ciclisti e passaggi pedonali.',
      de: 'Sofort wieder mit Gegenverkehr, Velos und Fussgängern rechnen.',
    },
  },
  {
    id: 'info-end-autostrasse',
    ssvCode: 'SSV 4.04',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'End of Expressway (Ende der Autostrasse)',
      it: 'Fine semiautostrada',
      de: 'Ende der Autostrasse',
    },
    summary: {
      en: 'Expressway rules and the 100 km/h limit end here.',
      it: 'Terminano le regole della semiautostrada e il limite di 100 km/h.',
      de: 'Autostrassen-Regeln und 100 km/h enden ab diesem Signal.',
    },
    rule: {
      en: 'General speed drops to 80 km/h outside built-up areas (or 50 km/h if entering a town). Regular road users like cyclists and tractors may now share the road.',
      it: 'Il limite scende a 80 km/h fuori località (o 50 km/h negli abitati) e possono apparire ciclisti o trattori.',
      de: 'Generelles Limit sinkt auf 80 km/h ausserorts (oder 50 innerorts); auch Traktoren und Velos sind nun wieder möglich.',
    },
    tip: {
      en: 'Check your speedometer — 100 km/h to 80 km/h feels deceptively slow at first!',
      it: 'Controlla il tachimetro: passare da 100 a 80 km/h sembra lento ma i radar sono frequenti!',
      de: 'Blick auf den Tacho werfen — kurz nach dem Ende stehen häufig Geschwindigkeitskontrollen!',
    },
  },
  {
    id: 'info-breakdown-bay',
    ssvCode: 'SSV 4.16',
    category: 'information',
    topic: 'special',
    name: {
      en: 'Emergency Breakdown Bay (Pannenbucht)',
      it: 'Piazzola di sosta d’emergenza',
      de: 'Abstellplatz für Pannenfahrzeuge',
    },
    summary: {
      en: 'Dedicated emergency lay-by on motorways, Autostrassen, and tunnels (strictly emergencies only!).',
      it: 'Piazzola dedicata esclusivamente a panne ed emergenze in autostrada, semiautostrada e galleria.',
      de: 'Nothalteplatz auf Autobahnen, Autostrassen und in Tunnels — ausschliesslich für Pannen & Notfälle!',
    },
    rule: {
      en: 'Never use for rest breaks, phone calls, or picnics! Swiss law bonus (VRV Art. 23 Abs. 2): if your broken-down car is parked COMPLETELY inside a signed breakdown bay (4.16), you do NOT need to walk along the carriageway to place the warning triangle!',
      it: 'Mai usarla per pause o telefonate! Nota legale (ONC art. 23 cpv. 2): se l’auto in panne è interamente dentro la piazzola segnalata (4.16), NON serve collocare il triangolo sulla carreggiata!',
      de: 'Nie für Pausen oder Telefonate nutzen! Wichtig (VRV Art. 23 Abs. 2): Steht das Pannenfahrzeug vollständig in einer signalisierten Pannenbucht (4.16), muss das Pannendreieck NICHT aufgestellt werden!',
    },
    tip: {
      en: 'Inside tunnels, emergency bays usually have an SOS phone and fire extinguisher.',
      it: 'In galleria le piazzole dispongono quasi sempre di telefono SOS ed estintore.',
      de: 'In Tunnels findest du in der Pannenbucht meist Notruftelefon und Feuerlöscher.',
    },
  },
  {
    id: 'info-parking',
    ssvCode: 'SSV 4.17',
    category: 'information',
    topic: 'parking',
    name: {
      en: 'Parking Permitted (Parkieren gestattet)',
      it: 'Parcheggio consentito',
      de: 'Parkieren gestattet',
    },
    summary: {
      en: 'Marks an official public parking area (check supplementary plates for fees or time limits!).',
      it: 'Indica un parcheggio pubblico consentito (controlla pannelli integrativi per tariffe o limiti di tempo!).',
      de: 'Kennzeichnet Parkplätze (Zusatztafeln für Gebührenpflicht oder Zeitbeschränkungen beachten!).',
    },
    rule: {
      en: 'Park strictly within painted white lines and check whether a ticket meter, parking app, or time restriction applies via plates underneath.',
      it: 'Parcheggia rigorosamente entro le linee bianche e verifica eventuali parcometri o limiti orari sotto il cartello.',
      de: 'Strikt innerhalb der weissen Felder parkieren und auf Parkuhren, Apps oder Zusatztafeln achten.',
    },
    tip: {
      en: 'Plain «P» (4.17) = white zone / general parking; «P» with parking disc icon (4.18) = Blue Zone!',
      it: '«P» semplice (4.17) = parcheggio generico/zona bianca; «P» con disco orario (4.18) = Zona Blu!',
      de: 'Nur «P» (4.17) = allgemeines Parkieren; «P» mit Parkscheibe (4.18) = Blaue Zone!',
    },
  },
  {
    id: 'info-village-main',
    ssvCode: 'SSV 4.27',
    category: 'information',
    topic: 'speeds',
    name: {
      en: 'Built-Up Area on Main Road (Blue)',
      it: 'Inizio località su strada principale (Blu)',
      de: 'Ortsbeginn auf Hauptstrassen (Blau)',
    },
    summary: {
      en: 'Blue village name sign — marks a town along a Swiss Main Road (Hauptstrasse).',
      it: 'Cartello blu di località — indica un paese lungo una Strada Principale svizzera.',
      de: 'Blaue Ortstafel — kennzeichnet eine Ortschaft an einer Hauptstrasse.',
    },
    rule: {
      en: 'Marks the start of built-up area rules (typically paired with «50 Generell» where dense buildings begin). Blue confirms you are on a Hauptstrasse.',
      it: 'Segnala l’inizio dell’abitato lungo una strada principale (abbinato di norma al limite «50 Generale» dove inizia l’edificato).',
      de: 'Zeigt die Ortschaft an einer Hauptstrasse an (Tempo 50 Generell gilt ab dem Signal «Höchstgeschwindigkeit 50 Generell», meist direkt kombiniert).',
    },
    tip: {
      en: 'Compare with SSV 4.29 (white village sign = secondary road / Nebenstrasse)!',
      it: 'Confronta con 4.29 (cartello bianco = strada secondaria)!',
      de: 'Vergleiche mit SSV 4.29 (weisse Ortstafel = Nebenstrasse)!',
    },
  },
  {
    id: 'info-village-secondary',
    ssvCode: 'SSV 4.29',
    category: 'information',
    topic: 'speeds',
    name: {
      en: 'Built-Up Area on Secondary Road (White)',
      it: 'Inizio località su strada secondaria (Bianco)',
      de: 'Ortsbeginn auf Nebenstrassen (Weiss)',
    },
    summary: {
      en: 'White village name sign — marks a town along a Secondary Road (Nebenstrasse).',
      it: 'Cartello bianco di località — indica un paese lungo una Strada Secondaria.',
      de: 'Weisse Ortstafel — kennzeichnet eine Ortschaft an einer Nebenstrasse.',
    },
    rule: {
      en: 'On secondary roads (white signs), expect unmarked intersections with right-before-left (Rechtsvortritt) and narrow village streets!',
      it: 'Sulle strade secondarie (cartelli bianchi) attenditi incroci con precedenza da destra e vie strette!',
      de: 'Auf Nebenstrassen (weisse Tafeln) besonders auf Rechtsvortritt und engere Dorfstrassen achten!',
    },
    tip: {
      en: 'In Switzerland, «50 Generell» is signaled explicitly — town signs alone give the locality name & road type.',
      it: 'In Svizzera il limite «50 Generale» è segnalato con cartello rotondo 50 — la tavola blu/bianca indica località e tipo di strada.',
      de: 'Wichtig in der Schweiz: Anders als in Deutschland löst die Ortstafel allein noch kein Tempo 50 aus — dafür steht das runde Signal «50 Generell»!',
    },
  },
  {
    id: 'info-lane-reduction',
    ssvCode: 'SSV 4.77',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'Lane Reduction (Zipper Merge Ahead)',
      it: 'Riduzione di corsia (Principio della cerniera)',
      de: 'Anzeige der Fahrstreifen (Spurabbau)',
    },
    summary: {
      en: 'Shows that one lane ends ahead — triggers the mandatory Swiss Zipper Merge!',
      it: 'Indica la chiusura di una corsia — attiva il principio obbligatorio della cerniera!',
      de: 'Zeigt den Wegfall einer Spur — hier gilt das obligatorische Reissverschlussprinzip!',
    },
    rule: {
      en: 'Since 01.01.2021 (VRV Art. 8 Abs. 5), vehicles on the ending lane must drive to the end of the lane, and drivers on the continuing lane MUST open a gap so vehicles merge alternately 1-by-1.',
      it: 'Dal 1.1.2021 (ONC art. 8 cpv. 5) chi è sulla corsia che chiude avanza fino alla fine e chi resta sulla corsia continua DEVE far inserire un veicolo alternandosi 1-a-1.',
      de: 'Seit 1.1.2021 (VRV Art. 8 Abs. 5): Auf der endenden Spur bis ganz nach vorne fahren; auf der weiterführenden Spur zwingend 1:1 einfädeln lassen!',
    },
    tip: {
      en: 'Do NOT merge hundreds of meters early — it causes longer tailbacks!',
      it: 'Non rientrare centinaia di metri prima: allungheresti inutilmente la coda!',
      de: 'Nicht zu früh einspuren — das verlängert den Rückstau unnötig!',
    },
  },

  // === SUPPLEMENTARY PLAQUES (5.xx) ===
  {
    id: 'supp-bending-priority',
    ssvCode: 'SSV 5.09',
    category: 'supplementary',
    topic: 'priority',
    name: {
      en: 'Direction of Priority Road (Bending Main Road)',
      it: 'Direzione della strada principale',
      de: 'Richtung der Hauptstrasse (Abknickend)',
    },
    summary: {
      en: 'Mounted below Priority/Give Way/Stop signs to show a priority road that curves left or right.',
      it: 'Posto sotto i segnali di precedenza per indicare una strada principale che curva a destra o sinistra.',
      de: 'Zusatztafel unter Vortrittssignalen: Zeigt den Verlauf einer abknickenden Hauptstrasse.',
    },
    rule: {
      en: 'Thick line = Priority road; thin lines = subordinate side roads. You MUST use your turn signal whenever following the thick line around the bend! If driving straight off the priority road, do NOT signal.',
      it: 'Linea spessa = Strada principale; linee sottili = strade secondarie. DEVI mettere la freccia seguendo la curva della linea spessa! Proseguendo dritto fuori dalla principale NON metti la freccia.',
      de: 'Dicke Linie = Hauptstrasse; dünne Linien = Nebenstrassen. Wer der abknickenden Hauptstrasse folgt, MUSS blinken! Wer geradeaus wegfährt, blinkt nicht.',
    },
    tip: {
      en: 'If leaving the bending priority road straight ahead, you yield to oncoming vehicles staying on the thick line.',
      it: 'Se lasci la strada principale andando dritto, cedi la precedenza a chi viene di fronte restando sulla linea spessa.',
      de: 'Wer die abknickende Hauptstrasse geradeaus verlässt, lässt Gegenverkehr auf der dicken Linie durch.',
    },
  },
  {
    id: 'supp-bike-right-on-red',
    ssvCode: 'SSV 5.18',
    category: 'supplementary',
    topic: 'signals',
    name: {
      en: 'Right Turn on Red for Cyclists & Mopeds',
      it: 'Svolta a destra col rosso per ciclisti e ciclomotori',
      de: 'Rechtsabbiegen bei Rot für Radfahrer',
    },
    summary: {
      en: 'Black plaque with yellow bicycle & arrow beside a traffic light (introduced 2021).',
      it: 'Targhetta nera con bici gialla e freccia accanto al semaforo (introdotta nel 2021).',
      de: 'Schwarze Zusatztafel mit gelbem Velo & Pfeil neben der Ampel (seit 2021).',
    },
    rule: {
      en: 'Allows bicycles, e-bikes, and mopeds — and ONLY them, NEVER cars or motorcycles! — to turn right at a red light while yielding to all pedestrians and green cross traffic (SSV Art. 69a).',
      it: 'Permette SOLO a bici, e-bike e ciclomotori (MAI auto o moto!) di svoltare a destra col rosso dando precedenza a pedoni e traffico col verde (OSStr art. 69a).',
      de: 'Erlaubt NUR Velos, E-Bikes und Mofas (NIE Autos oder Motorrädern!) das vorsichtige Rechtsabbiegen bei Rot — ohne Vortritt gegenüber Fussgängern und Querverkehr (SSV Art. 69a).',
    },
    tip: {
      en: 'As a car driver stopping at red on the right lane, leave room on the right for cyclists when safe!',
      it: 'Da automobilista fermo al rosso, lascia se possibile un po’ di spazio a destra per i ciclisti!',
      de: 'Als Autofahrer am Rotlicht wenn möglich rechts genügend Platz für Velos lassen!',
    },
  },
];
