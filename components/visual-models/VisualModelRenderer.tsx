import React from 'react';
import { VisualModel, VisualModelType } from '../../types/exercise';
import TenFrame from './TenFrame';
import NumberBond from './NumberBond';
import BarModel from './BarModel';

interface VisualModelRendererProps {
  model: VisualModel;
  className?: string;
}

/**
 * VisualModelRenderer - Factory Component
 * 
 * Renders the appropriate visual model component based on the model type.
 * Acts as a central dispatcher for all Singapore Math visual models.
 * 
 * Supported Models:
 * - TEN_FRAME: For numbers 1-20
 * - NUMBER_BOND: For part-whole relationships
 * - BAR_MODEL: For word problems
 * - ARRAY_MODEL: For multiplication (coming soon)
 * - FRACTION_BAR: For fractions (coming soon)
 * - PLACE_VALUE_CHART: For place value (coming soon)
 * - NUMBER_LINE: For ordering (coming soon)
 */
const VisualModelRenderer: React.FC<VisualModelRendererProps> = ({ model, className = '' }) => {
  const { type, data } = model;
  
  try {
    switch (type) {
      case VisualModelType.TEN_FRAME:
        return <TenFrame data={data as any} className={className} />;
      
      case VisualModelType.NUMBER_BOND:
        return <NumberBond data={data as any} className={className} />;
      
      case VisualModelType.BAR_MODEL:
        return <BarModel data={data as any} className={className} />;
      
      case VisualModelType.ARRAY_MODEL:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Array Model - Coming Soon
            </p>
          </div>
        );
      
      case VisualModelType.AREA_MODEL:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Area Model - Coming Soon
            </p>
          </div>
        );
      
      case VisualModelType.FRACTION_BAR:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Fraction Bar - Coming Soon
            </p>
          </div>
        );
      
      case VisualModelType.FRACTION_CIRCLE:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Fraction Circle - Coming Soon
            </p>
          </div>
        );
      
      case VisualModelType.PLACE_VALUE_CHART:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Place Value Chart - Coming Soon
            </p>
          </div>
        );
      
      case VisualModelType.NUMBER_LINE:
        return (
          <div className={`p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg ${className}`}>
            <p className="text-sm text-yellow-800 font-semibold">
              ⚠️ Number Line - Coming Soon
            </p>
          </div>
        );
      
      default:
        return (
          <div className={`p-4 bg-red-50 border-2 border-red-300 rounded-lg ${className}`}>
            <p className="text-sm text-red-800 font-semibold">
              ❌ Unknown Visual Model Type: {type}
            </p>
          </div>
        );
    }
  } catch (error) {
    console.error('Error rendering visual model:', error);
    return (
      <div className={`p-4 bg-red-50 border-2 border-red-300 rounded-lg ${className}`}>
        <p className="text-sm text-red-800 font-semibold">
          ❌ Error rendering visual model
        </p>
        <p className="text-xs text-red-600 mt-1">
          {error instanceof Error ? error.message : 'Unknown error'}
        </p>
      </div>
    );
  }
};

export default VisualModelRenderer;
