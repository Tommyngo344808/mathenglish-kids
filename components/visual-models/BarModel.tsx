import React from 'react';
import { BarModelData } from '../../types/exercise';

interface BarModelProps {
  data: BarModelData;
  className?: string;
}

/**
 * BarModel Component - Singapore Math Visual Model
 * 
 * Displays bar models for visualizing word problems and mathematical relationships.
 * Supports multiple types: comparison, part-whole, multiplication, and ratio.
 * 
 * Used for:
 * - Word problems
 * - Comparison problems (more/less)
 * - Part-whole relationships
 * - Multiplication (equal groups)
 * - Ratio and proportion
 */
const BarModel: React.FC<BarModelProps> = ({ data, className = '' }) => {
  const { type, bars, question } = data;
  
  // Colors for different bars
  const barColors = [
    { bg: 'bg-blue-400', border: 'border-blue-600', text: 'text-blue-900' },
    { bg: 'bg-green-400', border: 'border-green-600', text: 'text-green-900' },
    { bg: 'bg-purple-400', border: 'border-purple-600', text: 'text-purple-900' },
    { bg: 'bg-orange-400', border: 'border-orange-600', text: 'text-orange-900' },
  ];
  
  // Find max value for scaling
  const maxValue = Math.max(...bars.map(bar => bar.value));
  const scale = 400 / maxValue; // Max width 400px
  
  // Render comparison bars (side by side)
  const renderComparison = () => (
    <div className="space-y-3">
      {bars.map((bar, index) => {
        const color = barColors[index % barColors.length];
        return (
          <div key={index} className="flex items-center gap-2">
            <div className="w-24 text-sm font-bold text-slate-700">
              {bar.label || `Bar ${index + 1}`}
            </div>
            <div 
              className={`h-14 ${color.bg} ${color.border} border-2 rounded flex items-center justify-center font-bold ${color.text} shadow-md transition-all hover:scale-105`}
              style={{ width: `${bar.value * scale}px`, minWidth: '60px' }}
            >
              {bar.value}
            </div>
          </div>
        );
      })}
    </div>
  );
  
  // Render part-whole bar (single bar with segments)
  const renderPartWhole = () => {
    const mainBar = bars[0];
    const segments = mainBar.segments || [mainBar.value];
    const total = segments.reduce((sum, val) => sum + val, 0);
    
    return (
      <div className="space-y-2">
        <div className="flex border-2 border-slate-700 rounded overflow-hidden shadow-lg">
          {segments.map((segment, index) => {
            const color = barColors[index % barColors.length];
            const percentage = (segment / total) * 100;
            
            return (
              <div
                key={index}
                className={`h-16 ${color.bg} flex items-center justify-center font-bold ${color.text} border-r-2 border-white last:border-r-0`}
                style={{ width: `${percentage}%` }}
              >
                {segment}
              </div>
            );
          })}
        </div>
        <div className="text-center">
          <div className="inline-block bg-slate-100 px-4 py-2 rounded-lg border-2 border-slate-300">
            <span className="text-sm font-semibold text-slate-600">Total: </span>
            <span className="text-lg font-bold text-slate-800">{total}</span>
          </div>
        </div>
      </div>
    );
  };
  
  // Render multiplication bars (equal groups)
  const renderMultiplication = () => {
    const groups = bars.length;
    const itemsPerGroup = bars[0]?.value || 0;
    const total = groups * itemsPerGroup;
    
    return (
      <div className="space-y-3">
        <div className="flex gap-2 flex-wrap justify-center">
          {bars.map((bar, index) => {
            const color = barColors[0]; // Same color for equal groups
            return (
              <div
                key={index}
                className={`h-16 w-20 ${color.bg} ${color.border} border-2 rounded flex items-center justify-center font-bold ${color.text} shadow-md`}
              >
                {bar.value}
              </div>
            );
          })}
        </div>
        <div className="text-center text-sm font-semibold text-slate-700">
          {groups} groups × {itemsPerGroup} = {total}
        </div>
      </div>
    );
  };
  
  // Render ratio bars
  const renderRatio = () => (
    <div className="space-y-3">
      {bars.map((bar, index) => {
        const color = barColors[index % barColors.length];
        const units = bar.value;
        
        return (
          <div key={index} className="space-y-1">
            <div className="text-sm font-bold text-slate-700">
              {bar.label || `Item ${index + 1}`}
            </div>
            <div className="flex gap-1">
              {Array.from({ length: units }).map((_, unitIndex) => (
                <div
                  key={unitIndex}
                  className={`h-12 w-12 ${color.bg} ${color.border} border-2 rounded flex items-center justify-center font-bold ${color.text} shadow-sm`}
                >
                  1
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
  
  // Select renderer based on type
  const renderBar = () => {
    switch (type) {
      case 'comparison':
        return renderComparison();
      case 'part-whole':
        return renderPartWhole();
      case 'multiplication':
        return renderMultiplication();
      case 'ratio':
        return renderRatio();
      default:
        return renderComparison();
    }
  };
  
  return (
    <div className={`p-4 bg-slate-50 rounded-lg border-2 border-slate-200 ${className}`}>
      {question && (
        <div className="mb-4 text-center text-sm font-semibold text-slate-700 italic">
          "{question}"
        </div>
      )}
      {renderBar()}
    </div>
  );
};

export default BarModel;
