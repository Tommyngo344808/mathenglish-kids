import { LessonContent } from '../types/exercise';

// Import all CPA-aligned lessons from Grade 1-5
import { grade1Module1CPALessons } from './lessons/grade1-module1-cpa';
import { grade1Module2CPALessons } from './lessons/grade1-module2-cpa';
import { grade1Module3CPALessons } from './lessons/grade1-module3-cpa';
import { grade1Module4CPALessons } from './lessons/grade1-module4-cpa';
import { grade1Module5CPALessons } from './lessons/grade1-module5-cpa';

import { grade2Module1CPALessons } from './lessons/grade2-module1-cpa';
import { grade2Module2CPALessons } from './lessons/grade2-module2-cpa';
import { grade2Module3CPALessons } from './lessons/grade2-module3-cpa';
import { grade2Module4CPALessons } from './lessons/grade2-module4-cpa';
import { grade2Module5CPALessons } from './lessons/grade2-module5-cpa';

import { grade3Module1CPALessons } from './lessons/grade3-module1-cpa';
import { grade3Module2CPALessons } from './lessons/grade3-module2-cpa';
import { grade3Module3CPALessons } from './lessons/grade3-module3-cpa';
import { grade3Module4CPALessons } from './lessons/grade3-module4-cpa';
import { grade3Module5CPALessons } from './lessons/grade3-module5-cpa';

import { grade4Module1CPALessons } from './lessons/grade4-module1-cpa';
import { grade4Module2CPALessons } from './lessons/grade4-module2-cpa';
import { grade4Module3CPALessons } from './lessons/grade4-module3-cpa';
import { grade4Module4CPALessons } from './lessons/grade4-module4-cpa';
import { grade4Module5CPALessons } from './lessons/grade4-module5-cpa';

import { grade5Module1CPALessons } from './lessons/grade5-module1-cpa';
import { grade5Module2CPALessons } from './lessons/grade5-module2-cpa';
import { grade5Module3CPALessons } from './lessons/grade5-module3-cpa';
import { grade5Module4CPALessons } from './lessons/grade5-module4-cpa';
import { grade5Module5CPALessons } from './lessons/grade5-module5-cpa';

// Combine all lessons into a single array
const allLessons = [
  ...grade1Module1CPALessons,
  ...grade1Module2CPALessons,
  ...grade1Module3CPALessons,
  ...grade1Module4CPALessons,
  ...grade1Module5CPALessons,
  ...grade2Module1CPALessons,
  ...grade2Module2CPALessons,
  ...grade2Module3CPALessons,
  ...grade2Module4CPALessons,
  ...grade2Module5CPALessons,
  ...grade3Module1CPALessons,
  ...grade3Module2CPALessons,
  ...grade3Module3CPALessons,
  ...grade3Module4CPALessons,
  ...grade3Module5CPALessons,
  ...grade4Module1CPALessons,
  ...grade4Module2CPALessons,
  ...grade4Module3CPALessons,
  ...grade4Module4CPALessons,
  ...grade4Module5CPALessons,
  ...grade5Module1CPALessons,
  ...grade5Module2CPALessons,
  ...grade5Module3CPALessons,
  ...grade5Module4CPALessons,
  ...grade5Module5CPALessons,
];

// Convert array to Record<string, LessonContent> using lessonId as key
// Also create aliases without -cpa suffix for backward compatibility
export const LESSON_CONTENTS: Record<string, LessonContent> = allLessons.reduce(
  (acc, lesson) => {
    // Add with original ID (e.g., g1-m1-l1-cpa)
    acc[lesson.lessonId] = lesson;
    
    // Also add without -cpa suffix for backward compatibility (e.g., g1-m1-l1)
    const aliasId = lesson.lessonId.replace('-cpa', '');
    acc[aliasId] = lesson;
    
    return acc;
  },
  {} as Record<string, LessonContent>
);
