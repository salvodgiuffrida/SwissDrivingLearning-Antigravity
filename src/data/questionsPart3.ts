import type { QuizQuestion } from '../types';

export const QUESTIONS_PART_3: QuizQuestion[] = [
  // === SIGNALS: ROAD MARKINGS, TRAFFIC LIGHTS & POLICE (11 questions) ===
  {
    id: 'q-sig-1',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    scenarioId: 'road-markings',
    prompt: {
      en: 'A double centerline (Doppellinie, SSV 6.04) has a DASHED line on your side and a SOLID line on the oncoming side. May you cross it to overtake?',
      it: 'Una doppia linea centrale (6.04) ha la linea TRATTEGGIATA dal tuo lato e CONTINUA dal lato opposto. Puoi superarla per sorpassare?',
      de: 'Bei einer Doppellinie (SSV 6.04) liegt die gestrichelte Linie auf deiner Seite und die durchgezogene auf der Gegenseite. Darfst du zum Überholen überfahren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes — crossing is permitted from the side with the dashed line (if visibility and traffic allow).',
          it: 'Sì — il superamento è permesso dal lato della linea tratteggiata (con visibilità e sicurezza).',
          de: 'Ja — von der Seite der gestrichelten Leitlinie darf bei freier Sicht überfahren werden.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — any double line strictly forbids crossing from both sides.',
          it: 'No — qualsiasi doppia linea vieta il superamento da entrambi i lati.',
          de: 'Nein — jede Doppellinie verbietet das Überfahren beidseitig.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only for overtaking bicycles.',
          it: 'Solo per sorpassare biciclette.',
          de: 'Nur zum Überholen von Fahrrädern.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Under SSV Art. 73 Abs. 6 lit. a, vehicles on the side of the dashed line may cross a combined double line if safe, while oncoming drivers on the solid side may not!',
      it: 'Secondo l’OSStr art. 73 cpv. 6 lett. a, i veicoli dal lato tratteggiato possono attraversare la doppia linea mista in sicurezza, mentre quelli dal lato continuo no!',
      de: 'Gemäss SSV Art. 73 Abs. 6 lit. a dürfen Fahrzeuge auf der gestrichelten Seite die Doppellinie bei freier Sicht überfahren; von der durchgezogenen Seite ist es verboten.',
    },
    legalRef: 'SSV Art. 73 Abs. 6 lit. a',
  },
  {
    id: 'q-sig-2',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'May you briefly drive over or stop on a white diagonally hatched area on the road (Sperrfläche, SSV 6.24)?',
      it: 'Puoi transitare brevemente o fermarti sopra un’area con strisce oblique bianche (Sperrfläche, 6.24)?',
      de: 'Darfst du eine weiss schräg schraffierte Sperrfläche (SSV 6.24) kurz überfahren oder darauf halten?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, for quick overtaking or letting a passenger out.',
          it: 'Sì, per un breve sorpasso o per far scendere un passeggero.',
          de: 'Ja, zum kurzen Überholen oder Ein-/Aussteigenlassen.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — driving over or stopping on a Sperrfläche is strictly prohibited.',
          it: 'No — transitare o fermarsi su una Sperrfläche è rigorosamente vietato.',
          de: 'Nein — Sperrflächen dürfen weder befahren noch zum Halten benützt werden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, at night when traffic is light.',
          it: 'Sì, di notte con poco traffico.',
          de: 'Ja, nachts bei wenig Verkehr.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SSV Art. 78 strictly prohibits vehicles from entering or stopping on hatched Sperrflächen (they protect merge zones, turn pockets, and traffic islands).',
      it: 'L’OSStr art. 78 vieta rigorosamente di transitare o sostare sulle superfici vietate al traffico (Sperrflächen).',
      de: 'Sperrflächen (SSV Art. 78) sind absolut tabu — sie dürfen weder überfahren noch beparkt werden.',
    },
    legalRef: 'SSV Art. 78',
  },
  {
    id: 'q-sig-3',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    signId: 'warning-roadworks',
    prompt: {
      en: 'In a Swiss motorway roadworks zone, ORANGE temporary lane lines conflict with the permanent WHITE lane lines. Which lines apply?',
      it: 'In un cantiere autostradale svizzero le linee provvisorie ARANCIONI contrastano con quelle BIANCHE permanenti. Quali valgono?',
      de: 'In einer Schweizer Baustelle widersprechen sich ORANGE Baustellenmarkierungen und dauerhafte WEISSE Linien. Was gilt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'The ORANGE temporary roadwork markings override the white markings.',
          it: 'Le linee ARANCIONI provvisorie di cantiere prevalgono su quelle bianche.',
          de: 'Die ORANGEN Baustellenmarkierungen gehen den weissen Linien vor.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'White permanent lines always have higher legal priority.',
          it: 'Le linee bianche permanenti hanno sempre priorità superiore.',
          de: 'Weisse Dauerlinien haben immer Vorrang.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Orange lines apply only to trucks and construction vehicles.',
          it: 'Le linee arancioni valgono solo per camion e mezzi di cantiere.',
          de: 'Orange Linien gelten nur für Lastwagen und Baufahrzeuge.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Under SSV Art. 72 Abs. 2, temporary markings in Swiss construction zones are orange and ALWAYS override permanent white markings!',
      it: 'Secondo l’OSStr art. 72 cpv. 2, la segnaletica provvisoria di cantiere in Svizzera è arancione e prevale sempre su quella bianca!',
      de: 'Gemäss SSV Art. 72 Abs. 2 sind vorübergehende Markierungen orange und gehen weissen Linien immer vor!',
    },
    legalRef: 'SSV Art. 72 Abs. 2',
  },
  {
    id: 'q-sig-4',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    signId: 'warning-traffic-lights',
    scenarioId: 'traffic-lights',
    prompt: {
      en: 'At a Swiss traffic light, RED and AMBER light up simultaneously. What does this mean?',
      it: 'A un semaforo svizzero si accendono ROSSO e GIALLO insieme. Cosa significa?',
      de: 'An einer Schweizer Ampel leuchten ROT und GELB gleichzeitig. Was bedeutet das?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'You may start driving across the stop line immediately.',
          it: 'Puoi già partire superando subito la linea di arresto.',
          de: 'Du darfst sofort über die Haltelinie losfahren.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Get ready to move off, but keep waiting BEHIND the stop line until Green appears!',
          it: 'Preparati a partire, ma resta fermo DIETRO la linea di arresto finché non si accende il Verde!',
          de: 'Abfahrbereit machen, aber HINTER der Haltelinie warten, bis Grün erscheint!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'The traffic light is malfunctioning — proceed with right-before-left.',
          it: 'Il semaforo è guasto — procedi con precedenza da destra.',
          de: 'Die Ampel ist defekt — es gilt Rechtsvortritt.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Red + Amber announces that Green is about to appear; crossing the stop line before Green is still a red-light violation!',
      it: 'Rosso + Giallo annuncia l’imminente verde: superare la linea prima del verde è ancora un’infrazione al semaforo rosso!',
      de: 'Rot + Gelb kündigt Grün an — wer schon vor Grün über die Haltelinie fährt, begeht eine Rotlichtmissachtung!',
    },
    legalRef: 'SSV Art. 68 Abs. 4–5',
  },
  {
    id: 'q-sig-5',
    topic: 'signals',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'You want to turn LEFT at a traffic light showing a SOLID GREEN circle (NOT a green arrow). Who must you yield to?',
      it: 'Vuoi svoltare a SINISTRA a un semaforo con VERDE TONDO (NON freccia verde). A chi devi dare precedenza?',
      de: 'Du willst bei einem RUNDEN GRÜNEN Licht (kein Grünpfeil!) LINKS abbiegen. Wem musst du Vortritt gewähren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Oncoming vehicles going straight or turning right (they also have green!).',
          it: 'Ai veicoli provenienti di fronte che vanno dritto o svoltano a destra (hanno anche loro verde!).',
          de: 'Dem Gegenverkehr (geradeaus oder rechtsabbiegend — dieser hat ebenfalls Grün!).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Pedestrians crossing the side street you are turning into (their crossing light is usually green too!).',
          it: 'Ai pedoni che attraversano la via laterale in cui ti immetti (di solito hanno verde anche loro!).',
          de: 'Fussgängern, die die Querstrasse überqueren (sie haben meist ebenfalls Grün!).',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Nobody — solid green guarantees zero conflicting traffic.',
          it: 'A nessuno — il verde tondo garantisce assenza totale di conflitti.',
          de: 'Niemandem — rundes Grün schliesst jeglichen Konfliktverkehr aus.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Only a GREEN ARROW guarantees a protected turn without conflicting traffic. With a solid green circle, oncoming traffic and pedestrians on the cross street may move simultaneously!',
      it: 'Solo la FRECCIA VERDE garantisce una svolta protetta. Col verde tondo, traffico di fronte e pedoni sulla trasversale possono avere verde contemporaneamente!',
      de: 'Nur ein grüner Pfeil sichert die Richtung vollständig. Bei rundem Grün haben Gegenverkehr und grüne Fussgänger auf der Querstrasse Vortritt!',
    },
    legalRef: 'SVG Art. 36 Abs. 3 · SSV Art. 68',
  },
  {
    id: 'q-sig-6',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'Late at night, the traffic light at an intersection is FLASHING AMBER, and there is a «Give Way» sign on the pole. What applies?',
      it: 'Di notte il semaforo a un incrocio è GIALLO LAMPEGGIANTE e sul palo c’è il segnale «Dare precedenza». Cosa vale?',
      de: 'Nachts blinkt die Ampel an einer Kreuzung GELB, und am Mast hängt «Kein Vortritt». Was gilt?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Drive carefully and obey the «Give Way» priority sign (flashing amber means the traffic light is inactive!).',
          it: 'Procedi con prudenza e rispetta il segnale «Dare precedenza» (il giallo lampeggiante significa semaforo inattivo!).',
          de: 'Besonders vorsichtig fahren und das Signal «Kein Vortritt» beachten (gelbes Blinklicht = Ampel ausser Betrieb!).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Ignore the Give Way sign and apply right-before-left.',
          it: 'Ignora il segnale Dare precedenza e applica la precedenza da destra.',
          de: '«Kein Vortritt» ignorieren und Rechtsvortritt anwenden.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Come to a full stop and wait for green.',
          it: 'Fermati completamente e attendi il verde.',
          de: 'Anhalten und auf Grün warten.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'When traffic lights are switched off or flashing amber, the next level in the Swiss hierarchy takes over immediately: priority signs (and if none exist, Rechtsvortritt).',
      it: 'Con semaforo spento o giallo lampeggiante entra subito in vigore il livello gerarchico successivo: i segnali di precedenza!',
      de: 'Bei gelb blinkender oder ausgeschalteter Ampel gelten sofort wieder die Vortrittssignale (bzw. Rechtsvortritt ohne Signale).',
    },
    legalRef: 'SSV Art. 68 Abs. 1 · Art. 70 Abs. 1',
  },
  {
    id: 'q-sig-7',
    topic: 'signals',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'On a Swiss Autobahn, overhead electronic lane signals display symbols above each lane. Which meanings are correct?',
      it: 'Su un’autostrada svizzera i segnali luminosi a portale mostrano simboli sopra ogni corsia. Quali significati sono corretti?',
      de: 'Über einer Schweizer Autobahn zeigen Lichtsignale Symbole für einzelne Spuren. Welche Bedeutungen stimmen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Red «X» = Lane is CLOSED (do not drive in this lane!).',
          it: '«X» rossa = Corsia CHIUSA (non circolare su questa corsia!).',
          de: 'Rotes «X» = Fahrstreifen GESPERRT (nicht befahren!).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Flashing amber diagonal arrow = Vacate this lane immediately in the direction of the arrow.',
          it: 'Freccia diagonale gialla lampeggiante = Lascia subito questa corsia nella direzione della freccia.',
          de: 'Gelb blinkender Schrägpfeil = Spur unverzüglich in Pfeilrichtung verlassen.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Green downward arrow = Emergency corridor only.',
          it: 'Freccia verde verso il basso = Riservata ai soli mezzi di soccorso.',
          de: 'Grüner Pfeil nach unten = Nur für Einsatzfahrzeuge.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Red X = closed; Flashing amber diagonal arrow = merge out immediately; Green downward arrow = lane OPEN for normal traffic!',
      it: 'X rossa = chiusa; freccia gialla diagonale = spostarsi subito; freccia verde in giù = corsia APERTA al traffico normale!',
      de: 'Rotes X = gesperrt; gelber Schrägpfeil = sofort Spur wechseln; grüner Pfeil nach unten = Spur für den Verkehr FREI!',
    },
    legalRef: 'SSV Art. 69 Abs. 3',
  },
  {
    id: 'q-sig-8',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'A police officer stands in the middle of an intersection with BOTH ARMS EXTENDED HORIZONTALLY, while the traffic light behind them is GREEN for you. You are approaching the officer’s CHEST. What must you do?',
      it: 'Un agente di polizia è al centro dell’incrocio con ENTRAMBE LE BRACCIA TESE ORIZZONTALMENTE, mentre il semaforo è VERDE per te. Ti avvicini al PETTO dell’agente. Cosa fai?',
      de: 'Ein Polizist steht in der Kreuzung mit WAAGRECHT AUSGESTRECKTEN ARMEN, während deine Ampel GRÜN zeigt. Du fährst auf die BRUST des Polizisten zu. Was musst du tun?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'STOP — police override traffic lights, and chest/back facing you always means STOP!',
          it: 'FERMARTI — la polizia prevale sui semafori e petto/schiena verso di te significa sempre ALT!',
          de: 'ANHALTEN — Polizei geht der Ampel vor, und Brust/Rücken bedeutet zwingend HALT!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Proceed cautiously because the traffic light is green.',
          it: 'Procedi con cautela perché il semaforo è verde.',
          de: 'Vorsichtig weiterfahren, da die Ampel Grün zeigt.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Turn right only.',
          it: 'Svolta solo a destra.',
          de: 'Nur rechts abbiegen.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Police hand signals have the highest authority in Switzerland (overriding lights & signs): facing the officer’s chest or back = STOP; moving parallel to the outstretched arms = GO!',
      it: 'I cenni della polizia hanno la massima priorità: petto o schiena = ALT; parallelo alle braccia tese = AVANTI!',
      de: 'Polizeizeichen haben höchste Priorität: Brust/Rücken = HALT; parallel zu den ausgestreckten Armen = FREIE FAHRT!',
    },
    legalRef: 'SSV Art. 66–67',
  },
  {
    id: 'q-sig-9',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What is the meaning of a row of white triangles («shark teeth» / Haifischzähne, SSV 6.13) painted across your lane at an intersection?',
      it: 'Cosa indica una fila di triangoli bianchi («denti di squalo», 6.13) dipinti trasversalmente sulla tua corsia?',
      de: 'Was bedeutet eine quer über die Fahrbahn markierte Reihe weisser Dreiecke («Haifischzähne», SSV 6.13)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Mandatory complete stop (equivalent to STOP).',
          it: 'Arresto completo obbligatorio (come STOP).',
          de: 'Zwingender Vollhalt (wie STOP).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Give Way (Kein Vortritt) — wait behind the triangles when cross traffic approaches.',
          it: 'Dare la precedenza — attendi dietro i triangoli quando sopraggiungono veicoli.',
          de: 'Kein Vortritt (Wartelinie) — bei Querverkehr vor den Dreiecken warten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Speed bump ahead.',
          it: 'Dosso artificiale imminente.',
          de: 'Bodenwelle voraus.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'White triangles (Wartelinie / Haifischzähne, SSV 6.13) always mark Give Way (Kein Vortritt), whereas a solid white transverse bar (Haltelinie, SSV 6.10) marks a mandatory stop line (STOP or traffic light).',
      it: 'I triangoli bianchi (6.13) indicano Dare precedenza; la barra bianca continua (6.10) indica linea di arresto obbligatorio (STOP o semaforo).',
      de: 'Haifischzähne (Wartelinie 6.13) stehen für «Kein Vortritt»; eine durchgezogene weisse Querlinie (Haltelinie 6.10) für Stop/Ampel.',
    },
    legalRef: 'SSV Art. 75 Abs. 3',
  },
  {
    id: 'q-sig-10',
    topic: 'signals',
    points: 3,
    multiSelect: true,
    signId: 'prio-st-andrews-cross',
    prompt: {
      en: 'You approach an unguarded railway crossing marked with a St. Andrew’s cross (SSV 3.22). Which rules apply?',
      it: 'Ti avvicini a un passaggio a livello senza barriere con Croce di Sant’Andrea (3.22). Quali regole valgono?',
      de: 'Du näherst dich einem unbeschrankten Bahnübergang mit Andreaskreuz (SSV 3.22). Welche Regeln gelten?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Trains have absolute priority — stop before the cross if a train approaches or red lights flash.',
          it: 'I treni hanno precedenza assoluta — fermati prima della croce se arriva un treno o lampeggia il rosso.',
          de: 'Schienenfahrzeuge haben absoluten Vortritt — vor dem Kreuz halten bei nahendem Zug oder rotem Blinklicht.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Never enter the tracks if traffic congestion ahead could force you to stop on the rails.',
          it: 'Non impegnare mai i binari se la coda davanti rischia di farti fermare sulle rotaie.',
          de: 'Gleise nie befahren, wenn du wegen Rückstau auf dem Bahnübergang anhalten müsstest.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'You may overtake a slow tractor right on the crossing if no train is visible.',
          it: 'Puoi sorpassare un trattore lento sopra il passaggio a livello se non si vedono treni.',
          de: 'Du darfst auf dem Übergang einen langsamen Traktor überholen, wenn kein Zug sichtbar ist.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Trains always have absolute priority at St. Andrew’s crosses, you must never stop on tracks, and overtaking is strictly prohibited before and on level crossings (VRV Art. 10 & Art. 24)!',
      it: 'I treni hanno precedenza assoluta, mai fermarsi sui binari ed è sempre vietato sorpassare prima e sopra i passaggi a livello!',
      de: 'Schienenfahrzeuge haben absoluten Vortritt, Anhalten auf Gleisen ist verboten und vor/auf Bahnübergängen gilt Überholverbot!',
    },
    legalRef: 'SVG Art. 28 · VRV Art. 24',
  },
  {
    id: 'q-sig-11',
    topic: 'signals',
    points: 3,
    multiSelect: false,
    signId: 'prio-subordinate-intersection',
    prompt: {
      en: 'How does this triangular priority sign (SSV 3.05) differ from the yellow diamond «Priority Road» sign (SSV 3.03)?',
      it: 'In cosa differisce questo segnale triangolare (3.05) dal rombo giallo «Strada principale» (3.03)?',
      de: 'Wie unterscheidet sich dieses dreieckige Vortrittssignal (SSV 3.05) vom gelben Rhombus «Hauptstrasse» (SSV 3.03)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'SSV 3.05 grants you priority ONLY at the very next intersection (whereas SSV 3.03 gives ongoing priority until SSV 3.04).',
          it: 'Il segnale 3.05 ti dà precedenza SOLO al prossimo incrocio (mentre il 3.03 la mantiene fino al segnale 3.04).',
          de: 'SSV 3.05 gewährt dir NUR an der unmittelbar nächsten Verzweigung Vortritt (SSV 3.03 gilt bis zum Endesignal 3.04).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'SSV 3.05 means right-before-left applies at the next intersection.',
          it: 'Il segnale 3.05 indica che vale la precedenza da destra al prossimo incrocio.',
          de: 'SSV 3.05 bedeutet Rechtsvortritt an der nächsten Kreuzung.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'There is no difference — both grant priority along the entire street.',
          it: 'Nessuna differenza — entrambi danno precedenza lungo tutta la strada.',
          de: 'Kein Unterschied — beide gelten auf der gesamten Strasse.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'SSV 3.05 («Verzweigung mit Strasse ohne Vortritt») gives right of way ONLY for that single upcoming junction — immediately afterward, expect Rechtsvortritt again unless signed otherwise!',
      it: 'Il segnale 3.05 concede precedenza solo per il singolo incrocio imminente: subito dopo torna la precedenza da destra salvo nuovi segnali!',
      de: 'SSV 3.05 gilt ausschliesslich für die unmittelbar nächste Verzweigung — danach gilt ohne neue Signale wieder Rechtsvortritt!',
    },
    legalRef: 'SSV Art. 39 Abs. 1',
  },

  // === SPECIAL: FOG, ACCIDENTS, CHILD SEATS, WINTER, LOADS, TOWING & E-BIKES (11 questions) ===
  {
    id: 'q-spc-1',
    topic: 'special',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'When are you legally allowed to switch on your REAR FOG LIGHT (Nebelschlusslicht) in Switzerland?',
      it: 'Quando è legalmente consentito accendere il RETRONEBBIA (fendinebbia posteriore) in Svizzera?',
      de: 'Wann darf in der Schweiz das NEBELSCHLUSSLICHT eingeschaltet werden?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Whenever it rains or snows lightly.',
          it: 'Ogni volta che piove o nevica leggermente.',
          de: 'Bei jedem leichten Regen oder Schneefall.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'ONLY when visibility is significantly impaired due to fog, heavy snow, or spray (rule of thumb: BELOW 50 meters)!',
          it: 'SOLO quando la visibilità è notevolmente ridotta per nebbia, fitta neve o pioggia battente (regola pratica: SOTTO i 50 metri)!',
          de: 'NUR wenn die Sichtweite wegen Nebel, Schneetreiben oder starkem Regen erheblich eingeschränkt ist (Faustregel: UNTER 50 Meter)!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Whenever visibility drops below 150 meters.',
          it: 'Quando la visibilità scende sotto i 150 metri.',
          de: 'Sobald die Sichtweite unter 150 Meter fällt.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under VRV Art. 30 Abs. 4, rear fog lights may ONLY be used when visibility is significantly impaired (Swiss rule of thumb: below 50 meters) — turn them off immediately once visibility improves to avoid blinding drivers behind you!',
      it: 'Secondo l’ONC art. 30 cpv. 4 il retronebbia è ammesso SOLO con visibilità notevolmente ridotta (regola pratica: sotto i 50 metri): va spento appena migliora per non abbagliare chi segue!',
      de: 'Gemäss VRV Art. 30 Abs. 4 darf das Nebelschlusslicht nur bei erheblich eingeschränkter Sicht (Faustregel: unter 50 m) verwendet werden!',
    },
    legalRef: 'VRV Art. 30 Abs. 4',
  },
  {
    id: 'q-spc-2',
    topic: 'special',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'You are driving at night with high beams (Fernlicht) on a country road and see an oncoming car. At what minimum distance must you dim to low beams?',
      it: 'Guidi di notte con gli abbaglianti su una strada extraurbana e vedi un’auto in senso opposto. A quale distanza minima devi passare agli anabbaglianti?',
      de: 'Du fährst nachts mit Fernlicht ausserorts und siehst Gegenverkehr. Ab welchem Mindestabstand musst du abblenden?',
    },
    options: [
      { id: 'a', text: { en: 'At least 50 meters', it: 'Almeno 50 metri', de: 'Mindestens 50 Meter' } },
      { id: 'b', text: { en: 'At least 200 meters', it: 'Almeno 200 metri', de: 'Mindestens 200 Meter' } },
      { id: 'c', text: { en: 'Only if the oncoming driver flashes their lights', it: 'Solo se chi arriva lampeggia', de: 'Erst wenn der Gegenverkehr aufblendet' } },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under VRV Art. 30 Abs. 3, high beams must be dimmed in good time (Swiss driving-theory benchmark: at least 200 m before oncoming vehicles), as well as when following closely behind another vehicle.',
      it: 'Secondo l’ONC art. 30 cpv. 3 gli abbaglianti vanno spenti per tempo (riferimento teorico svizzero: almeno 200 m prima dei veicoli incrociati) e quando si segue da vicino un altro veicolo.',
      de: 'Gemäss VRV Art. 30 Abs. 3 muss Fernlicht rechtzeitig abgeblendet werden (Schweizer Faustregel: mind. 200 m vor Gegenverkehr sowie beim nahen Nachfahren).',
    },
    legalRef: 'VRV Art. 30 Abs. 3',
  },
  {
    id: 'q-spc-3',
    topic: 'special',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'What are the official Swiss emergency phone numbers for Police, Ambulance, and Fire?',
      it: 'Quali sono i numeri ufficiali svizzeri di emergenza per Polizia, Ambulanza e Pompieri?',
      de: 'Wie lauten die offiziellen Schweizer Notrufnummern für Polizei, Sanität und Feuerwehr?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Police 117 · Ambulance 144 · Fire 118 (plus EU emergency 112)',
          it: 'Polizia 117 · Ambulanza 144 · Pompieri 118 (più emergenza UE 112)',
          de: 'Polizei 117 · Sanität 144 · Feuerwehr 118 (sowie Euronotruf 112)',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Police 110 · Ambulance 112 · Fire 115',
          it: 'Polizia 110 · Ambulanza 112 · Pompieri 115',
          de: 'Polizei 110 · Sanität 112 · Feuerwehr 115',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Police 113 · Ambulance 118 · Fire 115',
          it: 'Polizia 113 · Ambulanza 118 · Pompieri 115',
          de: 'Polizei 113 · Sanität 118 · Feuerwehr 115',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'In Switzerland: 117 = Police, 144 = Ambulance/Medical, 118 = Fire Brigade (and 112 connects to emergency dispatch as well; 1414 = REGA air rescue).',
      it: 'In Svizzera: 117 = Polizia, 144 = Ambulanza, 118 = Pompieri (112 emergenza generale; 1414 = REGA).',
      de: 'Schweizer Notrufnummern: 117 Polizei, 144 Sanität, 118 Feuerwehr (112 Euronotruf, 1414 Rega).',
    },
    legalRef: 'Swiss Emergency Services Standard',
  },
  {
    id: 'q-spc-4',
    topic: 'special',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'While parking in a Swiss shopping center, you accidentally scratch a parked car and cannot find its owner. Is leaving your name and phone number under the windshield wiper legally sufficient?',
      it: 'Parcheggiando in un centro commerciale svizzero strisci un’auto e non trovi il proprietario. Lasciare nome e telefono sul parabrezza è legalmente sufficiente?',
      de: 'Beim Parkieren streifst du ein fremdes Auto und findest den Besitzer nicht. Reicht ein Zettel mit Name und Telefonnummer hinter dem Scheibenwischer?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes, as long as your phone number is clearly legible.',
          it: 'Sì, purché il numero di telefono sia ben leggibile.',
          de: 'Ja, sofern Name und Nummer gut lesbar sind.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'NO — if you cannot notify the damaged owner immediately, you MUST call the police (117) immediately!',
          it: 'NO — se non puoi avvisare subito il proprietario, DEVI chiamare immediatamente la polizia (117)!',
          de: 'NEIN — kann der Geschädigte nicht sofort erreicht werden, MUSS unverzüglich die Polizei (117) verständigt werden!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Yes, if the scratch appears minor (under 500 CHF).',
          it: 'Sì, se il graffio sembra lieve (sotto i 500 CHF).',
          de: 'Ja, bei kleineren Lackschäden unter 500 CHF.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'Under SVG Art. 51 Abs. 3, leaving a note is NEVER legally sufficient in Switzerland (wind/rain can blow it away) — failing to report to the police immediately is prosecuted as hit-and-run (Führerflucht)!',
      it: 'Secondo la LCStr art. 51 cpv. 3 lasciare un biglietto non basta mai in Svizzera: non avvisare subito la polizia comporta denuncia per fuga dopo incidente!',
      de: 'Nach SVG Art. 51 Abs. 3 reicht ein Zettel nie aus — wer nicht sofort die Polizei verständigt, macht sich wegen pflichtwidrigem Verhalten bei Unfall (Führerflucht) strafbar!',
    },
    legalRef: 'SVG Art. 51 Abs. 3',
  },
  {
    id: 'q-spc-5',
    topic: 'special',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which child-restraint rules apply in passenger cars in Switzerland (VRV Art. 3a)?',
      it: 'Quali regole sui seggiolini per bambini valgono in auto in Svizzera (ONC art. 3a)?',
      de: 'Welche Kindersitz-Regeln gelten in der Schweiz im Personenwagen (VRV Art. 3a)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Children must use an approved child seat/booster until age 12 OR 150 cm tall (whichever comes FIRST).',
          it: 'I bambini devono usare un seggiolino/rialzo omologato fino a 12 anni OPPURE 150 cm di altezza (vale ciò che si raggiunge PRIMA).',
          de: 'Kinder brauchen eine geprüfte Kinderrückhaltevorrichtung bis 12 Jahre ODER 150 cm Körpergrösse (was ZUERST erreicht wird).',
        },
      },
      {
        id: 'b',
        text: {
          en: 'When placing a rear-facing baby seat on the front passenger seat, the front passenger airbag MUST be deactivated!',
          it: 'Con un ovetto rivolto all’indietro sul sedile anteriore, l’airbag del passeggero DEVE essere disattivato!',
          de: 'Bei einer rückwärtsgerichteten Babyschale auf dem Beifahrersitz MUSS der Beifahrer-Airbag deaktiviert sein!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Children over 8 years old never need a booster seat on short city trips.',
          it: 'I bambini sopra gli 8 anni non hanno mai bisogno di rialzo nei brevi tragitti urbani.',
          de: 'Kinder über 8 Jahre brauchen innerorts auf Kurzstrecken keinen Kindersitz.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Approved child seats are mandatory on EVERY trip (even short ones) until age 12 or 150 cm tall — and an active airbag can be fatal with a rear-facing infant carrier!',
      it: 'Il seggiolino è obbligatorio su ogni tragitto fino a 12 anni o 150 cm, e l’airbag attivo è gravemente pericoloso con ovetto rivolto all’indietro!',
      de: 'Kindersitze sind auf jeder Fahrt bis 12 Jahre oder 150 cm Pflicht — und ein aktiver Airbag ist bei rückwärtsgerichteter Babyschale lebensgefährlich!',
    },
    legalRef: 'VRV Art. 3a Abs. 4',
  },
  {
    id: 'q-spc-6',
    topic: 'special',
    points: 3,
    multiSelect: false,
    prompt: {
      en: 'On a snowy winter morning, you only scrape a small «peephole» on the windshield and leave thick snow on the car roof and side windows. What are the legal consequences in Switzerland?',
      it: 'Una mattina di neve raschi solo una piccola finestrella sul parabrezza e lasci neve spessa sul tetto e sui vetri laterali. Quali conseguenze prevede la legge svizzera?',
      de: 'An einem Wintermorgen kratzt du nur ein kleines «Guckloch» frei und lässt Schnee auf Dach und Seitenscheiben. Welche Folgen drohen in der Schweiz?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Allowed for short trips under 30 km/h until the car heater warms up.',
          it: 'Consentito per brevi tragitti sotto i 30 km/h finché il riscaldamento scalda i vetri.',
          de: 'Auf Kurzstrecken unter 30 km/h erlaubt, bis die Heizung wirkt.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Strictly illegal — impaired visibility («Guckloch-Fahren») and snow flying off the roof lead to criminal charges and mandatory license withdrawal!',
          it: 'Severamente vietato — guidare con visibilità ridotta o neve che cade dal tetto comporta denuncia e ritiro della patente!',
          de: 'Strikt verboten — eingeschränkte Sicht («Guckloch-Fahren») und herabfallender Dachschnee führen zu Anzeige und Führerausweisentzug!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only the windshield must be cleared; roof snow and rear windows are optional.',
          it: 'Solo il parabrezza è obbligatorio; neve sul tetto e finestrini sono facoltativi.',
          de: 'Nur die Frontscheibe muss frei sein; Dachschnee ist erlaubt.',
        },
      },
    ],
    correctIds: ['b'],
    explanation: {
      en: 'SVG Art. 29 & VRV Art. 57 require unobstructed visibility through all windows/mirrors, clear lights & license plates, and removing roof snow so it cannot slide onto your windshield or hit vehicles behind you!',
      it: 'LCStr art. 29 e ONC art. 57 impongono vetri, specchietti, luci, targhe e tetto completamente liberi da neve e ghiaccio prima di partire!',
      de: 'Nach SVG Art. 29 & VRV Art. 57 müssen vor Fahrtantritt sämtliche Scheiben, Spiegel, Lichter, Schilder und das Dach von Schnee & Eis befreit werden!',
    },
    legalRef: 'SVG Art. 29 · VRV Art. 57 Abs. 2',
  },
  {
    id: 'q-spc-7',
    topic: 'special',
    points: 3,
    multiSelect: true,
    signId: 'prohib-max-height',
    prompt: {
      en: 'Which statements about vehicle height and overhanging loads in Switzerland are TRUE?',
      it: 'Quali affermazioni su altezza dei veicoli e carichi sporgenti in Svizzera sono VERE?',
      de: 'Welche Aussagen zu Fahrzeughöhe und überragender Ladung in der Schweiz stimmen?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Any load protruding more than 1 meter past the rear of the vehicle must be clearly marked (warning sign/flag).',
          it: 'Ogni carico sporgente oltre 1 metro dalla parte posteriore del veicolo deve essere chiaramente segnalato.',
          de: 'Ladung, die hinten mehr als 1 Meter über das Fahrzeug hinausragt, muss auffällig gekennzeichnet werden.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'The «Maximum Height» sign (SSV 2.19) applies to your total height INCLUDING roof boxes, bicycles, or cargo.',
          it: 'Il segnale «Altezza massima» (2.19) vale per l’altezza totale COMPRESI box da tetto, biciclette o carichi.',
          de: 'Das Signal «Höchsthöhe» (SSV 2.19) gilt für die Gesamthöhe INKLUSIVE Dachboxen, Velos oder Ladung.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'General maximum vehicle height without a sign is 5.0 meters.',
          it: 'L’altezza massima generale senza segnale è 5,0 metri.',
          de: 'Die generelle Maximalhöhe ohne Signal beträgt 5.0 Meter.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Rear overhangs > 1 m must be visibly marked (VRV Art. 58 Abs. 2bis), height limits always include roof loads, and the general Swiss maximum vehicle height is 4.0 meters (not 5.0 m)!',
      it: 'Le sporgenze posteriori > 1 m vanno segnalate (ONC art. 58 cpv. 2bis), i limiti includono il carico sul tetto e l’altezza massima generale in Svizzera è 4,0 m!',
      de: 'Überhang hinten > 1 m muss markiert werden (VRV Art. 58 Abs. 2bis), Höchsthöhen gelten inkl. Dachladung und die generelle Maximalhöhe beträgt 4.0 m!',
    },
    legalRef: 'VRV Art. 58 Abs. 2bis · Art. 66',
  },
  {
    id: 'q-spc-8',
    topic: 'special',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which rules apply when towing a broken-down passenger car with a tow rope or bar (Abschleppen, VRV Art. 72)?',
      it: 'Quali regole valgono trainando un’auto in panne con fune o barra (ONC art. 72)?',
      de: 'Welche Regeln gelten beim Abschleppen eines defekten Personenwagens (VRV Art. 72)?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Maximum towing speed is 40 km/h.',
          it: 'Velocità massima di traino: 40 km/h.',
          de: 'Höchstgeschwindigkeit beim Abschleppen beträgt 40 km/h.',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Towing on Autobahnen and Autostrassen is forbidden — except to leave immediately at the very next exit!',
          it: 'Il traino su autostrade e semiautostrade è vietato — salvo per uscire subito alla prossima uscita!',
          de: 'Auf Autobahnen und Autostrassen ist Abschleppen verboten — ausser bis zur unmittelbar nächsten Ausfahrt!',
        },
      },
      {
        id: 'c',
        text: {
          en: 'The tow rope may be up to 10 meters long.',
          it: 'La fune di traino può essere lunga fino a 10 metri.',
          de: 'Das Abschleppseil darf bis zu 10 Meter lang sein.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Under VRV Art. 5 Abs. 1, Art. 36 Abs. 4 & Art. 72: max towing speed is 40 km/h, rope max 8 m (marked in the middle!) / tow bar max 5 m, and on motorways you may only tow off at the nearest exit.',
      it: 'Secondo l’ONC art. 5 cpv. 1, 36 cpv. 4 e 72: max 40 km/h, fune max 8 m (segnalata al centro!) / barra max 5 m, e in autostrada solo fino alla prima uscita.',
      de: 'Nach VRV Art. 5 Abs. 1, Art. 36 Abs. 4 & Art. 72: max. 40 km/h, Seil max. 8 m (in der Mitte markiert!) / Stange max. 5 m, auf Autobahnen nur bis zur nächsten Ausfahrt.',
    },
    legalRef: 'VRV Art. 5 Abs. 1 · Art. 36 Abs. 4 · Art. 72',
  },
  {
    id: 'q-spc-9',
    topic: 'special',
    points: 3,
    multiSelect: true,
    signId: 'info-breakdown-bay',
    prompt: {
      en: 'You have an engine breakdown on an Autostrasse and manage to coast completely inside a signed Emergency Breakdown Bay (SSV 4.16). Which statements are correct?',
      it: 'Hai una panne su una semiautostrada e riesci a fermarti interamente in una piazzola d’emergenza segnalata (4.16). Quali affermazioni sono corrette?',
      de: 'Du hast eine Panne auf einer Autostrasse und rollst vollständig in eine signalisierte Pannenbucht (SSV 4.16). Was trifft zu?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Because the car stands completely inside a signed breakdown bay (4.16), you do NOT need to walk onto the roadway to place the warning triangle!',
          it: 'Poiché l’auto è interamente nella piazzola segnalata (4.16), NON devi camminare sulla carreggiata per posizionare il triangolo!',
          de: 'Da das Fahrzeug vollständig in der signalisierten Pannenbucht (4.16) steht, muss kein Pannendreieck auf der Fahrbahn aufgestellt werden!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Emergency breakdown bays may ONLY be used for breakdowns and emergencies — never for rest breaks or phone calls.',
          it: 'Le piazzole d’emergenza si usano SOLO per panne o emergenze — mai per pause o telefonate.',
          de: 'Pannenbuchten dürfen nur bei Pannen und Notfällen benützt werden — niemals für Pausen oder Telefonate.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Passengers should stay seated inside the car next to the fast lane.',
          it: 'I passeggeri devono restare seduti in auto accanto alla corsia veloce.',
          de: 'Alle Mitfahrenden sollen im Fahrzeug sitzen bleiben.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'VRV Art. 23 Abs. 2 explicitly exempts vehicles parked completely inside signed breakdown bays (SSV 4.16) from placing a warning triangle — and passengers should exit away from traffic and wait safely behind the guardrail!',
      it: 'L’ONC art. 23 cpv. 2 esonera dal triangolo i veicoli completamente nella piazzola segnalata (4.16), e i passeggeri devono attendere al sicuro dietro il guardrail!',
      de: 'VRV Art. 23 Abs. 2 befreit Fahrzeuge in signalisierten Pannenbuchten (4.16) von der Pannendreieck-Pflicht; Insassen sollten rechts aussteigen und hinter der Leitplanke warten!',
    },
    legalRef: 'VRV Art. 23 Abs. 2 · SSV Art. 46',
  },
  {
    id: 'q-spc-10',
    topic: 'special',
    points: 3,
    multiSelect: true,
    prompt: {
      en: 'Which statements about the 2022–2025 Swiss E-Bike and E-Scooter rules are TRUE?',
      it: 'Quali affermazioni sulle regole svizzere 2022–2025 per E-Bike e monopattini elettrici sono VERE?',
      de: 'Welche Aussagen zu den Schweizer E-Bike- und E-Trottinett-Regeln (2022–2025) sind RICHTIG?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Since April 1, 2022, ALL e-bikes and e-scooters must ride with a lit front light during the day too!',
          it: 'Dal 1° aprile 2022 TUTTE le e-bike e i monopattini elettrici devono avere la luce anteriore accesa anche di giorno!',
          de: 'Seit 1.4.2022 gilt für ALLE E-Bikes und E-Trottinetts auch tagsüber Frontlichtpflicht!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'Standing e-scooters (max 20 km/h) may carry only 1 person and are forbidden on sidewalks.',
          it: 'I monopattini elettrici in piedi (max 20 km/h) possono trasportare solo 1 persona e sono vietati sui marciapiedi.',
          de: 'Steh-E-Trottinetts (max. 20 km/h) dürfen nur von 1 Person gefahren werden und sind auf Trottoirs verboten.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Fast 45 km/h S-Pedelecs (yellow license plate) are exempt from Tempo-30 zones.',
          it: 'Le e-bike veloci da 45 km/h (targa gialla) sono esentate dalle Zone 30.',
          de: 'Schnelle 45-km/h-E-Bikes (gelbes Schild) müssen sich in Tempo-30-Zonen nicht ans Limit halten.',
        },
      },
    ],
    correctIds: ['a', 'b'],
    explanation: {
      en: 'Daytime front lights became mandatory for all e-bikes/e-scooters in April 2022; standing e-scooters are single-rider on roads/bike paths (not sidewalks); and 45 km/h S-Pedelecs MUST obey Tempo-20/30 speed limits (and require speedometers)!',
      it: 'Luce diurna obbligatoria dal 2022 per e-bike e monopattini; monopattini in piedi max 1 persona fuori dai marciapiedi; le e-bike 45 km/h DEVONO rispettare i limiti 20/30 (e avere il tachimetro)!',
      de: 'Tagfahrlichtpflicht seit 2022 für alle E-Bikes/E-Trottinetts; Steh-Trottinetts nur für 1 Person und nicht aufs Trottoir; schnelle 45-km/h-E-Bikes müssen Tempo 20/30 einhalten!',
    },
    legalRef: 'VRV Art. 30 · ASTRA 2022–2025 Reforms',
  },
  {
    id: 'q-spc-11',
    topic: 'special',
    points: 3,
    multiSelect: false,
    signId: 'prohib-max-weight',
    prompt: {
      en: 'A small alpine bridge shows «Maximum Weight 3.5 t» (SSV 2.16). Your van has a permitted gross weight of 4.0 t on the registration card, but currently weighs only 2.9 t empty. May you cross?',
      it: 'Un ponte alpino mostra «Peso massimo 3,5 t» (2.16). Il tuo veicolo ha un peso totale ammesso a libretto di 4,0 t, ma attualmente vuoto pesa solo 2,9 t. Puoi passare?',
      de: 'Vor einer Brücke steht «Höchstgewicht 3.5 t» (SSV 2.16). Dein Fahrzeug hat 4.0 t Gesamtgewicht im Ausweis, wiegt aber leer aktuell nur 2.9 t. Darfst du passieren?',
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Yes — SSV 2.16 refers to ACTUAL current operating weight (Betriebsgewicht, 2.9 t ≤ 3.5 t)!',
          it: 'Sì — il segnale 2.16 si riferisce al peso EFFETTIVO al momento del transito (2,9 t ≤ 3,5 t)!',
          de: 'Ja — bei SSV 2.16 zählt das TATSÄCHLICHE Betriebsgewicht (2.9 t ≤ 3.5 t)!',
        },
      },
      {
        id: 'b',
        text: {
          en: 'No — the maximum permitted weight printed on the vehicle registration card always counts.',
          it: 'No — conta sempre il peso massimo ammesso indicato sulla licenza di circolazione.',
          de: 'Nein — es zählt immer das zulässige Gesamtgewicht im Fahrzeugausweis.',
        },
      },
      {
        id: 'c',
        text: {
          en: 'Only if you drive under 20 km/h.',
          it: 'Solo guidando sotto i 20 km/h.',
          de: 'Nur wenn du unter 20 km/h fährst.',
        },
      },
    ],
    correctIds: ['a'],
    explanation: {
      en: 'Classic Swiss exam rule (SSV Art. 20 Abs. 1): SSV 2.16 («Höchstgewicht») measures ACTUAL operating weight (vehicle + driver + load), NOT the permitted gross weight! (Whereas SSV 2.07 «No Trucks» depends on permitted gross weight > 3.5 t!)',
      it: 'Regola d’esame classica (OSStr art. 20 cpv. 1): il segnale 2.16 guarda il peso EFFETTIVO (veicolo + carico), mentre il divieto camion 2.07 guarda il peso totale ammesso > 3,5 t!',
      de: 'Prüfungsklassiker (SSV Art. 20 Abs. 1): Beim Höchstgewicht (2.16) zählt das tatsächliche Betriebsgewicht, beim Lastwagenverbot (2.07) hingegen das Gesamtgewicht im Ausweis!',
    },
    legalRef: 'SSV Art. 20 Abs. 1',
  },
];
