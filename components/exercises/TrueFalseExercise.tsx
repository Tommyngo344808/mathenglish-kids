import React, { useState, useEffect } from 'react';
import { TrueFalseExercise as TFExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { Check, X } from 'lucide-react';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: TFExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: boolean) => void;
}

const TrueFalseExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
  }, [exercise.id]);

  const handleAnswer = (answer: boolean) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    const correct = answer === exercise.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    if (selectedAnswer === null) return;
    onAnswer(isCorrect, selectedAnswer);
  };

  // Scroll Continue button into view when it appears
  useEffect(() => {
    if (showResult) {
      setTimeout(() => {
        const continueButton = document.querySelector('[data-continue-button]');
        if (continueButton) {
          continueButton.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }
  }, [showResult]);

  // Get visual models for question area
  const enhancedExercise = exercise as EnhancedExerciseBase;
  const questionModels = enhancedExercise.metadata?.visualModels?.filter(
    model => model.position === VisualModelPosition.QUESTION
  ) || [];

  return (
    <div className="space-y-1">
      {/* Question */}
      <div className="text-center space-y-0.5">
        {/* Audio Player */}
        <div className="flex justify-center mb-1">
          <AudioPlayer 
            text={exercise.question.en}
            language={language}
            showButton={true}
            exerciseId={exercise.id}
          />
        </div>
        
        <BilingualText 
          en={exercise.question.en}
          vi={exercise.question.vi}
          mode="english-primary"
          className="max-w-2xl mx-auto text-sm"
        />
        
        {/* Visual Models (if present) */}
        {questionModels.length > 0 && (
          <div className="py-2 space-y-2">
            {questionModels.map((model, idx) => (
              <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
            ))}
          </div>
        )}
      </div>

      {/* Statement Card */}
      <Card className="max-w-2xl mx-auto p-2 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-slate-200">
        <div className="text-center">
          <BilingualText 
            en={exercise.statement.en}
            vi={exercise.statement.vi}
            mode="english-primary"
          />
        </div>
      </Card>

      {/* True/False Buttons */}
      {!showResult && (
        <div className="flex gap-2 max-w-lg mx-auto">
          <button
            onClick={() => handleAnswer(true)}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl py-3 px-3 text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <div className="flex flex-col items-center gap-0.5">
              <Check size={24} />
              <span>{language === 'en' ? 'TRUE' : 'ĐÚNG'}</span>
            </div>
          </button>
          
          <button
            onClick={() => handleAnswer(false)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-xl py-3 px-3 text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <div className="flex flex-col items-center gap-0.5">
              <X size={24} />
              <span>{language === 'en' ? 'FALSE' : 'SAI'}</span>
            </div>
          </button>
        </div>
      )}

      {/* Result Feedback */}
      {showResult && (
        <div className="space-y-1">
          <Card className={`text-center p-1.5 max-w-lg mx-auto ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="text-lg mb-0.5">
              {isCorrect ? '🎉' : '💪'}
            </div>
            <h3 className="text-sm font-bold">
              {isCorrect 
                ? (language === 'en' ? 'Correct!' : 'Đúng rồi!') 
                : (language === 'en' ? 'Not quite!' : 'Chưa đúng!')}
            </h3>
            
            {/* Show explanation if available */}
            {exercise.explanation && (
              <div className="mt-1">
                <BilingualText 
                  en={exercise.explanation.en}
                  vi={exercise.explanation.vi}
                  mode="english-primary"
                  className="text-xs"
                />
              </div>
            )}
          </Card>
          
          {/* Solution Visual Models */}
          {enhancedExercise.metadata?.visualModels?.filter(
            model => model.position === VisualModelPosition.SOLUTION
          ).map((model, idx) => (
            <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
          ))}
          
          {/* Continue Button */}
          <div className="text-center sticky bottom-0 bg-white py-2" data-continue-button>
            <Button
              variant="fun"
              size="md"
              onClick={handleContinue}
              className="shadow-xl transform hover:scale-105 transition-transform"
            >
              {language === 'en' ? 'Continue ➡️' : 'Tiếp tục ➡️'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrueFalseExercise;
