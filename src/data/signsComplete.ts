import type { RoadSign } from '../types';

export const COMPLETE_ROAD_SIGNS: RoadSign[] = [
  // === WARNING SIGNS (1.xx) ===
  {
    id: 'warning-curve-left',
    ssvCode: 'SSV 1.02',
    category: 'warning',
    topic: 'maneuvers',
    name: {
      en: 'Sharp Left Bend',
      it: 'Curva a sinistra',
      de: 'Linkskurve',
    },
    summary: {
      en: 'Warns of a sharp or blind curve curving to the left.',
      it: 'Segnala una curva pronunciata o poco visibile verso sinistra.',
      de: 'Warnt vor einer engen oder unübersichtlichen Kurve nach links.',
    },
    rule: {
      en: 'Reduce speed before entering the curve, keep strictly on the right side of your lane, and never overtake inside a blind bend.',
      it: 'Rallenta prima della curva, tieni rigorosamente la destra e non sorpassare mai in curva cieca.',
      de: 'Vor der Kurve Tempo reduzieren, strikt rechts fahren und in unübersichtlichen Kurven niemals überholen.',
    },
    tip: {
      en: 'Remember VKU physics: doubling your entry speed quadruples centrifugal force pushing you into oncoming traffic!',
      it: 'Ricorda la fisica VKU: raddoppiare la velocità quadruplica la forza centrifuga verso la corsia opposta!',
      de: 'VKU-Physik: Doppeltes Tempo bedeutet die vierfache Fliehkraft Richtung Gegenfahrbahn!',
    },
  },
  {
    id: 'warning-double-curve-right',
    ssvCode: 'SSV 1.03',
    category: 'warning',
    topic: 'maneuvers',
    name: {
      en: 'Double Bend (First to Right)',
      it: 'Doppia curva (prima a destra)',
      de: 'Doppelkurve (erste nach rechts)',
    },
    summary: {
      en: 'Warns of two or more successive sharp curves, starting with a right bend.',
      it: 'Segnala una serie di curve pericolose, la prima verso destra.',
      de: 'Warnt vor aufeinanderfolgenden engen Kurven, beginnend mit einer Rechtskurve.',
    },
    rule: {
      en: 'Adapt speed for the entire series of bends, keep far right, and do not start overtaking until clear visibility returns.',
      it: 'Adegua la velocità per l’intera sequenza di curve, mantieni la destra e non sorpassare.',
      de: 'Geschwindigkeit für die gesamte Kurvenfolge anpassen, rechts bleiben und Überholmanöver unterlassen.',
    },
    tip: {
      en: 'Watch out for sudden weight transfer between the first right bend and the immediate left bend on wet Alpine roads.',
      it: 'Attenzione al cambio di carico tra la prima e la seconda curva su strade alpine bagnate.',
      de: 'Achte auf Lastwechsel zwischen Rechts- und Linkskurve, besonders auf nassen Passstrassen.',
    },
  },
  {
    id: 'warning-narrows-right',
    ssvCode: 'SSV 1.08',
    category: 'warning',
    topic: 'priority',
    name: {
      en: 'Road Narrows on Right',
      it: 'Strettoia a destra',
      de: 'Verengung rechts',
    },
    summary: {
      en: 'Warns that the roadway narrows specifically from the right side.',
      it: 'Segnala che la carreggiata si restringe sul lato destro.',
      de: 'Warnt davor, dass die Fahrbahn auf der rechten Seite schmaler wird.',
    },
    rule: {
      en: 'Slow down, watch cyclists/pedestrians forced toward the center, and prepare for oncoming vehicles if lanes cannot pass side by side.',
      it: 'Rallenta, presta attenzione a ciclisti o pedoni che si spostano verso il centro e valuta il traffico contrario.',
      de: 'Tempo reduzieren, auf Velos/Fussgänger achten und bei Gegenverkehr nötigenfalls anhalten.',
    },
    tip: {
      en: 'If your lane ends and forces you into a neighboring lane, apply the zipper principle (Reissverschlussprinzip) at the merge point.',
      it: 'Se la corsia termina e confluisce in quella adiacente, applica il principio della cerniera al punto di restringimento.',
      de: 'Fällt ein Fahrstreifen weg, gilt am Ende der Verengung das Reissverschlussprinzip.',
    },
  },
  {
    id: 'warning-gravel',
    ssvCode: 'SSV 1.12',
    category: 'warning',
    topic: 'maneuvers',
    name: {
      en: 'Loose Gravel (Rollsplitt)',
      it: 'Ghiaia / Pietrisco',
      de: 'Rollsplitt',
    },
    summary: {
      en: 'Warns of loose chippings or gravel on the road surface.',
      it: 'Avverte della presenza di ghiaia o pietrisco smosso sulla carreggiata.',
      de: 'Warnt vor losem Splitt auf der Fahrbahn.',
    },
    rule: {
      en: 'Reduce speed significantly, increase following distance, and avoid hard braking or abrupt steering to prevent skidding and stone chips.',
      it: 'Riduci sensibilmente la velocità, aumenta la distanza di sicurezza ed evita frenate o sterzate brusche.',
      de: 'Tempo stark drosseln, Abstand vergrössern und abruptes Bremsen oder Lenken vermeiden (Schleuder- & Steinschlaggefahr).',
    },
    tip: {
      en: 'Common after Swiss summer road resurfacing — extra hazardous for motorcycles and cyclists.',
      it: 'Frequente dopo i lavori di asfaltatura estivi — particolarmente pericoloso per moto e bici.',
      de: 'Häufig nach Belagssanierungen im Sommer — besonders gefährlich für Motorräder und Velos.',
    },
  },
  {
    id: 'warning-rail-markers',
    ssvCode: 'SSV 1.17 (alt)',
    category: 'warning',
    topic: 'signals',
    name: {
      en: 'Railway Approach Markers (3 / 2 / 1 Bars)',
      it: 'Pannelli distanziometrici passaggio a livello',
      de: 'Distanzbaken Bahnübergang (3 / 2 / 1 Streifen)',
    },
    summary: {
      en: 'Countdown markers with 3, 2, then 1 red diagonal stripe announcing a railway crossing ahead.',
      it: 'Pannelli con 3, 2 e 1 barra rossa diagonale che scandiscono l’avvicinamento al passaggio a livello.',
      de: 'Baken mit 3, 2 und 1 roten Schrägbalken kündigen in Drittel-Abständen einen Bahnübergang an.',
    },
    rule: {
      en: 'Slow down progressively as you pass the 3-bar, 2-bar, and 1-bar markers (~240 / 160 / 80 m outside towns). Never overtake approaching a level crossing.',
      it: 'Rallenta progressivamente passando le 3, 2 e 1 barre (~240 / 160 / 80 m fuori località). Non sorpassare mai vicino al passaggio a livello.',
      de: 'Tempo schrittweise abbauen (3/2/1 Balken ≈ 240 / 160 / 80 m ausserorts) und vor Bahnübergängen nie überholen.',
    },
    tip: {
      en: 'Formally retired from SSV Annex 2 in 2016, but still encountered on older rural Swiss roads and international border routes!',
      it: 'Rimosso formalmente dall’Allegato 2 OSStr nel 2016, ma ancora presente su strade extraurbane e di confine!',
      de: 'Seit 2016 formell aus Anhang 2 SSV gestrichen, aber auf älteren Land- & Grenzstrassen noch anzutreffen!',
    },
  },
  {
    id: 'warning-livestock',
    ssvCode: 'SSV 1.25',
    category: 'warning',
    topic: 'alpine',
    name: {
      en: 'Domestic Animals / Livestock',
      it: 'Animali domestici / Bestiame',
      de: 'Tiere (Vieh / Nutztiere)',
    },
    summary: {
      en: 'Warns of grazing cattle, sheep, or livestock crossing the road (distinct from wildlife 1.24).',
      it: 'Avverte della presenza di mucche, pecore o bestiame sulla carreggiata (diverso da selvaggina 1.24).',
      de: 'Warnt vor Kühen, Schafen oder Viehtrieb auf der Fahrbahn (anders als Wildwechsel 1.24).',
    },
    rule: {
      en: 'Slow down, be ready to stop, do not honk or rev the engine near animals, and follow instructions from herders.',
      it: 'Rallenta, preparati a fermarti, non suonare il clacson vicino agli animali e segui le indicazioni dei pastori.',
      de: 'Langsam fahren, bremsbereit sein, Tiere nicht durch Hupen erschrecken und Zeichen der Begleitpersonen befolgen.',
    },
    tip: {
      en: 'Very frequent on Swiss Alpine passes during Alpabzug / Alpaufzug in spring and autumn!',
      it: 'Molto frequente sui passi alpini svizzeri durante la transumanza (Alpabzug) in primavera e autunno!',
      de: 'Auf Schweizer Alpenpässen während Alpauf- und Alpabzug sehr häufig — Geduld bewahren!',
    },
  },
  {
    id: 'warning-aircraft',
    ssvCode: 'SSV 1.28',
    category: 'warning',
    topic: 'safety',
    name: {
      en: 'Low-Flying Aircraft',
      it: 'Aerei a bassa quota',
      de: 'Flugzeuge',
    },
    summary: {
      en: 'Warns of low-flying airplanes near airfields or runways.',
      it: 'Segnala aerei in decollo o atterraggio a bassa quota vicino a un aeroporto.',
      de: 'Warnt vor tief fliegenden Flugzeugen in der Nähe von Flugplätzen.',
    },
    rule: {
      en: 'Stay focused on the road — do not get startled by sudden engine noise or shadows, and obey any airfield runway red traffic lights.',
      it: 'Resta concentrato sulla strada senza farti sorprendere dal rumore improvviso e rispetta eventuali semafori di pista.',
      de: 'Nicht durch plötzlichen Fluglärm erschrecken lassen, Blick auf der Strasse behalten und Flugplatz-Ampeln beachten.',
    },
    tip: {
      en: 'In Switzerland (e.g. Meiringen / Sion / Ambri), some public roads literally cross military or regional runways controlled by barriers!',
      it: 'In Svizzera (es. Meiringen / Ambri) alcune strade attraversano piste aeree regolate da barriere!',
      de: 'In der Schweiz (z. B. Meiringen) queren Strassen teils direkt Flugpisten mit Barrieren!',
    },
  },
  {
    id: 'warning-crosswind',
    ssvCode: 'SSV 1.29',
    category: 'warning',
    topic: 'maneuvers',
    name: {
      en: 'Strong Crosswind (Seitenwind)',
      it: 'Forte vento laterale',
      de: 'Seitenwind',
    },
    summary: {
      en: 'Warns of sudden strong gusts from the side (bridges, valleys, tunnel exits).',
      it: 'Avverte di forti raffiche laterali su ponti, viadotti, vallate o uscite di gallerie.',
      de: 'Warnt vor plötzlichen starken Seitenwindböen (Brücken, Täler, Tunnelportale).',
    },
    rule: {
      en: 'Hold the steering wheel firmly with both hands, reduce speed, and leave extra lateral clearance when overtaking trucks or cyclists.',
      it: 'Tieni il volante saldamente con entrambe le mani, rallenta e lascia più margine laterale sorpassando camion o ciclisti.',
      de: 'Lenkrad fest mit beiden Händen halten, Tempo reduzieren und beim Überholen von LKW/Velos mehr Seitenabstand lassen.',
    },
    tip: {
      en: 'Watch out for Föhn winds on Swiss north-south motorway viaducts (A2 / A13) — trailers and high vans are especially vulnerable!',
      it: 'Attenzione al Föhn sui viadotti autostradali A2/A13 — rimorchi e furgoni alti sono molto esposti!',
      de: 'Bei Föhn auf A2/A13-Viadukten besonders gefährlich für Anhänger, Camper und hohe Lieferwagen!',
    },
  },

  // === PROHIBITIONS & MANDATORY (2.xx) ===
  {
    id: 'prohib-no-mopeds',
    ssvCode: 'SSV 2.06',
    category: 'prohibition',
    topic: 'special',
    name: {
      en: 'No Mopeds / Fast E-Bikes (45 km/h)',
      it: 'Divieto ai ciclomotori ed e-bike veloci (45 km/h)',
      de: 'Verbot für Motorfahrräder (inkl. schnelle E-Bikes)',
    },
    summary: {
      en: 'Prohibits mopeds and fast S-Pedelecs (45 km/h, yellow plate) with engine running.',
      it: 'Vieta il transito a ciclomotori ed e-bike veloci (45 km/h, targa gialla) a motore acceso.',
      de: 'Verbietet die Durchfahrt für Mofas und schnelle E-Bikes (45 km/h) mit laufendem Motor.',
    },
    rule: {
      en: 'Mopeds and fast e-bikes (45 km/h) may not enter with motor assistance; standard bicycles and slow 25 km/h e-bikes remain permitted unless also barred.',
      it: 'Ciclomotori ed e-bike veloci non possono circolare con motore attivo; bici ed e-bike 25 km/h restano ammesse salvo altro divieto.',
      de: 'Mofas und schnelle E-Bikes (45 km/h) dürfen mit Motor nicht einfahren; normale Velos & langsame E-Bikes (25 km/h) sind erlaubt.',
    },
    tip: {
      en: 'Common on quiet park/forest paths where bicycles are welcome but motorized mopeds and 45 km/h e-bikes are excluded.',
      it: 'Frequente nei parchi e sentieri dove le bici sono ammesse ma i ciclomotori no.',
      de: 'Häufig auf Naherholungswegen, wo normale Velos erlaubt, aber schnelle E-Bikes/Mofas verboten sind.',
    },
  },
  {
    id: 'prohib-no-trailers',
    ssvCode: 'SSV 2.08',
    category: 'prohibition',
    topic: 'vehicle',
    name: {
      en: 'No Trailers',
      it: 'Divieto ai veicoli con rimorchio',
      de: 'Verbot für Anhänger',
    },
    summary: {
      en: 'Prohibits motor vehicles towing any trailer (except semi-trailers/agricultural if specified).',
      it: 'Vieta il transito a tutti gli autoveicoli che trainano un rimorchio.',
      de: 'Verbietet Motorwagen das Mitführen von Anhängern (ausser Sattelanhänger).',
    },
    rule: {
      en: 'If a weight is shown on the trailer silhouette (e.g. 2 t), only trailers exceeding that permissible gross weight are prohibited.',
      it: 'Se sul rimorchio è indicato un peso (es. 2 t), il divieto vale solo per rimorchi che superano tale peso totale.',
      de: 'Steht eine Gewichtsangabe im Anhänger-Symbol, gilt das Verbot nur für Anhänger über diesem Gesamtgewicht.',
    },
    tip: {
      en: 'Frequently posted before steep Swiss mountain passes with tight hairpins (e.g. Susten, Grimsel, Tremola).',
      it: 'Spesso presente prima di passi alpini ripidi con tornanti stretti.',
      de: 'Oft vor steilen Schweizer Passstrassen mit engen Spitzkehren signalisiert.',
    },
  },
  {
    id: 'prohib-water-pollutants',
    ssvCode: 'SSV 2.11',
    category: 'prohibition',
    topic: 'eco',
    name: {
      en: 'No Water-Polluting Cargo',
      it: 'Divieto ai veicoli con merci inquinanti per le acque',
      de: 'Verbot für Fahrzeuge mit wassergefährdender Ladung',
    },
    summary: {
      en: 'Prohibits vehicles carrying liquids or cargo that could contaminate groundwater/lakes.',
      it: 'Vieta l’accesso a veicoli che trasportano sostanze pericolose per le falde acquifere.',
      de: 'Verbietet Fahrzeugen mit wassergefährdender Ladung die Einfahrt in Grundwasserschutzzonen.',
    },
    rule: {
      en: 'Applies in Swiss groundwater protection zones (Grundwasserschutzzonen) and beside drinking-water reservoirs.',
      it: 'Vige nelle zone svizzere di protezione delle acque sotterranee e vicino a laghi potabili.',
      de: 'Gilt zum Schutz von Trinkwasserfassungen und Grundwassergebieten in der ganzen Schweiz.',
    },
    tip: {
      en: 'Recognize it immediately by the orange tank vehicle above two blue wavy water lines!',
      it: 'Riconoscibile subito dal camion cisterna arancione sopra due onde blu!',
      de: 'Sofort erkennbar am orangen Tankfahrzeug über zwei blauen Wellenlinien!',
    },
  },
  {
    id: 'prohib-max-axle-weight',
    ssvCode: 'SSV 2.17',
    category: 'prohibition',
    topic: 'vehicle',
    name: {
      en: 'Maximum Axle Weight',
      it: 'Peso massimo per asse',
      de: 'Achsdruck (Höchstgewicht pro Achse)',
    },
    summary: {
      en: 'Prohibits vehicles whose actual load on any single axle exceeds the posted limit.',
      it: 'Vieta il transito a veicoli il cui carico effettivo su un singolo asse supera il valore indicato.',
      de: 'Verbietet Fahrzeuge, deren tatsächliche Achslast den angegebenen Wert überschreitet.',
    },
    rule: {
      en: 'Refers to the ACTUAL axle weight (not total vehicle weight) to protect fragile bridges and road foundations.',
      it: 'Si riferisce al peso EFFETTIVO sull’asse (non al peso totale del veicolo), per proteggere ponti e manto stradale.',
      de: 'Massgebend ist die tatsächliche Last auf einer einzelnen Achse (Schutz von Brücken & Strassenbelag).',
    },
    tip: {
      en: 'Compare with SSV 2.16 (Total Weight): 2.17 always shows the pair of wheels + axle under the number!',
      it: 'Confronta con 2.16 (peso totale): il 2.17 mostra sempre l’asse con due ruote sotto il numero!',
      de: 'Unterschied zu 2.16 (Höchstgewicht): 2.17 zeigt unten das Achsen-Symbol mit zwei Rädern!',
    },
  },
  {
    id: 'prohib-max-width',
    ssvCode: 'SSV 2.18',
    category: 'prohibition',
    topic: 'vehicle',
    name: {
      en: 'Maximum Width (Höchstbreite)',
      it: 'Larghezza massima',
      de: 'Höchstbreite',
    },
    summary: {
      en: 'Prohibits vehicles whose total width (including mirrors/load) exceeds the posted figure.',
      it: 'Vieta il transito ai veicoli la cui larghezza effettiva (specchietti/carico inclusi) supera il valore indicato.',
      de: 'Verbietet Fahrzeuge, deren tatsächliche Breite (inkl. Spiegel & Ladung) den Wert übersteigt.',
    },
    rule: {
      en: 'Common on narrow Autobahn roadworks left lanes (e.g. 2.0 m — many modern SUVs with mirrors exceed 2.0 m!) and medieval Swiss town gates.',
      it: 'Molto comune sulle corsie sinistre di cantiere autostradale (es. 2,0 m — molti SUV moderni con specchietti superano 2,0 m!).',
      de: 'Sehr häufig auf linken Autobahn-Baustellenspuren (z. B. 2.0 m — viele moderne SUVs sind inkl. Spiegel breiter!).',
    },
    tip: {
      en: 'Always know your car’s ACTUAL width including mirrors (often 2.05–2.15 m), not just the body width in the Fahrzeugausweis!',
      it: 'Conosci la larghezza REALE della tua auto inclusi gli specchietti (spesso 2,05–2,15 m)!',
      de: 'Breite im Fahrzeugausweis ist OHNE Aussenspiegel — bei 2.0-m-Baustellenspuren im Zweifel rechts bleiben!',
    },
  },
  {
    id: 'prohib-max-length',
    ssvCode: 'SSV 2.20',
    category: 'prohibition',
    topic: 'vehicle',
    name: {
      en: 'Maximum Length (Höchstlänge)',
      it: 'Lunghezza massima',
      de: 'Höchstlänge',
    },
    summary: {
      en: 'Prohibits vehicles or car+trailer combinations longer than the posted length.',
      it: 'Vieta il transito a veicoli o convogli (auto + rimorchio) più lunghi del valore indicato.',
      de: 'Verbietet Fahrzeuge oder Fahrzeugkombinationen (inkl. Anhänger), die länger als angegeben sind.',
    },
    rule: {
      en: 'Includes any attached trailer and protruding cargo. Frequently posted before tight mountain hairpin bends and narrow village corners.',
      it: 'Include eventuali rimorchi e carichi sporgenti. Frequente prima di tornanti alpini stretti o borghi storici.',
      de: 'Gilt für die gesamte Länge inkl. Anhänger und Ladung — häufig vor engen Kehren und Altstädten.',
    },
    tip: {
      en: 'Remember: a 4.6 m car towing a 6 m caravan is already > 10 m long!',
      it: 'Ricorda: un’auto da 4,6 m con roulotte da 6 m supera già i 10 m di lunghezza!',
      de: 'Bedenke: Ein PW mit Wohnwagen überschreitet schnell 10 Meter Gesamtlänge!',
    },
  },
  {
    id: 'prohib-no-right-turn',
    ssvCode: 'SSV 2.42',
    category: 'prohibition',
    topic: 'signals',
    name: {
      en: 'No Right Turn',
      it: 'Divieto di svolta a destra',
      de: 'Abbiegen nach rechts verboten',
    },
    summary: {
      en: 'Prohibits turning right at the upcoming intersection.',
      it: 'Vieta di svoltare a destra all’incrocio successivo.',
      de: 'Verbietet das Rechtsabbiegen an der nächsten Verzweigung.',
    },
    rule: {
      en: 'You may continue straight ahead or turn left (if permitted), but must not turn right into the side street.',
      it: 'Puoi proseguire diritto o svoltare a sinistra (se consentito), ma non a destra.',
      de: 'Geradeausfahren oder Linksabbiegen (sofern zulässig) bleiben erlaubt, Rechtsabbiegen ist verboten.',
    },
    tip: {
      en: 'Often placed ahead of one-way streets, bus lanes, or pedestrian zones branching off to the right.',
      it: 'Spesso collocato prima di sensi unici, corsie bus o zone pedonali sulla destra.',
      de: 'Oft vor Einbahnstrassen, Busfahrbahnen oder Fussgängerzonen auf der rechten Seite.',
    },
  },
  {
    id: 'prohib-end-speed-50',
    ssvCode: 'SSV 2.53',
    category: 'prohibition',
    topic: 'speeds',
    name: {
      en: 'End of Speed Limit (e.g. 50)',
      it: 'Fine del limite di velocità (es. 50)',
      de: 'Ende der Höchstgeschwindigkeit (z. B. 50)',
    },
    summary: {
      en: 'Cancels the specific posted speed limit and restores the general Swiss speed limit.',
      it: 'Revoca il limite di velocità specifico e ripristina il limite generale svizzero.',
      de: 'Hebt die vorher signalisierte Höchstgeschwindigkeit auf — es gilt wieder das generelle Limit.',
    },
    rule: {
      en: 'Unlike SSV 2.58 («Freie Fahrt»), this sign ONLY ends the indicated speed limit (other restrictions such as No Overtaking stay active!).',
      it: 'A differenza del 2.58 («Fine limitazioni»), questo segnale revoca SOLO il limite di velocità indicato (altri divieti come il divieto di sorpasso restano validi!).',
      de: 'Im Gegensatz zu 2.58 («Freie Fahrt») hebt 2.53 NUR die genannte Tempolimite auf (z. B. Überholverbote bleiben bestehen!).',
    },
    tip: {
      en: 'Classic Swiss exam trap: SSV 2.53 does NOT cancel an active No Overtaking sign!',
      it: 'Classico trabocchetto d’esame: il 2.53 NON annulla un divieto di sorpasso attivo!',
      de: 'Prüfungsklassiker: SSV 2.53 hebt ein bestehendes Überholverbot NICHT auf!',
    },
  },
  {
    id: 'prohib-pedestrian-zone',
    ssvCode: 'SSV 2.59.3',
    category: 'prohibition',
    topic: 'vulnerable',
    name: {
      en: 'Pedestrian Zone (Fussgängerzone)',
      it: 'Zona pedonale',
      de: 'Fussgängerzone',
    },
    summary: {
      en: 'Zone strictly reserved for pedestrians — motor vehicles are prohibited unless explicitly exempted.',
      it: 'Zona riservata ai pedoni — i veicoli a motore sono vietati salvo autorizzazione espressa.',
      de: 'Zone für Fussgänger — Motorfahrzeuge sind verboten, ausser bei ausdrücklicher Zusatztafel.',
    },
    rule: {
      en: 'Do NOT confuse with Encounter Zone (20 km/h)! In a Pedestrian Zone, regular cars may NOT enter. If an exemption plaque allows delivery/residents, you must drive at WALKING PACE (Schrittgeschwindigkeit) and always yield to pedestrians.',
      it: 'NON confondere con la Zona d’incontro (20 km/h)! In Zona pedonale le auto NON entrano; se autorizzate da pannello (es. carico/scarico), si procede a PASSO D’UOMO dando sempre precedenza ai pedoni.',
      de: 'NICHT mit der Begegnungszone (20 km/h) verwechseln! Normale Autos dürfen nicht einfahren; mit Ausnahmebewilligung gilt SCHRITTGESCHWINDIGKEIT und absoluter Fussgängervortritt.',
    },
    tip: {
      en: 'Look closely: Pedestrian Zone has the white/blue pedestrian symbol inside a ZONE frame with NO «20» number!',
      it: 'Guarda bene: la Zona pedonale ha il simbolo pedoni nel riquadro ZONE SENZA il numero «20»!',
      de: 'Unterscheidung: Fussgängerzone zeigt das blaue Fussgängersymbol im ZONE-Rahmen OHNE «20»!',
    },
  },
  {
    id: 'mand-separated-cycle-foot',
    ssvCode: 'SSV 2.63',
    category: 'mandatory',
    topic: 'vulnerable',
    name: {
      en: 'Separated Cycle & Footpath',
      it: 'Pista ciclabile e sentiero pedonale separati',
      de: 'Rad- und Fussweg mit getrennten Verkehrsflächen',
    },
    summary: {
      en: 'Mandatory path split vertically: cyclists use one side, pedestrians use the other.',
      it: 'Percorso obbligatorio diviso verticalmente: bici su un lato, pedoni sull’altro.',
      de: 'Pflichtweg mit vertikaler Trennlinie: Velos auf der einen, Fussgänger auf der anderen Seite.',
    },
    rule: {
      en: 'Vertical line = SEPARATED lanes (contrast with SSV 2.63.1 which has NO dividing line and stacked symbols = SHARED path). Motor vehicles are barred.',
      it: 'Linea verticale = corsie SEPARATE (diverso dal 2.63.1 senza linea divisoria con simboli sovrapposti = percorso CONDIVISO). Vietato ai veicoli a motore.',
      de: 'Vertikale Linie = GETRENNTE Flächen (im Gegensatz zu 2.63.1 ohne Trennlinie mit übereinander stehenden Symbolen = gemeinsamer Weg).',
    },
    tip: {
      en: 'Easy memory trick: Vertical wall = separated; NO dividing line (stacked symbols) = shared Swiss path!',
      it: 'Trucco mnemonico: linea verticale = muro separatore; NESSUNA linea (simboli sovrapposti) = spazio condiviso svizzero!',
      de: 'Eselsbrücke: Senkrechter Strich trennt die Spuren; KEINE Trennlinie (übereinander) = gemeinsamer Schweizer Weg!',
    },
  },
  {
    id: 'mand-bus-lane',
    ssvCode: 'SSV 2.64',
    category: 'mandatory',
    topic: 'vulnerable',
    name: {
      en: 'Bus Lane (Busfahrbahn)',
      it: 'Corsia riservata ai bus',
      de: 'Busfahrbahn',
    },
    summary: {
      en: 'Lane or roadway reserved exclusively for public buses (often paired with yellow BUS markings).',
      it: 'Corsia o strada riservata esclusivamente agli autobus del trasporto pubblico.',
      de: 'Fahrstreifen oder Fahrbahn exklusiv für Busse im öffentlichen Linienverkehr.',
    },
    rule: {
      en: 'Private cars may NOT drive, stop, or park on a bus lane (unless a supplementary plaque explicitly permits taxis/bikes or dashed markings allow brief turning crossover).',
      it: 'Le auto private NON possono circolare, fermarsi o parcheggiare sulla corsia bus (salvo eccezioni su pannello o linea tratteggiata per svoltare).',
      de: 'Private Autos dürfen die Busfahrbahn weder befahren noch darauf halten/parkieren (ausser bei gestrichelter Linie zum Abbiegen bzw. Zusatztafel).',
    },
    tip: {
      en: 'In Swiss cities (Zurich, Geneva, Basel, Lugano), driving in a yellow BUS lane brings an immediate Ordnungsbusse!',
      it: 'Nelle città svizzere (Zurigo, Ginevra, Basilea, Lugano) invadere la corsia gialla BUS comporta una multa immediata!',
      de: 'In Schweizer Städten wird das Befahren der gelb markierten BUS-Spur sofort mit Ordnungsbusse geahndet!',
    },
  },

  // === PRIORITY (3.xx) ===
  {
    id: 'prio-double-st-andrews',
    ssvCode: 'SSV 3.23',
    category: 'priority',
    topic: 'signals',
    name: {
      en: 'Double St. Andrew’s Cross (Multi-Track)',
      it: 'Doppia croce di Sant’Andrea (più binari)',
      de: 'Doppeltes Andreaskreuz (mehrspurig)',
    },
    summary: {
      en: 'Railway level crossing with TWO OR MORE tracks — trains always have absolute priority.',
      it: 'Passaggio a livello con DUE O PIÙ binari — i treni hanno sempre precedenza assoluta.',
      de: 'Bahnübergang mit ZWEI ODER MEHR Gleisen — Schienenfahrzeuge haben absoluten Vortritt.',
    },
    rule: {
      en: 'After one train passes, NEVER pull out immediately — a SECOND train may approach from the opposite direction on the adjacent track! Wait until flashing red lights stop completely and you have verified both directions.',
      it: 'Dopo il passaggio di un treno NON partire subito: può arrivare un SECONDO treno dalla direzione opposta sull’altro binario! Attendi lo spegnimento totale delle luci rosse e controlla entrambi i lati.',
      de: 'Nach der Durchfahrt eines Zuges NIEMALS sofort losfahren — auf dem zweiten Gleis kann sofort ein Gegenzug kommen! Immer warten, bis alle Blinklichter erloschen sind.',
    },
    tip: {
      en: 'Top exam & real-life danger: multi-track crossings cause the deadliest second-train collisions!',
      it: 'Pericolo reale e d’esame: i binari multipli causano i più gravi incidenti da «secondo treno»!',
      de: 'Lebenswichtig: Auf mehrspurigen Bahnübergängen lauert nach dem ersten Zug oft sofort ein zweiter!',
    },
  },

  // === INFORMATION SIGNS (4.xx) ===
  {
    id: 'info-end-mountain-post',
    ssvCode: 'SSV 4.06',
    category: 'information',
    topic: 'alpine',
    name: {
      en: 'End of Mountain Postal Road',
      it: 'Fine della strada postale di montagna',
      de: 'Ende der Bergpoststrasse',
    },
    summary: {
      en: 'Marks the end of the Mountain Postal Road section (red slash over yellow Posthorn).',
      it: 'Segnala la fine del tratto di strada postale di montagna (corno giallo barrato di rosso).',
      de: 'Kennzeichnet das Ende der Bergpoststrasse (gelbes Posthorn rot durchgestrichen).',
    },
    rule: {
      en: 'Special PostAuto driver instruction authority ends here; normal Swiss priority and narrow-road passing rules resume.',
      it: 'Qui termina lo statuto speciale della strada postale; riprendono le normali regole di incrocio su strade strette.',
      de: 'Die Sonderregelung der Bergpoststrasse endet hier; es gelten wieder die normalen Kreuzungsregeln.',
    },
    tip: {
      en: 'Even after SSV 4.06, heavy buses/trucks still have priority over passenger cars on steep narrow roads (VRV Art. 38)!',
      it: 'Anche dopo il 4.06, su strade strette e ripide i veicoli pesanti/bus hanno comunque precedenza sulle auto (ONC art. 38)!',
      de: 'Auch nach 4.06 gilt auf schmalen steilen Strassen: Schwere Fahrzeuge/Busse haben Vorrang vor PW (VRV Art. 38)!',
    },
  },
  {
    id: 'info-hospital',
    ssvCode: 'SSV 4.14 / 5.56',
    category: 'information',
    topic: 'special',
    name: {
      en: 'Hospital / Emergency Room',
      it: 'Ospedale / Pronto Soccorso',
      de: 'Spital / Notfallstation',
    },
    summary: {
      en: 'Indicates a nearby hospital or medical emergency station.',
      it: 'Indica la presenza di un ospedale o pronto soccorso nelle vicinanze.',
      de: 'Weist auf ein nahegelegenes Spital bzw. eine Notfallstation hin.',
    },
    rule: {
      en: 'Drive quietly, avoid unnecessary honking, and stay alert for emergency ambulances entering or exiting with blue lights and sirens.',
      it: 'Guida silenziosamente senza suonare inutilmente e presta attenzione alle ambulanze in entrata o uscita.',
      de: 'Rücksichtsvoll und leise fahren sowie auf ein- und ausfahrende Ambulanzen mit Blaulicht achten.',
    },
    tip: {
      en: 'Remember Swiss emergency numbers: 144 Ambulance, 117 Police, 118 Fire, 112 European Emergency.',
      it: 'Ricorda i numeri d’emergenza svizzeri: 144 Ambulanza, 117 Polizia, 118 Pompieri, 112 Emergenza europea.',
      de: 'Schweizer Notrufnummern: 144 Sanität, 117 Polizei, 118 Feuerwehr, 112 Euronotruf.',
    },
  },
  {
    id: 'info-paid-parking',
    ssvCode: 'SSV 4.20',
    category: 'information',
    topic: 'parking',
    name: {
      en: 'Paid Parking (Parkieren gegen Gebühr)',
      it: 'Parcheggio a pagamento',
      de: 'Parkieren gegen Gebühr',
    },
    summary: {
      en: 'Parking area where you must pay at a meter, ticket machine, or parking app.',
      it: 'Area di sosta a pagamento tramite parchimetro o app di parcheggio.',
      de: 'Parkfläche mit Gebührenpflicht (Parkuhr, Ticketautomat oder Park-App).',
    },
    rule: {
      en: 'Pay immediately upon parking, display the paper ticket visibly behind the windshield (unless digital plate/app payment), and respect the posted maximum stay.',
      it: 'Paga subito, esponi il biglietto in modo ben visibile sul cruscotto (se non digitale/app) e rispetta la durata massima.',
      de: 'Sofort bezahlen, Ticket gut sichtbar hinter die Frontscheibe legen (falls nicht per App/Kennzeichen) und Höchstparkdauer beachten.',
    },
    tip: {
      en: 'Look for the blue P sign with a parking meter / coin symbol — white parking bays in Swiss cities are frequently paid during daytime!',
      it: 'Riconoscibile dalla P blu con simbolo parchimetro — gli stalli bianchi in città sono spesso a pagamento di giorno!',
      de: 'Blaues P mit Parkuhr-Symbol — weisse Parkfelder in Schweizer Städten sind tagsüber meist gebührenpflichtig!',
    },
  },
  {
    id: 'info-parking-garage',
    ssvCode: 'SSV 4.21',
    category: 'information',
    topic: 'parking',
    name: {
      en: 'Covered Parking / Parking Garage',
      it: 'Autosilo / Parcheggio coperto',
      de: 'Parkhaus / Gedeckte Parkplätze',
    },
    summary: {
      en: 'Indicates an indoor multi-story or underground parking garage.',
      it: 'Indica un autosilo o parcheggio sotterraneo coperto.',
      de: 'Kennzeichnet ein Parkhaus oder eine gedeckte Tiefgarage.',
    },
    rule: {
      en: 'Check entrance height clearance (often 1.9–2.1 m), switch on low beams inside, and drive slowly — right-before-left usually applies in aisles.',
      it: 'Controlla l’altezza massima d’ingresso (spesso 1,9–2,1 m), accendi gli anabbaglianti e procedi piano (di norma vale la destra).',
      de: 'Einfahrtshöhe beachten (oft 1.9–2.1 m), Abblendlicht einschalten und langsam fahren — in Gassen gilt meist Rechtsvortritt.',
    },
    tip: {
      en: 'Under Switzerland’s 2025 VAF rules, Automated Valet Parking is allowed ONLY in specially equipped and signed garages!',
      it: 'Secondo l’OGA 2025, il parcheggio automatizzato senza conducente è ammesso SOLO in autosili appositamente segnalati!',
      de: 'Seit 2025 (VAF) ist automatisiertes Parkieren nur in speziell signalisierten Parkhäusern erlaubt!',
    },
  },
  {
    id: 'info-ev-charging',
    ssvCode: 'SSV 4.17 + 5.42',
    category: 'information',
    topic: 'eco',
    name: {
      en: 'EV Charging Station Parking',
      it: 'Parcheggio con stazione di ricarica EV',
      de: 'Parkplatz mit Ladestation (Elektrofahrzeuge)',
    },
    summary: {
      en: 'Parking spaces reserved exclusively for electric vehicles actively charging.',
      it: 'Stalli riservati esclusivamente ai veicoli elettrici durante la ricarica.',
      de: 'Parkfelder exklusiv für Elektrofahrzeuge während des Ladevorgangs.',
    },
    rule: {
      en: 'Combustion cars — AND electric cars that are NOT plugged in / actively charging — are prohibited from occupying these bays (often marked green in Switzerland).',
      it: 'Auto a benzina/diesel — E auto elettriche NON collegate in carica — non possono occupare questi stalli (spesso verdi in Svizzera).',
      de: 'Verbrenner UND nicht ladende Elektroautos dürfen diese (oft grün markierten) Ladeplätze nicht blockieren!',
    },
    tip: {
      en: 'SSV 5.42 is the official Swiss charging-plug symbol introduced to standardize EV charging signage nationwide.',
      it: 'Il simbolo 5.42 (auto con spina) è lo standard svizzero ufficiale per le colonnine di ricarica.',
      de: 'Symbol 5.42 (Auto mit Stecker) ist das offizielle Schweizer Zusatzsymbol für Ladeplätze.',
    },
  },
  {
    id: 'info-motorway-exit',
    ssvCode: 'SSV 4.62',
    category: 'information',
    topic: 'motorways',
    name: {
      en: 'Motorway Exit (Ausfahrt / Sortie / Uscita)',
      it: 'Uscita autostradale',
      de: 'Autobahnausfahrt (Wegweiser bei Anschlüssen)',
    },
    summary: {
      en: 'Green directional board marking the start of the motorway deceleration lane.',
      it: 'Cartello verde che segnala l’inizio della corsia di decelerazione per l’uscita autostradale.',
      de: 'Grüne Tafel am Beginn des Verzögerungsstreifens einer Autobahnausfahrt.',
    },
    rule: {
      en: 'Signal right in time, move onto the deceleration lane BEFORE braking hard, and NEVER reverse or stop on the motorway if you miss an exit!',
      it: 'Metti la freccia destra per tempo, entra nella corsia di decelerazione PRIMA di frenare forte e MAI fare retromarcia se manchi l’uscita!',
      de: 'Rechtzeitig rechts blinken, erst auf dem Ausfahrtsstreifen stark abbremsen und bei verpasster Ausfahrt NIEMALS rückwärts fahren!',
    },
    tip: {
      en: 'Swiss motorway signs are GREEN; main-road signs are BLUE; secondary-road signs are WHITE!',
      it: 'In Svizzera: autostrade VERDI, strade principali BLU, strade secondarie BIANCHE!',
      de: 'Schweizer Farbcode: Autobahn = GRÜN, Hauptstrasse = BLAU, Nebenstrasse = WEISS!',
    },
  },
  {
    id: 'info-end-village-main',
    ssvCode: 'SSV 4.28',
    category: 'information',
    topic: 'speeds',
    name: {
      en: 'End of Built-Up Area (Main Road)',
      it: 'Fine località (strada principale)',
      de: 'Ortsende auf Hauptstrassen',
    },
    summary: {
      en: 'Blue village name plate crossed with a red diagonal bar, indicating you are leaving town on a main road.',
      it: 'Cartello blu con nome del paese barrato di rosso: indica l’uscita dall’abitato su strada principale.',
      de: 'Blaue Ortstafel mit rotem Schrägbalken: Du verlässt die Ortschaft auf einer Hauptstrasse.',
    },
    rule: {
      en: 'Signals the transition out of the built-up area — unless another speed sign applies, the outside-town general limit of 80 km/h applies once past the built-up zone / 50-end sign.',
      it: 'Segnala l’uscita dal centro abitato — salvo altro limite, riprende il limite generale extraurbano di 80 km/h.',
      de: 'Markiert das Ende der Ortschaft auf einer Hauptstrasse — ausserorts gilt generell 80 km/h (sofern nichts anderes signalisiert).',
    },
    tip: {
      en: 'Notice the Swiss color: BLUE = Main Road (Hauptstrasse), whereas WHITE crossed (4.30) = Secondary Road (Nebenstrasse)!',
      it: 'Nota il colore svizzero: BLU = strada principale; BIANCO barrato (4.30) = strada secondaria!',
      de: 'Farbcode merken: BLAU durchgestrichen = Hauptstrasse (4.28); WEISS durchgestrichen = Nebenstrasse (4.30)!',
    },
  },

  // === SUPPLEMENTARY PLAQUES (5.xx) ===
  {
    id: 'supp-distance',
    ssvCode: 'SSV 5.01',
    category: 'supplementary',
    topic: 'signals',
    name: {
      en: 'Distance Ahead (e.g. 200 m)',
      it: 'Distanza fino al pericolo/divieto (es. 200 m)',
      de: 'Distanztafel (z. B. 200 m)',
    },
    summary: {
      en: 'Plaque WITHOUT arrows: shows how far ahead the danger or rule BEGINS.',
      it: 'Pannello SENZA frecce: indica tra quanti metri INIZIA il pericolo o la prescrizione.',
      de: 'Zusatztafel OHNE Pfeile: Gibt an, in welcher Entfernung die Gefahr oder Vorschrift BEGINNT.',
    },
    rule: {
      en: 'No arrows = distance UNTIL it starts (e.g. «STOP in 200 m»). Compare carefully with SSV 5.03 which has two vertical arrows!',
      it: 'Senza frecce = distanza PRIMA dell’inizio (es. «STOP tra 200 m»). Non confondere con il 5.03 che ha due frecce verticali!',
      de: 'Keine Pfeile = Entfernung BIS zum Beginn (z. B. «Stop in 200 m»). Klar unterscheiden von 5.03 mit Pfeilen!',
    },
    tip: {
      en: 'Exam classic: «200 m» = starts in 200 m; «↑ 2 km ↑» = lasts FOR a 2 km stretch!',
      it: 'Classico d’esame: «200 m» = inizia tra 200 m; «↑ 2 km ↑» = dura PER 2 km!',
      de: 'Prüfungsklassiker: «200 m» = erst in 200 m; «↑ 2 km ↑» = gilt auf einer Länge von 2 km!',
    },
  },
  {
    id: 'supp-length',
    ssvCode: 'SSV 5.03',
    category: 'supplementary',
    topic: 'signals',
    name: {
      en: 'Length of Section (↑ 2 km ↑)',
      it: 'Estensione del tratto (↑ 2 km ↑)',
      de: 'Streckenlänge (↑ 2 km ↑)',
    },
    summary: {
      en: 'Plaque WITH two upward arrows: shows the LENGTH of road over which the rule/hazard applies.',
      it: 'Pannello CON due frecce verticali: indica la LUNGHEZZA del tratto su cui vige il pericolo o il divieto.',
      de: 'Zusatztafel MIT zwei Pfeilen nach oben: Gibt die LÄNGE der Strecke an, auf der das Signal gilt.',
    },
    rule: {
      en: 'The warning or prohibition starts IMMEDIATELY at the sign and remains in force for the indicated length (e.g. 2 km of slippery road or No Overtaking).',
      it: 'Il pericolo o divieto inizia SUBITO al segnale e dura per tutta la lunghezza indicata (es. 2 km).',
      de: 'Die Gefahr oder Vorschrift gilt AB SOFORT über die gesamte angegebene Streckenlänge (z. B. 2 km).',
    },
    tip: {
      en: 'Two upward arrows = «throughout this stretch» (Streckenlänge)!',
      it: 'Due frecce verso l’alto = «per tutta questa estensione»!',
      de: 'Zwei Pfeile nach oben = «über diese gesamte Strecke»!',
    },
  },
  {
    id: 'supp-arrows-parking',
    ssvCode: 'SSV 5.05 / 5.07',
    category: 'supplementary',
    topic: 'parking',
    name: {
      en: 'Start / End / Direction Arrows (Parking)',
      it: 'Frecce inizio / fine / direzione (sosta)',
      de: 'Anfangs-, Ende- & Richtungspfeile (Parkieren)',
    },
    summary: {
      en: 'Arrows beneath No Stopping / No Parking signs showing where the restriction starts, continues, or ends.',
      it: 'Frecce sotto i divieti di sosta/fermata che indicano inizio, continuazione o fine del divieto.',
      de: 'Pfeile unter Halte-/Parkverboten zeigen Beginn, Wiederholung oder Ende des Verbots an.',
    },
    rule: {
      en: 'Arrow pointing UP or TOWARD ROAD = Start (5.05); double arrow = Continuation; arrow pointing DOWN or AWAY = End of restriction. Horizontal arrows (5.07) point to the affected side/direction.',
      it: 'Freccia verso la strada/alto = Inizio (5.05); doppia freccia = Continua; freccia verso il basso = Fine. Le frecce laterali (5.07) indicano la direzione interessata.',
      de: 'Pfeil nach oben/Fahrbahn = Anfang (5.05); Doppelpfeil = Wiederholung; Pfeil nach unten = Ende. Seitenpfeile (5.07) zeigen die Geltungsrichtung.',
    },
    tip: {
      en: 'Always check the small white arrow plaque under a Swiss No Parking sign before leaving your car!',
      it: 'Controlla sempre la freccia bianca sotto il cartello di divieto prima di parcheggiare!',
      de: 'Unter jedem Schweizer Parkverbot immer kurz auf die weisse Pfeiltafel achten!',
    },
  },
  {
    id: 'supp-ice-snow',
    ssvCode: 'SSV 5.13',
    category: 'supplementary',
    topic: 'alpine',
    name: {
      en: 'Ice or Snow (Vereiste Fahrbahn)',
      it: 'Strada ghiacciata / Neve',
      de: 'Vereiste Fahrbahn (Glatteis / Schnee)',
    },
    summary: {
      en: 'Snowflake/ice crystal plaque: the sign above applies specifically in icy or snowy conditions.',
      it: 'Pannello con cristallo di ghiaccio: il segnale sovrastante si applica in caso di ghiaccio o neve.',
      de: 'Eiskristall-Tafel: Das Hauptsignal darüber gilt besonders bei Eis, Reif oder Schnee.',
    },
    rule: {
      en: 'Often paired with Slippery Road (1.05) or reduced speed limits on bridges, shaded valleys, and Alpine passes. Test grip gently and quadruple your following distance.',
      it: 'Spesso abbinato a Strada sdrucciolevole (1.05) o limiti ridotti su ponti e valli in ombra. Quadruplica la distanza di sicurezza.',
      de: 'Oft unter Schleudergefahr (1.05) oder Tempolimits auf Brücken & schattigen Abschnitten. Abstand vervielfachen!',
    },
    tip: {
      en: 'Watch bridges and forest exits around 0 °C to +3 °C — black ice forms there first!',
      it: 'Attenzione a ponti e uscite dai boschi tra 0 °C e +3 °C: il ghiaccio nero si forma lì per primo!',
      de: 'Bei 0 bis +3 °C vereisen Brücken und Waldausfahrten zuerst!',
    },
  },
  {
    id: 'supp-wet-road',
    ssvCode: 'SSV Art. 64',
    category: 'supplementary',
    topic: 'maneuvers',
    name: {
      en: 'When Wet (Bei Nässe / Su fondo bagnato)',
      it: 'Su fondo bagnato (Bei Nässe)',
      de: 'Bei Nässe (Zusatztafel)',
    },
    summary: {
      en: 'Conditional plaque restricting a speed limit (e.g. 80 or 100 km/h) to wet road conditions.',
      it: 'Pannello condizionale: il limite di velocità (es. 80 o 100 km/h) vige quando l’asfalto è bagnato.',
      de: 'Bedingte Zusatztafel: Das Tempolimit darüber (z. B. 80/100 km/h) gilt bei nasser Fahrbahn.',
    },
    rule: {
      en: 'Applies as soon as a continuous water film covers the road surface (risk of aquaplaning and longer braking distance), even if rain has just stopped.',
      it: 'Vale non appena un velo d’acqua continuo copre l’asfalto (rischio aquaplaning), anche se ha appena smesso di piovere.',
      de: 'Gilt, sobald ein geschlossener Wasserfilm auf der Fahrbahn liegt (Aquaplaning-Gefahr), auch nach dem Regen.',
    },
    tip: {
      en: 'Common on Swiss Autobahnen (e.g. A1/A2/A9) — if cars ahead kick up spray, the road counts as wet!',
      it: 'Comune sulle autostrade svizzere — se le auto davanti sollevano spruzzi d’acqua, la strada è bagnata!',
      de: 'Auf CH-Autobahnen häufig: Wenn vorausfahrende Autos Gischt aufwirbeln, gilt die Fahrbahn als nass!',
    },
  },
  {
    id: 'supp-delivery-exempt',
    ssvCode: 'SSV Art. 17 Abs. 3',
    category: 'supplementary',
    topic: 'parking',
    name: {
      en: 'Residents / Delivery Exempt (Zubringerdienst)',
      it: 'Servizio a domicilio / Residenti autorizzati',
      de: 'Zubringerdienst gestattet',
    },
    summary: {
      en: 'Text plaque beneath a Driving Prohibition allowing only local access, residents, and deliveries.',
      it: 'Pannello sotto un divieto di transito che consente solo l’accesso a residenti, visitatori e consegne.',
      de: 'Zusatztafel unter Fahrverboten: Erlaubt nur Anwohnern, Besuchern und Lieferungen die Zufahrt.',
    },
    rule: {
      en: 'Through-traffic (shortcutting through the street to reach another road) is STRICTLY FORBIDDEN! Only trips with a destination inside the restricted section are allowed.',
      it: 'Il traffico di transito (usare la strada come scorciatoia) è SEVERAMENTE VIETATO! Consentito solo chi ha destinazione nella via.',
      de: 'Durchgangsverkehr (Abkürzen durch das Quartier) ist STRIKT VERBOTEN — nur Fahrten mit Ziel im gesperrten Abschnitt sind erlaubt!',
    },
    tip: {
      en: 'One of the most frequent Swiss neighborhood signs — police regularly fine shortcutters ignoring «Zubringerdienst gestattet»!',
      it: 'Uno dei segnali più diffusi nei quartieri svizzeri — la polizia multa spesso chi taglia la strada!',
      de: 'Eines der häufigsten Quartiersignale der Schweiz — Schleichverkehr wird von der Polizei häufig gebüsst!',
    },
  },
];
