import React, { useState, useEffect } from 'react';
import { SortingExercise as SExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { Check, X, ArrowUp, ArrowDown } from 'lucide-react';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: SExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: string[]) => void;
}

const SortingExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [items, setItems] = useState([...exercise.items]);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setItems([...exercise.items]);
    setShowResult(false);
    setIsCorrect(false);
  }, [exercise.id]);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (showResult) return;
    
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
  };

  const handleSubmit = () => {
    const userOrder = items.map(item => item.id);
    const correct = JSON.stringify(userOrder) === JSON.stringify(exercise.correctOrder);
    
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    const userOrder = items.map((item: any) => item.id);
    onAnswer(isCorrect, userOrder);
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

  const getContent = (content: any) => {
    if (typeof content === 'string') return content;
    return content[language];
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
        <div className="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
          <BilingualText 
            en={exercise.sortCriteria.en}
            vi={exercise.sortCriteria.vi}
            mode="english-primary"
            className="text-xs"
          />
        </div>
        
        {/* Visual Models (if present) */}
        {questionModels.length > 0 && (
          <div className="py-2 space-y-2">
            {questionModels.map((model, idx) => (
              <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
            ))}
          </div>
        )}
      </div>

      {/* Sorting Area */}
      <div className="max-w-md mx-auto space-y-1">
        {items.map((item, index) => {
          const correctIndex = exercise.correctOrder.indexOf(item.id);
          const currentIndex = index;
          const isInCorrectPosition = showResult && correctIndex === currentIndex;
          const isInWrongPosition = showResult && correctIndex !== currentIndex;

          return (
            <div
              key={item.id}
              className={`
                flex items-center gap-1.5 p-1.5 rounded-lg border-2 transition-all
                ${!showResult ? 'border-slate-300 bg-white' : ''}
                ${isInCorrectPosition ? 'border-green-500 bg-green-50' : ''}
                ${isInWrongPosition ? 'border-red-500 bg-red-50' : ''}
              `}
            >
              {/* Position Number */}
              <div className={`
                w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs
                ${!showResult ? 'bg-slate-100 text-slate-600' : ''}
                ${isInCorrectPosition ? 'bg-green-500 text-white' : ''}
                ${isInWrongPosition ? 'bg-red-500 text-white' : ''}
              `}>
                {index + 1}
              </div>

              {/* Item Content */}
              <div className="flex-1 font-bold text-sm">
                {typeof item.content === 'string' ? (
                  item.content
                ) : (
                  <BilingualText 
                    en={item.content.en}
                    vi={item.content.vi}
                    mode="english-primary"
                    className="text-xs"
                  />
                )}
              </div>

              {/* Move Buttons */}
              {!showResult && (
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => moveItem(index, 'up')}
                    disabled={index === 0}
                    className="p-0.5 rounded hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ArrowUp size={16} className="text-slate-600" />
                  </button>
                  <button
                    onClick={() => moveItem(index, 'down')}
                    disabled={index === items.length - 1}
                    className="p-0.5 rounded hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ArrowDown size={16} className="text-slate-600" />
                  </button>
                </div>
              )}

              {/* Result Icons */}
              {showResult && (
                <div>
                  {isInCorrectPosition && (
                    <div className="bg-green-500 rounded-full p-1">
                      <Check size={16} className="text-white" />
                    </div>
                  )}
                  {isInWrongPosition && (
                    <div className="bg-red-500 rounded-full p-1">
                      <X size={16} className="text-white" />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!showResult && (
        <div className="text-center pt-0.5 sticky bottom-0 bg-white py-2">
          <Button
            variant="fun"
            size="md"
            onClick={handleSubmit}
          >
            {language === 'en' ? 'Check Order' : 'Kiểm tra thứ tự'}
          </Button>
        </div>
      )}

      {/* Result Feedback */}
      {showResult && (
        <div className="space-y-1">
          <Card className={`text-center p-1.5 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="text-lg mb-0.5">
              {isCorrect ? '🎉' : '💪'}
            </div>
            <h3 className="text-sm font-bold">
              {isCorrect 
                ? (language === 'en' ? 'Perfect Order!' : 'Sắp xếp hoàn hảo!') 
                : (language === 'en' ? 'Not quite right!' : 'Chưa đúng lắm!')}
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

export default SortingExercise;
