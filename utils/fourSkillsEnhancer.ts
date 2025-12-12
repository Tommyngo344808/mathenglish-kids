/**
 * Four Skills Enhancer Utility
 * Automatically adds Listening, Speaking, Reading, Writing elements to exercises
 */

import { Exercise, ExerciseType, BilingualText } from '../types/exercise';

interface EnhancedExercise extends Exercise {
  questionAudio?: BilingualText;
  speakingPrompt?: BilingualText;
}

/**
 * Add listening component to question
 */
export function addListeningPrompt(question: BilingualText): BilingualText {
  return {
    en: `🎧 LISTEN & READ:\n${question.en}`,
    vi: `🎧 NGHE & ĐỌC:\n${question.vi}`
  };
}

/**
 * Add speaking prompt to explanation
 */
export function addSpeakingPrompt(
  explanation: BilingualText,
  keyPhrase: string,
  pronunciation?: string
): BilingualText {
  const pronGuide = pronunciation ? `\nPronunciation: ${pronunciation}` : '';
  
  return {
    en: `${explanation.en}

🗣️ NOW PRACTICE SPEAKING:
Say out loud 3 times: "${keyPhrase}"${pronGuide}`,
    
    vi: `${explanation.vi}

🗣️ BÂY GIỜ LUYỆN NÓI:
Nói to 3 lần: "${keyPhrase}"${pronGuide}`
  };
}

/**
 * Extract key phrase from correct answer for speaking practice
 */
export function extractKeyPhrase(exercise: any): string {
  switch (exercise.type) {
    case ExerciseType.MULTIPLE_CHOICE:
      const correctOption = exercise.options?.find((opt: any) => opt.id === exercise.correctAnswerId);
      if (correctOption) {
        return typeof correctOption.content === 'string' 
          ? correctOption.content 
          : correctOption.content.en;
      }
      return '';
      
    case ExerciseType.NUMBER_INPUT:
      return `${exercise.correctAnswer}`;
      
    case ExerciseType.TRUE_FALSE:
      return exercise.correctAnswer ? 'TRUE' : 'FALSE';
      
    default:
      return '';
  }
}

/**
 * Get pronunciation guide for numbers
 */
export function getNumberPronunciation(num: number): string {
  const pronunciations: Record<number, string> = {
    0: 'ZERO /ˈzɪroʊ/',
    1: 'ONE /wʌn/',
    2: 'TWO /tuː/',
    3: 'THREE /θriː/',
    4: 'FOUR /fɔːr/',
    5: 'FIVE /faɪv/',
    6: 'SIX /sɪks/',
    7: 'SEVEN /ˈsevən/',
    8: 'EIGHT /eɪt/',
    9: 'NINE /naɪn/',
    10: 'TEN /ten/',
    11: 'ELEVEN /ɪˈlevən/',
    12: 'TWELVE /twelv/',
    13: 'THIRTEEN /ˌθɜːrˈtiːn/',
    14: 'FOURTEEN /ˌfɔːrˈtiːn/',
    15: 'FIFTEEN /ˌfɪfˈtiːn/',
    16: 'SIXTEEN /ˌsɪksˈtiːn/',
    17: 'SEVENTEEN /ˌsevənˈtiːn/',
    18: 'EIGHTEEN /ˌeɪˈtiːn/',
    19: 'NINETEEN /ˌnaɪnˈtiːn/',
    20: 'TWENTY /ˈtwenti/'
  };
  
  return pronunciations[num] || `${num}`;
}

/**
 * Add 4 skills header to question
 */
export function add4SkillsHeader(question: BilingualText): BilingualText {
  return {
    en: `🎯 USE ALL 4 SKILLS!

1. 🎧 LISTEN: Click 🔊 to hear the question
2. 📖 READ: Read the question carefully
3. 🗣️ SAY: Count or say the answer out loud
4. ✍️ ANSWER: Choose or write your answer

${question.en}`,
    
    vi: `🎯 DÙNG CẢ 4 KỸ NĂNG!

1. 🎧 NGHE: Click 🔊 để nghe câu hỏi
2. 📖 ĐỌC: Đọc câu hỏi cẩn thận
3. 🗣️ NÓI: Đếm hoặc nói đáp án to
4. ✍️ TRẢ LỜI: Chọn hoặc viết đáp án

${question.vi}`
  };
}

