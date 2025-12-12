# Implementation Tasks: Curriculum Alignment

## Overview
This document outlines the implementation tasks for aligning MathEnglish Kids curriculum with Dimensions Math and Math Minute frameworks. Tasks are organized by phase and priority.

---

## Phase 1: Foundation (High Priority)

### 1. Type System & Data Models

- [ ] 1.1 Extend Exercise type system with metadata
  - Create `ExerciseMetadata` interface with CPA stage, difficulty level, visual models
  - Add metadata field to existing Exercise interface
  - Create migration utility to add metadata to existing exercises
  - _Requirements: 1.1, 1.2, 2.1, 3.1_

- [ ] 1.2 Create Visual Model type definitions
  - Define `VisualModel` interface with type, data, and position
  - Create specific types for TenFrame, NumberBond, BarModel, ArrayModel, FractionBar
  - Add visual model support to Exercise interface
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 1.3 Create Bilingual Vocabulary types
  - Define `BilingualTerm` interface with en/vi translations
  - Add pronunciation and definition fields
  - Create vocabulary list structure for lessons
  - _Requirements: 10.1, 10.2, 10.5_

- [ ] 1.4 Create Fluency Benchmark data structures
  - Define `FluencyBenchmark` interface with grade, operation, targets
  - Create benchmark data for Grades 1-5
  - Add fluency metadata to exercises
  - _Requirements: 4.1, 4.4, 4.5_

- [ ] 1.5 Update existing lesson files with metadata
  - Add CPA stage metadata to all exercises
  - Add difficulty level to all exercises
  - Validate metadata completeness
  - _Requirements: 1.1, 1.2, 3.1_

### 2. Visual Model Components

- [ ] 2.1 Implement TenFrameComponent
  - Create component with count prop (0-20)
  - Render 1 or 2 ten frames with filled/empty circles
  - Add interactive mode for student input
  - Style with Tailwind CSS matching app theme
  - _Requirements: 5.2_

- [ ] 2.2 Implement NumberBondComponent
  - Create SVG-based component showing whole and parts
  - Support interactive mode for missing parts
  - Add animations for part-whole relationships
  - Style consistently with app design
  - _Requirements: 5.2_

- [ ] 2.3 Implement BarModelComponent (basic)
  - Create comparison bar model renderer
  - Create part-whole bar model renderer
  - Add labels and values display
  - Make responsive for mobile/desktop
  - _Requirements: 5.5_

- [ ] 2.4 Create visual model renderer utilities
  - Build `VisualModelRenderer` factory component
  - Handle all visual model types
  - Add error handling for invalid models
  - Create preview mode for content creators
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 2.5 Integrate visual models into exercise components
  - Update MultipleChoiceExercise to support visual models
  - Update NumberInputExercise to support visual models
  - Update DragDropExercise to support visual models
  - Add visual models to hints and solutions
  - _Requirements: 1.3, 1.4, 5.1_

### 3. CPA Validation & Exercise Balance

- [ ] 3.1 Implement CPAProgressionValidator
  - Create validator class with lesson validation logic
  - Check exercises 1-2 are concrete (with images/emojis)
  - Check exercises 3-4 are pictorial (with diagrams/models)
  - Check exercises 5-6 are abstract (numbers/symbols only)
  - Generate validation report with errors and warnings
  - _Requirements: 1.1, 1.2, 1.5_

- [ ] 3.2 Implement ExerciseTypeBalancer
  - Create balancer class to check exercise distribution
  - Verify 2 concrete, 2 pictorial, 2 abstract, 1 word problem, 1 review
  - Generate balance report
  - Suggest reordering if imbalanced
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ] 3.3 Create validation scripts for all lessons
  - Build CLI tool to validate all lesson files
  - Run CPAProgressionValidator on all lessons
  - Run ExerciseTypeBalancer on all lessons
  - Generate comprehensive validation report
  - _Requirements: 1.1, 2.1, 3.1_

- [ ] 3.4 Fix Grade 1 lessons to meet standards
  - Review validation report for Grade 1
  - Add concrete examples (emojis, real objects) to exercises 1-2
  - Add pictorial models (ten frames, number bonds) to exercises 3-4
  - Ensure abstract exercises 5-6 use numbers only
  - Add word problem to exercise 7
  - Add review/challenge to exercise 8
  - _Requirements: 1.1, 1.2, 2.1, 7.1_

