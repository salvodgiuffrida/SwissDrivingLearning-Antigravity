import type { ScenarioDef } from '../types';

export const SCENARIOS: ScenarioDef[] = [
  {
    id: 'right-before-left',
    topic: 'priority',
    title: {
      en: 'Right-Before-Left (Rechtsvortritt)',
      it: 'Precedenza da destra (Rechtsvortritt)',
      de: 'Rechtsvortritt an unmarkierter Kreuzung',
    },
    subtitle: {
      en: 'Three cars arrive simultaneously at an unmarked Swiss intersection.',
      it: 'Tre auto arrivano insieme a un incrocio svizzero senza segnali.',
      de: 'Drei Fahrzeuge erreichen gleichzeitig eine Verzweigung ohne Vortrittssignale.',
    },
    legalRef: 'SVG Art. 36 Abs. 2',
    videoSlotNote: {
      en: 'Future v2 video: Drone + dashcam view of a Tempo-30 Rechtsvortritt intersection.',
      it: 'Futuro video v2: Ripresa drone + dashcam di un incrocio con precedenza da destra in Zona 30.',
      de: 'Geplantes v2-Video: Drohnen- & Dashcam-Aufnahme einer Tempo-30-Rechtsvortritt-Kreuzung.',
    },
    phases: [
      {
        title: {
          en: '1. Assess who has a clear right side',
          it: '1. Verifica chi ha la destra libera',
          de: '1. Prüfen, wer rechts frei hat',
        },
        description: {
          en: 'Blue (bottom) has Red on its right. Red (right) has Green on its right. Green (top) has NO vehicle on its right — so Green goes 1st!',
          it: 'L’auto Blu (sotto) ha la Rossa a destra. La Rossa (destra) ha la Verde a destra. La Verde (sopra) ha la destra LIBERA — passa per 1ª!',
          de: 'Blau (unten) hat Rot rechts. Rot (rechts) hat Grün rechts. Grün (oben) hat rechts FREI — Grün fährt als 1.!',
        },
        ruleTag: { en: '1st: Green Car', it: '1ª: Auto Verde', de: '1.: Grünes Auto' },
      },
      {
        title: {
          en: '2. Green clears the intersection',
          it: '2. L’auto Verde libera l’incrocio',
          de: '2. Grün räumt die Kreuzung',
        },
        description: {
          en: 'Once Green passes, Red’s right side becomes clear. Blue must still wait for Red.',
          it: 'Appena la Verde passa, la destra della Rossa si libera. L’auto Blu deve ancora attendere la Rossa.',
          de: 'Sobald Grün durch ist, wird die rechte Seite von Rot frei. Blau wartet weiterhin auf Rot.',
        },
        ruleTag: { en: '2nd: Red Car', it: '2ª: Auto Rossa', de: '2.: Rotes Auto' },
      },
      {
        title: {
          en: '3. Red proceeds, then Blue goes last',
          it: '3. Passa la Rossa, infine l’auto Blu',
          de: '3. Rot fährt durch, danach Blau',
        },
        description: {
          en: 'Red drives straight across. Now Blue’s right side is completely clear and Blue proceeds safely.',
          it: 'La Rossa attraversa l’incrocio. Ora la destra della Blu è libera e può procedere in sicurezza.',
          de: 'Rot passiert die Kreuzung. Nun ist rechts für Blau frei — Blau darf sicher losfahren.',
        },
        ruleTag: { en: '3rd: Blue Car', it: '3ª: Auto Blu', de: '3.: Blaues Auto' },
      },
    ],
  },
  {
    id: 'roundabout',
    topic: 'roundabouts',
    title: {
      en: 'Swiss Roundabout Rules & Signaling',
      it: 'Rotonda svizzera: precedenze e frecce',
      de: 'Kreisverkehr: Vortritt, Blinken & Velo',
    },
    subtitle: {
      en: 'Yielding on entry, respecting cyclists in the lane center, and signaling ONLY on exit.',
      it: 'Dare precedenza all’ingresso, rispettare i ciclisti al centro e freccia SOLO in uscita.',
      de: 'Vortritt gewähren, Velos in der Mitte lassen und nur beim Ausfahren blinken.',
    },
    legalRef: 'VRV Art. 41b',
    videoSlotNote: {
      en: 'Future v2 video: Real-world Swiss roundabout showing blind-spot checks and cyclist positioning.',
      it: 'Futuro video v2: Rotonda svizzera reale con controllo angolo morto e posizione dei ciclisti.',
      de: 'Geplantes v2-Video: Echter Schweizer Kreisel mit Schulterblick und Velofahrer-Position.',
    },
    phases: [
      {
        title: {
          en: '1. Yield to traffic inside (No left blinker!)',
          it: '1. Dai precedenza a chi è dentro (niente freccia a sinistra!)',
          de: '1. Vortritt im Kreisel (nicht links blinken!)',
        },
        description: {
          en: 'Blue approaches from the bottom and yields to the Red car circulating from the left. Do NOT signal when entering a Swiss roundabout.',
          it: 'L’auto Blu arriva dal basso e dà precedenza alla Rossa già in rotonda. NON si mette la freccia entrando.',
          de: 'Blau nähert sich von unten und lässt Rot im Kreisel durch. Beim Einfahren in den Kreisel wird NICHT geblinkt.',
        },
        ruleTag: { en: 'Yield · No entry signal', it: 'Precedenza · No freccia', de: 'Warten · Nicht blinken' },
      },
      {
        title: {
          en: '2. Enter and stay behind the cyclist',
          it: '2. Entra e resta dietro al ciclista',
          de: '2. Einfahren und hinter dem Velo bleiben',
        },
        description: {
          en: 'Once Red clears, Blue enters counter-clockwise. Inside the roundabout, a cyclist legally rides in the middle of the lane — do NOT overtake!',
          it: 'Passata la Rossa, Blu entra in senso antiorario. In rotonda il ciclista ha diritto a stare al centro della corsia: non sorpassarlo!',
          de: 'Sobald frei ist, fährt Blau ein. Das Velo darf im Kreisel in der Spurmitte fahren — nicht überholen!',
        },
        ruleTag: { en: 'Do not overtake cyclist', it: 'Non sorpassare bici', de: 'Velo nicht überholen' },
      },
      {
        title: {
          en: '3. Signal RIGHT before your exit',
          it: '3. Metti la freccia a DESTRA prima di uscire',
          de: '3. Vor der Ausfahrt RECHTS blinken',
        },
        description: {
          en: 'Just after passing the previous exit, Blue turns on its RIGHT indicator, checks for pedestrians on the yellow crossing, and exits cleanly.',
          it: 'Subito dopo l’uscita precedente, Blu attiva la freccia a DESTRA, controlla le strisce gialle ed esce in sicurezza.',
          de: 'Unmittelbar nach der vorherigen Ausfahrt blinkt Blau RECHTS, achtet auf Fussgänger und verlässt den Kreisel.',
        },
        ruleTag: { en: 'Signal right on exit', it: 'Freccia destra in uscita', de: 'Rechts blinken' },
      },
    ],
  },
  {
    id: 'tram-priority',
    topic: 'vulnerable',
    title: {
      en: 'Swiss Tram Priority & Overtaking',
      it: 'Precedenza del Tram e sorpasso a destra',
      de: 'Tram-Vortritt & Rechtsüberholen',
    },
    subtitle: {
      en: 'Trams have priority at intersections and are normally overtaken on the right.',
      it: 'Il tram ha precedenza agli incroci e si sorpassa normalmente sulla destra.',
      de: 'Das Tram hat Vortritt und wird im Normalfall rechts überholt.',
    },
    legalRef: 'SVG Art. 38 · VRV Art. 25',
    videoSlotNote: {
      en: 'Future v2 video: Zurich/Basel city tram crossing and safe right-side passing.',
      it: 'Futuro video v2: Incrocio con tram a Zurigo/Basilea e sorpasso sicuro sulla destra.',
      de: 'Geplantes v2-Video: Tram-Kreuzung in Zürich/Basel und sicheres Rechtsvorbeifahren.',
    },
    phases: [
      {
        title: {
          en: '1. Tram approaches — Car MUST yield',
          it: '1. Arriva il Tram — l’auto DEVE dare precedenza',
          de: '1. Tram nähert sich — Auto muss warten',
        },
        description: {
          en: 'Even if the tram comes from your left at an unmarked intersection, the tram ALWAYS has priority (unless the tram faces Stop / Give Way / red light).',
          it: 'Anche se il tram arriva da sinistra a un incrocio non regolato, ha SEMPRE precedenza (salvo Stop, Dare precedenza o semaforo rosso per il tram).',
          de: 'Selbst wenn das Tram von links kommt, hat es Vorrang — ausser es hat selbst «Stop», «Kein Vortritt» oder Rotlicht.',
        },
        ruleTag: { en: 'Tram has priority', it: 'Precedenza al Tram', de: 'Tram hat Vortritt' },
      },
      {
        title: {
          en: '2. Tram passes through safely',
          it: '2. Il Tram attraversa in sicurezza',
          de: '2. Tram passiert die Kreuzung',
        },
        description: {
          en: 'Never stop on tram tracks! Wait well clear of the rails (behind the stop/waiting line, keeping ≥ 1.50 m lateral clearance) until the entire tram has passed.',
          it: 'Non fermarti mai sui binari! Attendi dietro la linea di arresto/attesa (mantenendo almeno 1,50 m dal binario) finché l’intero tram non è passato.',
          de: 'Niemals auf den Gleisen anhalten! Hinter der Halte-/Wartelinie warten (mind. 1.50 m seitlichen Abstand zu den Schienen wahren), bis das Tram vorbei ist.',
        },
        ruleTag: { en: 'Keep tracks clear', it: 'Binari sempre liberi', de: 'Gleise freihalten' },
      },
      {
        title: {
          en: '3. Overtaking a moving tram on the right',
          it: '3. Sorpasso del tram sulla destra',
          de: '3. Fahrendes Tram rechts überholen',
        },
        description: {
          en: 'When driving alongside a tram, overtake on the RIGHT — unless passengers are boarding/alighting at a stop without a safety island (then STOP!).',
          it: 'In marcia affiancata, sorpassa il tram a DESTRA — ma FERMATI se scendono o salgono passeggeri senza salvagente!',
          de: 'Fahrende Trams werden RECHTS überholt — bei einer Haltestelle ohne Schutzinsel und ein-/aussteigenden Fahrgästen aber ANHALTEN!',
        },
        ruleTag: { en: 'Pass right · Watch stops', it: 'Passa a destra · Occhio fermate', de: 'Rechts überholen' },
      },
    ],
  },
  {
    id: 'zipper-merge',
    topic: 'motorways',
    title: {
      en: 'Zipper Merge (Reissverschlussprinzip — 2021)',
      it: 'Principio della cerniera (obbligatorio dal 2021)',
      de: 'Reissverschlussprinzip (Pflicht seit 2021)',
    },
    subtitle: {
      en: 'Mandatory when a motorway or multi-lane road narrows from two lanes to one.',
      it: 'Obbligatorio quando una corsia autostradale o a più corsie si restringe.',
      de: 'Gesetzlich vorgeschrieben beim Abbau einer Fahrspur auf Autobahnen & mehrspurigen Strassen.',
    },
    legalRef: 'VRV Art. 8 Abs. 5 (since 01.01.2021)',
    videoSlotNote: {
      en: 'Future v2 video: Highway construction lane drop demonstrating smooth 1-to-1 zipper merging.',
      it: 'Futuro video v2: Restringimento in cantiere autostradale con immissione 1-a-1 a cerniera.',
      de: 'Geplantes v2-Video: Autobahn-Baustellenverengung mit korrektem 1:1-Einfädeln.',
    },
    phases: [
      {
        title: {
          en: '1. Use BOTH lanes up to the bottleneck',
          it: '1. Usa ENTRAMBE le corsie fino al restringimento',
          de: '1. BEIDE Spuren bis zum Hindernis ausfahren',
        },
        description: {
          en: 'Do NOT merge 300 m early! Vehicles in the ending lane (Blue & Yellow) should drive all the way to the merge point to keep traffic flowing.',
          it: 'Non rientrare 300 m prima! I veicoli nella corsia che termina (Blu e Gialla) devono avanzare fino al punto di chiusura.',
          de: 'Nicht schon 300 m vorher einspuren! Fahrzeuge auf der endenden Spur fahren bis ganz nach vorne zur Verengung.',
        },
        ruleTag: { en: 'Drive to merge point', it: 'Avanza fino alla chiusura', de: 'Bis vorne fahren' },
      },
      {
        title: {
          en: '2. Open a gap on the continuing lane',
          it: '2. Crea uno spazio nella corsia continua',
          de: '2. Lücke auf der durchgehenden Spur öffnen',
        },
        description: {
          en: 'Drivers on the right lane MUST allow one vehicle from the ending lane to merge ahead of them (alternating 1-by-1). Blocking them is illegal!',
          it: 'Chi viaggia sulla corsia destra DEVE lasciar inserire un veicolo alternandosi 1-a-1. Chiudere lo spazio è sanzionato!',
          de: 'Fahrer auf der durchgehenden Spur MÜSSEN jeweils ein Fahrzeug einfädeln lassen. Blockieren ist verboten!',
        },
        ruleTag: { en: 'Mandatory 1-by-1 gap', it: 'Alternanza 1-a-1 obbligatoria', de: '1:1-Einfädeln Pflicht' },
      },
      {
        title: {
          en: '3. Alternating merge keeps both lanes moving',
          it: '3. Inserimento alternato fluido',
          de: '3. Reissverschluss reduziert Rückstau',
        },
        description: {
          en: 'Blue merges ahead of Red-2, then Yellow merges behind Red-2. Note: zipper merge applies to lane drops — NOT motorway entry acceleration ramps!',
          it: 'Blu si inserisce davanti a Rossa-2, poi Gialla dietro Rossa-2. Nota: NON vale per le rampe di ingresso in autostrada!',
          de: 'Blau fädelt vor Rot-2 ein, Gelb danach. Wichtig: Gilt bei Spurabbau — NICHT bei Autobahn-Einfahrten (Beschleunigungsstreifen)!',
        },
        ruleTag: { en: 'Not for on-ramps!', it: 'Non per rampe d’ingresso!', de: 'Nicht bei Einfahrten!' },
      },
    ],
  },
  {
    id: 'emergency-corridor',
    topic: 'motorways',
    title: {
      en: 'Emergency Corridor (Rettungsgasse — 2021)',
      it: 'Corsia di emergenza (Rettungsgasse — 2021)',
      de: 'Rettungsgasse bilden (Pflicht seit 2021)',
    },
    subtitle: {
      en: 'Form immediately on motorways as soon as traffic slows to walking speed — before sirens arrive!',
      it: 'Si forma subito in autostrada appena il traffico procede a passo d’uomo — prima delle sirene!',
      de: 'Sofort bei Schrittgeschwindigkeit bilden — nicht erst, wenn Blaulicht sichtbar ist!',
    },
    legalRef: 'VRV Art. 36 Abs. 7 (since 01.01.2021)',
    videoSlotNote: {
      en: 'Future v2 video: Overhead view of a 3-lane Swiss Autobahn forming a Rettungsgasse.',
      it: 'Futuro video v2: Vista dall’alto di un’autostrada svizzera a 3 corsie con formazione della Rettungsgasse.',
      de: 'Geplantes v2-Video: Vogelperspektive einer 3-spurigen Autobahn mit Rettungsgasse.',
    },
    phases: [
      {
        title: {
          en: '1. Traffic slows to walking speed',
          it: '1. Il traffico rallenta a passo d’uomo',
          de: '1. Verkehr stockt auf Schrittgeschwindigkeit',
        },
        description: {
          en: 'Traffic on all 3 Autobahn lanes slows down. Don’t wait for emergency sirens — start positioning immediately while cars can still steer!',
          it: 'Il traffico su tutte e 3 le corsie rallenta. Non aspettare le sirene: posizionati subito mentre puoi ancora sterzare!',
          de: 'Alle 3 Spuren geraten ins Stocken. Nicht auf Sirenen warten — sofort ausweichen, solange noch Bewegung da ist!',
        },
        ruleTag: { en: 'Act early!', it: 'Agisci subito!', de: 'Sofort handeln!' },
      },
      {
        title: {
          en: '2. Left lane → LEFT · All other lanes → RIGHT',
          it: '2. Corsia sinistra → SINISTRA · Tutte le altre → DESTRA',
          de: '2. Linke Spur → LINKS · Alle anderen → RECHTS',
        },
        description: {
          en: 'Rule of thumb (right hand): Leftmost lane moves as far LEFT as possible; middle and right lanes move RIGHT (you may touch the hard shoulder line if needed).',
          it: 'Regola della mano destra: la corsia più a sinistra si sposta a SINISTRA; corsia centrale e destra si spostano a DESTRA.',
          de: 'Rechte-Hand-Regel: Äusserste linke Spur ganz nach LINKS; mittlere und rechte Spur nach RECHTS.',
        },
        ruleTag: { en: 'Corridor between lane 1 & 2', it: 'Corridoio tra corsia 1 e 2', de: 'Gasse zwischen Spur 1 & 2' },
      },
      {
        title: {
          en: '3. Ambulance passes safely — keep corridor open',
          it: '3. L’ambulanza passa — mantieni aperto il corridoio',
          de: '3. Rettung passiert — Gasse offen halten',
        },
        description: {
          en: 'Emergency vehicles glide through quickly. Keep the corridor open afterwards — police or fire trucks often follow behind!',
          it: 'I mezzi di soccorso passano rapidamente. Mantieni il corridoio aperto anche dopo: spesso seguono polizia o pompieri!',
          de: 'Einsatzfahrzeuge kommen rasch durch. Gasse danach offen halten — oft folgen weitere Fahrzeuge!',
        },
        ruleTag: { en: 'Expect follow-up units', it: 'Possibili altri mezzi', de: 'Weitere Einsatzfahrzeuge' },
      },
    ],
  },
  {
    id: 'mountain-pass',
    topic: 'alpine',
    title: {
      en: 'Narrow Alpine Road & PostAuto Priority',
      it: 'Strada alpina stretta e AutoPostale',
      de: 'Enge Bergstrasse & PostAuto-Vortritt',
    },
    subtitle: {
      en: 'Uphill priority, heavier vehicle rules, and mandatory obedience to Swiss PostAuto drivers.',
      it: 'Precedenza in salita, veicoli pesanti e obbligo di seguire le indicazioni dell’AutoPostale.',
      de: 'Bergwärts-Vortritt, schwere Fahrzeuge & Weisungen des PostAuto-Chauffeurs.',
    },
    legalRef: 'SVG Art. 45 · VRV Art. 38',
    videoSlotNote: {
      en: 'Future v2 video: Real Swiss alpine pass encounter with yellow PostAuto and passing bay.',
      it: 'Futuro video v2: Incontro su un passo alpino svizzero con AutoPostale giallo e piazzola.',
      de: 'Geplantes v2-Video: Begegnung auf einer Schweizer Passstrasse mit PostAuto und Ausweichstelle.',
    },
    phases: [
      {
        title: {
          en: '1. Steep narrow road: Uphill has priority',
          it: '1. Strada stretta ripida: chi sale ha precedenza',
          de: '1. Steile enge Strasse: Bergwärts hat Vortritt',
        },
        description: {
          en: 'Between two cars of equal class on a steep mountain road, the DESCENDING car (Red) must back up so the ASCENDING car (Blue) can proceed — unless Blue is right next to a passing bay.',
          it: 'Tra due auto su strada ripida, chi SCENDE (Rossa) deve fare retromarcia per far passare chi SALE (Blu) — salvo che Blu sia proprio vicino a una piazzola.',
          de: 'Zwischen zwei Autos auf steiler Bergstrasse muss das ABWÄRTS fahrende (Rot) zurücksetzen — ausser das aufwärts fahrende steht direkt bei einer Ausweichstelle.',
        },
        ruleTag: { en: 'Ascending car goes first', it: 'Chi sale passa prima', de: 'Bergwärts fährt zuerst' },
      },
      {
        title: {
          en: '2. Swiss PostAuto approaches!',
          it: '2. Arriva l’AutoPostale svizzero!',
          de: '2. PostAuto kommt entgegen!',
        },
        description: {
          en: 'On a Mountain Postal Road (blue sign with yellow horn), a heavy PostAuto / scheduled bus has priority over passenger cars — even if the bus is driving downhill!',
          it: 'Su una Strada postale di montagna, il bus pesante / AutoPostale ha precedenza sulle auto — anche se il bus scende!',
          de: 'Auf Bergpoststrassen hat das schwere PostAuto (Linienbus) Vorrang vor Personenwagen — selbst bergab!',
        },
        ruleTag: { en: 'Heavier / PostAuto priority', it: 'Priorità AutoPostale', de: 'PostAuto hat Vorrang' },
      },
      {
        title: {
          en: '3. Pull into the passing bay & follow instructions',
          it: '3. Entra nella piazzola e segui le indicazioni',
          de: '3. Ausweichstelle nutzen & Weisung folgen',
        },
        description: {
          en: 'Blue pulls safely into the passing bay (Ausweichstelle) as signaled by the PostAuto driver, allowing the yellow bus to pass smoothly.',
          it: 'L’auto Blu si sposta nella piazzola di scambio seguendo il cenno dell’autista, lasciando passare l’AutoPostale giallo.',
          de: 'Blau fährt gemäss Handzeichen des Chauffeurs in die Ausweichstelle — das PostAuto passiert sicher.',
        },
        ruleTag: { en: 'Obey driver signals', it: 'Obbedisci ai cenni', de: 'Weisung verbindlich' },
      },
    ],
  },
  {
    id: 'road-markings',
    topic: 'signals',
    title: {
      en: 'Double Lines, Sperrfläche & Shark Teeth',
      it: 'Linee doppie, Sperrfläche e denti di squalo',
      de: 'Doppellinie, Sperrfläche & Haifischzähne',
    },
    subtitle: {
      en: 'When you may cross a double line, never entering hatched zones, and yielding at shark teeth.',
      it: 'Quando puoi superare una linea doppia, divieto su zone tratteggiate e precedenza ai denti di squalo.',
      de: 'Wann eine Doppellinie überfahren werden darf, Sperrflächen-Tabu und Haifischzähne.',
    },
    legalRef: 'SSV Art. 73–75, 78',
    videoSlotNote: {
      en: 'Future v2 video: Real Swiss country road showing dashed/solid double lines and orange roadwork markings.',
      it: 'Futuro video v2: Strada extraurbana svizzera con linee doppie e segnaletica arancione di cantiere.',
      de: 'Geplantes v2-Video: Schweizer Landstrasse mit Doppellinie, Sperrfläche & orangen Baustellenlinien.',
    },
    phases: [
      {
        title: {
          en: '1. Double Line: Dashed on YOUR side → Crossing allowed',
          it: '1. Linea doppia: tratteggiata dal TUO lato → Sorpasso consentito',
          de: '1. Doppellinie: Gestrichelt auf DEINER Seite → Überfahren erlaubt',
        },
        description: {
          en: 'Blue has the DASHED line (Leitlinie) on its side of the double line, so Blue may safely pull out to overtake the slow truck. Oncoming cars see the SOLID line and may NOT cross!',
          it: 'L’auto Blu ha la linea TRATTEGGIATA dal proprio lato della linea doppia e può sorpassare in sicurezza. Chi viene di fronte vede la linea CONTINUA e non può attraversarla!',
          de: 'Blau hat die gestrichelte Leitlinie auf seiner Seite und darf bei freier Sicht überholen. Der Gegenverkehr hat die durchgezogene Sicherheitslinie und darf nicht überfahren!',
        },
        ruleTag: { en: 'Dashed side = OK', it: 'Lato tratteggiato = OK', de: 'Gestrichelte Seite = OK' },
      },
      {
        title: {
          en: '2. Solid Line & Hatched Sperrfläche → Strictly Forbidden!',
          it: '2. Linea continua e Sperrfläche tratteggiata → Vietato!',
          de: '2. Sicherheitslinie & Sperrfläche → Tabu!',
        },
        description: {
          en: 'Ahead, the double line turns into a solid Sicherheitslinie and a white hatched Sperrfläche (SSV 6.24). Blue returns right immediately — NEVER drive over or cut across a Sperrfläche!',
          it: 'Più avanti inizia la linea continua e la zona bianca tratteggiata (Sperrfläche, 6.24). Blu rientra subito a destra — MAI tagliare o fermarsi sulla Sperrfläche!',
          de: 'Voraus beginnt die Sicherheitslinie und eine weisse Sperrfläche (SSV 6.24). Blau schert sofort ein — Sperrflächen dürfen niemals befahren werden!',
        },
        ruleTag: { en: 'Never enter Sperrfläche', it: 'Mai sulla Sperrfläche', de: 'Sperrfläche tabu' },
      },
      {
        title: {
          en: '3. Shark Teeth (Wartelinie 6.13) → Yield to Cross Traffic',
          it: '3. Denti di squalo (6.13) → Dai la precedenza',
          de: '3. Haifischzähne (Wartelinie 6.13) → Vortritt gewähren',
        },
        description: {
          en: 'At the junction ahead, white triangles («Haifischzähne») mark Give Way (Kein Vortritt). Blue slows and yields cleanly to the Red car on the priority road.',
          it: 'All’incrocio i triangoli bianchi («denti di squalo») indicano Dare precedenza: Blu rallenta e lascia passare la Rossa sulla strada principale.',
          de: 'An der Verzweigung zeigen weisse Dreiecke («Haifischzähne») «Kein Vortritt» an — Blau wartet auf Rot auf der Hauptstrasse.',
        },
        ruleTag: { en: 'Yield at shark teeth', it: 'Precedenza ai denti', de: 'Haifischzähne = Warten' },
      },
    ],
  },
  {
    id: 'traffic-lights',
    topic: 'signals',
    title: {
      en: 'Traffic Lights, Green Arrow & Police Signals',
      it: 'Semafori, freccia verde e cenni di polizia',
      de: 'Ampelphasen, Grünpfeil & Polizeizeichen',
    },
    subtitle: {
      en: 'Red+Amber preparation, solid green left-turn yielding vs protected green arrow, and Police override.',
      it: 'Fase rosso+giallo, svolta a sinistra col verde tondo vs freccia verde e priorità della polizia.',
      de: 'Rot+Gelb-Phase, Linksabbiegen bei Vollgrün vs. Grünpfeil & Polizei geht vor.',
    },
    legalRef: 'SSV Art. 66–70',
    videoSlotNote: {
      en: 'Future v2 video: Real Swiss signalized intersection comparing solid green vs green arrow & police hand signals.',
      it: 'Futuro video v2: Incrocio semaforizzato svizzero con confronto verde tondo / freccia verde e vigile.',
      de: 'Geplantes v2-Video: Echte Kreuzung mit Vollgrün vs. Grünpfeil und Verkehrsregelung durch Polizei.',
    },
    phases: [
      {
        title: {
          en: '1. Red + Amber together: Prepare, do NOT cross yet!',
          it: '1. Rosso + Giallo insieme: Preparati, NON partire ancora!',
          de: '1. Rot + Gelb gleichzeitig: Bereitmachen, noch HALTEN!',
        },
        description: {
          en: 'Both Red and Amber light up together shortly before Green. Blue engages gear and stays BEHIND the solid white stop line (Haltelinie 6.10) until Green appears.',
          it: 'Rosso e giallo si accendono insieme poco prima del verde. Blu si prepara restando DIETRO la linea di arresto bianca (6.10) finché non appare il verde.',
          de: 'Rot und Gelb leuchten kurz vor Grün zusammen. Blau macht sich abfahrbereit, bleibt aber HINTER der Haltelinie bis Grün erscheint.',
        },
        ruleTag: { en: 'Red+Amber = Wait', it: 'Rosso+Giallo = Attendi', de: 'Rot+Gelb = Warten' },
      },
      {
        title: {
          en: '2. Solid Green left turn: Yield to oncoming & pedestrians!',
          it: '2. Svolta a sinistra con Verde tondo: cedi a chi viene di fronte!',
          de: '2. Vollgrün beim Linksabbiegen: Gegenverkehr hat Vortritt!',
        },
        description: {
          en: 'With a SOLID GREEN circle (not a green arrow!), oncoming Red ALSO has green! Blue rolls slightly forward into the junction, waits for Red to pass, and checks pedestrians on the left crossing before completing the turn.',
          it: 'Con il VERDE TONDO (non freccia verde!), anche la Rossa di fronte ha verde! Blu attende che passi la Rossa e controlla i pedoni sulla sinistra prima di completare la svolta.',
          de: 'Bei rundem VOLLGRÜN (kein Grünpfeil!) hat auch Gegenverkehr (Rot) Grün! Blau wartet auf Rot und achtet auf grüne Fussgänger links.',
        },
        ruleTag: { en: 'Solid green = Yield left', it: 'Verde tondo = Cedi', de: 'Vollgrün = Gegenverkehr' },
      },
      {
        title: {
          en: '3. Police Override: Arms Horizontal → Parallel Traffic Goes!',
          it: '3. Polizia prevale: braccia orizzontali → passa il traffico parallelo!',
          de: '3. Polizei geht vor: Arme waagrecht → Parallelverkehr fährt!',
        },
        description: {
          en: 'When a police officer steps in, lights are ignored! With arms extended horizontally, traffic facing the officer’s chest/back MUST STOP (Red stops), while traffic moving parallel to the arms proceeds safely!',
          it: 'Quando interviene la polizia, il semaforo non conta più! Con braccia orizzontali chi vede petto/schiena si ferma, mentre chi procede parallelo alle braccia avanza!',
          de: 'Greift die Polizei ein, gelten Ampeln nicht mehr! Bei waagrechten Armen halten Brust-/Rückenseite (Rot), während Parallelverkehr fahren darf!',
        },
        ruleTag: { en: 'Police overrides lights', it: 'Polizia > Semaforo', de: 'Polizei > Ampel' },
      },
    ],
  },
];

export const SCENARIO_MAP = Object.fromEntries(SCENARIOS.map((s) => [s.id, s])) as Record<
  ScenarioDef['id'],
  ScenarioDef
>;
