import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LessonContent, Exercise, ExerciseType, ExerciseResult } from '../types/exercise';
import { useProgressStore } from '../stores/useProgressStore';
import { useUIStore } from '../stores/useUIStore';
import MultipleChoiceExercise from './exercises/MultipleChoiceExercise';
import NumberInputExercise from './exercises/NumberInputExercise';
import TrueFalseExercise from './exercises/TrueFalseExercise';
import DragDropExercise from './exercises/DragDropExercise';
import MatchingExercise from './exercises/MatchingExercise';
import SortingExercise from './exercises/SortingExercise';
import Button from './Button';
import Card from './Card';
import { ArrowLeft, Star, Volume2, Lightbulb, Trophy, Clock } from 'lucide-react';

interface Props {
  lessonContent: LessonContent;
  onComplete: (results: ExerciseResult[]) => void;
  onExit: () => void;
}

const LessonPlayerEngine: React.FC<Props> = ({ lessonContent, onComplete, onExit }) => {
  const navigate = useNavigate();
  const { addXP, addCoins, completeExercise, updateStreak } = useProgressStore();
  const language = useUIStore((state) => state.language);
  
  const [currentStage, setCurrentStage] = useState<'intro' | 'exercise' | 'summary'>('intro');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseResults, setExerciseResults] = useState<ExerciseResult[]>([]);
  const [startTime, setStartTime] = useState(Date.now());
  const [totalXP, setTotalXP] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const currentExercise = lessonContent.exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / lessonContent.exercises.length) * 100;

  useEffect(() => {
    updateStreak();
  }, []);

  const handleStartLesson = () => {
    setCurrentStage('exercise');
    setStartTime(Date.now());
  };

  const handleExerciseAnswer = (isCorrect: boolean, userAnswer: any) => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const xpEarned = isCorrect ? currentExercise.xpReward : Math.floor(currentExercise.xpReward * 0.3);
    
    const result: ExerciseResult = {
      exerciseId: currentExercise.id,
      isCorrect,
      userAnswer,
      correctAnswer: getCorrectAnswer(currentExercise),
      timeSpent,
      hintsUsed,
      xpEarned,
      attempts: 1,
    };

    setExerciseResults([...exerciseResults, result]);
    setTotalXP(totalXP + xpEarned);
    addXP(xpEarned);
    completeExercise(result);

    // Move to next exercise or summary
    setTimeout(() => {
      if (currentExerciseIndex < lessonContent.exercises.length - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setStartTime(Date.now());
        setHintsUsed(0);
        setShowHint(false);
      } else {
        setCurrentStage('summary');
      }
    }, 2500);
  };

  const getCorrectAnswer = (exercise: Exercise): any => {
    switch (exercise.type) {
      case ExerciseType.MULTIPLE_CHOICE:
        return exercise.correctAnswerId;
      case ExerciseType.NUMBER_INPUT:
        return exercise.correctAnswer;
      case ExerciseType.TRUE_FALSE:
        return exercise.correctAnswer;
      default:
        return null;
    }
  };

  const handleUseHint = () => {
    if (!currentExercise.hints || currentExercise.hints.length === 0) return;
    
    const hint = currentExercise.hints[0];
    // Deduct XP for using hint (optional)
    setHintsUsed(hintsUsed + 1);
    setShowHint(true);
  };

  const handleCompletLesson = () => {
    const accuracy = (exerciseResults.filter(r => r.isCorrect).length / exerciseResults.length) * 100;
    const bonusXP = accuracy === 100 ? Math.floor(totalXP * 0.5) : 0;
    
    if (bonusXP > 0) {
      addXP(bonusXP);
      addCoins(50); // Perfect bonus
    }
    
    onComplete(exerciseResults);
  };

  const renderExercise = () => {
    if (!currentExercise) return null;

    const commonProps = {
      language,
      onAnswer: handleExerciseAnswer,
    };

    switch (currentExercise.type) {
      case ExerciseType.MULTIPLE_CHOICE:
        return <MultipleChoiceExercise exercise={currentExercise} {...commonProps} />;
      case ExerciseType.NUMBER_INPUT:
        return <NumberInputExercise exercise={currentExercise} {...commonProps} />;
      case ExerciseType.TRUE_FALSE:
        return <TrueFalseExercise exercise={currentExercise} {...commonProps} />;
      case ExerciseType.DRAG_DROP:
        return <DragDropExercise exercise={currentExercise} {...commonProps} />;
      case ExerciseType.MATCHING:
        return <MatchingExercise exercise={currentExercise} {...commonProps} />;
      case ExerciseType.SORTING:
        return <SortingExercise exercise={currentExercise} {...commonProps} />;
      default:
        return (
          <div className="text-center text-slate-500">
            Exercise type not yet implemented
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 relative overflow-hidden">
      {/* Animated Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating shapes */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-30 animate-[float_6s_ease-in-out_infinite]"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-pink-300 rounded-full opacity-30 animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300 rounded-full opacity-30 animate-[float_7s_ease-in-out_infinite]"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-300 rounded-full opacity-20 animate-[float_9s_ease-in-out_infinite]"></div>
        
        {/* Stars */}
        <div className="absolute top-20 right-10 text-4xl animate-[spin_20s_linear_infinite] opacity-40">⭐</div>
        <div className="absolute bottom-40 left-20 text-3xl animate-[spin_15s_linear_infinite] opacity-40">✨</div>
        <div className="absolute top-1/2 left-10 text-5xl animate-[bounce_3s_ease-in-out_infinite] opacity-30">🌟</div>
      </div>
      
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-2 py-1.5 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onExit}
          icon={<ArrowLeft size={20} />}
        >
          {language === 'en' ? 'Exit' : 'Thoát'}
        </Button>

        {currentStage === 'exercise' && (
          <div className="flex items-center gap-4">
            {/* Progress Bar */}
            <div className="hidden md:flex items-center gap-2 w-48">
              <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="text-xs font-bold text-slate-600">{Math.round(progress)}%</span>
            </div>
            
            {/* XP Counter */}
            <div className="flex items-center gap-2 bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full border border-yellow-200">
              <Star size={16} fill="currentColor" />
              <span className="font-bold text-sm">{totalXP}</span>
            </div>

            {/* Hint Button */}
            {currentExercise?.hints && currentExercise.hints.length > 0 && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleUseHint}
                icon={<Lightbulb size={16} />}
                disabled={showHint}
              >
                {language === 'en' ? 'Hint' : 'Gợi ý'}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-2 py-2">
        {/* Introduction Stage */}
        {currentStage === 'intro' && lessonContent.introduction && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="relative group">
              {/* 3D Shadow Layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl transform translate-y-6 group-hover:translate-y-8 transition-all duration-300 opacity-50"></div>
              
              {/* Main Card */}
              <Card className="relative p-8 md:p-12 text-center space-y-6 bg-gradient-to-br from-white to-purple-50 border-4 border-white shadow-2xl transform group-hover:-translate-y-2 transition-all duration-300">
                <div className="text-6xl mb-4 animate-bounce">📚</div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {lessonContent.introduction.title[language]}
                </h1>
                <p className="text-xl text-slate-700 leading-relaxed font-medium">
                  {lessonContent.introduction.content[language]}
                </p>
                
                <div className="pt-6">
                  <Button
                    variant="fun"
                    size="xl"
                    onClick={handleStartLesson}
                    className="shadow-2xl transform hover:scale-110 transition-transform"
                  >
                    {language === 'en' ? "Let's Start! 🚀" : 'Bắt đầu thôi! 🚀'}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Lesson Info - 3D Cards */}
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {/* Exercises Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-400 rounded-2xl transform translate-y-3 group-hover:translate-y-4 transition-all opacity-40"></div>
                <Card className="relative p-6 bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-white shadow-xl transform group-hover:-translate-y-1 transition-all">
                  <div className="text-4xl mb-2 animate-bounce">📝</div>
                  <div className="text-3xl font-bold text-blue-700">{lessonContent.exercises.length}</div>
                  <div className="text-sm font-bold text-blue-600">
                    {language === 'en' ? 'Exercises' : 'Bài tập'}
                  </div>
                </Card>
              </div>
              
              {/* XP Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-yellow-400 rounded-2xl transform translate-y-3 group-hover:translate-y-4 transition-all opacity-40"></div>
                <Card className="relative p-6 bg-gradient-to-br from-yellow-100 to-yellow-200 border-4 border-white shadow-xl transform group-hover:-translate-y-1 transition-all">
                  <div className="text-4xl mb-2 animate-spin-slow">⭐</div>
                  <div className="text-3xl font-bold text-yellow-700">
                    {lessonContent.exercises.reduce((sum, ex) => sum + ex.xpReward, 0)}
                  </div>
                  <div className="text-sm font-bold text-yellow-600">
                    {language === 'en' ? 'Total XP' : 'Tổng XP'}
                  </div>
                </Card>
              </div>
              
              {/* Time Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-green-400 rounded-2xl transform translate-y-3 group-hover:translate-y-4 transition-all opacity-40"></div>
                <Card className="relative p-6 bg-gradient-to-br from-green-100 to-green-200 border-4 border-white shadow-xl transform group-hover:-translate-y-1 transition-all">
                  <div className="text-4xl mb-2">⏱️</div>
                <div className="text-2xl font-bold text-blue-600">~10</div>
                <div className="text-sm text-slate-600">
                  {language === 'en' ? 'Minutes' : 'Phút'}
                </div>
              </Card>
            </div>
            </div>
          </div>
        )}

        {/* Exercise Stage */}
        {currentStage === 'exercise' && (
          <div className="max-w-4xl mx-auto">
            {/* Exercise Counter */}
            <div className="text-center mb-1">
              <span className="inline-block bg-white px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-600 shadow-sm">
                {language === 'en' ? 'Question' : 'Câu hỏi'} {currentExerciseIndex + 1} / {lessonContent.exercises.length}
              </span>
            </div>

            {/* Exercise Container */}
            <div className="pb-2 space-y-1">
              {/* Hint Display */}
              {showHint && currentExercise.hints && (
                <Card className="bg-yellow-50 border-yellow-200 p-2">
                  <div className="flex items-start gap-2">
                    <Lightbulb size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-yellow-800 mb-0.5 text-sm">
                        {language === 'en' ? 'Hint' : 'Gợi ý'}
                      </h4>
                      <p className="text-yellow-700 text-xs">
                        {currentExercise.hints[0].text[language]}
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Exercise Content - 3D Card */}
              <div className="relative group">
                {/* 3D Shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-2xl transform translate-y-4 opacity-40"></div>
                
                {/* Main Exercise Card */}
                <Card className="relative p-3 md:p-4 bg-gradient-to-br from-white via-purple-50 to-pink-50 border-4 border-white shadow-2xl">
                  {/* Decorative corners */}
                  <div className="absolute top-2 left-2 w-6 h-6 border-t-4 border-l-4 border-yellow-400 rounded-tl-2xl"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 border-t-4 border-r-4 border-pink-400 rounded-tr-2xl"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-b-4 border-r-4 border-green-400 rounded-br-2xl"></div>
                  
                  {renderExercise()}
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Summary Stage */}
        {currentStage === 'summary' && lessonContent.summary && (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Results Card */}
            <Card className="p-8 md:p-12 text-center space-y-6 bg-gradient-to-br from-green-50 to-blue-50">
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
                {lessonContent.summary.title[language]}
              </h1>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-3xl font-bold text-primary">{totalXP}</div>
                  <div className="text-xs text-slate-600">XP {language === 'en' ? 'Earned' : 'Nhận'}</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-3xl font-bold text-green-600">
                    {exerciseResults.filter(r => r.isCorrect).length}/{exerciseResults.length}
                  </div>
                  <div className="text-xs text-slate-600">{language === 'en' ? 'Correct' : 'Đúng'}</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-3xl font-bold text-blue-600">
                    {Math.round((exerciseResults.filter(r => r.isCorrect).length / exerciseResults.length) * 100)}%
                  </div>
                  <div className="text-xs text-slate-600">{language === 'en' ? 'Accuracy' : 'Độ chính xác'}</div>
                </div>
              </div>
            </Card>

            {/* Key Points */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                {language === 'en' ? 'What You Learned' : 'Những gì bạn đã học'}
              </h3>
              <ul className="space-y-3">
                {lessonContent.summary.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span className="text-slate-700">{point[language]}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Vocabulary Review */}
            {lessonContent.summary.vocabularyReview && (
              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">
                  {language === 'en' ? 'Vocabulary Review' : 'Ôn tập từ vựng'}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {lessonContent.summary.vocabularyReview.map((vocab, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg p-4">
                      <div className="font-bold text-primary text-lg">{vocab.word}</div>
                      <div className="text-slate-600 text-sm mb-2">{vocab.translation}</div>
                      <div className="text-xs text-slate-500 italic">
                        "{vocab.example[language]}"
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Button
                variant="fun"
                size="lg"
                onClick={handleCompletLesson}
                icon={<Trophy />}
              >
                {language === 'en' ? 'Continue' : 'Tiếp tục'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonPlayerEngine;