- [ ] 3.5 Fix Grade 2 lessons to meet standards
  - Apply same validation and fixes as Grade 1
  - Add place value charts for numbers to 1000
  - Add regrouping visualizations
  - _Requirements: 1.1, 1.2, 2.1, 7.2_

- [ ] 3.6 Fix Grade 3 lessons to meet standards
  - Apply validation and fixes
  - Add array models for multiplication
  - Add fraction bars for fraction lessons
  - _Requirements: 1.1, 1.2, 2.1, 7.3_

- [ ] 3.7 Fix Grade 4 lessons to meet standards
  - Apply validation and fixes
  - Add decimal place value charts
  - Add angle measurement visuals
  - _Requirements: 1.1, 1.2, 2.1, 7.4_

- [ ] 3.8 Fix Grade 5 lessons to meet standards
  - Apply validation and fixes
  - Add ratio tables
  - Add coordinate plane visuals
  - Add volume/3D shape models
  - _Requirements: 1.1, 1.2, 2.1, 7.5_

- [ ] 3.9 Document validation results
  - Create summary report of all fixes
  - Document lessons that needed changes
  - Track improvement metrics
  - _Requirements: All from Requirement 1, 2, 3_

### 4. Checkpoint - Validate Phase 1 Completion
  - Ensure all tests pass
  - Verify all lessons meet CPA standards
  - Confirm visual models render correctly
  - Ask user if questions arise

---

## Phase 2: Fluency & Enhancement (Medium Priority)

### 5. Fluency Practice Mode

- [ ] 5.1 Create FluencyPracticeSession component
  - Build main fluency practice UI
  - Add operation selector (addition, subtraction, multiplication, division, mixed)
  - Add grade level selector
  - Display session configuration (time limit, problem count)
  - _Requirements: 4.1, 8.1_

- [ ] 5.2 Implement timer widget
  - Create countdown timer component
  - Display time remaining prominently
  - Add visual indicators (color changes as time runs low)
  - Auto-submit when time expires
  - _Requirements: 4.2, 8.2, 8.3_

- [ ] 5.3 Create problem generators by grade/operation
  - Build addition fact generator (Grade 1-2)
  - Build subtraction fact generator (Grade 1-2)
  - Build multiplication fact generator (Grade 2-5)
  - Build division fact generator (Grade 3-5)
  - Build mixed operation generator (Grade 4-5)
  - Ensure problems match grade-level difficulty
  - _Requirements: 4.1, 8.1_

- [ ] 5.4 Implement benchmark tracking
  - Load benchmark data for grade/operation
  - Calculate problems per minute
  - Calculate accuracy percentage
  - Compare to benchmark targets
  - Determine if benchmark achieved
  - _Requirements: 4.3, 4.4, 8.4, 8.5_

- [ ] 5.5 Create fluency results display
  - Show problems attempted/correct
  - Display time elapsed
  - Show problems per minute
  - Show accuracy percentage
  - Compare to previous attempts
  - Show benchmark achievement status
  - _Requirements: 4.3, 8.4, 8.5_

- [ ] 5.6 Add fluency badges to achievements
  - Create badge definitions for each grade/operation
  - Award badges when benchmarks achieved
  - Display badges in achievement system
  - Add celebration animation for new badges
  - _Requirements: 4.5_

- [ ] 5.7 Integrate fluency practice into main navigation
  - Add "Fluency Practice" menu item
  - Create fluency practice landing page
  - Add quick access from student dashboard
  - _Requirements: 4.1_

### 6. Bilingual Vocabulary Enhancement

- [ ] 6.1 Create vocabulary dictionary data file
  - Define vocabulary terms for each grade
  - Add English and Vietnamese translations
  - Add pronunciation guides (IPA or phonetic)
  - Add definitions in both languages
  - Add example sentences
  - _Requirements: 10.1, 10.5_

- [ ] 6.2 Add vocabulary to Grade 1 lessons
  - Identify key math terms per lesson
  - Add bilingual vocabulary to lesson metadata
  - Ensure terms appear in exercises
  - _Requirements: 10.1, 10.2_

- [ ] 6.3 Add vocabulary to Grade 2-5 lessons
  - Apply same process to all grades
  - Ensure progressive vocabulary complexity
  - _Requirements: 10.1, 10.2_

- [ ] 6.4 Implement vocabulary review component
  - Create vocabulary list display
  - Show term, translation, definition
  - Add pronunciation audio (future)
  - Display at end of each lesson
  - _Requirements: 10.4_

