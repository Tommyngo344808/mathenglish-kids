# Design Document: Curriculum Alignment Implementation

## Overview

This design document outlines the technical approach for implementing curriculum alignment with Dimensions Math and Math Minute frameworks. The implementation focuses on enhancing content quality through CPA progression, balanced exercise distribution, and visual model integration while maintaining the existing system architecture.

### Goals
1. Implement CPA (Concrete-Pictorial-Abstract) progression in all lessons
2. Ensure balanced exercise type distribution (2-2-2-1-1 pattern)
3. Add visual models (ten frames, number bonds, bar models)
4. Create timed fluency practice mode
5. Enhance bilingual vocabulary support
6. Implement progress tracking against benchmarks

### Non-Goals
- Complete system rewrite
- Changing existing gamification mechanics
- Modifying database schema (use existing structures)
- Creating new UI frameworks

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
├─────────────────────────────────────────────────────────────┤
│  LessonPlayerEngine  │  FluencyPracticeMode  │  ProgressView│
│  Exercise Components │  Visual Model Renderer │  TimerWidget│
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      Business Logic Layer                    │
├─────────────────────────────────────────────────────────────┤
│  CPAProgressionValidator │  ExerciseTypeBalancer            │
│  DifficultyCalculator    │  FluencyBenchmarkTracker         │
│  VisualModelGenerator    │  BilingualVocabularyManager      │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                         Data Layer                           │
├─────────────────────────────────────────────────────────────┤
│  Lesson Content (TS files)  │  Progress Store (Zustand)     │
│  Visual Assets (SVG/Images) │  Fluency Benchmarks (JSON)    │
│  Vocabulary Dictionary      │  User Progress (LocalStorage) │
└─────────────────────────────────────────────────────────────┘
```

### Component Interaction Flow

```
User starts lesson
       ↓
LessonPlayerEngine loads content
       ↓
CPAProgressionValidator checks exercise order
       ↓
Exercise rendered with appropriate visual models
       ↓
User completes exercise
       ↓
DifficultyCalculator determines next exercise
       ↓
Progress tracked in ProgressStore
       ↓
FluencyBenchmarkTracker updates metrics
```

## Components and Interfaces

### 1. Enhanced Exercise Type System


#### Exercise Metadata Extension

```typescript
interface ExerciseMetadata {
  cpaStage: 'concrete' | 'pictorial' | 'abstract';
  difficultyLevel: 'easy' | 'medium' | 'hard';
  visualModels?: VisualModel[];
  vocabularyTerms?: BilingualTerm[];
  timeLimit?: number; // for fluency practice
  benchmarkSpeed?: number; // problems per minute
}

interface VisualModel {
  type: 'tenFrame' | 'numberBond' | 'barModel' | 'arrayModel' | 'fractionBar' | 'placeValueChart';
  data: any; // specific to model type
  position: 'question' | 'hint' | 'solution';
}

interface BilingualTerm {
  en: string;
  vi: string;
  pronunciation?: string;
  definition: {
    en: string;
    vi: string;
  };
}
```

### 2. Visual Model Components

#### TenFrameComponent
```typescript
interface TenFrameProps {
  count: number; // 0-20
  highlightCount?: number;
  showNumbers?: boolean;
  interactive?: boolean;
  onCountChange?: (count: number) => void;
}
```

Renders 1 or 2 ten frames with filled/empty circles
- Used for: Numbers 1-20, addition/subtraction within 20
- Visual: ●●●●●●●●●● (filled) ○○○○○○○○○○ (empty)

#### NumberBondComponent
```typescript
interface NumberBondProps {
  whole: number;
  part1?: number;
  part2?: number;
  interactive?: boolean;
  onPartsChange?: (part1: number, part2: number) => void;
}
```

Renders part-whole relationship diagram
- Used for: Addition/subtraction, fact families
- Visual: Circle (whole) connected to two circles (parts)

#### BarModelComponent
```typescript
interface BarModelProps {
  type: 'comparison' | 'part-whole' | 'multiplication' | 'ratio';
  bars: BarData[];
  labels?: string[];
  question?: string;
}

interface BarData {
  value: number;
  label?: string;
  color?: string;
  segments?: number[]; // for part-whole
}
```

Renders bar model for word problems
- Used for: Word problems, comparison, ratios
- Visual: Rectangular bars with segments and labels

### 3. Fluency Practice Mode

#### FluencyPracticeSession Component
```typescript
interface FluencySessionProps {
  grade: number;
  operation: 'addition' | 'subtraction' | 'multiplication' | 'division' | 'mixed';
  duration: number; // seconds
  problemCount: number;
  onComplete: (results: FluencyResults) => void;
}