/**
 * Enhance explanation with 4 skills summary
 */
export function enhance4SkillsExplanation(
  explanation: BilingualText,
  keyPhrase: string,
  pronunciation?: string
): BilingualText {
  const pronGuide = pronunciation ? `\n\nPronunciation: ${pronunciation}` : '';
  
  return {
    en: `${explanation.en}

🎉 Great! You used ALL FOUR SKILLS!

✅ 🎧 LISTENED to the question
✅ 📖 READ the text
✅ 🗣️ SAID the answer
✅ ✍️ WROTE/CHOSE your answer

🗣️ SPEAKING PRACTICE:
Say 3 times: "${keyPhrase}"${pronGuide}

Keep practicing all four skills!`,
    
    vi: `${explanation.vi}

🎉 Tuyệt vời! Bạn đã dùng CẢ BỐN KỸ NĂNG!

✅ 🎧 NGHE câu hỏi
✅ 📖 ĐỌC văn bản
✅ 🗣️ NÓI đáp án
✅ ✍️ VIẾT/CHỌN đáp án

🗣️ LUYỆN NÓI:
Nói 3 lần: "${keyPhrase}"${pronGuide}

Tiếp tục luyện cả bốn kỹ năng!`
  };
}

/**
 * Enhance a single exercise with 4 skills
 */
export function enhanceExerciseWith4Skills(exercise: any, options?: {
  addHeader?: boolean;
  addListening?: boolean;
  addSpeaking?: boolean;
  addPronunciation?: boolean;
}): any {
  const {
    addHeader = true,
    addListening = true,
    addSpeaking = true,
    addPronunciation = true
  } = options || {};

  const enhanced = { ...exercise };

  // Add 4 skills header to question
  if (addHeader && exercise.question) {
    enhanced.question = add4SkillsHeader(exercise.question);
  } else if (addListening && exercise.question) {
    enhanced.question = addListeningPrompt(exercise.question);
  }

  // Add speaking prompt to explanation
  if (addSpeaking && exercise.explanation) {
    const keyPhrase = extractKeyPhrase(exercise);
    let pronunciation = undefined;
    
    if (addPronunciation && exercise.type === ExerciseType.NUMBER_INPUT) {
      pronunciation = getNumberPronunciation(exercise.correctAnswer);
    }
    
    enhanced.explanation = enhance4SkillsExplanation(
      exercise.explanation,
      keyPhrase,
      pronunciation
    );
  }

  return enhanced;
}

/**
 * Enhance all exercises in a lesson with 4 skills
 */
export function enhanceLessonWith4Skills(lesson: any, options?: {
  enhanceFirst?: boolean; // Only enhance first exercise with full header
  addListening?: boolean;
  addSpeaking?: boolean;
  addPronunciation?: boolean;
}): any {
  const {
    enhanceFirst = true,
    addListening = true,
    addSpeaking = true,
    addPronunciation = true
  } = options || {};

  const enhanced = { ...lesson };

  if (enhanced.exercises && Array.isArray(enhanced.exercises)) {
    enhanced.exercises = enhanced.exercises.map((exercise: any, index: number) => {
      // First exercise gets full 4 skills header
      if (index === 0 && enhanceFirst) {
        return enhanceExerciseWith4Skills(exercise, {
          addHeader: true,
          addListening: true,
          addSpeaking,
          addPronunciation
        });
      }
      
      // Other exercises get simpler enhancements
      return enhanceExerciseWith4Skills(exercise, {
        addHeader: false,
        addListening,
        addSpeaking,
        addPronunciation
      });
    });
  }

  return enhanced;
}