- [ ] 6.5 Create vocabulary flashcard mode
  - Build flashcard UI
  - Support flip animation (term ↔ translation)
  - Add "Know it" / "Review again" buttons
  - Track vocabulary mastery
  - _Requirements: 10.1, 10.4_

- [ ] 6.6 Add vocabulary to lesson summary
  - Display key vocabulary learned
  - Show both languages
  - Link to vocabulary review
  - _Requirements: 10.4_

### 7. Enhanced Word Problems

- [ ] 7.1 Audit existing word problems
  - Review all word problems across grades
  - Categorize by problem type
  - Identify gaps in variety
  - _Requirements: 9.1_

- [ ] 7.2 Create word problem templates
  - Addition/subtraction (join, separate, compare)
  - Multiplication/division (equal groups, arrays, comparison)
  - Multi-step problems
  - Ensure age-appropriate contexts
  - _Requirements: 9.1, 9.2_

- [ ] 7.3 Add bar models to word problems
  - Identify word problems that benefit from bar models
  - Create bar model data for each problem
  - Integrate bar models into problem display
  - _Requirements: 5.5, 9.3, 9.5_

- [ ] 7.4 Create step-by-step solution component
  - Build solution display with multiple steps
  - Add visual models to solution steps
  - Show calculations clearly
  - Support both languages
  - _Requirements: 9.4_

- [ ] 7.5 Implement solution hints with visuals
  - Create hint system for word problems
  - Add bar model hints
  - Add step-by-step hints
  - Progressive hint disclosure
  - _Requirements: 3.5, 9.4, 9.5_

- [ ] 7.6 Add more word problem variety to all grades
  - Ensure 4+ problem types per module
  - Add real-world contexts
  - Include diverse characters and scenarios
  - _Requirements: 9.1, 9.2_

### 8. Checkpoint - Validate Phase 2 Completion
  - Ensure all tests pass
  - Verify fluency practice works correctly
  - Confirm vocabulary displays properly
  - Test word problems with bar models
  - Ask user if questions arise

---

## Phase 3: Advanced Features (Low Priority)

### 9. Spiral Review System

- [ ] 9.1 Implement review exercise generator
  - Create algorithm to select review exercises
  - Pull from previous modules
  - Weight by student performance
  - Ensure variety of concepts
  - _Requirements: 6.1_

- [ ] 9.2 Add cumulative review to module finals
  - Modify lesson 8 of each module
  - Include review from all previous lessons
  - Mix concepts appropriately
  - _Requirements: 6.2_

- [ ] 9.3 Design exercise 8 as mixed review
  - Update all lesson 8 exercises
  - Include multiple concepts
  - Use varied exercise types
  - _Requirements: 6.3_

- [ ] 9.4 Implement recommendation system
  - Track concepts student struggles with
  - Recommend specific lessons to review
  - Display recommendations on dashboard
  - _Requirements: 6.4_

- [ ] 9.5 Add retention tracking
  - Monitor accuracy on review exercises
  - Track concept mastery over time
  - Identify concepts needing reinforcement
  - _Requirements: 6.5_

### 10. Progress Tracking & Benchmarks

- [ ] 10.1 Implement detailed progress tracking
  - Track accuracy by concept
  - Track accuracy by skill
  - Track time spent per lesson
  - Track fluency metrics
  - Store in progress store (Zustand)
  - _Requirements: 11.1, 11.2_

- [ ] 10.2 Create progress dashboard
  - Build parent/teacher view
  - Display mastery levels by topic
  - Show fluency progress charts
  - Display benchmark comparisons
  - _Requirements: 11.3_

- [ ] 10.3 Add benchmark comparison charts
  - Create chart components
  - Show student vs. grade-level benchmark
  - Display progress over time
  - Highlight achievements
  - _Requirements: 11.2, 11.3_

- [ ] 10.4 Implement mastery level tracking
  - Define mastery levels (not-started, learning, practicing, mastered)
  - Calculate mastery based on accuracy and retention
  - Update mastery levels automatically
  - Display mastery indicators
  - _Requirements: 11.3_

- [ ] 10.5 Create parent/teacher reports
  - Generate PDF reports (future)
  - Show comprehensive progress summary
  - Include recommendations
  - Display strengths and areas for improvement
  - _Requirements: 11.3, 11.5_

