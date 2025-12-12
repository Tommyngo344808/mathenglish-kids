import React, { useState, useEffect } from 'react';
import { NumberInputExercise as NIExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { EmojiGroup } from '../Emoji3D';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: NIExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: number) => void;
}

const NumberInputExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [inputValue, setInputValue] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setInputValue('');
    setShowResult(false);
    setIsCorrect(false);
  }, [exercise.id]);

  const handleSubmit = () => {
    if (!inputValue) return;
    
    const userAnswer = parseFloat(inputValue);
    const tolerance = exercise.tolerance || 0;
    const correct = Math.abs(userAnswer - exercise.correctAnswer) <= tolerance;
    
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    if (!inputValue) return;
    const userAnswer = parseFloat(inputValue);
    onAnswer(isCorrect, userAnswer);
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

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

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
        <div className="flex justify-center mb-0.5">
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
          className="max-w-2xl mx-auto text-xs"
        />
        
        {/* Visual Models (if present) */}
        {questionModels.length > 0 && (
          <div className="py-1 space-y-1">
            {questionModels.map((model, idx) => (
              <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
            ))}
          </div>
        )}
        
        {/* Legacy image support */}
        {exercise.image && (
          <div className="py-0.5">
            <EmojiGroup emojis={exercise.image} size={36} gap={6} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="max-w-md mx-auto space-y-1">
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={showResult}
            placeholder={language === 'en' ? 'Answer...' : 'Trả lời...'}
            className="flex-1 px-4 py-2 text-xl font-bold text-center border-2 border-slate-300 rounded-xl focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-slate-100"
            autoFocus
          />
          {exercise.unit && (
            <BilingualText 
              en={exercise.unit.en}
              vi={exercise.unit.vi}
              mode="english-primary"
              className="text-sm"
            />
          )}
        </div>

        {/* Number Pad for younger kids */}
        {!showResult && (
          <div className="grid grid-cols-3 gap-0.5 mt-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map((num) => (
              <button
                key={num}
                onClick={() => {
                  if (num === '⌫') {
                    setInputValue(inputValue.slice(0, -1));
                  } else if (num === '✓') {
                    handleSubmit();
                  } else {
                    setInputValue(inputValue + num);
                  }
                }}
                className="bg-white border-2 border-slate-200 hover:border-primary hover:bg-primary/5 rounded-lg py-1 text-sm font-bold transition-all active:scale-95"
              >
                {num}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Submit Button */}
      {!showResult && inputValue && (
        <div className="text-center pt-0.5 sticky bottom-0 bg-white py-2">
          <Button
            variant="fun"
            size="md"
            onClick={handleSubmit}
          >
            {language === 'en' ? 'Check Answer' : 'Kiểm tra'}
          </Button>
        </div>
      )}

      {/* Result Feedback */}
      {showResult && (
        <div className="space-y-0.5">
          <Card className={`text-center p-1 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="text-base mb-0.5">
              {isCorrect ? '🎉' : '💪'}
            </div>
            <h3 className="text-sm font-bold">
              {isCorrect 
                ? (language === 'en' ? 'Correct!' : 'Đúng rồi!') 
                : (language === 'en' ? `Answer: ${exercise.correctAnswer}` : `Đáp án: ${exercise.correctAnswer}`)}
            </h3>
            
            {/* Show explanation if available */}
            {exercise.explanation && (
              <div className="mt-0.5">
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

export default NumberInputExercise;
