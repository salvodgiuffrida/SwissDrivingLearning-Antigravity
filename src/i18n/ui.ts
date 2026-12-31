import type { Lang, SignCategory, TopicId } from '../types';

export interface UiStrings {
  appName: string;
  appTagline: string;
  nav: {
    dashboard: string;
    lessons: string;
    signs: string;
    scenarios: string;
    simulator: string;
    quiz: string;
  };
  status: {
    offlineReady: string;
    offlineMode: string;
    onlineMode: string;
    installApp: string;
    installed: string;
  };
  dashboard: {
    welcomeTitle: string;
    welcomeSub: string;
    readiness: string;
    readinessHint: string;
    lessonsDone: string;
    questionsMastered: string;
    mistakesLeft: string;
    streak: string;
    days: string;
    quickActions: string;
    startMockExam: string;
    startMockExamDesc: string;
    trainMistakes: string;
    trainMistakesDesc: string;
    noMistakesDesc: string;
    browseSigns: string;
    browseSignsDesc: string;
    watchScenarios: string;
    watchScenariosDesc: string;
    topicProgress: string;
    recentExams: string;
    noExamsYet: string;
    passed: string;
    failed: string;
    errorPts: string;
    resetProgress: string;
    resetConfirm: string;
  };
  lessons: {
    title: string;
    subtitle: string;
    minutes: string;
    completed: string;
    markComplete: string;
    markedComplete: string;
    swissWatchOut: string;
    relatedSigns: string;
    interactiveScenario: string;
    practiceTopic: string;
    videoComingSoon: string;
    backToLessons: string;
    legalBasis: string;
  };
  signs: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    flashcardMode: string;
    gridMode: string;
    revealAnswer: string;
    knewIt: string;
    studyAgain: string;
    nextCard: string;
    mastered: string;
    markMastered: string;
    practicalTip: string;
    officialRule: string;
    noMatches: string;
    categories: Record<SignCategory, string>;
  };
  scenarios: {
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    restart: string;
    step: string;
    of: string;
    prevStep: string;
    nextStep: string;
    videoPlaceholderBadge: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    officialExam: string;
    officialExamDesc: string;
    classicExam: string;
    classicExamDesc: string;
    quickExam: string;
    quickExamDesc: string;
    topicPractice: string;
    topicPracticeDesc: string;
    allTopics: string;
    mistakeTrainer: string;
    mistakeTrainerDesc: string;
    bookmarkedMode: string;
    bookmarkedDesc: string;
    questionsCount: string;
    singleChoiceHint: string;
    multiChoiceHint: string;
    checkAnswer: string;
    nextQuestion: string;
    finishQuiz: string;
    submitExam: string;
    correct: string;
    incorrect: string;
    explanation: string;
    bookmark: string;
    bookmarked: string;
    flagQuestion: string;
    flagged: string;
    timeRemaining: string;
    questionOf: string;
    exit: string;
    resultsTitle: string;
    examPassedMsg: string;
    examFailedMsg: string;
    practiceDoneMsg: string;
    score: string;
    errorPointsLabel: string;
    allowedErrors: string;
    reviewAnswers: string;
    tryAgain: string;
    backToHub: string;
    emptyMistakes: string;
    emptyBookmarks: string;
    yourAnswer: string;
    correctAnswer: string;
  };
  topics: Record<TopicId, string>;
}

