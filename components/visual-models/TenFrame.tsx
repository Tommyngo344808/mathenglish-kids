import React from 'react';
import { TenFrameData } from '../../types/exercise';

interface TenFrameProps {
  data: TenFrameData;
  className?: string;
}

/**
 * TenFrame Component - Singapore Math Visual Model
 * 
 * Displays a ten frame (or two ten frames for numbers 11-20) to help students
 * visualize numbers and understand place value concepts.
 * 
 * Used for:
 * - Numbers 1-20
 * - Addition/subtraction within 20
 * - Making 10 strategy
 * - Place value (tens and ones)
 */
const TenFrame: React.FC<TenFrameProps> = ({ data, className = '' }) => {
  const { count, highlightCount, showNumbers } = data;
  
  // Validate count
  const validCount = Math.max(0, Math.min(20, count));
  const validHighlight = highlightCount !== undefined 
    ? Math.max(0, Math.min(validCount, highlightCount))
    : 0;
  
  // Determine how many frames we need (1 for 0-10, 2 for 11-20)
  const frameCount = validCount > 10 ? 2 : 1;
  
  // Render a single ten frame
  const renderFrame = (frameIndex: number) => {
    const startIndex = frameIndex * 10;
    const endIndex = startIndex + 10;
    
    return (
      <div 
        key={frameIndex}
        className="inline-block border-4 border-slate-700 rounded-lg p-1 bg-white"
      >
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 10 }).map((_, dotIndex) => {
            const globalIndex = startIndex + dotIndex;
            const isFilled = globalIndex < validCount;
            const isHighlighted = globalIndex < validHighlight;
            
            return (
              <div
                key={dotIndex}
                className={`
                  w-8 h-8 md:w-10 md:h-10 rounded-full border-2 transition-all
                  ${isFilled 
                    ? isHighlighted
                      ? 'bg-yellow-400 border-yellow-600 shadow-lg scale-110'
                      : 'bg-blue-500 border-blue-700 shadow-md'
                    : 'bg-slate-100 border-slate-300'
                  }
                `}
              >
                {showNumbers && isFilled && (
                  <div className="w-full h-full flex items-center justify-center text-white font-bold text-xs">
                    {globalIndex + 1}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
  
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="flex gap-3 items-center justify-center flex-wrap">
        {Array.from({ length: frameCount }).map((_, index) => renderFrame(index))}
      </div>
      
      {/* Count display */}
      <div className="text-center">
        <div className="inline-block bg-blue-100 px-4 py-2 rounded-lg border-2 border-blue-300">
          <span className="text-2xl font-bold text-blue-700">{validCount}</span>
        </div>
      </div>
    </div>
  );
};

export default TenFrame;
