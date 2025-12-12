/**
 * FOUR SKILLS EXERCISE TYPES
 * Supporting Listening, Speaking, Reading, Writing for English learning
 */

export enum FourSkillsExerciseType {
  // LISTENING EXERCISES 🎧
  LISTEN_AND_CHOOSE = 'LISTEN_AND_CHOOSE',      // Nghe và chọn đáp án
  LISTEN_AND_NUMBER = 'LISTEN_AND_NUMBER',      // Nghe và viết số
  LISTEN_AND_MATCH = 'LISTEN_AND_MATCH',        // Nghe và ghép
  
  // SPEAKING EXERCISES 🗣️
  REPEAT_AFTER_ME = 'REPEAT_AFTER_ME',          // Nhắc lại theo
  READ_ALOUD = 'READ_ALOUD',                    // Đọc to
  PRONUNCIATION_PRACTICE = 'PRONUNCIATION_PRACTICE', // Luyện phát âm
  
  // READING EXERCISES 📖
  READ_AND_ANSWER = 'READ_AND_ANSWER',          // Đọc và trả lời
  READ_STORY = 'READ_STORY',                    // Đọc câu chuyện
  VOCABULARY_READING = 'VOCABULARY_READING',    // Đọc từ vựng
  
  // WRITING EXERCISES ✍️
  WRITE_NUMBER = 'WRITE_NUMBER',                // Viết số
  WRITE_WORD = 'WRITE_WORD',                    // Viết từ
  WRITE_SENTENCE = 'WRITE_SENTENCE',            // Viết câu
  TRACE_AND_WRITE = 'TRACE_AND_WRITE'           // Tô và viết
}

export interface AudioContent {
  text: string;           // Text to be read
  audioUrl?: string;      // URL to audio file (optional, can use text-to-speech)
  speed?: 'slow' | 'normal' | 'fast';
}

export interface SpeakingPrompt {
  prompt: { en: string; vi: string };
  targetPhrase: string;   // What student should say
  phonetic?: string;      // Phonetic guide
  tips?: { en: string; vi: string };
}

export interface ReadingContent {
  story?: { en: string; vi: string };
  vocabulary?: Array<{
    word: string;
    translation: string;
    phonetic?: string;
    example: { en: string; vi: string };
  }>;
}

export interface WritingPrompt {
  instruction: { en: string; vi: string };
  targetAnswer: string | number;
  hints?: string[];
  showExample?: boolean;
}

/**
 * Enhanced Exercise with 4 Skills Support
 */
export interface FourSkillsExercise {
  id: string;
  type: FourSkillsExerciseType;
  
  // Core content
  question: { en: string; vi: string };
  
  // Listening support
  audio?: AudioContent;
  
  // Speaking support
  speaking?: SpeakingPrompt;
  
  // Reading support
  reading?: ReadingContent;
  
  // Writing support
  writing?: WritingPrompt;
  
  // Standard fields
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  xpReward: number;
  correctAnswer: any;
  explanation: { en: string; vi: string };
}
