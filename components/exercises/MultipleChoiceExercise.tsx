import React, { useState, useMemo, useEffect } from 'react';
import { MultipleChoiceExercise as MCExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { Check, X } from 'lucide-react';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: MCExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: string) => void;
}

const MultipleChoiceExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when exercise changes
  useEffect(() => {
    setSelectedOption(null);
    setShowResult(false);
    setIsCorrect(false);
  }, [exercise.id]);

  // Shuffle options randomly on component mount
  const shuffledOptions = useMemo(() => {
    const options = [...exercise.options];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  }, [exercise.id]); // Re-shuffle when exercise changes

  // Detect count from correct answer
  const imageCount = useMemo(() => {
    const correctOption = exercise.options.find(opt => opt.id === exercise.correctAnswerId);
    if (!correctOption) return 1;
    
    const content = typeof correctOption.content === 'string' 
      ? correctOption.content 
      : correctOption.content.en;
    
    // Extract number from answer like "FIVE apples", "THREE chickens"
    const numberWords: Record<string, number> = {
      'ONE': 1, 'TWO': 2, 'THREE': 3, 'FOUR': 4, 'FIVE': 5,
      'SIX': 6, 'SEVEN': 7, 'EIGHT': 8, 'NINE': 9, 'TEN': 10
    };
    
    for (const [word, num] of Object.entries(numberWords)) {
      if (content.toUpperCase().includes(word)) {
        return num;
      }
    }
    
    return 1;
  }, [exercise.correctAnswerId, exercise.options]);

  const handleOptionClick = (optionId: string) => {
    if (showResult) return;
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const correct = selectedOption === exercise.correctAnswerId;
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    if (!selectedOption) return;
    onAnswer(isCorrect, selectedOption);
  };

  // Scroll Continue button into view when it appears
  useEffect(() => {
    if (showResult) {
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        const continueButton = document.querySelector('[data-continue-button]');
        if (continueButton) {
          continueButton.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }
  }, [showResult]);

  const getOptionContent = (content: any) => {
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
            {/* Check if image is a URL or emoji */}
            {exercise.image.startsWith('http') ? (
              <div className="flex flex-wrap justify-center items-center gap-0.5">
                {Array.from({ length: imageCount }, (_, i) => i + 1).map((num) => (
                  <img 
                    key={num}
                    src={exercise.image} 
                    alt={`Item ${num}`}
                    className="w-6 h-6 md:w-8 md:h-8"
                    onError={(e) => {
                      // Fallback to emoji if image fails to load
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap justify-center items-center gap-0.5">
                {/* Display emoji string directly - it may contain multiple emojis */}
                <div className="text-lg">
                  {exercise.image}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Options - Colorful 3D Cards */}
      <div className="grid grid-cols-2 gap-0.5 max-w-2xl mx-auto">
        {shuffledOptions.map((option, index) => {
          const isSelected = selectedOption === option.id;
          const isCorrectOption = option.id === exercise.correctAnswerId;
          
          // Colorful gradients for each option
          const colors = [
            { bg: 'from-blue-400 to-blue-500', shadow: 'bg-blue-600', border: 'border-blue-300', hover: 'hover:from-blue-500 hover:to-blue-600' },
            { bg: 'from-pink-400 to-pink-500', shadow: 'bg-pink-600', border: 'border-pink-300', hover: 'hover:from-pink-500 hover:to-pink-600' },
            { bg: 'from-green-400 to-green-500', shadow: 'bg-green-600', border: 'border-green-300', hover: 'hover:from-green-500 hover:to-green-600' },
            { bg: 'from-purple-400 to-purple-500', shadow: 'bg-purple-600', border: 'border-purple-300', hover: 'hover:from-purple-500 hover:to-purple-600' },
          ];
          
          const colorScheme = colors[index % colors.length];
          
          let cardClass = 'cursor-pointer transition-all transform ';
          let shadowClass = '';
          
          if (!showResult) {
            if (isSelected) {
              cardClass += `bg-gradient-to-br ${colorScheme.bg} text-white border-2 border-white shadow-lg scale-102 -translate-y-1`;
              shadowClass = `${colorScheme.shadow} translate-y-3`;
            } else {
              cardClass += `bg-gradient-to-br from-white to-gray-50 text-slate-800 border-2 ${colorScheme.border} shadow-md hover:scale-102 hover:-translate-y-1 ${colorScheme.hover}`;
              shadowClass = `${colorScheme.shadow} translate-y-2 opacity-30`;
            }
          } else {
            if (isCorrectOption) {
              cardClass += 'bg-gradient-to-br from-green-400 to-green-500 text-white border-2 border-white shadow-lg scale-102';
              shadowClass = 'bg-green-600 translate-y-3';
            } else if (isSelected && !isCorrect) {
              cardClass += 'bg-gradient-to-br from-red-400 to-red-500 text-white border-2 border-white shadow-md';
              shadowClass = 'bg-red-600 translate-y-2';
            } else {
              cardClass += 'bg-gradient-to-br from-gray-200 to-gray-300 text-gray-500 border-2 border-gray-300 opacity-60';
              shadowClass = 'bg-gray-400 translate-y-1.5 opacity-20';
            }
          }

          return (
            <div key={option.id} className="relative group">
              {/* 3D Shadow */}
              <div className={`absolute inset-0 rounded-lg transform transition-all ${shadowClass}`}></div>
              
              {/* Option Card */}
              <Card
                className={`relative ${cardClass} rounded-lg`}
                onClick={() => handleOptionClick(option.id)}
              >
                <div className="flex items-center justify-between p-1">
                  <div className={`flex-1 ${isSelected || (showResult && isCorrectOption) ? 'text-white' : ''}`}>
                    {typeof option.content === 'string' ? (
                      <span className="text-xs font-bold">{option.content}</span>
                    ) : (
                      <div className="text-xs">
                        <BilingualText 
                          en={option.content.en}
                          vi={option.content.vi}
                          mode="english-primary"
                          className={isSelected || (showResult && isCorrectOption) ? '[&>*]:text-white' : ''}
                        />
                      </div>
                    )}
                  </div>
                  
                  {showResult && (
                    <>
                      {isCorrectOption && (
                        <div className="bg-white rounded-full p-1 shadow-md animate-bounce">
                          <Check size={16} className="text-green-600" strokeWidth={3} />
                        </div>
                      )}
                      {isSelected && !isCorrect && (
                        <div className="bg-white rounded-full p-1 shadow-md animate-shake">
                          <X size={16} className="text-red-600" strokeWidth={3} />
                        </div>
                      )}
                    </>
                  )}
                  
                  {/* Selection indicator */}
                  {!showResult && isSelected && (
                    <div className="bg-white rounded-full p-1 shadow-md animate-pulse">
                      <Check size={14} className="text-blue-600" strokeWidth={3} />
                    </div>
                  )}
                </div>
              </Card>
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
            disabled={!selectedOption}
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
            <h3 className="text-xs font-bold">
              {isCorrect 
                ? (language === 'en' ? 'Correct!' : 'Đúng rồi!') 
                : (language === 'en' ? 'Not quite!' : 'Chưa đúng!')}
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

export default MultipleChoiceExercise;
