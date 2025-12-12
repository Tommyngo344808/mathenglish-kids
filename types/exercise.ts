// Exercise Types for Interactive Learning

export enum ExerciseType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  DRAG_DROP = 'DRAG_DROP',
  FILL_IN_BLANK = 'FILL_IN_BLANK',
  TRUE_FALSE = 'TRUE_FALSE',
  MATCHING = 'MATCHING',
  NUMBER_INPUT = 'NUMBER_INPUT',
  SORTING = 'SORTING',
  DRAWING = 'DRAWING'
}

export enum DifficultyLevel {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export interface BilingualText {
  en: string;
  vi: string;
}

export interface ExerciseOption {
  id: string;
  content: BilingualText | string;
  isCorrect?: boolean;
  image?: string;
}

export interface HintData {
  text: BilingualText;
  cost: number; // XP cost to use hint
}

export interface ExerciseBase {
  id: string;
  type: ExerciseType;
  question: BilingualText;
  questionAudio?: {
    en: string;
    vi: string;
  };
  image?: string;
  difficulty: DifficultyLevel;
  xpReward: number;
  hints?: HintData[];
  explanation?: BilingualText; // Shown after answer
}

export interface MultipleChoiceExercise extends ExerciseBase {
  type: ExerciseType.MULTIPLE_CHOICE;
  options: ExerciseOption[];
  correctAnswerId: string;
}

export interface DragDropExercise extends ExerciseBase {
  type: ExerciseType.DRAG_DROP;
  draggableItems: ExerciseOption[];
  dropZones: {
    id: string;
    label: BilingualText;
    correctItemIds: string[];
  }[];
}

export interface FillInBlankExercise extends ExerciseBase {
  type: ExerciseType.FILL_IN_BLANK;
  sentence: BilingualText; // Use {{blank}} as placeholder
  correctAnswers: string[]; // Multiple acceptable answers
  options?: string[]; // Optional word bank
}

export interface TrueFalseExercise extends ExerciseBase {
  type: ExerciseType.TRUE_FALSE;
  statement: BilingualText;
  correctAnswer: boolean;
}

export interface MatchingExercise extends ExerciseBase {
  type: ExerciseType.MATCHING;
  leftItems: ExerciseOption[];
  rightItems: ExerciseOption[];
  correctPairs: { leftId: string; rightId: string }[];
}

export interface NumberInputExercise extends ExerciseBase {
  type: ExerciseType.NUMBER_INPUT;
  correctAnswer: number;
  tolerance?: number; // For decimal answers
  unit?: BilingualText; // e.g., "apples", "cm"
}

export interface SortingExercise extends ExerciseBase {
  type: ExerciseType.SORTING;
  items: ExerciseOption[];
  correctOrder: string[]; // Array of item IDs in correct order
  sortCriteria: BilingualText; // e.g., "smallest to largest"
}

export type Exercise = 
  | MultipleChoiceExercise 
  | DragDropExercise 
  | FillInBlankExercise
  | TrueFalseExercise
  | MatchingExercise
  | NumberInputExercise
  | SortingExercise;

// Exercise Result
export interface ExerciseResult {
  exerciseId: string;
  isCorrect: boolean;
  userAnswer: any;
  correctAnswer: any;
  timeSpent: number; // seconds
  hintsUsed: number;
  xpEarned: number;
  attempts: number;
}

// Lesson Content Structure
export interface LessonContent {
  lessonId: string;
  introduction?: {
    title: BilingualText;
    content: BilingualText;
    videoUrl?: string;
    audioUrl?: {
      en: string;
      vi: string;
    };
  };
  exercises: Exercise[];
  summary?: {
    title: BilingualText;
    keyPoints: BilingualText[];
    vocabularyReview: {
      word: string;
      translation: string;
      example: BilingualText;
    }[];
  };
}

// ============================================================================
// CURRICULUM ALIGNMENT EXTENSIONS (Dimensions Math & Math Minute)
// ============================================================================

// CPA (Concrete-Pictorial-Abstract) Stage
export enum CPAStage {
  CONCRETE = 'CONCRETE',   // Real objects, emojis, physical representations
  PICTORIAL = 'PICTORIAL', // Diagrams, models, visual representations
  ABSTRACT = 'ABSTRACT'    // Numbers, symbols, equations
}

// Visual Model Types (Singapore Math)
export enum VisualModelType {
  TEN_FRAME = 'TEN_FRAME',           // For numbers 1-20
  NUMBER_BOND = 'NUMBER_BOND',       // Part-whole relationships
  BAR_MODEL = 'BAR_MODEL',           // Word problems, comparison
  ARRAY_MODEL = 'ARRAY_MODEL',       // Multiplication
  AREA_MODEL = 'AREA_MODEL',         // Multiplication, fractions
  FRACTION_BAR = 'FRACTION_BAR',     // Fractions
  FRACTION_CIRCLE = 'FRACTION_CIRCLE', // Fractions
  PLACE_VALUE_CHART = 'PLACE_VALUE_CHART', // Place value
  NUMBER_LINE = 'NUMBER_LINE'        // Ordering, operations
}

// Visual Model Position
export enum VisualModelPosition {
  QUESTION = 'QUESTION',   // Show in question area
  HINT = 'HINT',          // Show in hint
  SOLUTION = 'SOLUTION'   // Show in solution explanation
}

// Visual Model Interface
export interface VisualModel {
  type: VisualModelType;
  position: VisualModelPosition;
  data: TenFrameData | NumberBondData | BarModelData | ArrayModelData | FractionModelData | PlaceValueData | NumberLineData;
}

// Specific Visual Model Data Types
export interface TenFrameData {
  count: number; // 0-20
  highlightCount?: number;
  showNumbers?: boolean;
}

export interface NumberBondData {
  whole: number;
  part1?: number;
  part2?: number;
  interactive?: boolean; // Allow student to fill in missing parts
}

export interface BarModelData {
  type: 'comparison' | 'part-whole' | 'multiplication' | 'ratio';
  bars: {
    value: number;
    label?: string;
    color?: string;
    segments?: number[]; // For part-whole
  }[];
  question?: string;
}

export interface ArrayModelData {
  rows: number;
  columns: number;
  highlightRow?: number;
  highlightColumn?: number;
}

export interface FractionModelData {
  type: 'bar' | 'circle';
  numerator: number;
  denominator: number;
  shaded?: number; // Number of parts to shade
}

export interface PlaceValueData {
  number: number;
  showBlocks?: boolean; // Show base-10 blocks
  highlightPlace?: 'ones' | 'tens' | 'hundreds' | 'thousands';
}

export interface NumberLineData {
  start: number;
  end: number;
  interval: number;
  markedPoints?: number[];
  highlightRange?: { start: number; end: number };
}

// Bilingual Vocabulary Term
export interface BilingualTerm {
  en: string;
  vi: string;
  pronunciation?: string; // IPA or phonetic
  definition: BilingualText;
  example?: BilingualText;
}

// Exercise Metadata (for curriculum alignment)
export interface ExerciseMetadata {
  cpaStage: CPAStage;
  difficultyLevel: DifficultyLevel;
  visualModels?: VisualModel[];
  vocabularyTerms?: BilingualTerm[];
  timeLimit?: number; // For fluency practice (seconds)
  benchmarkSpeed?: number; // Expected problems per minute
  conceptTags?: string[]; // e.g., ["addition", "within-20", "making-10"]
  standardsAlignment?: string[]; // e.g., ["Dimensions Math Grade 1 Module 2 Lesson 3"]
}

// Enhanced Hint with Visual Model
export interface EnhancedHint extends HintData {
  visualModel?: VisualModel;
  cpaStage?: CPAStage;
}

// Step-by-Step Solution
export interface SolutionStep {
  description: BilingualText;
  visualModel?: VisualModel;
  calculation?: string;
}

export interface StepByStepSolution {
  steps: SolutionStep[];
  finalAnswer: any;
}

// Enhanced Exercise Base (extends existing)
export interface EnhancedExerciseBase extends ExerciseBase {
  metadata?: ExerciseMetadata;
  enhancedHints?: EnhancedHint[];
  solution?: StepByStepSolution;
}

// Fluency Practice Types
export enum FluencyOperation {
  ADDITION = 'ADDITION',
  SUBTRACTION = 'SUBTRACTION',
  MULTIPLICATION = 'MULTIPLICATION',
  DIVISION = 'DIVISION',
  MIXED = 'MIXED'
}

export interface FluencyBenchmark {
  grade: number;
  operation: FluencyOperation;
  targetProblemsPerMinute: number;
  targetAccuracy: number; // percentage
  timeLimit: number; // seconds
  problemCount: number;
}

export interface FluencySession {
  date: Date;
  grade: number;
  operation: FluencyOperation;
  problemsAttempted: number;
  problemsCorrect: number;
  timeElapsed: number;
  speed: number; // problems per minute
  accuracy: number; // percentage
}

export interface FluencyResults {
  problemsAttempted: number;
  problemsCorrect: number;
  timeElapsed: number;
  problemsPerMinute: number;
  accuracy: number;
  benchmark: FluencyBenchmark;
  achievedBenchmark: boolean;
  previousBest?: {
    speed: number;
    accuracy: number;
  };
}

// Lesson Metadata (for curriculum alignment)
export interface LessonMetadata {
  cpaProgression: boolean; // Does lesson follow CPA?
  balancedExercises: boolean; // Does lesson have 2-2-2-1-1 distribution?
  difficultyProgression: boolean; // Easy → Medium → Hard?
  alignedToStandards: string[]; // e.g., ["Dimensions Math Grade 1 Module 2"]
  fluencyFocus?: string; // e.g., "Addition facts to 10"
  vocabularyList?: BilingualTerm[];
}

// Enhanced Lesson Content
export interface EnhancedLessonContent extends LessonContent {
  metadata?: LessonMetadata;
  exercises: Exercise[]; // Can include exercises with metadata
}

// Mastery Level Tracking
export enum MasteryLevel {
  NOT_STARTED = 'NOT_STARTED',
  LEARNING = 'LEARNING',
  PRACTICING = 'PRACTICING',
  MASTERED = 'MASTERED'
}

export interface ConceptMastery {
  concept: string; // e.g., "Addition within 20"
  level: MasteryLevel;
  accuracy: number; // percentage
  lastPracticed: Date;
  exercisesCompleted: number;
}

// Progress Tracking
export interface StudentProgress {
  studentId: string;
  grade: number;
  completedLessons: {
    lessonId: string;
    completedAt: Date;
    accuracy: number;
    timeSpent: number;
    exerciseResults: ExerciseResult[];
  }[];
  fluencyProgress: {
    [operation: string]: FluencySession[];
  };
  conceptMastery: ConceptMastery[];
  achievements: string[]; // Achievement IDs
}

// Validation Results
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  score: number; // 0-100
}

export interface BalanceReport {
  concreteCount: number; // should be 2 (exercises 1-2)
  pictorialCount: number; // should be 2 (exercises 3-4)
  abstractCount: number; // should be 2 (exercises 5-6)
  wordProblemCount: number; // should be 1 (exercise 7)
  reviewCount: number; // should be 1 (exercise 8)
  isBalanced: boolean;
  suggestions: string[];
}
