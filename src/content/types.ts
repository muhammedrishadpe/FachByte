// Datenformat der Lerninhalte. Ein Fragenkomplex (FK) = eine Datei in src/content.

/** Kontrollfrage, Übungs- oder Prüfungsaufgabe */
export type Question =
  | (QuestionBase & { type: 'mc'; options: string[]; answer: number })
  | (QuestionBase & { type: 'multi'; options: string[]; answer: number[] })
  | (QuestionBase & { type: 'num'; answer: number; tol?: number; unit?: string })
  | (QuestionBase & { type: 'match'; pairs: [string, string][] })
  | (QuestionBase & { type: 'order'; items: string[] });

interface QuestionBase {
  q: string;
  explain: string;
}

/** Aufgabe aus dem Aufgabenpool eines Fragenkomplexes */
export type PoolQuestion = Question & {
  id: string;
  /** Themenkreis */
  tk: number;
  /** Niveau: 1 Grundlagen, 2 Anwendung, 3 Prüfungsniveau */
  lv: 1 | 2 | 3;
};

export interface Flashcard {
  id: string;
  tk: number;
  /** Vorderseite */
  f: string;
  /** Rückseite */
  b: string;
}

export interface LessonSection {
  h: string;
  /** HTML, nur aus den eigenen Inhaltsdateien (nie aus Nutzereingaben) */
  body: string;
  check?: Question;
}

export interface Lesson {
  id: string;
  tk: number;
  title: string;
  /** geschätzte Lernzeit in Minuten */
  min: number;
  goal: string;
  /** Das Wichtigste in Kürze */
  sum?: string[];
  /** Feynman-Aufgabe: in eigenen Worten erklären, mit Musterlösung */
  feyn?: { q: string; a: string };
  sections: LessonSection[];
}

export interface FkContent {
  id: string;
  nr: string;
  /** Themenkreise: Nummer -> Name */
  tks: Record<number, string>;
  lessons: Lesson[];
  questions: PoolQuestion[];
  cards: Flashcard[];
  /** Welche Aufgaben und Karten gehören zu welcher Lektion */
  map: Record<string, string[]>;
}

/** Schnelldurchgang: je Lektion ein Eintrag pro Abschnitt, darin die Stichpunkte (HTML wie bei den Lektionen) */
export type FkRecap = Record<string, string[][]>;

// ---- Prüfungssimulation: offene Aufgaben wie in der AP1, Bewertung mit Musterlösung und Punkteraster ----

/** Eine Zeile im Punkteraster */
export interface Criterion {
  t: string;
  /** Punkte je Treffer */
  p: number;
  /** höchstens so oft vergeben, z. B. 3 bei „Nenne drei …“ (Standard: 1) */
  n?: number;
}

export interface SimPart {
  /** Lektion, in der das Thema erklärt wird, z. B. "fk01:l3". Bestimmt auch den Fragenkomplex. */
  lesson: string;
  q: string;
  /** Rechenaufgabe: Endergebnis, wird automatisch geprüft */
  num?: { answer: number; tol?: number; unit: string };
  /** Musterlösung */
  solution: string;
  marks: Criterion[];
}

export interface SimTask {
  title: string;
  /** Ausgangslage, Tabellen und Material */
  intro: string;
  parts: SimPart[];
}

/** Vollständige Übungsprüfung: 4 Aufgaben mit je 25 Punkten */
export interface Simulation {
  id: string;
  title: string;
  /** Unternehmen und Auftrag, gilt für alle Aufgaben */
  scenario: string;
  tasks: SimTask[];
}
