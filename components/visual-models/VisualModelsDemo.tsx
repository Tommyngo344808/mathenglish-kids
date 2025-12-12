import React, { useState } from 'react';
import { VisualModelType, VisualModelPosition } from '../../types/exercise';
import { VisualModelRenderer, TenFrame, NumberBond, BarModel } from './index';

/**
 * VisualModelsDemo - Demonstration Component
 * 
 * This component demonstrates all available visual models and their usage.
 * Useful for:
 * - Testing visual models
 * - Content creator reference
 * - Documentation
 * - Development preview
 */
const VisualModelsDemo: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<string>('tenframe');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-slate-800">
          Visual Models Demo
        </h1>
        <p className="text-center text-slate-600 mb-8">
          Singapore Math Visual Models for MathEnglish Kids
        </p>
        
        {/* Model Selector */}
        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          {[
            { id: 'tenframe', label: 'Ten Frame' },
            { id: 'numberbond', label: 'Number Bond' },
            { id: 'barmodel', label: 'Bar Model' },
          ].map(model => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model.id)}
              className={`px-6 py-3 rounded-lg font-bold transition-all ${
                selectedModel === model.id
                  ? 'bg-blue-500 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-700 hover:bg-blue-50 shadow'
              }`}
            >
              {model.label}
            </button>
          ))}
        </div>
        
        {/* Demo Content */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {selectedModel === 'tenframe' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Ten Frame Examples</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Number 7</h3>
                  <TenFrame data={{ count: 7, showNumbers: false }} />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Number 15 with Numbers</h3>
                  <TenFrame data={{ count: 15, showNumbers: true }} />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Number 12 with Highlight (first 10)</h3>
                  <TenFrame data={{ count: 12, highlightCount: 10 }} />
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Usage Example:</h4>
                  <pre className="text-sm bg-white p-3 rounded overflow-x-auto">
{`<TenFrame 
  data={{ 
    count: 15, 
    showNumbers: true,
    highlightCount: 10 
  }} 
/>`}
                  </pre>
                </div>
              </div>
            </div>
          )}
          
          {selectedModel === 'numberbond' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Number Bond Examples</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Complete: 10 = 6 + 4</h3>
                  <NumberBond data={{ whole: 10, part1: 6, part2: 4 }} />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Missing Part 1: 8 = ? + 3</h3>
                  <NumberBond data={{ whole: 8, part2: 3, interactive: true }} />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Missing Part 2: 15 = 9 + ?</h3>
                  <NumberBond data={{ whole: 15, part1: 9, interactive: true }} />
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Usage Example:</h4>
                  <pre className="text-sm bg-white p-3 rounded overflow-x-auto">
{`<NumberBond 
  data={{ 
    whole: 10, 
    part1: 6, 
    part2: 4 
  }} 
/>`}
                  </pre>
                </div>
              </div>
            </div>
          )}
          
          {selectedModel === 'barmodel' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Bar Model Examples</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Comparison: Sarah has 12 apples, Tom has 8</h3>
                  <BarModel 
                    data={{
                      type: 'comparison',
                      bars: [
                        { value: 12, label: 'Sarah' },
                        { value: 8, label: 'Tom' }
                      ]
                    }}
                  />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Part-Whole: 20 = 8 + 7 + 5</h3>
                  <BarModel 
                    data={{
                      type: 'part-whole',
                      bars: [
                        { value: 20, segments: [8, 7, 5] }
                      ]
                    }}
                  />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Multiplication: 4 groups of 5</h3>
                  <BarModel 
                    data={{
                      type: 'multiplication',
                      bars: [
                        { value: 5 },
                        { value: 5 },
                        { value: 5 },
                        { value: 5 }
                      ]
                    }}
                  />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-700">Ratio: Boys to Girls = 3:2</h3>
                  <BarModel 
                    data={{
                      type: 'ratio',
                      bars: [
                        { value: 3, label: 'Boys' },
                        { value: 2, label: 'Girls' }
                      ]
                    }}
                  />
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">Usage Example:</h4>
                  <pre className="text-sm bg-white p-3 rounded overflow-x-auto">
{`<BarModel 
  data={{
    type: 'comparison',
    bars: [
      { value: 12, label: 'Sarah' },
      { value: 8, label: 'Tom' }
    ],
    question: 'Who has more apples?'
  }}
/>`}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Using VisualModelRenderer */}
        <div className="mt-8 bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Using VisualModelRenderer</h2>
          <p className="text-slate-600 mb-4">
            The VisualModelRenderer component automatically renders the correct visual model based on type:
          </p>
          
          <div className="space-y-4">
            <VisualModelRenderer
              model={{
                type: VisualModelType.TEN_FRAME,
                position: VisualModelPosition.QUESTION,
                data: { count: 8 }
              }}
            />
            
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-2">Code:</h4>
              <pre className="text-sm bg-white p-3 rounded overflow-x-auto">
{`<VisualModelRenderer
  model={{
    type: VisualModelType.TEN_FRAME,
    position: VisualModelPosition.QUESTION,
    data: { count: 8 }
  }}
/>`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualModelsDemo;
