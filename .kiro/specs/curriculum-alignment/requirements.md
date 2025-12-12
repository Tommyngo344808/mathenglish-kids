# Requirements Document: Curriculum Alignment with Dimensions Math & Math Minute

## Introduction

This document outlines the requirements for aligning the MathEnglish Kids curriculum with proven educational frameworks: Dimensions Math (Singapore Math approach) and Math Minute (fluency building). The goal is to ensure our content follows research-based best practices while maintaining engagement and bilingual learning objectives.

## Glossary

- **CPA Approach**: Concrete-Pictorial-Abstract learning progression from Singapore Math
- **Math Fluency**: Ability to recall math facts quickly and accurately
- **Spiral Curriculum**: Educational approach where concepts are revisited with increasing complexity
- **Ten Frame**: Visual tool showing 10 spaces to help students understand numbers and operations
- **Number Bond**: Visual model showing part-whole relationships in numbers
- **Bar Model**: Visual representation using bars to solve word problems
- **Timed Practice**: Exercises completed within a specific time limit to build speed
- **Fact Mastery**: Automatic recall of basic math facts without counting

## Requirements

### Requirement 1: CPA Progression Implementation

**User Story:** As a curriculum designer, I want all lessons to follow the Concrete-Pictorial-Abstract progression, so that students build deep conceptual understanding before moving to abstract symbols.

#### Acceptance Criteria

1. WHEN creating a new lesson THEN the system SHALL include at least one concrete exercise using real-world objects or visual representations
2. WHEN progressing through a lesson THEN the system SHALL transition from concrete to pictorial to abstract representations
3. WHEN displaying exercises THEN the system SHALL use emojis, images, or diagrams for concrete/pictorial stages
4. WHERE visual models are needed THEN the system SHALL include ten frames, number bonds, or bar models as appropriate
5. WHEN students complete concrete exercises THEN the system SHALL provide pictorial exercises before abstract ones

### Requirement 2: Exercise Type Distribution

**User Story:** As a teacher, I want each 8-exercise lesson to have a balanced mix of exercise types, so that students practice concepts in varied ways.

#### Acceptance Criteria

1. WHEN creating an 8-exercise lesson THEN the system SHALL include 2 concrete/visual exercises (exercises 1-2)
2. WHEN creating an 8-exercise lesson THEN the system SHALL include 2 pictorial exercises (exercises 3-4)
3. WHEN creating an 8-exercise lesson THEN the system SHALL include 2 abstract exercises (exercises 5-6)
4. WHEN creating an 8-exercise lesson THEN the system SHALL include 1 word problem exercise (exercise 7)
5. WHEN creating an 8-exercise lesson THEN the system SHALL include 1 review/challenge exercise (exercise 8)

### Requirement 3: Difficulty Progression

**User Story:** As a student, I want exercises to start easy and get progressively harder, so that I build confidence before facing challenges.

#### Acceptance Criteria

1. WHEN ordering exercises in a lesson THEN the system SHALL place easy exercises (1-3) before medium (4-6) and hard (7-8)
2. WHEN defining easy exercises THEN the system SHALL use single-step problems with visual support
3. WHEN defining medium exercises THEN the system SHALL use two-step problems with less visual support
4. WHEN defining hard exercises THEN the system SHALL use multi-step problems requiring critical thinking
5. WHEN students answer incorrectly THEN the system SHALL provide hints appropriate to the difficulty level

### Requirement 4: Math Fluency Practice

**User Story:** As a parent, I want my child to practice math facts daily with timed exercises, so that they develop automatic recall and computational fluency.

#### Acceptance Criteria

1. WHEN a student accesses fluency practice THEN the system SHALL provide timed exercises appropriate to their grade level
2. WHEN timing fluency exercises THEN the system SHALL display a countdown timer during the exercise
3. WHEN completing fluency practice THEN the system SHALL track accuracy and speed metrics
4. WHEN students practice regularly THEN the system SHALL show progress toward grade-level benchmarks
5. WHERE fluency benchmarks exist THEN the system SHALL award badges for achieving target speeds

### Requirement 5: Visual Model Integration

**User Story:** As a curriculum designer, I want to include Singapore Math visual models in lessons, so that students can visualize mathematical relationships.

#### Acceptance Criteria

1. WHEN teaching place value THEN the system SHALL use place value charts or blocks
2. WHEN teaching addition/subtraction THEN the system SHALL use number bonds and ten frames
3. WHEN teaching multiplication THEN the system SHALL use array models or area models
4. WHEN teaching fractions THEN the system SHALL use fraction bars or circle models
5. WHEN teaching word problems THEN the system SHALL use bar models to represent relationships

### Requirement 6: Spiral Review System

**User Story:** As a teacher, I want previously learned concepts to be reviewed in later lessons, so that students maintain mastery over time.

#### Acceptance Criteria

1. WHEN creating lessons THEN the system SHALL include review exercises from previous modules
2. WHEN students complete a module THEN the system SHALL include cumulative review in the final lesson
3. WHEN designing exercise 8 THEN the system SHALL incorporate mixed review of multiple concepts
4. WHEN students struggle with review items THEN the system SHALL recommend revisiting earlier lessons
5. WHEN tracking progress THEN the system SHALL monitor retention of previously mastered concepts

### Requirement 7: Grade-Level Content Alignment

**User Story:** As a curriculum coordinator, I want lesson content to align with Dimensions Math scope and sequence, so that our curriculum meets international standards.

