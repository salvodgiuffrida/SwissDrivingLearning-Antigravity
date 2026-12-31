import type { LocalizedText, SignId, TopicId } from '../types';

export type SimScenarioId =
  | 'speed-50-town'
  | 'tempo-30-zone'
  | 'encounter-zone-20'
  | 'stop-sign'
  | 'rechtsvortritt'
  | 'pedestrian-crossing'
  | 'tram-priority'
  | 'traffic-light-red-amber'
  | 'roundabout-exit'
  | 'tunnel-lights'
  | 'autostrasse-100'
  | 'zipper-merge'
  | 'emergency-corridor'
  | 'dense-fog-50m'
  | 'alpine-postauto'
  | 'turn-left-tram-front'
  | 'turn-left-tram-behind'
  | 'turn-right-tram-behind'
  | 'bus-lane'
  | 'double-rail-crossing'
  | 'pedestrian-zone'
  | 'blind-crest-no-overtake';

export type SimStatus = 'remaining' | 'passed' | 'failed';

export interface SimScenarioDef {
  id: SimScenarioId;
  index: number;
  topic: TopicId;
  signId: SignId;
  legalRef: string;
  speedLimit: number;
  startZ: number;
  endZ: number;
  spawnX: number;
  spawnSpeedKmh: number;
  environment: 'town' | 'residential' | 'cobble' | 'tunnel' | 'autostrasse' | 'autobahn' | 'fog' | 'alpine';
  title: LocalizedText;
  objective: LocalizedText;
  passMsg: LocalizedText;
  defaultFailMsg: LocalizedText;
}

export const SEGMENT_LENGTH = 300;