export const UI: Record<Lang, UiStrings> = {
  en: {
    appName: 'SwissDrive',
    appTagline: 'CH Driving Theory · SVG / VRV / SSV',
    nav: {
      dashboard: 'Home',
      lessons: 'Theory',
      signs: 'Signs',
      scenarios: 'Videos',
      simulator: '3D Sim',
      quiz: 'Quiz',
    },
    status: {
      offlineReady: 'Offline Ready',
      offlineMode: 'Offline Mode',
      onlineMode: 'Online · Cached',
      installApp: 'Install App',
      installed: 'Installed',
    },
    dashboard: {
      welcomeTitle: 'Swiss Driving Rules Refresher',
      welcomeSub:
        'Refresh Swiss traffic laws (SVG/VRV/SSV), road signs, and right-of-way scenarios — 100% offline in English, Italian, and German.',
      readiness: 'Readiness',
      readinessHint: 'Based on lessons read, signs mastered & questions solved',
      lessonsDone: 'Theory Lessons',
      questionsMastered: 'Questions Mastered',
      mistakesLeft: 'Open Mistakes',
      streak: 'Study Streak',
      days: 'days',
      quickActions: 'Quick Start',
      startMockExam: 'Official 2027 CH Exam',
      startMockExamDesc: '55 questions · 45 min · max 17 error pts',
      trainMistakes: 'Mistake Trainer',
      trainMistakesDesc: 'Drill questions you missed until mastered',
      noMistakesDesc: 'Zero mistakes queued — great job!',
      browseSigns: 'Road Signs & Flashcards',
      browseSignsDesc: '110 Swiss SSV signs with quick drill mode',
      watchScenarios: '3D Driving Simulator',
      watchScenariosDesc: 'First-person Swiss cockpit · 22 live scenarios',
      topicProgress: 'Progress by Topic',
      recentExams: 'Recent Mock Exams',
      noExamsYet: 'No mock exams completed yet. Try a 20-question quick exam or full 50-question simulation.',
      passed: 'PASSED',
      failed: 'NOT PASSED',
      errorPts: 'error pts',
      resetProgress: 'Reset local progress',
      resetConfirm: 'Reset all saved progress, bookmarks, and exam history on this device?',
    },
    lessons: {
      title: 'Swiss Theory Book',
      subtitle: 'Concise, practical lessons aligned with Swiss SVG, VRV, and SSV rules — including the 2021 updates.',
      minutes: 'min read',
      completed: 'Completed',
      markComplete: 'Mark lesson as reviewed',
      markedComplete: 'Reviewed',
      swissWatchOut: 'Swiss Watch-Out',
      relatedSigns: 'Key Road Signs in this Lesson',
      interactiveScenario: 'Interactive Traffic Scenario',
      practiceTopic: 'Quiz this Topic',
      videoComingSoon: 'Video Lesson Slot (v2)',
      backToLessons: 'All Theory Lessons',
      legalBasis: 'Legal reference',
    },
    signs: {
      title: 'Swiss Road Signs (SSV)',
      subtitle: 'Search across English, Italian, German names or SSV codes, or switch to Flashcard Drill.',
      searchPlaceholder: 'Search sign name or SSV code (e.g. 3.03, Autobahn, Rotonda)...',
      allCategories: 'All Signs',
      flashcardMode: 'Flashcard Drill',
      gridMode: 'Encyclopedia',
      revealAnswer: 'Reveal Sign & Rule',
      knewIt: 'I knew it',
      studyAgain: 'Review again',
      nextCard: 'Next sign',
      mastered: 'Mastered',
      markMastered: 'Mark as mastered',
      practicalTip: 'Practical Driving Tip',
      officialRule: 'Swiss Legal Meaning',
      noMatches: 'No signs match your filter.',
      categories: {
        warning: 'Warning',
        prohibition: 'Prohibition',
        mandatory: 'Mandatory',
        priority: 'Priority',
        information: 'Information',
        supplementary: 'Plaques (5.xx)',
      },
    },
    scenarios: {
      title: 'Interactive Traffic Scenarios',
      subtitle:
        'Step-by-step animated diagrams showing how Swiss driving rules work in real traffic — built to run 100% offline, ready for video lessons in v2.',
      play: 'Play',
      pause: 'Pause',
      restart: 'Replay',
      step: 'Step',
      of: 'of',
      prevStep: 'Prev',
      nextStep: 'Next',
      videoPlaceholderBadge: 'Video clip planned for v2',
    },
    quiz: {
      title: 'Quizzes & Exam Simulator',
      subtitle: 'Practice by topic, clear your mistakes, or simulate the official Swiss asa theory test.',
      officialExam: 'Official 2027 Swiss Exam (asa)',
      officialExamDesc: '55 questions · 45 min · 3 pts each · Pass with ≤ 17 error pts (incl. VKU & automation).',
      classicExam: 'Classic 50-Q Exam (asa)',
      classicExamDesc: '50 questions · 45 min · 3 pts each · Pass with ≤ 15 error pts (90%).',
      quickExam: 'Quick Mock Exam',
      quickExamDesc: '20 questions · 18 min · Pass with ≤ 6 error pts (90%).',
      topicPractice: 'Practice by Topic',
      topicPracticeDesc: 'Immediate feedback and detailed SVG/VRV explanations after each question.',
      allTopics: 'All Topics Mix',
      mistakeTrainer: 'Mistake Trainer',
      mistakeTrainerDesc: 'Focus only on questions you got wrong previously.',
      bookmarkedMode: 'Bookmarked Questions',
      bookmarkedDesc: 'Review tricky questions you saved for later.',
      questionsCount: 'questions',
      singleChoiceHint: 'Select 1 correct answer',
      multiChoiceHint: 'Multiple answers may be correct (Swiss asa style)',
      checkAnswer: 'Check Answer',
      nextQuestion: 'Next Question',
      finishQuiz: 'Finish Practice',
      submitExam: 'Submit Exam',
      correct: 'Correct!',
      incorrect: 'Not quite right',
      explanation: 'Rule Explanation',
      bookmark: 'Bookmark',
      bookmarked: 'Bookmarked',
      flagQuestion: 'Flag',
      flagged: 'Flagged',
      timeRemaining: 'Time left',
      questionOf: 'Question',
      exit: 'Exit',
      resultsTitle: 'Session Summary',
      examPassedMsg: 'Exam Passed! Your Swiss driving knowledge is sharp.',
      examFailedMsg: 'Not quite passing yet — review the missed questions below and try again.',
      practiceDoneMsg: 'Practice session completed!',
      score: 'Score',
      errorPointsLabel: 'Error Points',
      allowedErrors: 'max allowed',
      reviewAnswers: 'Detailed Answer Review',
      tryAgain: 'Try Again',
      backToHub: 'Back to Quiz Hub',
      emptyMistakes: 'You have no open mistakes right now. Answer some quizzes first!',
      emptyBookmarks: 'No bookmarked questions yet. Tap the bookmark icon during any quiz to save tricky ones.',
      yourAnswer: 'Your answer',
      correctAnswer: 'Correct answer',
    },
    topics: {
      speeds: 'Speed Limits & Zones',
      priority: 'Right of Way & Priority',
      roundabouts: 'Roundabouts & Intersections',
      motorways: 'Motorways & Autostrassen',
      vulnerable: 'Trams, Buses & Pedestrians',
      parking: 'Stopping, Parking & Blue Zone',
      alpine: 'Mountain Roads & Tunnels',
      safety: 'Safety, Alcohol & Breakdowns',
      signals: 'Markings, Lights & Police',
      special: 'Fog, Accidents, Kids & E-Bikes',
      vehicle: 'Dashboard Lights, Tech & Docs',
      eco: 'Eco-Drive, Noise & Automation',
      maneuvers: 'Overtaking, Physics & WAB',
    },
  },
  it: {
    appName: 'SwissDrive',
    appTagline: 'Teoria Guida CH · LCStr / ONC / OSStr',
    nav: {
      dashboard: 'Home',
      lessons: 'Teoria',
      signs: 'Segnali',
      scenarios: 'Video',
      simulator: 'Sim 3D',
      quiz: 'Quiz',
    },
    status: {
      offlineReady: 'Pronto Offline',
      offlineMode: 'Modalità Offline',
      onlineMode: 'Online · In cache',
      installApp: 'Installa App',
      installed: 'Installata',
    },
    dashboard: {
      welcomeTitle: 'Ripasso Regole di Guida Svizzere',
      welcomeSub:
        'Ripassa le norme svizzere (LCStr/ONC/OSStr), i segnali stradali e le precedenze — 100% offline in italiano, inglese e tedesco.',
      readiness: 'Preparazione',
      readinessHint: 'In base a lezioni lette, segnali padroneggiati e quiz risolti',
      lessonsDone: 'Lezioni di Teoria',
      questionsMastered: 'Domande Padroneggiate',
      mistakesLeft: 'Errori da Ripassare',
      streak: 'Serie Giorni',
      days: 'giorni',
      quickActions: 'Avvio Rapido',
      startMockExam: 'Esame Ufficiale CH 2027',
      startMockExamDesc: '55 domande · 45 min · max 17 pt errore',
      trainMistakes: 'Allenamento Errori',
      trainMistakesDesc: 'Ripeti le domande sbagliate finché non le sai',
      noMistakesDesc: 'Nessun errore in sospeso — ottimo lavoro!',
      browseSigns: 'Segnali & Flashcard',
      browseSignsDesc: '110 segnali svizzeri OSStr con modalità ripasso',
      watchScenarios: 'Simulatore di Guida 3D',
      watchScenariosDesc: 'Visuale conducente · 22 scenari svizzeri',
      topicProgress: 'Progresso per Argomento',
      recentExams: 'Esami Recenti',
      noExamsYet: 'Nessun esame simulato completato. Prova un esame rapido da 20 domande o la simulazione completa da 50.',
      passed: 'SUPERATO',
      failed: 'NON SUPERATO',
      errorPts: 'pt errore',
      resetProgress: 'Azzera progressi locali',
      resetConfirm: 'Vuoi azzerare tutti i progressi, i segnalibri e la cronologia esami su questo dispositivo?',
    },
    lessons: {
      title: 'Manuale di Teoria Svizzera',
      subtitle: 'Lezioni chiare e pratiche basate su LCStr, ONC e OSStr — inclusi gli aggiornamenti dal 2021.',
      minutes: 'min lettura',
      completed: 'Completata',
      markComplete: 'Segna lezione come ripassata',
      markedComplete: 'Ripassata',
      swissWatchOut: 'Attenzione in Svizzera',
      relatedSigns: 'Segnali Chiave in questa Lezione',
      interactiveScenario: 'Scenario di Traffico Interattivo',
      practiceTopic: 'Quiz su questo Argomento',
      videoComingSoon: 'Spazio Video Lezione (v2)',
      backToLessons: 'Tutte le Lezioni',
      legalBasis: 'Base legale',
    },
    signs: {
      title: 'Segnali Stradali Svizzeri (OSStr)',
      subtitle: 'Cerca per nome in italiano, inglese, tedesco o codice OSStr, oppure usa le Flashcard.',
      searchPlaceholder: 'Cerca segnale o codice OSStr (es. 3.03, Autostrada, Rotonda)...',
      allCategories: 'Tutti i Segnali',
      flashcardMode: 'Modalità Flashcard',
      gridMode: 'Enciclopedia',
      revealAnswer: 'Mostra Segnale e Regola',
      knewIt: 'Lo sapevo',
      studyAgain: 'Rivedi ancora',
      nextCard: 'Prossimo segnale',
      mastered: 'Padroneggiato',
      markMastered: 'Segna come padroneggiato',
      practicalTip: 'Consiglio Pratico di Guida',
      officialRule: 'Significato Legale Svizzero',
      noMatches: 'Nessun segnale corrisponde alla ricerca.',
      categories: {
        warning: 'Pericolo',
        prohibition: 'Divieto',
        mandatory: 'Obbligo',
        priority: 'Precedenza',
        information: 'Indicazione',
        supplementary: 'Pannelli (5.xx)',
      },
    },
    scenarios: {
      title: 'Scenari di Traffico Interattivi',
      subtitle:
        'Diagrammi animati passo-passo che mostrano come si applicano le regole svizzere — 100% offline, pronti per i video nella v2.',
      play: 'Riproduci',
      pause: 'Pausa',
      restart: 'Ripeti',
      step: 'Fase',
      of: 'di',
      prevStep: 'Prec',
      nextStep: 'Succ',
      videoPlaceholderBadge: 'Clip video prevista nella v2',
    },
    quiz: {
      title: 'Quiz & Simulatore d’Esame',
      subtitle: 'Esercitati per argomento, elimina gli errori o simula l’esame teorico ufficiale svizzero asa.',
      officialExam: 'Esame Ufficiale CH 2027 (asa)',
      officialExamDesc: '55 domande · 45 min · 3 pt ciascuna · Superato con ≤ 17 pt errore (incl. VKU & automazione).',
      classicExam: 'Esame Classico 50 D. (asa)',
      classicExamDesc: '50 domande · 45 min · 3 pt ciascuna · Superato con ≤ 15 pt errore (90%).',
      quickExam: 'Esame Rapido',
      quickExamDesc: '20 domande · 18 min · Superato con ≤ 6 pt errore (90%).',
      topicPractice: 'Pratica per Argomento',
      topicPracticeDesc: 'Riscontro immediato e spiegazioni dettagliate LCStr/ONC dopo ogni domanda.',
      allTopics: 'Mix Tutti gli Argomenti',
      mistakeTrainer: 'Allenamento Errori',
      mistakeTrainerDesc: 'Concentrati solo sulle domande sbagliate in precedenza.',
      bookmarkedMode: 'Domande Salvate',
      bookmarkedDesc: 'Ripassa le domande difficili che hai salvato nei segnalibri.',
      questionsCount: 'domande',
      singleChoiceHint: 'Seleziona 1 risposta corretta',
      multiChoiceHint: 'Più risposte possono essere corrette (stile esame asa)',
      checkAnswer: 'Verifica Risposta',
      nextQuestion: 'Prossima Domanda',
      finishQuiz: 'Termina Pratica',
      submitExam: 'Consegna Esame',
      correct: 'Esatto!',
      incorrect: 'Non del tutto esatto',
      explanation: 'Spiegazione della Regola',
      bookmark: 'Salva',
      bookmarked: 'Salvata',
      flagQuestion: 'Segna',
      flagged: 'Segnata',
      timeRemaining: 'Tempo rimasto',
      questionOf: 'Domanda',
      exit: 'Esci',
      resultsTitle: 'Riepilogo Sessione',
      examPassedMsg: 'Esame Superato! Conosci molto bene le regole svizzere.',
      examFailedMsg: 'Non ancora superato — rivedi gli errori qui sotto e riprova.',
      practiceDoneMsg: 'Sessione di pratica completata!',
      score: 'Punteggio',
      errorPointsLabel: 'Punti Errore',
      allowedErrors: 'max consentiti',
      reviewAnswers: 'Revisione Dettagliata Risposte',
      tryAgain: 'Riprova',
      backToHub: 'Torna ai Quiz',
      emptyMistakes: 'Non hai errori aperti al momento. Prova prima qualche quiz!',
      emptyBookmarks: 'Nessuna domanda salvata. Tocca l’icona segnalibro durante un quiz per salvarla.',
      yourAnswer: 'Tua risposta',
      correctAnswer: 'Risposta corretta',
    },
    topics: {
      speeds: 'Limiti di Velocità e Zone',
      priority: 'Precedenza e Diritto di Passo',
      roundabouts: 'Rotonde e Incroci',
      motorways: 'Autostrade e Semiautostrade',
      vulnerable: 'Tram, Bus e Pedoni',
      parking: 'Fermata, Parcheggio e Zona Blu',
      alpine: 'Strade di Montagna e Gallerie',
      safety: 'Sicurezza, Alcol e Panne',
      signals: 'Segnaletica, Semafori e Polizia',
      special: 'Nebbia, Incidenti, Bimbi & E-Bike',
      vehicle: 'Spie Cruscotto, Tecnica & Doc.',
      eco: 'Eco-Drive, Rumore & Automazione',
      maneuvers: 'Sorpasso, Fisica & Corso WAB',
    },
  },
  de: {
    appName: 'SwissDrive',
    appTagline: 'CH Fahrtheorie · SVG / VRV / SSV',
    nav: {
      dashboard: 'Start',
      lessons: 'Theorie',
      signs: 'Signale',
      scenarios: 'Videos',
      simulator: '3D-Sim',
      quiz: 'Quiz',
    },
    status: {
      offlineReady: 'Offline bereit',
      offlineMode: 'Offline-Modus',
      onlineMode: 'Online · Gespeichert',
      installApp: 'App installieren',
      installed: 'Installiert',
    },
    dashboard: {
      welcomeTitle: 'Schweizer Verkehrsregeln auffrischen',
      welcomeSub:
        'Frische Schweizer Verkehrsregeln (SVG/VRV/SSV), Strassensignale und Vortrittssituationen auf — 100% offline auf Deutsch, Englisch und Italienisch.',
      readiness: 'Prüfungsreife',
      readinessHint: 'Basierend auf Lektionen, gelernten Signalen & gelösten Fragen',
      lessonsDone: 'Theorie-Lektionen',
      questionsMastered: 'Fragen gemeistert',
      mistakesLeft: 'Offene Fehler',
      streak: 'Lernserie',
      days: 'Tage',
      quickActions: 'Schnellstart',
      startMockExam: 'Offizielle CH-Prüfung 2027',
      startMockExamDesc: '55 Fragen · 45 Min. · max. 17 Fehlerpunkte',
      trainMistakes: 'Fehlertrainer',
      trainMistakesDesc: 'Falsch beantwortete Fragen gezielt wiederholen',
      noMistakesDesc: 'Keine offenen Fehler — super gemacht!',
      browseSigns: 'Signale & Lernkarten',
      browseSignsDesc: '110 Schweizer SSV-Signale mit Schnell-Drill',
      watchScenarios: '3D-Fahrsimulator',
      watchScenariosDesc: 'Cockpit-Perspektive · 22 CH-Szenarien',
      topicProgress: 'Fortschritt nach Thema',
      recentExams: 'Letzte Prüfungen',
      noExamsYet: 'Noch keine Prüfungssimulation absolviert. Starte eine 20-Fragen-Kurzprüfung oder die volle 50-Fragen-Prüfung.',
      passed: 'BESTANDEN',
      failed: 'NICHT BESTANDEN',
      errorPts: 'Fehlerpkt.',
      resetProgress: 'Lokalen Fortschritt zurücksetzen',
      resetConfirm: 'Alle gespeicherten Fortschritte, Lesezeichen und Prüfungsergebnisse auf diesem Gerät zurücksetzen?',
    },
    lessons: {
      title: 'Schweizer Theoriebuch',
      subtitle: 'Kompakte, praxisnahe Lektionen nach SVG, VRV und SSV — inklusive Neuerungen ab 2021.',
      minutes: 'Min. Lesezeit',
      completed: 'Gelesen',
      markComplete: 'Lektion als aufgefrischt markieren',
      markedComplete: 'Aufgefrischt',
      swissWatchOut: 'Schweizer Besonderheit',
      relatedSigns: 'Wichtige Signale in dieser Lektion',
      interactiveScenario: 'Interaktives Verkehrsszenario',
      practiceTopic: 'Thema im Quiz üben',
      videoComingSoon: 'Video-Lektion (v2 geplant)',
      backToLessons: 'Alle Theorie-Lektionen',
      legalBasis: 'Rechtsgrundlage',
    },
    signs: {
      title: 'Schweizer Strassensignale (SSV)',
      subtitle: 'Suche auf Deutsch, Englisch, Italienisch oder nach SSV-Nummer — oder nutze den Lernkarten-Modus.',
      searchPlaceholder: 'Signalname oder SSV-Code suchen (z.B. 3.03, Autobahn, Kreisel)...',
      allCategories: 'Alle Signale',
      flashcardMode: 'Lernkarten-Drill',
      gridMode: 'Nachschlagewerk',
      revealAnswer: 'Signal & Regel aufdecken',
      knewIt: 'Gewusst',
      studyAgain: 'Nochmals üben',
      nextCard: 'Nächstes Signal',
      mastered: 'Gemeistert',
      markMastered: 'Als gemeistert markieren',
      practicalTip: 'Praxistipp',
      officialRule: 'Offizielle Bedeutung (SSV)',
      noMatches: 'Keine Signale für diesen Filter gefunden.',
      categories: {
        warning: 'Gefahr',
        prohibition: 'Verbot',
        mandatory: 'Gebot',
        priority: 'Vortritt',
        information: 'Hinweis',
        supplementary: 'Zusatztafeln (5.xx)',
      },
    },
    scenarios: {
      title: 'Interaktive Verkehrsszenarien',
      subtitle:
        'Schrittweise animierte Diagramme zu Schweizer Verkehrsregeln — komplett offline lauffähig, bereit für Videos in v2.',
      play: 'Abspielen',
      pause: 'Pause',
      restart: 'Nochmal',
      step: 'Schritt',
      of: 'von',
      prevStep: 'Zurück',
      nextStep: 'Weiter',
      videoPlaceholderBadge: 'Videoclip für v2 geplant',
    },
    quiz: {
      title: 'Quiz & Prüfungssimulator',
      subtitle: 'Übe nach Thema, behebe Fehler oder simuliere die offizielle Schweizer asa-Theorieprüfung.',
      officialExam: 'Offizielle CH-Prüfung 2027 (asa)',
      officialExamDesc: '55 Fragen · 45 Min. · je 3 Pkt. · Bestanden mit ≤ 17 Fehlerpkt. (inkl. VKU & Assistenz).',
      classicExam: 'Klassische 50er-Prüfung (asa)',
      classicExamDesc: '50 Fragen · 45 Min. · je 3 Pkt. · Bestanden mit ≤ 15 Fehlerpkt. (90%).',
      quickExam: 'Kurzprüfung',
      quickExamDesc: '20 Fragen · 18 Min. · Bestanden mit ≤ 6 Fehlerpkt. (90%).',
      topicPractice: 'Nach Thema üben',
      topicPracticeDesc: 'Sofortiges Feedback mit SVG/VRV-Erklärungen nach jeder Frage.',
      allTopics: 'Alle Themen gemischt',
      mistakeTrainer: 'Fehlertrainer',
      mistakeTrainerDesc: 'Übe gezielt nur Fragen, die du zuvor falsch beantwortet hast.',
      bookmarkedMode: 'Gemerkte Fragen',
      bookmarkedDesc: 'Wiederhole knifflige Fragen aus deinen Lesezeichen.',
      questionsCount: 'Fragen',
      singleChoiceHint: '1 richtige Antwort auswählen',
      multiChoiceHint: 'Mehrere Antworten können richtig sein (asa-Prüfungsstil)',
      checkAnswer: 'Antwort prüfen',
      nextQuestion: 'Nächste Frage',
      finishQuiz: 'Übung beenden',
      submitExam: 'Prüfung abgeben',
      correct: 'Richtig!',
      incorrect: 'Nicht ganz richtig',
      explanation: 'Regelerklärung',
      bookmark: 'Merken',
      bookmarked: 'Gemerkt',
      flagQuestion: 'Markieren',
      flagged: 'Markiert',
      timeRemaining: 'Restzeit',
      questionOf: 'Frage',
      exit: 'Beenden',
      resultsTitle: 'Auswertung',
      examPassedMsg: 'Prüfung bestanden! Dein Schweizer Verkehrswissen sitzt.',
      examFailedMsg: 'Noch nicht bestanden — schau dir unten die Fehler an und versuche es erneut.',
      practiceDoneMsg: 'Übungseinheit abgeschlossen!',
      score: 'Punkte',
      errorPointsLabel: 'Fehlerpunkte',
      allowedErrors: 'max. erlaubt',
      reviewAnswers: 'Detaillierte Lösungsübersicht',
      tryAgain: 'Nochmal versuchen',
      backToHub: 'Zurück zur Übersicht',
      emptyMistakes: 'Aktuell keine offenen Fehler vorhanden. Löse zuerst ein paar Quizfragen!',
      emptyBookmarks: 'Noch keine Fragen gemerkt. Tippe im Quiz auf das Lesezeichen-Symbol.',
      yourAnswer: 'Deine Antwort',
      correctAnswer: 'Richtige Antwort',
    },
    topics: {
      speeds: 'Geschwindigkeiten & Zonen',
      priority: 'Vortritt & Rechtsvortritt',
      roundabouts: 'Kreisverkehr & Kreuzungen',
      motorways: 'Autobahn & Autostrasse',
      vulnerable: 'Tram, Bus & Fussgänger',
      parking: 'Halten, Parkieren & Blaue Zone',
      alpine: 'Bergstrassen & Tunnels',
      safety: 'Sicherheit, Alkohol & Pannen',
      signals: 'Markierungen, Ampeln & Polizei',
      special: 'Nebel, Unfälle, Kinder & E-Bikes',
      vehicle: 'Kontrollleuchten, Technik & Papiere',
      eco: 'Eco-Drive, Lärm & Automatisiertes Fahren',
      maneuvers: 'Überholen, Fahrphysik & Probezeit/WAB',
    },
  },
};