interface FluencyResults {
  problemsAttempted: number;
  problemsCorrect: number;
  timeElapsed: number;
  problemsPerMinute: number;
  accuracy: number;
  benchmark: FluencyBenchmark;
  achievedBenchmark: boolean;
}

interface FluencyBenchmark {
  grade: number;
  operation: string;
  targetProblemsPerMinute: number;
  targetAccuracy: number;
}
```

### 4. CPA Progression Validator

```typescript
class CPAProgressionValidator {
  validateLesson(lesson: LessonContent): ValidationResult {
    // Check exercises 1-2 are concrete
    // Check exercises 3-4 are pictorial  
    // Check exercises 5-6 are abstract
    // Check progression is maintained
  }
  
  suggestImprovements(lesson: LessonContent): Improvement[] {
    // Suggest adding visual models
    // Suggest reordering exercises
    // Suggest adding concrete examples
  }
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  score: number; // 0-100
}
```

### 5. Exercise Type Balancer

```typescript
class ExerciseTypeBalancer {
  checkBalance(exercises: Exercise[]): BalanceReport {
    // Verify 2 concrete (1-2)
    // Verify 2 pictorial (3-4)
    // Verify 2 abstract (5-6)
    // Verify 1 word problem (7)
    // Verify 1 review (8)
  }
  
  rebalance(exercises: Exercise[]): Exercise[] {
    // Reorder exercises to match pattern
    // Suggest exercise type changes
  }
}

interface BalanceReport {
  concreteCount: number; // should be 2
  pictorialCount: number; // should be 2
  abstractCount: number; // should be 2
  wordProblemCount: number; // should be 1
  reviewCount: number; // should be 1
  isBalanced: boolean;
}
```

## Data Models

### Enhanced Lesson Content Structure

```typescript
interface EnhancedLessonContent extends LessonContent {
  metadata: LessonMetadata;
  exercises: EnhancedExercise[];
  vocabularyList: BilingualTerm[];
  visualModels: VisualModelLibrary;
}

interface LessonMetadata {
  cpaProgression: boolean;
  balancedExercises: boolean;
  difficultyProgression: boolean;
  alignedToStandards: string[]; // e.g., ["Dimensions Math Grade 1 Module 2"]
  fluencyFocus?: string; // e.g., "Addition facts to 10"
}

interface EnhancedExercise extends Exercise {
  metadata: ExerciseMetadata;
  visualModels?: VisualModel[];
  hints?: EnhancedHint[];
  solution?: StepByStepSolution;
}

interface EnhancedHint extends Hint {
  visualModel?: VisualModel;
  cpaStage: 'concrete' | 'pictorial' | 'abstract';
}

interface StepByStepSolution {
  steps: SolutionStep[];
  finalAnswer: any;
}

interface SolutionStep {
  description: {
    en: string;
    vi: string;
  };
  visualModel?: VisualModel;
  calculation?: string;
}
```

### Fluency Benchmark Data

```typescript
interface FluencyBenchmarkData {
  grade: number;
  benchmarks: {
    addition: BenchmarkTarget;
    subtraction: BenchmarkTarget;
    multiplication?: BenchmarkTarget;
    division?: BenchmarkTarget;
    mixed?: BenchmarkTarget;
  };
}

interface BenchmarkTarget {
  problemsPerMinute: number;
  accuracy: number; // percentage
  timeLimit: number; // seconds
  problemCount: number;
}

// Example data
const grade1Benchmarks: FluencyBenchmarkData = {
  grade: 1,
  benchmarks: {
    addition: {
      problemsPerMinute: 6.67, // 20 problems in 3 minutes
      accuracy: 80,
      timeLimit: 180,
      problemCount: 20
    },
    subtraction: {
      problemsPerMinute: 6.67,
      accuracy: 80,
      timeLimit: 180,
      problemCount: 20
    }
  }
};
```

### Progress Tracking Data

```typescript
interface StudentProgress {
  studentId: string;
  grade: number;
  completedLessons: CompletedLesson[];
  fluencyProgress: FluencyProgress;
  masteryLevels: MasteryLevel[];
  achievements: Achievement[];
}

interface CompletedLesson {
  lessonId: string;
  completedAt: Date;
  accuracy: number;
  timeSpent: number;
  exerciseResults: ExerciseResult[];
}

interface FluencyProgress {
  grade: number;
  operation: string;
  sessions: FluencySession[];
  currentSpeed: number; // problems per minute
  currentAccuracy: number;
  benchmarkAchieved: boolean;
  trend: 'improving' | 'stable' | 'declining';
}

