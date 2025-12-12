import React, { useState, useMemo, useEffect } from 'react';
import { MatchingExercise as MExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { Check, X } from 'lucide-react';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: MExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: any) => void;
}

const MatchingExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setSelectedLeft(null);
    setMatches({});
    setShowResult(false);
    setIsCorrect(false);
  }, [exercise.id]);

  // Shuffle both left and right items randomly on component mount
  const shuffledLeftItems = useMemo(() => {
    const items = [...exercise.leftItems];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }, [exercise.id]);

  const shuffledRightItems = useMemo(() => {
    const items = [...exercise.rightItems];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }, [exercise.id]);

  const handleLeftClick = (itemId: string) => {
    if (showResult) return;
    
    // If already matched, remove the match
    if (matches[itemId]) {
      const newMatches = { ...matches };
      delete newMatches[itemId];
      setMatches(newMatches);
      return;
    }
    
    setSelectedLeft(itemId);
  };

  const handleRightClick = (itemId: string) => {
    if (showResult || !selectedLeft) return;
    
    // Check if this right item is already matched
    const alreadyMatched = Object.values(matches).includes(itemId);
    if (alreadyMatched) return;
    
    setMatches({
      ...matches,
      [selectedLeft]: itemId,
    });
    setSelectedLeft(null);
  };

  const handleSubmit = () => {
    // Check if all items are matched
    if (Object.keys(matches).length !== shuffledLeftItems.length) return;

    // Check correctness
    const correct = exercise.correctPairs.every(pair => 
      matches[pair.leftId] === pair.rightId
    );

    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect, matches);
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

  const isRightItemMatched = (rightId: string) => {
    return Object.values(matches).includes(rightId);
  };

  const getMatchedLeftId = (rightId: string) => {
    return Object.keys(matches).find(leftId => matches[leftId] === rightId);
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
        
        {/* Visual Models (if present) */}
        {questionModels.length > 0 && (
          <div className="py-2 space-y-2">
            {questionModels.map((model, idx) => (
              <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
            ))}
          </div>
        )}
        
        {!showResult && (
          <p className="text-xs text-slate-600 mt-0.5">
            {language === 'en' ? 'Click left, then right to match' : 'Nhấn trái, sau đó nhấn phải'}
          </p>
        )}
      </div>

      {/* Matching Area */}
      <div className="grid md:grid-cols-2 gap-2 max-w-3xl mx-auto">
        {/* Left Column */}
        <div className="space-y-1">
          {shuffledLeftItems.map((item) => {
            const isSelected = selectedLeft === item.id;
            const isMatched = !!matches[item.id];
            const matchedRightId = matches[item.id];
            const correctRightId = exercise.correctPairs.find(p => p.leftId === item.id)?.rightId;
            const isCorrectMatch = showResult && matchedRightId === correctRightId;
            const isWrongMatch = showResult && matchedRightId && matchedRightId !== correctRightId;

            return (
              <div
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                className={`
                  relative p-1.5 rounded-lg border-2 cursor-pointer transition-all
                  ${isSelected ? 'border-primary bg-primary/10 scale-105' : ''}
                  ${isMatched && !showResult ? 'border-green-400 bg-green-50 opacity-60' : ''}
                  ${!isSelected && !isMatched ? 'border-slate-300 hover:border-primary/50' : ''}
                  ${isCorrectMatch ? 'border-green-500 bg-green-50' : ''}
                  ${isWrongMatch ? 'border-red-500 bg-red-50' : ''}
                  ${showResult ? 'cursor-default' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-xs flex-1">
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
                  {showResult && (
                    <>
                      {isCorrectMatch && (
                        <div className="bg-green-500 rounded-full p-1">
                          <Check size={16} className="text-white" />
                        </div>
                      )}
                      {isWrongMatch && (
                        <div className="bg-red-500 rounded-full p-1">
                          <X size={16} className="text-white" />
                        </div>
                      )}
                    </>
                  )}
                </div>
                
                {/* Connection Line */}
                {isMatched && (
                  <div className="absolute right-0 top-1/2 w-4 h-0.5 bg-primary"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-1">
          {shuffledRightItems.map((item) => {
            const isMatched = isRightItemMatched(item.id);
            const matchedLeftId = getMatchedLeftId(item.id);
            const correctLeftId = exercise.correctPairs.find(p => p.rightId === item.id)?.leftId;
            const isCorrectMatch = showResult && matchedLeftId === correctLeftId;
            const isWrongMatch = showResult && matchedLeftId && matchedLeftId !== correctLeftId;

            return (
              <div
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                className={`
                  relative p-1.5 rounded-lg border-2 cursor-pointer transition-all
                  ${selectedLeft && !isMatched ? 'hover:border-primary/50 hover:bg-primary/5' : ''}
                  ${isMatched && !showResult ? 'border-green-400 bg-green-50 opacity-60' : ''}
                  ${!isMatched ? 'border-slate-300' : ''}
                  ${isCorrectMatch ? 'border-green-500 bg-green-50' : ''}
                  ${isWrongMatch ? 'border-red-500 bg-red-50' : ''}
                  ${showResult || isMatched ? 'cursor-default' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-xs flex-1">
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
                  {showResult && (
                    <>
                      {isCorrectMatch && (
                        <div className="bg-green-500 rounded-full p-1">
                          <Check size={16} className="text-white" />
                        </div>
                      )}
                      {isWrongMatch && (
                        <div className="bg-red-500 rounded-full p-1">
                          <X size={16} className="text-white" />
                        </div>
                      )}
                    </>
                  )}
                </div>
                
                {/* Connection Line */}
                {isMatched && (
                  <div className="absolute left-0 top-1/2 w-4 h-0.5 bg-primary"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      {!showResult && (
        <div className="text-center pt-0.5 sticky bottom-0 bg-white py-2">
          <Button
            variant="fun"
            size="md"
            onClick={handleSubmit}
            disabled={Object.keys(matches).length !== shuffledLeftItems.length}
          >
            {language === 'en' ? 'Check Answer' : 'Kiểm tra'}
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
                ? (language === 'en' ? 'Perfect Match!' : 'Ghép hoàn hảo!') 
                : (language === 'en' ? 'Keep practicing!' : 'Tiếp tục luyện tập nhé!')}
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

export default MatchingExercise;