export const SIM_SCENARIOS: SimScenarioDef[] = [
  {
    id: 'speed-50-town',
    index: 0,
    topic: 'speeds',
    signId: 'prohib-speed-50',
    legalRef: 'VRV Art. 4a Abs. 1 lit. a',
    speedLimit: 50,
    startZ: 0,
    endZ: -300,
    spawnX: 2.25,
    spawnSpeedKmh: 38,
    environment: 'town',
    title: {
      en: '1. Built-Up Area (50 km/h)',
      it: '1. Centro Abitato (50 km/h)',
      de: '1. Innerorts (50 km/h)',
    },
    objective: {
      en: 'Enter the Swiss village and hold a steady speed ≤ 50 km/h.',
      it: 'Entra nell’abitato svizzero mantenendo velocità ≤ 50 km/h.',
      de: 'Fahre ins Dorf und halte maximal 50 km/h ein.',
    },
    passMsg: {
      en: 'Clean town driving — stayed safely within 50 km/h!',
      it: 'Guida pulita nell’abitato — entro i 50 km/h!',
      de: 'Sauber innerorts gefahren — 50 km/h eingehalten!',
    },
    defaultFailMsg: {
      en: 'Exceeded 50 km/h built-up limit (innerorts +21 km/h = license withdrawal!).',
      it: 'Superato il limite di 50 km/h nell’abitato!',
      de: '50 km/h innerorts überschritten!',
    },
  },
  {
    id: 'tempo-30-zone',
    index: 1,
    topic: 'speeds',
    signId: 'prohib-speed-30-zone',
    legalRef: 'SSV Art. 22a',
    speedLimit: 30,
    startZ: -300,
    endZ: -600,
    spawnX: 2.25,
    spawnSpeedKmh: 45,
    environment: 'residential',
    title: {
      en: '2. Tempo-30 Zone',
      it: '2. Zona 30',
      de: '2. Tempo-30-Zone',
    },
    objective: {
      en: 'Brake before the 30 ZONE sign and keep speed ≤ 30 km/h through the zone.',
      it: 'Rallenta prima del cartello ZONA 30 e mantieni ≤ 30 km/h.',
      de: 'Vor dem Tempo-30-Signal bremsen und ≤ 30 km/h halten.',
    },
    passMsg: {
      en: 'Smooth deceleration — Tempo-30 respected!',
      it: 'Decelerazione fluida — Zona 30 rispettata!',
      de: 'Sauber abgebremst — Tempo-30-Zone eingehalten!',
    },
    defaultFailMsg: {
      en: 'Drove faster than 30 km/h inside the Tempo-30 zone!',
      it: 'Velocità superiore a 30 km/h nella Zona 30!',
      de: 'Schneller als 30 km/h in der Tempo-30-Zone!',
    },
  },
  {
    id: 'encounter-zone-20',
    index: 2,
    topic: 'speeds',
    signId: 'info-encounter-zone',
    legalRef: 'SSV Art. 22b',
    speedLimit: 20,
    startZ: -600,
    endZ: -900,
    spawnX: 2.0,
    spawnSpeedKmh: 28,
    environment: 'cobble',
    title: {
      en: '3. Encounter Zone (20 km/h)',
      it: '3. Zona d’incontro (20 km/h)',
      de: '3. Begegnungszone (20 km/h)',
    },
    objective: {
      en: 'Stay ≤ 20 km/h and yield to pedestrians crossing anywhere in the shared street.',
      it: 'Resta ≤ 20 km/h e dai precedenza ai pedoni nella strada condivisa.',
      de: 'Maximal 20 km/h fahren und Fussgängern überall Vortritt lassen.',
    },
    passMsg: {
      en: 'Great caution — 20 km/h & pedestrian priority respected!',
      it: 'Ottima prudenza — 20 km/h e precedenza pedoni rispettati!',
      de: 'Vorbildlich — 20 km/h & Fussgängervortritt beachtet!',
    },
    defaultFailMsg: {
      en: 'Too fast (> 20 km/h) or failed to yield to a pedestrian in the Encounter Zone!',
      it: 'Troppo veloce (> 20 km/h) o mancata precedenza ai pedoni!',
      de: 'Zu schnell (> 20 km/h) oder Fussgänger in Begegnungszone missachtet!',
    },
  },
  {
    id: 'stop-sign',
    index: 3,
    topic: 'priority',
    signId: 'prio-stop',
    legalRef: 'SSV Art. 36 Abs. 1',
    speedLimit: 50,
    startZ: -900,
    endZ: -1200,
    spawnX: 2.25,
    spawnSpeedKmh: 36,
    environment: 'town',
    title: {
      en: '4. Mandatory STOP Sign',
      it: '4. Segnale STOP obbligatorio',
      de: '4. Stop-Signal (Vollhalt)',
    },
    objective: {
      en: 'Come to a COMPLETE standstill (0 km/h) before the white stop line, then proceed.',
      it: 'Fermati COMPLETAMENTE (0 km/h) prima della linea bianca di arresto, poi riparti.',
      de: 'Vor der weissen Haltelinie VOLLSTÄNDIG anhalten (0 km/h), dann weiterfahren.',
    },
    passMsg: {
      en: 'Perfect full stop at the Haltelinie — no rolling stop!',
      it: 'Arresto completo perfetto alla linea di STOP!',
      de: 'Perfekter Vollhalt an der Haltelinie!',
    },
    defaultFailMsg: {
      en: 'Rolling stop! All wheels MUST come to 0 km/h before the white stop line.',
      it: 'Non ti sei fermato del tutto allo STOP (0 km/h obbligatori)!',
      de: 'Roll-Stop! Alle Räder müssen vor der Haltelinie vollständig stillstehen!',
    },
  },
  {
    id: 'rechtsvortritt',
    index: 4,
    topic: 'priority',
    signId: 'warning-intersection',
    legalRef: 'SVG Art. 36 Abs. 2 · SSV 3.06',
    speedLimit: 50,
    startZ: -1200,
    endZ: -1500,
    spawnX: 2.25,
    spawnSpeedKmh: 36,
    environment: 'residential',
    title: {
      en: '5. Right-Before-Left (Rechtsvortritt)',
      it: '5. Precedenza da destra',
      de: '5. Rechtsvortritt (SSV 3.06)',
    },
    objective: {
      en: 'A red car approaches from your RIGHT at an unmarked junction — yield until it clears!',
      it: 'Un’auto rossa arriva da DESTRA all’incrocio — dai precedenza finché non passa!',
      de: 'Ein rotes Auto kommt von RECHTS — warte vor der Kreuzung, bis es vorbei ist!',
    },
    passMsg: {
      en: 'Yielded cleanly to the vehicle from the right!',
      it: 'Precedenza da destra concessa correttamente!',
      de: 'Rechtsvortritt sauber gewährt!',
    },
    defaultFailMsg: {
      en: 'Cut off the red car coming from your right (Rechtsvortritt violation)!',
      it: 'Hai tagliato la strada al veicolo da destra!',
      de: 'Rechtsvortritt missachtet — rotes Fahrzeug von rechts hatte Vortritt!',
    },
  },
  {
    id: 'pedestrian-crossing',
    index: 5,
    topic: 'vulnerable',
    signId: 'info-pedestrian-crossing',
    legalRef: 'SVG Art. 33 Abs. 2',
    speedLimit: 50,
    startZ: -1500,
    endZ: -1800,
    spawnX: 2.25,
    spawnSpeedKmh: 42,
    environment: 'town',
    title: {
      en: '6. Yellow Pedestrian Crossing',
      it: '6. Strisce pedonali gialle',
      de: '6. Gelber Fussgängerstreifen',
    },
    objective: {
      en: 'Stop before the yellow zebra stripes while the pedestrian crosses.',
      it: 'Fermati prima delle strisce gialle mentre il pedone attraversa.',
      de: 'Vor dem gelben Zebrastreifen anhalten, bis der Fussgänger vorbei ist.',
    },
    passMsg: {
      en: 'Stopped safely for the pedestrian on the yellow crossing!',
      it: 'Arresto sicuro per il pedone sulle strisce gialle!',
      de: 'Sicher vor dem Fussgängerstreifen angehalten!',
    },
    defaultFailMsg: {
      en: 'Did not yield to the pedestrian on the yellow Swiss crossing!',
      it: 'Mancata precedenza al pedone sulle strisce gialle!',
      de: 'Fussgänger auf dem gelben Zebrastreifen nicht durchgelassen!',
    },
  },
  {
    id: 'tram-priority',
    index: 6,
    topic: 'vulnerable',
    signId: 'warning-tram',
    legalRef: 'SVG Art. 38 Abs. 1',
    speedLimit: 50,
    startZ: -1800,
    endZ: -2100,
    spawnX: 2.25,
    spawnSpeedKmh: 40,
    environment: 'town',
    title: {
      en: '7. Swiss Tram Priority',
      it: '7. Precedenza del Tram',
      de: '7. Tram-Vortritt',
    },
    objective: {
      en: 'A Swiss tram approaches from your LEFT — stop clear of the rails until it passes!',
      it: 'Un tram svizzero arriva da SINISTRA — fermati prima dei binari finché non passa!',
      de: 'Ein Tram kommt von LINKS — vor den Gleisen warten, bis das Tram durch ist!',
    },
    passMsg: {
      en: 'Correct — trams have priority even when approaching from your left!',
      it: 'Esatto — il tram ha precedenza anche venendo da sinistra!',
      de: 'Richtig — das Tram hat selbst von links Vortritt!',
    },
    defaultFailMsg: {
      en: 'Failed to yield to the tram! Trams always have priority over cars at unmarked tracks.',
      it: 'Mancata precedenza al tram!',
      de: 'Tram-Vortritt missachtet — Schienenfahrzeuge haben Vorrang!',
    },
  },
  {
    id: 'traffic-light-red-amber',
    index: 7,
    topic: 'signals',
    signId: 'warning-traffic-lights',
    legalRef: 'SSV Art. 68 Abs. 4–5',
    speedLimit: 50,
    startZ: -2100,
    endZ: -2400,
    spawnX: 2.25,
    spawnSpeedKmh: 42,
    environment: 'town',
    title: {
      en: '8. Traffic Light (Red → Red+Amber → Green)',
      it: '8. Semaforo (Rosso → Rosso+Giallo → Verde)',
      de: '8. Ampel (Rot → Rot+Gelb → Grün)',
    },
    objective: {
      en: 'Stop at RED, stay still during RED+AMBER, and cross only on GREEN!',
      it: 'Fermati col ROSSO, attendi durante ROSSO+GIALLO e parti solo col VERDE!',
      de: 'Bei ROT halten, bei ROT+GELB noch stehen bleiben und erst bei GRÜN losfahren!',
    },
    passMsg: {
      en: 'Disciplined start — waited for Green without jumping Red+Amber!',
      it: 'Partenza impeccabile — hai atteso il Verde senza bruciare il Rosso+Giallo!',
      de: 'Sauber bei Grün angefahren — Rot+Gelb korrekt abgewartet!',
    },
    defaultFailMsg: {
      en: 'Crossed the stop line during Red or Red+Amber!',
      it: 'Hai superato la linea con il Rosso o Rosso+Giallo!',
      de: 'Haltelinie bei Rot oder Rot+Gelb überfahren!',
    },
  },
  {
    id: 'roundabout-exit',
    index: 8,
    topic: 'roundabouts',
    signId: 'mand-roundabout',
    legalRef: 'VRV Art. 41b',
    speedLimit: 40,
    startZ: -2400,
    endZ: -2700,
    spawnX: 2.25,
    spawnSpeedKmh: 36,
    environment: 'town',
    title: {
      en: '9. Swiss Roundabout & Exit Signal',
      it: '9. Rotonda svizzera e freccia in uscita',
      de: '9. Kreisverkehr & Rechtsblinken',
    },
    objective: {
      en: 'Yield to circulating red car, enter WITHOUT left blinker, and activate RIGHT blinker (E) to exit!',
      it: 'Dai precedenza all’auto rossa, entra SENZA freccia a sinistra e attiva freccia DESTRA (E) per uscire!',
      de: 'Rotem Auto im Kreisel Vortritt lassen, ohne Linksblinken einfahren & zum Ausfahren RECHTS blinken (E)!',
    },
    passMsg: {
      en: 'Textbook Swiss roundabout — no entry blinker, clean RIGHT signal on exit!',
      it: 'Rotonda svizzera da manuale — freccia a destra perfetta in uscita!',
      de: 'Kreisel wie im Lehrbuch — sauber rechts geblinkt beim Ausfahren!',
    },
    defaultFailMsg: {
      en: 'Roundabout rule missed: yield on entry, no left signal entering, MUST signal RIGHT (E) exiting!',
      it: 'Errore in rotonda: cedi all’ingresso, niente freccia a sinistra entrando, freccia DESTRA (E) in uscita!',
      de: 'Kreiselfehler: Vortritt beachten, beim Einfahren nicht links blinken, beim Ausfahren RECHTS blinken (E)!',
    },
  },
  {
    id: 'tunnel-lights',
    index: 9,
    topic: 'alpine',
    signId: 'info-tunnel',
    legalRef: 'VRV Art. 30 Abs. 1 · Art. 39 Abs. 2',
    speedLimit: 80,
    startZ: -2700,
    endZ: -3000,
    spawnX: 2.25,
    spawnSpeedKmh: 44,
    environment: 'tunnel',
    title: {
      en: '10. Swiss Road Tunnel (Low Beams)',
      it: '10. Galleria svizzera (Anabbaglianti)',
      de: '10. Strassentunnel (Abblendlicht)',
    },
    objective: {
      en: 'Switch ON Low-Beam headlights (L) BEFORE entering the tunnel portal & stay ≤ 80 km/h!',
      it: 'Accendi gli ANABBAGLIANTI (L) PRIMA di entrare in galleria e resta ≤ 80 km/h!',
      de: 'Schalte VOR der Tunneleinfahrt ABBLENDLICHT (L) ein und fahre ≤ 80 km/h!',
    },
    passMsg: {
      en: 'Low beams switched on before the portal & safe tunnel speed!',
      it: 'Anabbaglianti accesi prima dell’ingresso e velocità sicura in galleria!',
      de: 'Abblendlicht vor dem Portal eingeschaltet & sicheres Tunneltempo!',
    },
    defaultFailMsg: {
      en: 'Entered tunnel without Low-Beam headlights (L) or exceeded 80 km/h!',
      it: 'Ingresso in galleria senza anabbaglianti (L) o oltre 80 km/h!',
      de: 'Ohne Abblendlicht (L) in den Tunnel gefahren oder schneller als 80 km/h!',
    },
  },
  {
    id: 'autostrasse-100',
    index: 10,
    topic: 'speeds',
    signId: 'info-autostrasse',
    legalRef: 'VRV Art. 4a Abs. 1 lit. c · SSV 4.03',
    speedLimit: 100,
    startZ: -3000,
    endZ: -3300,
    spawnX: 2.25,
    spawnSpeedKmh: 76,
    environment: 'autostrasse',
    title: {
      en: '11. Autostrasse (100 km/h Limit)',
      it: '11. Semiautostrada (Limite 100 km/h)',
      de: '11. Autostrasse (Tempo 100)',
    },
    objective: {
      en: 'Green sign with white car = 100 km/h! Cruise smoothly between 70–100 km/h.',
      it: 'Segnale verde con auto bianca = 100 km/h! Mantieni tra 70 e 100 km/h.',
      de: 'Grünes Signal mit weissem Auto = 100 km/h! Zügig zwischen 70–100 km/h fahren.',
    },
    passMsg: {
      en: 'Nailed the Autostrasse — didn’t confuse 100 km/h with 120 km/h Autobahn!',
      it: 'Perfetto sulla Semiautostrada — limite 100 km/h rispettato!',
      de: 'Autostrasse gemeistert — 100 km/h eingehalten (nicht mit 120 verwechselt)!',
    },
    defaultFailMsg: {
      en: 'Exceeded 100 km/h on Autostrasse (or drove too slowly < 65 km/h)!',
      it: 'Superati i 100 km/h in Semiautostrada (o troppo lento < 65 km/h)!',
      de: 'Über 100 km/h auf der Autostrasse (oder zu langsam < 65 km/h)!',
    },
  },
  {
    id: 'zipper-merge',
    index: 11,
    topic: 'motorways',
    signId: 'info-lane-reduction',
    legalRef: 'VRV Art. 8 Abs. 5 (2021)',
    speedLimit: 80,
    startZ: -3300,
    endZ: -3600,
    spawnX: -2.25,
    spawnSpeedKmh: 65,
    environment: 'autobahn',
    title: {
      en: '12. Zipper Merge (Reissverschluss)',
      it: '12. Principio della cerniera',
      de: '12. Reissverschlussprinzip (2021)',
    },
    objective: {
      en: 'Left lane closes with orange cones ahead — signal RIGHT (E) and merge cleanly into the right lane!',
      it: 'La corsia sinistra chiude con coni arancioni — freccia DESTRA (E) e immettiti a destra!',
      de: 'Linke Spur endet mit orangen Pylonen — RECHTS blinken (E) und sauber rechts einfädeln!',
    },
    passMsg: {
      en: 'Smooth zipper merge with right turn signal!',
      it: 'Immissione a cerniera fluida con freccia a destra!',
      de: 'Sauberes Reissverschluss-Einfädeln mit Rechtsblinken!',
    },
    defaultFailMsg: {
      en: 'Hit the orange roadwork cones or merged without signaling RIGHT (E)!',
      it: 'Hai urtato i coni arancioni o cambiato corsia senza freccia DESTRA (E)!',
      de: 'Pylonen touchiert oder ohne Rechtsblinken (E) Spur gewechselt!',
    },
  },
  {
    id: 'emergency-corridor',
    index: 12,
    topic: 'motorways',
    signId: 'warning-traffic-jam',
    legalRef: 'VRV Art. 36 Abs. 7 (2021)',
    speedLimit: 60,
    startZ: -3600,
    endZ: -3900,
    spawnX: -2.2,
    spawnSpeedKmh: 48,
    environment: 'autobahn',
    title: {
      en: '13. Emergency Corridor (Rettungsgasse)',
      it: '13. Corsia di emergenza (Rettungsgasse)',
      de: '13. Rettungsgasse bilden (2021)',
    },
    objective: {
      en: 'Traffic slows on the Autobahn! Slow down & steer FAR LEFT (A/←) so the ambulance passes on your right!',
      it: 'Traffico rallentato in autostrada! Rallenta e spostati TUTTO A SINISTRA per far passare l’ambulanza!',
      de: 'Stau auf der Autobahn! Tempo reduzieren & auf der linken Spur GANZ NACH LINKS fahren!',
    },
    passMsg: {
      en: 'Corridor cleared — Swiss ambulance passed cleanly on your right!',
      it: 'Rettungsgasse formata — l’ambulanza è passata senza ostacoli!',
      de: 'Rettungsgasse vorbildlich gebildet — Rettung konnte frei passieren!',
    },
    defaultFailMsg: {
      en: 'Blocked the emergency corridor! Leftmost lane MUST move FAR LEFT for Rettungsgasse.',
      it: 'Hai bloccato la Rettungsgasse: sulla corsia sinistra spostati TUTTO A SINISTRA!',
      de: 'Rettungsgasse blockiert! Linke Spur muss ganz nach LINKS ausweichen!',
    },
  },
  {
    id: 'dense-fog-50m',
    index: 13,
    topic: 'special',
    signId: 'warning-other-danger',
    legalRef: 'VRV Art. 30 Abs. 4',
    speedLimit: 50,
    startZ: -3900,
    endZ: -4200,
    spawnX: 2.25,
    spawnSpeedKmh: 62,
    environment: 'fog',
    title: {
      en: '14. Dense Fog (< 50 m Visibility)',
      it: '14. Nebbia fitta (< 50 m visibilità)',
      de: '14. Dichter Nebel (< 50 m Sicht)',
    },
    objective: {
      en: 'Visibility drops under 50 m! Switch ON Rear Fog Light (F) AND slow down to ≤ 50 km/h!',
      it: 'Visibilità sotto i 50 m! Accendi il RETRONEBBIA (F) E rallenta a ≤ 50 km/h!',
      de: 'Sichtweite unter 50 m! NEBELSCHLUSSLICHT (F) einschalten UND auf ≤ 50 km/h drosseln!',
    },
    passMsg: {
      en: 'Rear fog light activated & safe speed kept in < 50 m fog!',
      it: 'Retronebbia acceso e velocità sicura nella nebbia fitta!',
      de: 'Nebelschlusslicht aktiv & Tempo sicher an dichten Nebel angepasst!',
    },
    defaultFailMsg: {
      en: 'Forgot Rear Fog Light (F) or drove > 50 km/h in thick < 50 m fog!',
      it: 'Hai dimenticato il retronebbia (F) o superato i 50 km/h nella nebbia!',
      de: 'Nebelschlusslicht (F) vergessen oder zu schnell (> 50 km/h) im Nebel!',
    },
  },
  {
    id: 'alpine-postauto',
    index: 14,
    topic: 'alpine',
    signId: 'info-mountain-post',
    legalRef: 'SVG Art. 45 · VRV Art. 38',
    speedLimit: 50,
    startZ: -4200,
    endZ: -4500,
    spawnX: 1.4,
    spawnSpeedKmh: 36,
    environment: 'alpine',
    title: {
      en: '15. Mountain Postal Road & PostAuto',
      it: '15. Strada alpina e AutoPostale',
      de: '15. Bergpoststrasse & PostAuto',
    },
    objective: {
      en: 'A yellow Swiss PostAuto descends the narrow pass! Pull right into the passing bay & stop until it passes!',
      it: 'Un AutoPostale giallo scende dal passo stretto! Spostati a destra nella piazzola e attendi che passi!',
      de: 'Ein gelbes PostAuto kommt talwärts! Fahre rechts in die Ausweichstelle und warte!',
    },
    passMsg: {
      en: 'Bravo! Pulled into the Ausweichstelle and yielded to the Swiss PostAuto!',
      it: 'Bravo! Sei entrato nella piazzola lasciando passare l’AutoPostale svizzero!',
      de: 'Stark! Sauber in die Ausweichstelle gefahren und PostAuto durchgelassen!',
    },
    defaultFailMsg: {
      en: 'Did not pull into the right passing bay for the descending PostAuto!',
      it: 'Non ti sei spostato nella piazzola a destra per l’AutoPostale!',
      de: 'Nicht in die rechte Ausweichstelle für das PostAuto ausgewichen!',
    },
  },
  {
    id: 'turn-left-tram-front',
    index: 15,
    topic: 'vulnerable',
    signId: 'warning-tram',
    legalRef: 'SVG Art. 38 Abs. 1 · VRV Art. 25',
    speedLimit: 50,
    startZ: -4500,
    endZ: -4800,
    spawnX: 2.35,
    spawnSpeedKmh: 34,
    environment: 'town',
    title: {
      en: '16. Left Turn Across Tracks (Tram from Front)',
      it: '16. Svolta a sinistra sui binari (Tram di fronte)',
      de: '16. Linksabbiegen über Gleise (Tram von vorne)',
    },
    objective: {
      en: 'Signal LEFT (Q), stop BEFORE the central tracks while the oncoming tram passes, then steer LEFT 90° into the side street!',
      it: 'Freccia SINISTRA (Q), fermati PRIMA dei binari mentre passa il tram di fronte, poi svolta a SINISTRA di 90°!',
      de: 'LINKS blinken (Q), VOR den Gleisen warten bis das entgegenkommende Tram vorbei ist, dann 90° LINKS abbiegen!',
    },
    passMsg: {
      en: 'Textbook left turn! Yielded to the oncoming tram and kept the tracks clear.',
      it: 'Svolta a sinistra perfetta! Hai dato precedenza al tram di fronte senza occupare i binari.',
      de: 'Perfekt links abgebogen! Dem entgegenkommenden Tram Vortritt gelassen und Gleise freigehalten.',
    },
    defaultFailMsg: {
      en: 'Must signal LEFT (Q), stay off the tracks until the oncoming tram passes, then turn LEFT into the junction!',
      it: 'Devi segnalare a SINISTRA (Q), attendere fuori dai binari il passaggio del tram di fronte e poi svoltare a sinistra!',
      de: 'Links blinken (Q), vor den Gleisen auf das entgegenkommende Tram warten und dann 90° links abbiegen!',
    },
  },
  {
    id: 'turn-left-tram-behind',
    index: 16,
    topic: 'vulnerable',
    signId: 'warning-tram',
    legalRef: 'SVG Art. 38 Abs. 1 · VRV Art. 25',
    speedLimit: 50,
    startZ: -4800,
    endZ: -5100,
    spawnX: 2.55,
    spawnSpeedKmh: 34,
    environment: 'town',
    title: {
      en: '17. Left Turn Across Tracks (Tram from Behind)',
      it: '17. Svolta a sinistra sui binari (Tram da dietro)',
      de: '17. Linksabbiegen über Gleise (Tram von hinten)',
    },
    objective: {
      en: 'Check your REAR-VIEW MIRROR! Signal LEFT (Q), wait off the tracks until the tram from BEHIND passes, then turn LEFT 90°!',
      it: 'Guarda nello SPECCHIETTO! Freccia SINISTRA (Q), attendi fuori dai binari il tram da DIETRO, poi svolta a SINISTRA di 90°!',
      de: 'In den RÜCKSPIEGEL schauen! LINKS blinken (Q), vor den Gleisen auf das Tram von HINTEN warten, dann 90° LINKS abbiegen!',
    },
    passMsg: {
      en: 'Great mirror check! Never cut across a Swiss tram approaching from behind!',
      it: 'Ottimo controllo allo specchietto! Mai tagliare la strada a un tram che arriva da dietro!',
      de: 'Super Spiegelblick! Niemals vor einem von hinten nahenden Tram über die Gleise abbiegen!',
    },
    defaultFailMsg: {
      en: 'Check the mirror! Signal LEFT (Q), yield to the tram overtaking from BEHIND, then turn LEFT into the side street!',
      it: 'Controlla lo specchietto! Freccia SINISTRA (Q), lascia passare il tram da dietro e poi svolta a sinistra!',
      de: 'Rückspiegel beachten! Links blinken (Q), Tram von hinten passieren lassen und danach links abbiegen!',
    },
  },
  {
    id: 'turn-right-tram-behind',
    index: 17,
    topic: 'vulnerable',
    signId: 'warning-tram',
    legalRef: 'SVG Art. 38 Abs. 1 · VRV Art. 25',
    speedLimit: 50,
    startZ: -5100,
    endZ: -5400,
    spawnX: 0.9,
    spawnSpeedKmh: 34,
    environment: 'town',
    title: {
      en: '18. Right Turn Across Side Tracks (Tram from Behind)',
      it: '18. Svolta a destra sui binari laterali (Tram da dietro)',
      de: '18. Rechtsabbiegen über Gleise (Tram von hinten)',
    },
    objective: {
      en: 'Tram rails run on your RIGHT! Check mirror, signal RIGHT (E), wait for the tram from BEHIND to pass, then turn RIGHT 90°!',
      it: 'Binari sul lato DESTRO! Specchietto, freccia DESTRA (E), attendi il tram da DIETRO, poi svolta a DESTRA di 90°!',
      de: 'Tramgleise RECHTS! Spiegelblick, RECHTS blinken (E), Tram von HINTEN vorbeilassen, dann 90° RECHTS abbiegen!',
    },
    passMsg: {
      en: 'Spotless right turn across side tram tracks — checked behind & yielded cleanly!',
      it: 'Svolta a destra impeccabile sui binari laterali — controllo specchietto perfetto!',
      de: 'Sauberes Rechtsabbiegen über die seitlichen Tramgleise — Schulterblick & Vortritt top!',
    },
    defaultFailMsg: {
      en: 'Signal RIGHT (E), check your mirror & yield to the tram on the right rails from BEHIND before turning right!',
      it: 'Metti freccia DESTRA (E), controlla lo specchietto e lascia passare il tram da dietro sui binari di destra prima di svoltare!',
      de: 'Rechts blinken (E), Spiegel prüfen und Tram von hinten auf dem rechten Gleis passieren lassen, dann rechts abbiegen!',
    },
  },
  {
    id: 'bus-lane',
    index: 18,
    topic: 'vulnerable',
    signId: 'mand-bus-lane',
    legalRef: 'SSV Art. 34 (2.64)',
    speedLimit: 50,
    startZ: -5400,
    endZ: -5700,
    spawnX: -0.6,
    spawnSpeedKmh: 36,
    environment: 'town',
    title: {
      en: '19. Reserved Bus Lane (SSV 2.64)',
      it: '19. Corsia Riservata Bus (OSStr 2.64)',
      de: '19. Busfahrbahn (SSV 2.64)',
    },
    objective: {
      en: 'The yellow right lane is a reserved BUS lane! Stay in the general lane (left of yellow line) and ≤ 50 km/h.',
      it: 'La corsia gialla a destra è riservata ai BUS! Resta nella corsia generale (a sinistra della linea gialla) ≤ 50 km/h.',
      de: 'Die gelbe Spur rechts ist eine Busfahrbahn! Bleibe links der gelben Linie und ≤ 50 km/h.',
    },
    passMsg: {
      en: 'Clean city driving — respected the yellow Swiss BUS lane!',
      it: 'Guida urbana impeccabile — corsia gialla BUS rispettata!',
      de: 'Sauber gefahren — die gelbe Schweizer Busfahrbahn respektiert!',
    },
    defaultFailMsg: {
      en: 'Entered the reserved yellow BUS lane (SSV 2.64) or exceeded 50 km/h!',
      it: 'Hai invaso la corsia gialla BUS (2.64) o superato i 50 km/h!',
      de: 'Gelbe Busfahrbahn (SSV 2.64) befahren oder 50 km/h überschritten!',
    },
  },
  {
    id: 'double-rail-crossing',
    index: 19,
    topic: 'signals',
    signId: 'prio-double-st-andrews',
    legalRef: 'SSV Art. 93 (3.23) · VRV Art. 24',
    speedLimit: 50,
    startZ: -5700,
    endZ: -6000,
    spawnX: 2.25,
    spawnSpeedKmh: 38,
    environment: 'town',
    title: {
      en: '20. Double-Track Railway (Second Train!)',
      it: '20. Passaggio a Livello Doppio Binario (2° Treno!)',
      de: '20. Doppeltes Andreaskreuz (Zweiter Zug!)',
    },
    objective: {
      en: 'Double St. Andrew’s Cross! Stop before the tracks for Train 1 AND WAIT for the SECOND train from the right before crossing!',
      it: 'Doppia croce! Fermati prima dei binari per il 1° treno E ATTENDI anche il SECONDO treno da destra prima di passare!',
      de: 'Doppeltes Andreaskreuz! Vor den Gleisen halten — nach Zug 1 kommt sofort ein ZWEITER Zug von rechts!',
    },
    passMsg: {
      en: 'Lifesaving patience! Waited for BOTH trains on the double-track crossing!',
      it: 'Prudenza esemplare! Hai atteso ENTRAMBI i treni sul doppio binario!',
      de: 'Lebensrettend! Auf BEIDE Züge am mehrspurigen Bahnübergang gewartet!',
    },
    defaultFailMsg: {
      en: 'Crossed while red lights flashed or pulled out in front of the SECOND train!',
      it: 'Hai attraversato con luci rosse o subito davanti al SECONDO treno!',
      de: 'Bei rotem Blinklicht oder direkt vor dem ZWEITEN Zug über die Gleise gefahren!',
    },
  },
  {
    id: 'pedestrian-zone',
    index: 20,
    topic: 'vulnerable',
    signId: 'prohib-pedestrian-zone',
    legalRef: 'SSV Art. 22c (2.59.3)',
    speedLimit: 30,
    startZ: -6000,
    endZ: -6300,
    spawnX: 2.25,
    spawnSpeedKmh: 28,
    environment: 'town',
    title: {
      en: '21. Pedestrian Zone Bypass (SSV 2.59.3)',
      it: '21. Divieto Zona Pedonale (OSStr 2.59.3)',
      de: '21. Fussgängerzone umfahren (SSV 2.59.3)',
    },
    objective: {
      en: 'Straight ahead is a Pedestrian Zone (NO cars)! Signal RIGHT (E) and turn RIGHT 90° onto the bypass street!',
      it: 'Dritto inizia una Zona Pedonale (auto vietate)! Freccia DESTRA (E) e svolta a DESTRA di 90°!',
      de: 'Geradeaus beginnt eine Fussgängerzone (Fahrverbot)! RECHTS blinken (E) und 90° RECHTS abbiegen!',
    },
    passMsg: {
      en: 'Spot on! Stayed out of the Pedestrian Zone and signaled cleanly onto the bypass!',
      it: 'Perfetto! Hai evitato la Zona Pedonale svoltando correttamente a destra!',
      de: 'Top! Nicht in die Fussgängerzone eingefahren und sauber rechts abgebogen!',
    },
    defaultFailMsg: {
      en: 'Drove into the Pedestrian Zone or turned right without signaling (E)!',
      it: 'Sei entrato nella Zona Pedonale oppure hai svoltato senza freccia destra (E)!',
      de: 'In die Fussgängerzone eingefahren oder ohne Rechtsblinker (E) abgebogen!',
    },
  },
  {
    id: 'blind-crest-no-overtake',
    index: 21,
    topic: 'maneuvers',
    signId: 'prohib-no-overtaking',
    legalRef: 'SVG Art. 35 Abs. 4 · SSV 6.01',
    speedLimit: 80,
    startZ: -6300,
    endZ: -6600,
    spawnX: 2.25,
    spawnSpeedKmh: 50,
    environment: 'town',
    title: {
      en: '22. Solid Line & Blind Crest (No Overtaking)',
      it: '22. Linea Continua e Dosso Cieco (No Sorpasso)',
      de: '22. Sicherheitslinie & Kuppe (Überholverbot)',
    },
    objective: {
      en: 'Slow tractor ahead + solid Sicherheitslinie (6.01)! Stay behind in the right lane — DO NOT cross the solid line!',
      it: 'Trattore lento davanti + linea continua (6.01)! Resta dietro nella corsia destra — NON sorpassare!',
      de: 'Langsamer Traktor voraus + Sicherheitslinie (6.01)! Bleibe rechts dahinter — NICHT überholen!',
    },
    passMsg: {
      en: 'Smart discipline! Respected the solid Sicherheitslinie while unseen oncoming traffic passed!',
      it: 'Ottima disciplina! Hai rispettato la linea continua mentre sopraggiungeva traffico contrario!',
      de: 'Vorbildlich! Sicherheitslinie respektiert, während unsichtbarer Gegenverkehr vorbeikam!',
    },
    defaultFailMsg: {
      en: 'Crossed the solid Sicherheitslinie (6.01) or hit the tractor before the blind crest!',
      it: 'Hai oltrepassato la linea continua (6.01) o urtato il trattore prima del dosso!',
      de: 'Sicherheitslinie (6.01) überfahren oder Traktor vor der Kuppe berührt!',
    },
  },
];

export const SIM_SCENARIO_MAP = Object.fromEntries(
  SIM_SCENARIOS.map((s) => [s.id, s])
) as Record<SimScenarioId, SimScenarioDef>;