interface FluencySession {
  date: Date;
  operation: string;
  problemsAttempted: number;
  problemsCorrect: number;
  timeElapsed: number;
  speed: number;
  accuracy: number;
}

interface MasteryLevel {
  concept: string; // e.g., "Addition within 20"
  level: 'not-started' | 'learning' | 'practicing' | 'mastered';
  accuracy: number;
  lastPracticed: Date;
}
```

## Visual Model Rendering

### Ten Frame Renderer

```typescript
class TenFrameRenderer {
  render(count: number, options?: TenFrameOptions): ReactElement {
    const frames = Math.ceil(count / 10);
    return (
      <div className="flex gap-2">
        {Array.from({ length: frames }).map((_, frameIndex) => (
          <div key={frameIndex} className="grid grid-cols-5 gap-1 p-2 border-2 border-slate-400 rounded">
            {Array.from({ length: 10 }).map((_, dotIndex) => {
              const globalIndex = frameIndex * 10 + dotIndex;
              const isFilled = globalIndex < count;
              return (
                <div
                  key={dotIndex}
                  className={`w-8 h-8 rounded-full ${
                    isFilled ? 'bg-blue-500' : 'bg-slate-200'
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>
    );
  }
}
```

### Number Bond Renderer

```typescript
class NumberBondRenderer {
  render(whole: number, part1?: number, part2?: number): ReactElement {
    return (
      <svg width="200" height="150" viewBox="0 0 200 150">
        {/* Whole circle at top */}
        <circle cx="100" cy="30" r="25" fill="#3B82F6" />
        <text x="100" y="35" textAnchor="middle" fill="white" fontSize="20">
          {whole}
        </text>
        
        {/* Lines connecting to parts */}
        <line x1="100" y1="55" x2="60" y2="95" stroke="#64748B" strokeWidth="2" />
        <line x1="100" y1="55" x2="140" y2="95" stroke="#64748B" strokeWidth="2" />
        
        {/* Part circles at bottom */}
        <circle cx="60" cy="120" r="25" fill="#10B981" />
        <text x="60" y="125" textAnchor="middle" fill="white" fontSize="20">
          {part1 ?? '?'}
        </text>
        
        <circle cx="140" cy="120" r="25" fill="#10B981" />
        <text x="140" y="125" textAnchor="middle" fill="white" fontSize="20">
          {part2 ?? '?'}
        </text>
      </svg>
    );
  }
}
```

### Bar Model Renderer

```typescript
class BarModelRenderer {
  renderComparison(bar1: BarData, bar2: BarData): ReactElement {
    const maxValue = Math.max(bar1.value, bar2.value);
    const scale = 300 / maxValue;
    
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-20 text-sm font-bold">{bar1.label}</span>
          <div 
            className="h-12 bg-blue-400 rounded flex items-center justify-center text-white font-bold"
            style={{ width: `${bar1.value * scale}px` }}
          >
            {bar1.value}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-20 text-sm font-bold">{bar2.label}</span>
          <div 
            className="h-12 bg-green-400 rounded flex items-center justify-center text-white font-bold"
            style={{ width: `${bar2.value * scale}px` }}
          >
            {bar2.value}
          </div>
        </div>
      </div>
    );
  }
  
  renderPartWhole(whole: number, parts: number[]): ReactElement {
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
    
    return (
      <div className="space-y-2">
        <div className="flex">
          {parts.map((part, index) => (
            <div
              key={index}
              className="h-16 flex items-center justify-center text-white font-bold border-r-2 border-white"
              style={{
                width: `${(part / whole) * 100}%`,
                backgroundColor: colors[index % colors.length]
              }}
            >
              {part}
            </div>
          ))}
        </div>
        <div className="text-center text-sm font-bold">
          Total: {whole}
        </div>
      </div>
    );
  }
}
```

## Error Handling

### Validation Errors

```typescript
class LessonValidationError extends Error {
  constructor(
    public lessonId: string,
    public validationType: 'cpa' | 'balance' | 'difficulty',
    public details: string[]
  ) {
    super(`Lesson ${lessonId} failed ${validationType} validation`);
  }
}

// Usage
try {
  validator.validateLesson(lesson);
} catch (error) {
  if (error instanceof LessonValidationError) {
    console.error(`Validation failed for ${error.lessonId}:`);
    error.details.forEach(detail => console.error(`- ${detail}`));
  }
}
```

### Fluency Practice Errors

```typescript
class FluencyPracticeError extends Error {
  constructor(
    public errorType: 'timeout' | 'invalid-input' | 'benchmark-not-found',
    public context: any
  ) {
    super(`Fluency practice error: ${errorType}`);
  }
}
```

## Testing Strategy

### Unit Tests

1. **Visual Model Renderers**
   - Test TenFrameRenderer with counts 0-20
   - Test NumberBondRenderer with various combinations
   - Test BarModelRenderer with different bar configurations

2. **Validators**
   - Test CPAProgressionValidator with valid/invalid lessons
   - Test ExerciseTypeBalancer with balanced/unbalanced lessons
   - Test DifficultyCalculator with various exercise sequences

3. **Fluency Components**
   - Test timer functionality
   - Test problem generation
   - Test benchmark calculations
   - Test progress tracking

### Integration Tests

1. **Lesson Flow**
   - Test complete lesson with CPA progression
   - Test exercise transitions
   - Test visual model display
   - Test bilingual vocabulary

2. **Fluency Practice**
   - Test complete fluency session
   - Test benchmark achievement
   - Test progress tracking
   - Test badge awards

### Content Validation Tests

1. **All Lessons**
   - Validate CPA progression
   - Validate exercise balance
   - Validate difficulty progression
   - Validate vocabulary completeness

## Implementation Phases

### Phase 1: Foundation (High Priority)

**Week 1-2: Type System & Data Models**
- [ ] Extend Exercise types with metadata
- [ ] Create VisualModel interfaces
- [ ] Create BilingualTerm interfaces
- [ ] Create FluencyBenchmark data structures
- [ ] Update existing lesson files with metadata

**Week 3-4: Visual Model Components**
- [ ] Implement TenFrameComponent
- [ ] Implement NumberBondComponent
- [ ] Implement BarModelComponent (basic)
- [ ] Create visual model renderer utilities
- [ ] Add visual models to existing exercises

**Week 5-6: CPA Validation & Balance**
- [ ] Implement CPAProgressionValidator
- [ ] Implement ExerciseTypeBalancer
- [ ] Create validation scripts for all lessons
- [ ] Fix lessons that don't meet standards
- [ ] Document validation results

### Phase 2: Fluency & Enhancement (Medium Priority)

**Week 7-8: Fluency Practice Mode**
- [ ] Create FluencyPracticeSession component
- [ ] Implement timer widget
- [ ] Create problem generators by grade/operation
- [ ] Implement benchmark tracking
- [ ] Add fluency badges to achievements

**Week 9-10: Bilingual Vocabulary**
- [ ] Create vocabulary dictionary
- [ ] Add vocabulary to all lessons
- [ ] Implement vocabulary review component
- [ ] Add pronunciation guides
- [ ] Create vocabulary flashcards

**Week 11-12: Enhanced Word Problems**
- [ ] Add bar models to word problems
- [ ] Create step-by-step solutions
- [ ] Add more word problem variety
- [ ] Implement solution hints with visuals
- [ ] Test word problem comprehension

### Phase 3: Advanced Features (Low Priority)

**Week 13-14: Spiral Review**
- [ ] Implement review exercise generator
- [ ] Add cumulative review to module finals
- [ ] Track concept retention
- [ ] Recommend review based on performance

**Week 15-16: Progress Tracking**
- [ ] Implement detailed progress tracking
- [ ] Create progress dashboard
- [ ] Add benchmark comparison charts
- [ ] Implement mastery level tracking
- [ ] Create parent/teacher reports

## Deployment Strategy

### Content Migration

1. **Backup existing lessons**
2. **Add metadata to existing exercises**
3. **Validate all lessons**
4. **Fix validation errors**
5. **Deploy updated lessons**
6. **Monitor student engagement**

### Feature Rollout

1. **Phase 1**: Deploy visual models to Grade 1
2. **Phase 2**: Expand to Grades 2-3
3. **Phase 3**: Complete Grades 4-5
4. **Phase 4**: Deploy fluency practice
5. **Phase 5**: Deploy progress tracking

### Monitoring

- Track lesson completion rates
- Monitor exercise accuracy
- Track fluency practice usage
- Monitor visual model effectiveness
- Collect user feedback

## Success Criteria

### Content Quality Metrics
- ✅ 100% of lessons follow CPA progression
- ✅ 100% of lessons have balanced exercise types
- ✅ 100% of lessons have proper difficulty progression
- ✅ 90%+ of exercises include appropriate visual models

### Student Performance Metrics
- ✅ 70%+ exercise completion rate
- ✅ 75%+ accuracy on review exercises
- ✅ 20% improvement in fluency speed over 8 weeks
- ✅ 80%+ lesson completion rate

### Engagement Metrics
- ✅ 80%+ of students use fluency practice weekly
- ✅ 90%+ positive feedback on visual models
- ✅ 85%+ parent satisfaction with progress tracking

---

**Document Version**: 1.0
**Date**: December 11, 2024
**Status**: Ready for Implementation
