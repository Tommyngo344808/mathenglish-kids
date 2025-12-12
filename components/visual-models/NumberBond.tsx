import React from 'react';
import { NumberBondData } from '../../types/exercise';

interface NumberBondProps {
  data: NumberBondData;
  className?: string;
}

/**
 * NumberBond Component - Singapore Math Visual Model
 * 
 * Displays a number bond showing the part-whole relationship between numbers.
 * The whole is shown at the top, connected to two parts at the bottom.
 * 
 * Used for:
 * - Understanding part-whole relationships
 * - Addition and subtraction
 * - Fact families
 * - Missing number problems
 */
const NumberBond: React.FC<NumberBondProps> = ({ data, className = '' }) => {
  const { whole, part1, part2, interactive } = data;
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg 
        width="240" 
        height="180" 
        viewBox="0 0 240 180" 
        className="max-w-full h-auto"
      >
        {/* Whole circle at top */}
        <circle 
          cx="120" 
          cy="35" 
          r="30" 
          fill="#3B82F6" 
          stroke="#1E40AF" 
          strokeWidth="3"
        />
        <text 
          x="120" 
          y="35" 
          textAnchor="middle" 
          dominantBaseline="central"
          fill="white" 
          fontSize="28" 
          fontWeight="bold"
        >
          {whole}
        </text>
        
        {/* Connecting lines */}
        <line 
          x1="120" 
          y1="65" 
          x2="70" 
          y2="115" 
          stroke="#64748B" 
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line 
          x1="120" 
          y1="65" 
          x2="170" 
          y2="115" 
          stroke="#64748B" 
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        {/* Part 1 circle at bottom left */}
        <circle 
          cx="70" 
          cy="145" 
          r="30" 
          fill={part1 !== undefined ? "#10B981" : "#F3F4F6"} 
          stroke={part1 !== undefined ? "#059669" : "#9CA3AF"} 
          strokeWidth="3"
          className={interactive && part1 === undefined ? "animate-pulse" : ""}
        />
        <text 
          x="70" 
          y="145" 
          textAnchor="middle" 
          dominantBaseline="central"
          fill={part1 !== undefined ? "white" : "#6B7280"} 
          fontSize="28" 
          fontWeight="bold"
        >
          {part1 !== undefined ? part1 : '?'}
        </text>
        
        {/* Part 2 circle at bottom right */}
        <circle 
          cx="170" 
          cy="145" 
          r="30" 
          fill={part2 !== undefined ? "#10B981" : "#F3F4F6"} 
          stroke={part2 !== undefined ? "#059669" : "#9CA3AF"} 
          strokeWidth="3"
          className={interactive && part2 === undefined ? "animate-pulse" : ""}
        />
        <text 
          x="170" 
          y="145" 
          textAnchor="middle" 
          dominantBaseline="central"
          fill={part2 !== undefined ? "white" : "#6B7280"} 
          fontSize="28" 
          fontWeight="bold"
        >
          {part2 !== undefined ? part2 : '?'}
        </text>
      </svg>
      
      {/* Labels */}
      <div className="mt-2 text-center space-y-1">
        <div className="text-sm font-semibold text-slate-600">
          Whole: <span className="text-blue-600">{whole}</span>
        </div>
        <div className="text-sm font-semibold text-slate-600">
          Parts: <span className="text-green-600">
            {part1 !== undefined ? part1 : '?'} + {part2 !== undefined ? part2 : '?'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default NumberBond;