#### Acceptance Criteria

1. WHEN defining Grade 1 content THEN the system SHALL cover numbers to 100, addition/subtraction within 20, shapes, and basic measurement
2. WHEN defining Grade 2 content THEN the system SHALL cover numbers to 1000, addition/subtraction with regrouping, multiplication basics, and data
3. WHEN defining Grade 3 content THEN the system SHALL cover numbers to 10000, all multiplication facts, fractions, and geometry
4. WHEN defining Grade 4 content THEN the system SHALL cover multi-digit operations, decimals, angles, and data analysis
5. WHEN defining Grade 5 content THEN the system SHALL cover operations with fractions/decimals, ratios, volume, and probability

### Requirement 8: Timed Practice Mode

**User Story:** As a student, I want to practice math facts in timed mode, so that I can improve my speed and compete with myself.

#### Acceptance Criteria

1. WHEN accessing timed mode THEN the system SHALL offer fact practice sessions by operation type
2. WHEN starting a timed session THEN the system SHALL display the time limit clearly
3. WHEN time expires THEN the system SHALL automatically submit answers and show results
4. WHEN completing timed practice THEN the system SHALL display accuracy percentage and time taken
5. WHEN viewing results THEN the system SHALL compare performance to previous attempts and grade-level benchmarks

### Requirement 9: Word Problem Variety

**User Story:** As a teacher, I want diverse word problem types in each module, so that students learn to apply math in different contexts.

#### Acceptance Criteria

1. WHEN creating word problems THEN the system SHALL include at least 4 different problem types per module
2. WHEN writing word problems THEN the system SHALL use age-appropriate vocabulary and contexts
3. WHEN displaying word problems THEN the system SHALL include relevant images or diagrams
4. WHEN students answer word problems THEN the system SHALL provide step-by-step solution explanations
5. WHERE bar models apply THEN the system SHALL show bar model representations in hints or solutions

### Requirement 10: Bilingual Math Vocabulary

**User Story:** As a bilingual student, I want to learn math vocabulary in both English and Vietnamese, so that I can understand math concepts in both languages.

#### Acceptance Criteria

1. WHEN introducing new concepts THEN the system SHALL present key vocabulary in both English and Vietnamese
2. WHEN displaying exercises THEN the system SHALL use the selected language consistently
3. WHEN providing feedback THEN the system SHALL use math terminology appropriate to the language
4. WHEN completing lessons THEN the system SHALL include vocabulary review in both languages
5. WHERE technical terms exist THEN the system SHALL provide translations and pronunciation guides

### Requirement 11: Progress Tracking and Benchmarks

**User Story:** As a parent, I want to see my child's progress toward grade-level benchmarks, so that I know if they're on track.

#### Acceptance Criteria

1. WHEN students complete exercises THEN the system SHALL track accuracy by concept and skill
2. WHEN practicing fluency THEN the system SHALL compare speed to grade-level benchmarks
3. WHEN viewing progress THEN the system SHALL display mastery levels for each topic
4. WHEN students achieve benchmarks THEN the system SHALL award appropriate badges or achievements
5. WHERE gaps exist THEN the system SHALL recommend specific practice activities

### Requirement 12: Adaptive Difficulty (Future)

**User Story:** As a student, I want the system to adjust difficulty based on my performance, so that I'm always appropriately challenged.

#### Acceptance Criteria

1. WHEN students consistently answer correctly THEN the system SHALL offer more challenging problems
2. WHEN students struggle repeatedly THEN the system SHALL provide easier problems and additional support
3. WHEN adapting difficulty THEN the system SHALL maintain the CPA progression
4. WHEN adjusting content THEN the system SHALL explain why difficulty changed
5. WHERE mastery is demonstrated THEN the system SHALL allow students to skip ahead

## Priority Levels

**High Priority** (Implement First):
- Requirement 1: CPA Progression
- Requirement 2: Exercise Type Distribution
- Requirement 3: Difficulty Progression
- Requirement 7: Grade-Level Content Alignment

**Medium Priority** (Implement Second):
- Requirement 4: Math Fluency Practice
- Requirement 5: Visual Model Integration
- Requirement 9: Word Problem Variety
- Requirement 10: Bilingual Vocabulary

**Low Priority** (Future Enhancement):
- Requirement 6: Spiral Review System
- Requirement 8: Timed Practice Mode
- Requirement 11: Progress Tracking
- Requirement 12: Adaptive Difficulty

## Success Metrics

1. **Content Quality**: 100% of lessons follow CPA progression
2. **Exercise Balance**: All lessons have proper exercise type distribution
3. **Difficulty Curve**: Students complete 70%+ of exercises correctly
4. **Fluency Growth**: Students improve speed by 20% over 8 weeks
5. **Engagement**: Students complete 80%+ of started lessons
6. **Retention**: Students maintain 75%+ accuracy on review exercises

## Constraints

1. Must maintain current 5 modules × 8 lessons structure
2. Must support both English and Vietnamese languages
3. Must work on mobile and desktop devices
4. Must not require additional teacher training
5. Must integrate with existing gamification system

## Dependencies

1. Visual asset library (ten frames, number bonds, bar models)
2. Timed exercise infrastructure
3. Progress tracking database
4. Content review and approval process
5. Translation and localization resources

---

**Document Version**: 1.0
**Date**: December 11, 2024
**Status**: Ready for Design Phase
