import React, { useState, useEffect } from 'react';
import { DragDropExercise as DDExercise, EnhancedExerciseBase, VisualModelPosition } from '../../types/exercise';
import Button from '../Button';
import Card from '../Card';
import { Check, X } from 'lucide-react';
import VisualModelRenderer from '../visual-models/VisualModelRenderer';
import BilingualText from '../BilingualText';
import AudioPlayer from '../AudioPlayer';

interface Props {
  exercise: DDExercise;
  language: 'en' | 'vi';
  onAnswer: (isCorrect: boolean, userAnswer: any) => void;
}

const DragDropExercise: React.FC<Props> = ({ exercise, language, onAnswer }) => {
  const [droppedItems, setDroppedItems] = useState<Record<string, string[]>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // Reset state when exercise changes
  useEffect(() => {
    setDroppedItems({});
    setShowResult(false);
    setIsCorrect(false);
    setDraggedItem(null);
  }, [exercise.id]);

  const usedItems = Object.values(droppedItems).flat();
  const availableItems = exercise.draggableItems.filter((item: any) => !usedItems.includes(item.id));

  const handleDragStart = (itemId: string) => {
    setDraggedItem(itemId);
  };

  const handleDrop = (zoneId: string) => {
    if (!draggedItem) return;
    
    setDroppedItems({
      ...droppedItems,
      [zoneId]: [...(droppedItems[zoneId] || []), draggedItem],
    });
    setDraggedItem(null);
  };

  const handleRemoveItem = (zoneId: string, itemId: string) => {
    const newDropped = { ...droppedItems };
    newDropped[zoneId] = newDropped[zoneId].filter((id: string) => id !== itemId);
    if (newDropped[zoneId].length === 0) {
      delete newDropped[zoneId];
    }
    setDroppedItems(newDropped);
  };

  const handleSubmit = () => {
    // Check if all items are used
    const allItemsUsed = usedItems.length === exercise.draggableItems.length;
    if (!allItemsUsed) return;

    // Check correctness - all items in each zone must be correct
    const correct = exercise.dropZones.every((zone: any) => {
      const itemsInZone = droppedItems[zone.id] || [];
      // All items in this zone must be in the correct list
      return itemsInZone.every((itemId: string) => zone.correctItemIds.includes(itemId));
    });

    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect, droppedItems);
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
        
        {/* Visual Models (if present) */}
        {questionModels.length > 0 && (
          <div className="py-2 space-y-2">
            {questionModels.map((model, idx) => (
              <VisualModelRenderer key={idx} model={model} className="max-w-md mx-auto" />
            ))}
          </div>
        )}
      </div>

      {/* Draggable Items Pool */}
      <div className="bg-slate-100 rounded-lg p-2">
        <h3 className="text-xs font-bold text-slate-600 mb-1 text-center">
          {language === 'en' ? 'Drag from here' : 'Kéo từ đây'}
        </h3>
        <div className="flex flex-wrap gap-1 justify-center min-h-[50px]">
          {availableItems.map((item) => (
            <div
              key={item.id}
              draggable={!showResult}
              onDragStart={() => handleDragStart(item.id)}
              className={`
                bg-white px-3 py-1.5 rounded-lg border-2 border-slate-300 
                font-bold text-sm cursor-move hover:shadow-lg transition-all
                ${draggedItem === item.id ? 'opacity-50' : ''}
                ${showResult ? 'cursor-not-allowed opacity-50' : 'hover:scale-105'}
              `}
            >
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
          ))}
        </div>
      </div>

      {/* Drop Zones */}
      <div className="grid md:grid-cols-2 gap-1.5">
        {exercise.dropZones.map((zone: any) => {
          const itemsInZone = droppedItems[zone.id] || [];
          const hasItems = itemsInZone.length > 0;

          return (
            <div key={zone.id} className="space-y-0.5">
              {/* Zone Label */}
              <div className="text-center py-1 bg-slate-50 rounded-lg">
                {typeof zone.label === 'string' ? (
                  <span className="text-base md:text-lg font-bold">{zone.label}</span>
                ) : (
                  <BilingualText 
                    en={zone.label.en}
                    vi={zone.label.vi}
                    mode="english-primary"
                    className="text-sm"
                  />
                )}
              </div>

              {/* Drop Area */}
              <div
                onDragOver={(e: any) => e.preventDefault()}
                onDrop={() => handleDrop(zone.id)}
                className={`
                  min-h-[80px] border-2 border-dashed rounded-lg p-1.5 
                  flex flex-wrap gap-1 items-start justify-center transition-all
                  ${!hasItems ? 'border-slate-300 bg-slate-50' : ''}
                  ${hasItems && !showResult ? 'border-primary bg-primary/5' : ''}
                  ${showResult ? 'bg-slate-50' : ''}
                `}
              >
                {hasItems ? (
                  itemsInZone.map((itemId: string) => {
                    const item = exercise.draggableItems.find((i: any) => i.id === itemId);
                    if (!item) return null;
                    
                    const isCorrectItem = zone.correctItemIds.includes(itemId);
                    const isWrongItem = showResult && !isCorrectItem;

                    return (
                      <div 
                        key={itemId}
                        className={`
                          flex items-center gap-0.5 px-2 py-1 rounded-lg border-2 text-sm font-bold
                          ${!showResult ? 'bg-white border-slate-300' : ''}
                          ${isCorrectItem && showResult ? 'bg-green-50 border-green-500' : ''}
                          ${isWrongItem ? 'bg-red-50 border-red-500' : ''}
                        `}
                      >
                        <div>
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
                        {!showResult && (
                          <button
                            onClick={() => handleRemoveItem(zone.id, itemId)}
                            className="text-red-500 hover:text-red-700 ml-1"
                          >
                            <X size={16} />
                          </button>
                        )}
                        {showResult && (
                          <>
                            {isCorrectItem && (
                              <div className="bg-green-500 rounded-full p-0.5">
                                <Check size={12} className="text-white" />
                              </div>
                            )}
                            {isWrongItem && (
                              <div className="bg-red-500 rounded-full p-0.5">
                                <X size={12} className="text-white" />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <span className="text-slate-400 text-sm self-center">
                    {language === 'en' ? 'Drop here' : 'Thả vào đây'}
                  </span>
                )}
              </div>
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
            disabled={usedItems.length !== exercise.draggableItems.length}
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
            <h3 className="text-sm font-bold mb-0.5">
              {isCorrect 
                ? (language === 'en' ? 'Perfect!' : 'Hoàn hảo!') 
                : (language === 'en' ? 'Try again next time!' : 'Lần sau cố gắng hơn nhé!')}
            </h3>
            {exercise.explanation && (
              <div>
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

export default DragDropExercise;