- [ ] 10.6 Add gap identification and recommendations
  - Analyze student performance data
  - Identify concepts below mastery
  - Recommend specific practice activities
  - Prioritize by importance
  - _Requirements: 11.5_

### 11. Testing & Quality Assurance

- [ ] 11.1 Write unit tests for visual model components
  - Test TenFrameComponent with various counts
  - Test NumberBondComponent with different values
  - Test BarModelComponent with various configurations
  - Achieve 80%+ code coverage
  - _Requirements: All visual model requirements_

- [ ] 11.2 Write unit tests for validators
  - Test CPAProgressionValidator with valid/invalid lessons
  - Test ExerciseTypeBalancer with balanced/unbalanced lessons
  - Test edge cases and error conditions
  - _Requirements: 1.1, 2.1, 3.1_

- [ ] 11.3 Write integration tests for lesson flow
  - Test complete lesson with CPA progression
  - Test exercise transitions
  - Test visual model display
  - Test bilingual vocabulary
  - _Requirements: All Phase 1 requirements_

- [ ] 11.4 Write integration tests for fluency practice
  - Test complete fluency session
  - Test timer functionality
  - Test benchmark calculations
  - Test badge awards
  - _Requirements: All Phase 2 fluency requirements_

- [ ] 11.5 Perform content validation on all lessons
  - Run validation scripts on all grades
  - Verify 100% CPA compliance
  - Verify 100% exercise balance
  - Document any remaining issues
  - _Requirements: 1.1, 2.1, 3.1, 7.1-7.5_

### 12. Documentation & Deployment

- [ ] 12.1 Create content creator guide
  - Document how to create CPA-compliant lessons
  - Provide visual model examples
  - Include exercise type guidelines
  - Add vocabulary integration instructions
  - _Requirements: All requirements_

- [ ] 12.2 Create teacher/parent user guide
  - Explain curriculum alignment
  - Document fluency practice usage
  - Explain progress tracking
  - Provide tips for supporting students
  - _Requirements: 4.1, 11.3_

- [ ] 12.3 Update README with new features
  - Document curriculum framework
  - List new components
  - Explain fluency practice
  - Update screenshots
  - _Requirements: All requirements_

- [ ] 12.4 Deploy Phase 1 to production
  - Backup existing data
  - Deploy updated lesson files
  - Monitor for errors
  - Collect user feedback
  - _Requirements: Phase 1 requirements_

- [ ] 12.5 Deploy Phase 2 to production
  - Deploy fluency practice mode
  - Deploy vocabulary enhancements
  - Deploy word problem improvements
  - Monitor usage metrics
  - _Requirements: Phase 2 requirements_

- [ ] 12.6 Deploy Phase 3 to production
  - Deploy spiral review
  - Deploy progress tracking
  - Monitor system performance
  - Collect feedback
  - _Requirements: Phase 3 requirements_

### 13. Final Checkpoint - Complete System Validation
  - Ensure all tests pass
  - Verify all requirements met
  - Confirm success metrics achieved
  - Collect and analyze user feedback
  - Plan future enhancements

---

## Task Execution Notes

### Priority Order
1. **Phase 1 (Weeks 1-6)**: Foundation - Must complete before Phase 2
2. **Phase 2 (Weeks 7-12)**: Enhancement - Can start after Phase 1 checkpoint
3. **Phase 3 (Weeks 13-16)**: Advanced - Can start after Phase 2 checkpoint

### Dependencies
- Tasks within each phase can be worked on in parallel where possible
- Visual model components (2.1-2.5) should be completed before lesson fixes (3.4-3.8)
- Validation tools (3.1-3.3) should be completed before lesson fixes
- Fluency practice (5.1-5.7) is independent and can be developed in parallel

### Testing Strategy
- Write tests alongside implementation
- Run tests before each checkpoint
- Maintain 80%+ code coverage
- Test on multiple devices (mobile, tablet, desktop)

### Success Criteria
- ✅ 100% of lessons follow CPA progression
- ✅ 100% of lessons have balanced exercise types
- ✅ All visual models render correctly
- ✅ Fluency practice mode functional
- ✅ Bilingual vocabulary integrated
- ✅ Progress tracking operational
- ✅ All tests passing
- ✅ User feedback positive

---

**Document Version**: 1.0
**Date**: December 11, 2024
**Status**: Ready for Implementation
**Estimated Duration**: 16 weeks (4 months)
