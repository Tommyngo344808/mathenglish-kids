import React from 'react';

interface BilingualTextProps {
  en: string;
  vi: string;
  mode?: 'balanced' | 'english-primary';
  className?: string;
}

/**
 * BilingualText Component
 * 
 * Displays bilingual text with two modes:
 * - balanced: 50/50 English and Vietnamese (default)
 * - english-primary: 70% English (large, bold) + 30% Vietnamese (small, gray)
 */
const BilingualText: React.FC<BilingualTextProps> = ({ 
  en, 
  vi, 
  mode = 'english-primary',
  className = '' 
}) => {
  if (mode === 'balanced') {
    return (
      <div className={className}>
        <div className="text-base font-medium text-gray-900">{en}</div>
        <div className="text-sm text-gray-600 mt-1">{vi}</div>
      </div>
    );
  }

  // english-primary mode (70% English)
  return (
    <div className={className}>
      <div className="text-sm font-semibold text-gray-900 leading-tight">
        {en}
      </div>
      <div className="text-[10px] text-gray-400 mt-0 italic leading-tight">
        {vi}
      </div>
    </div>
  );
};

export default BilingualText;

