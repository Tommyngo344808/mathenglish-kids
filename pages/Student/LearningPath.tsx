import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CURRICULUM_DATA } from '../../data/curriculum';
import { CurriculumModule, Lesson, LessonType, ModuleType } from '../../types';
import { 
  Star, Lock, CheckCircle, Calculator, 
  RefreshCcw, Trophy, Crown, Play, 
  MapPin, Gift, Gamepad2, BookOpen
} from 'lucide-react';

const LearningPath: React.FC = () => {
  const [selectedGradeId, setSelectedGradeId] = useState<string>('grade-1');
  
  const currentGrade = CURRICULUM_DATA.find(g => g.id === selectedGradeId) || CURRICULUM_DATA[0];

  return (
    <div className="w-full mx-auto pb-8 relative">
      {/* Animated Background - Sky with clouds */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-sky-300 via-sky-200 to-green-100 overflow-hidden">
        {/* Floating clouds */}
        <div className="absolute top-10 left-10 animate-[float_20s_ease-in-out_infinite]">
          <div className="text-8xl opacity-80">☁️</div>
        </div>
        <div className="absolute top-32 right-20 animate-[float_25s_ease-in-out_infinite]">
          <div className="text-6xl opacity-60">☁️</div>
        </div>
        <div className="absolute top-64 left-1/3 animate-[float_30s_ease-in-out_infinite]">
          <div className="text-7xl opacity-70">☁️</div>
        </div>
        {/* Sun */}
        <div className="absolute top-8 right-8 animate-pulse">
          <div className="text-9xl">☀️</div>
        </div>
        {/* Birds */}
        <div className="absolute top-20 left-1/4 animate-[fly_15s_linear_infinite]">
          <div className="text-2xl">🦅</div>
        </div>
      </div>

      {/* Ultra Compact Header */}
      <div className="sticky top-0 z-30 bg-gradient-to-r from-blue-500/95 via-purple-500/95 to-pink-500/95 backdrop-blur-md py-1.5 mb-1 shadow-lg rounded-b-xl -mx-4 px-4 border-b border-white/30">
        <div className="flex items-center justify-between mb-1">
           <h1 className="font-comic font-bold text-base text-white drop-shadow">🗺️ Bản Đồ Phiêu Lưu</h1>
           <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-0.5 rounded-full font-bold shadow-lg text-xs">
             <Star size={12} fill="currentColor" />
             <span>12 ⭐</span>
           </div>
        </div>

        {/* Grade Selector - Ultra Compact */}
        <div className="flex overflow-x-auto gap-1.5 pb-1 no-scrollbar">
          {CURRICULUM_DATA.map((grade) => {
            const isSelected = grade.id === selectedGradeId;
            return (
              <button
                key={grade.id}
                onClick={() => setSelectedGradeId(grade.id)}
                className={`
                  flex-shrink-0 px-2 py-0.5 rounded-md font-bold text-[10px] transition-all whitespace-nowrap border-b shadow-sm
                  ${isSelected 
                    ? `${grade.color} text-white border-white/30 shadow-md` 
                    : 'bg-white/90 text-slate-600 border-slate-300 hover:bg-white'}
                `}
              >
                <span className="text-sm mr-0.5">
                  {grade.level === 1 ? '🌱' : grade.level === 2 ? '🌿' : grade.level === 3 ? '🌳' : grade.level === 4 ? '🏔️' : '🏰'}
                </span>
                {grade.title.vi}
              </button>
            );
          })}
        </div>
      </div>

      {/* Game Map Area - Optimized for 100% zoom */}
      <div className="relative px-2 overflow-hidden" style={{ height: 'calc(100vh - 100px)' }}>
        {/* Decorative elements - minimal */}
        <div className="absolute left-[5%] top-[5%] text-3xl animate-[sway_3s_ease-in-out_infinite] z-0 opacity-40">🌲</div>
        <div className="absolute right-[8%] top-[12%] text-3xl animate-[sway_4s_ease-in-out_infinite] z-0 opacity-40">🌳</div>
        <div className="absolute left-[18%] top-[60%] text-2xl z-0 opacity-30">🌸</div>
        <div className="absolute right-[75%] top-[25%] text-2xl z-0 opacity-30">🌿</div>

        {/* Large winding path with loops - like the reference image */}
        <svg 
          className="absolute inset-0 pointer-events-none" 
          viewBox="0 0 1000 700"
          preserveAspectRatio="xMidYMid meet"
          style={{ zIndex: 5, width: '100%', height: '100%' }}
        >
          <defs>
            {/* Arrow marker */}
            <marker
              id="arrowhead"
              markerWidth="12"
              markerHeight="12"
              refX="10"
              refY="6"
              orient="auto"
            >
              <polygon points="0 0, 12 6, 0 12" fill="#475569" />
            </marker>
          </defs>
          
          {/* Outer border - optimized */}
          <path
            d="M 50 245 
               Q 150 190, 250 210
               Q 350 230, 350 315
               Q 350 400, 250 420
               Q 150 440, 150 525
               Q 150 595, 250 595
               
               L 350 595
               
               Q 450 595, 500 525
               Q 550 455, 550 385
               Q 550 315, 500 245
               Q 450 175, 500 105
               Q 550 35, 650 70
               
               L 750 105
               
               Q 850 140, 880 210
               Q 910 280, 880 350
               Q 850 420, 850 490
               Q 850 560, 920 595"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="36"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />
          
          {/* Main winding path - optimized */}
          <path
            d="M 50 245 
               Q 150 190, 250 210
               Q 350 230, 350 315
               Q 350 400, 250 420
               Q 150 440, 150 525
               Q 150 595, 250 595
               
               L 350 595
               
               Q 450 595, 500 525
               Q 550 455, 550 385
               Q 550 315, 500 245
               Q 450 175, 500 105
               Q 550 35, 650 70
               
               L 750 105
               
               Q 850 140, 880 210
               Q 910 280, 880 350
               Q 850 420, 850 490
               Q 850 560, 920 595"
            fill="none"
            stroke="#10b981"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="1"
          />
          
          {/* Inner lighter path for depth */}
          <path
            d="M 50 245 
               Q 150 190, 250 210
               Q 350 230, 350 315
               Q 350 400, 250 420
               Q 150 440, 150 525
               Q 150 595, 250 595
               
               L 350 595
               
               Q 450 595, 500 525
               Q 550 455, 550 385
               Q 550 315, 500 245
               Q 450 175, 500 105
               Q 550 35, 650 70
               
               L 750 105
               
               Q 850 140, 880 210
               Q 910 280, 880 350
               Q 850 420, 850 490
               Q 850 560, 920 595"
            fill="none"
            stroke="#34d399"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
          
          {/* Direction arrows along the path */}
          <g opacity="0.8">
            {/* Arrow 1 */}
            <path d="M 200 196 L 230 210 L 200 224 Z" fill="#475569" />
            {/* Arrow 2 */}
            <path d="M 320 350 L 300 371 L 280 350 Z" fill="#475569" />
            {/* Arrow 3 */}
            <path d="M 180 560 L 210 574 L 180 588 Z" fill="#475569" />
            {/* Arrow 4 */}
            <path d="M 420 560 L 450 546 L 480 560 Z" fill="#475569" />
            {/* Arrow 5 */}
            <path d="M 530 420 L 550 399 L 570 420 Z" fill="#475569" />
            {/* Arrow 6 */}
            <path d="M 550 140 L 580 126 L 610 140 Z" fill="#475569" />
            {/* Arrow 7 */}
            <path d="M 800 126 L 830 140 L 800 154 Z" fill="#475569" />
            {/* Arrow 8 */}
            <path d="M 870 420 L 850 441 L 830 420 Z" fill="#475569" />
          </g>
        </svg>

        {/* Modules positioned along the winding path */}
        {currentGrade.modules.map((module, index) => {
          // Position 6 modules evenly along the entire winding path
          // Matching the SVG path coordinates (viewBox 0 0 1000 700)
          const getModulePosition = (idx: number) => {
            const positions = [
              { top: '35%', left: '8%' },     // 1. START - Beginning of path
              { top: '30%', left: '25%' },    // 2. Loop 1 - top curve (250, 210)
              { top: '60%', left: '25%' },    // 3. Loop 1 - bottom curve (250, 420)
              { top: '75%', left: '50%' },    // 4. Middle bridge (500, 525)
              { top: '15%', left: '75%' },    // 5. Loop 3 - top right (750, 105)
              { top: '85%', left: '92%' },    // 6. FINISH - End of path (920, 595)
            ];
            return positions[idx] || positions[positions.length - 1];
          };
          
          const position = getModulePosition(index);
          
          return (
            <div 
              key={module.id}
              className="absolute z-10"
              style={{
                top: position.top,
                left: position.left,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <CompactModuleNode 
                module={module} 
                index={index}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Compact Module Node for single-screen view
const CompactModuleNode: React.FC<{ module: CurriculumModule; index: number }> = ({ module, index }) => {
  const navigate = useNavigate();
  
  const themeColors: Record<string, string> = {
    green: 'from-emerald-400 to-green-500',
    yellow: 'from-amber-300 to-orange-400',
    emerald: 'from-teal-400 to-emerald-500',
    blue: 'from-cyan-400 to-blue-500',
    purple: 'from-violet-400 to-fuchsia-500',
    indigo: 'from-indigo-400 to-blue-600',
  };

  const bgGradient = themeColors[module.themeColor || 'blue'];
  const isFinalExam = module.type === ModuleType.FINAL_EXAM;
  
  return (
    <div className="relative group">
      {/* Optimized Module Button for 100% zoom */}
      <button
        onClick={() => {
          // Find first unlocked lesson and navigate to it
          const firstUnlockedLesson = module.lessons.find(l => !l.isLocked);
          if (firstUnlockedLesson) {
            navigate(`/student/lesson/${firstUnlockedLesson.id}`);
          } else {
            // If all lessons are locked, show alert
            alert('🔒 Module này đang bị khóa! Hãy hoàn thành các module trước đó để mở khóa.\n\n🔒 This module is locked! Complete previous modules to unlock it.');
          }
        }}
        className={`
          relative w-16 h-16 rounded-2xl shadow-lg border-2 border-white/50
          bg-gradient-to-br ${isFinalExam ? 'from-slate-700 to-purple-900' : bgGradient}
          transform transition-all hover:scale-110 hover:-translate-y-2 duration-300
          flex flex-col items-center justify-center
        `}
        style={{
          boxShadow: '0 4px 0 rgba(0,0,0,0.2), 0 8px 12px rgba(0,0,0,0.3)'
        }}
      >
        {/* Icon - Compact */}
        <div className="text-3xl drop-shadow-lg">
          {module.icon || '🏝️'}
        </div>
        
        {/* Module number badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] font-bold text-slate-700 shadow-md border border-slate-200">
          {module.order}
        </div>
        
        {/* Completion indicator */}
        {module.lessons.every(l => l.isCompleted) && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center shadow-md border border-white">
            <CheckCircle size={12} className="text-white" fill="white" />
          </div>
        )}
      </button>
      
      {/* Module Name - Compact */}
      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap max-w-[140px]">
        <div className="bg-white/98 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-md border border-slate-300">
          <p className="text-xs font-bold text-slate-800 text-center leading-tight">
            {module.title.vi}
          </p>
        </div>
      </div>
    </div>
  );
};

const GameZone: React.FC<{ module: CurriculumModule; index: number; isFirst: boolean }> = ({ module, index, isFirst }) => {
  // Theme styling based on module property
  const themeColors: Record<string, string> = {
    green: 'from-emerald-400 to-green-500 shadow-emerald-200',
    yellow: 'from-amber-300 to-orange-400 shadow-orange-200',
    emerald: 'from-teal-400 to-emerald-500 shadow-teal-200',
    blue: 'from-cyan-400 to-blue-500 shadow-blue-200',
    purple: 'from-violet-400 to-fuchsia-500 shadow-purple-200',
    indigo: 'from-indigo-400 to-blue-600 shadow-indigo-200',
  };

  const bgGradient = themeColors[module.themeColor || 'blue'];
  const isFinalExam = module.type === ModuleType.FINAL_EXAM;

  return (
    <div className="relative z-10">
      {/* Island Platform - 3D Effect */}
      <div className="relative mx-auto w-full max-w-2xl">
        {/* Island Shadow */}
        <div className="absolute inset-0 bg-black/20 blur-2xl rounded-full transform translate-y-8 scale-90"></div>
        
        {/* Island Base - Grass/Ground */}
        <div className={`
          relative rounded-[3rem] p-8 mb-12 shadow-2xl border-8 border-white/50
          bg-gradient-to-br ${isFinalExam ? 'from-slate-700 via-indigo-800 to-purple-900' : bgGradient}
          transform transition-all hover:scale-105 hover:-translate-y-4 duration-500
          before:absolute before:inset-0 before:rounded-[3rem] before:bg-gradient-to-t before:from-black/30 before:to-transparent before:pointer-events-none
        `}>
          {/* Floating Island Icon - Large 3D */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20">
            <div className="relative animate-[float_3s_ease-in-out_infinite]">
              <div className="text-9xl drop-shadow-2xl filter" style={{ filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }}>
                {module.icon || '🏝️'}
              </div>
              {/* Sparkles around icon */}
              <div className="absolute -top-4 -right-4 text-3xl animate-pulse">✨</div>
              <div className="absolute -bottom-2 -left-4 text-2xl animate-pulse delay-150">⭐</div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 pt-12 text-white">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-sm font-bold uppercase tracking-widest bg-white/30 backdrop-blur-md px-4 py-2 rounded-full border-2 border-white/50 shadow-lg">
                {isFinalExam ? '👑 TRÙM CUỐI 👑' : `🗺️ Chương ${module.order}`}
              </span>
            </div>
            
            <h2 className="font-comic font-bold text-4xl leading-tight mb-3 drop-shadow-2xl text-center">
              {module.title.vi}
            </h2>
            
            <p className="text-white/90 font-bold text-lg text-center drop-shadow-md mb-4">
              {module.title.en}
            </p>

            <p className="text-white/80 text-sm text-center italic px-4">
              {module.description.vi}
            </p>
            
            {/* Stats Bar */}
            {!isFinalExam && (
              <div className="mt-6 flex justify-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-white/25 backdrop-blur-md px-4 py-2 rounded-2xl border-2 border-white/40 shadow-lg">
                  <Calculator size={18} className="text-white" />
                  <span className="font-bold text-sm">{module.mathObjectives.length} Kỹ năng</span>
                </div>
                <div className="flex items-center gap-2 bg-white/25 backdrop-blur-md px-4 py-2 rounded-2xl border-2 border-white/40 shadow-lg">
                  <BookOpen size={18} className="text-white" />
                  <span className="font-bold text-sm">{module.lessons.length} Bài học</span>
                </div>
              </div>
            )}
          </div>

          {/* Decorative grass/plants at bottom */}
          <div className="absolute -bottom-4 left-0 right-0 flex justify-around text-4xl opacity-80">
            <span className="animate-[sway_2s_ease-in-out_infinite]">🌿</span>
            <span className="animate-[sway_2.5s_ease-in-out_infinite]">🌱</span>
            <span className="animate-[sway_2s_ease-in-out_infinite]">🌿</span>
          </div>
        </div>
      </div>

      {/* Winding Path of Lessons - Clear Visible Path */}
      <div className="relative w-full max-w-5xl mx-auto pb-8" style={{ minHeight: '500px' }}>
        {/* Positioned lessons along winding path */}
        <div className="relative w-full" style={{ height: '500px' }}>
          {/* Background connecting path - Visible curves */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {module.lessons.map((lesson, i) => {
              if (i === module.lessons.length - 1) return null;
              
              const getPosition = (index: number) => {
                // Predefined winding path positions from top-left to bottom-right
                // Like a real mountain path with natural curves
                const positions = [
                  { x: 8, y: 8 },     // 1. Start top-left
                  { x: 20, y: 12 },   // 2. Move right slightly down
                  { x: 35, y: 18 },   // 3. Continue right
                  { x: 45, y: 10 },   // 4. Curve up
                  { x: 60, y: 15 },   // 5. Right again
                  { x: 75, y: 22 },   // 6. Far right
                  { x: 85, y: 30 },   // 7. Top-right corner area
                  { x: 78, y: 42 },   // 8. Start going down-left
                  { x: 65, y: 48 },   // 9. Continue left
                  { x: 50, y: 45 },   // 10. Center area
                  { x: 35, y: 52 },   // 11. Left side
                  { x: 22, y: 58 },   // 12. More left
                  { x: 12, y: 68 },   // 13. Far left-down
                  { x: 25, y: 75 },   // 14. Start moving right
                  { x: 40, y: 78 },   // 15. Continue right
                  { x: 55, y: 82 },   // 16. More right
                  { x: 70, y: 88 },   // 17. Almost there
                  { x: 85, y: 92 },   // 18. End bottom-right
                ];
                
                // If more lessons than positions, interpolate
                if (index >= positions.length) {
                  return positions[positions.length - 1];
                }
                
                return positions[index];
              };
              
              const pos1 = getPosition(i);
              const pos2 = getPosition(i + 1);
              
              // Convert percentage to pixels for SVG viewBox
              const width = 1000;
              const height = 500;
              const x1 = (pos1.x / 100) * width;
              const y1 = (pos1.y / 100) * height;
              const x2 = (pos2.x / 100) * width;
              const y2 = (pos2.y / 100) * height;
              
              const midX = (x1 + x2) / 2;
              const midY = (y1 + y2) / 2;
              
              return (
                <path
                  key={`path-${i}`}
                  d={`M ${x1} ${y1} Q ${midX} ${midY}, ${x2} ${y2}`}
                  fill="none"
                  stroke={lesson.isCompleted ? '#10B981' : '#FCD34D'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={lesson.isCompleted ? '0' : '15 10'}
                  opacity="0.9"
                  style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))' }}
                />
              );
            })}
          </svg>
          
          {/* Lesson nodes */}
          {module.lessons.map((lesson, i) => {
            // Predefined winding path positions from top-left to bottom-right
            const positions = [
              { x: 8, y: 8 },     // 1. Start top-left
              { x: 20, y: 12 },   // 2. Move right slightly down
              { x: 35, y: 18 },   // 3. Continue right
              { x: 45, y: 10 },   // 4. Curve up
              { x: 60, y: 15 },   // 5. Right again
              { x: 75, y: 22 },   // 6. Far right
              { x: 85, y: 30 },   // 7. Top-right corner area
              { x: 78, y: 42 },   // 8. Start going down-left
              { x: 65, y: 48 },   // 9. Continue left
              { x: 50, y: 45 },   // 10. Center area
              { x: 35, y: 52 },   // 11. Left side
              { x: 22, y: 58 },   // 12. More left
              { x: 12, y: 68 },   // 13. Far left-down
              { x: 25, y: 75 },   // 14. Start moving right
              { x: 40, y: 78 },   // 15. Continue right
              { x: 55, y: 82 },   // 16. More right
              { x: 70, y: 88 },   // 17. Almost there
              { x: 85, y: 92 },   // 18. End bottom-right
            ];
            
            // If more lessons than positions, use last position
            const pos = i >= positions.length ? positions[positions.length - 1] : positions[i];
            
            return (
              <div
                key={lesson.id}
                className="absolute z-10"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <LessonNode 
                  lesson={lesson} 
                  index={i} 
                  moduleColor={module.themeColor || 'blue'}
                  isFinalExam={isFinalExam}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const LessonNode: React.FC<{ 
  lesson: Lesson; 
  index: number; 
  moduleColor: string;
  isFinalExam?: boolean;
}> = ({ lesson, index, moduleColor, isFinalExam }) => {
  const navigate = useNavigate();
  
  // No offset needed for grid layout
  const offset = 0;
  const verticalOffset = 0;
  
  const isLocked = lesson.isLocked;
  const isCompleted = lesson.isCompleted;
  const isCurrent = !isLocked && !isCompleted;
  
  const isReview = lesson.type === LessonType.REVIEW;
  const isTest = lesson.type === LessonType.TEST;

  // Node Size - Compact
  const sizeClass = isTest || isFinalExam ? 'w-20 h-20' : 'w-16 h-16';
  
  // Node Color & Styling
  let bgClass = 'bg-white border-slate-200 text-slate-300 shadow-sm';
  let iconColor = 'text-slate-300';
  
  if (isLocked) {
    bgClass = 'bg-slate-100 border-slate-200 text-slate-300';
  } else if (isCompleted) {
    bgClass = 'bg-gradient-to-b from-fun-green to-emerald-600 border-b-6 border-emerald-800 text-white shadow-xl';
    iconColor = 'text-white';
  } else if (isCurrent) {
    if (isTest) {
        bgClass = isFinalExam 
            ? 'bg-gradient-to-b from-slate-700 to-slate-900 border-b-6 border-black text-white shadow-2xl ring-4 ring-yellow-400' 
            : 'bg-gradient-to-b from-fun-red to-red-600 border-b-6 border-red-800 text-white shadow-xl';
    }
    else if (isReview) bgClass = 'bg-gradient-to-b from-fun-blue to-blue-600 border-b-6 border-blue-800 text-white shadow-xl';
    else bgClass = 'bg-gradient-to-b from-fun-yellow to-yellow-500 border-b-6 border-yellow-700 text-white shadow-xl';
    iconColor = 'text-white';
  }

  const handleLessonStart = () => {
    if (!isLocked) {
      navigate(`/student/lesson/${lesson.id}`);
    }
  };

  return (
    <div 
      className="relative group flex flex-col items-center justify-start z-10"
    >
      {/* Glow effect for current lesson */}
      {isCurrent && (
        <div className="absolute inset-0 rounded-full blur-2xl opacity-60 animate-pulse" 
             style={{ 
               background: isTest ? 'radial-gradient(circle, #EF4444 0%, transparent 70%)' : 
                          isReview ? 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' :
                          'radial-gradient(circle, #FBBF24 0%, transparent 70%)',
               width: '200%',
               height: '200%',
               left: '-50%',
               top: '-50%'
             }}>
        </div>
      )}

      {/* The Button Node - 3D Style */}
      <button 
        disabled={isLocked}
        onClick={handleLessonStart}
        className={`
          relative rounded-full flex items-center justify-center
          transition-all duration-300 border-4
          ${sizeClass} ${bgClass}
          ${!isLocked && 'active:border-b-2 active:translate-y-3 hover:scale-125 hover:-translate-y-2 cursor-pointer'}
          ${isCurrent && 'animate-[bounce_2s_ease-in-out_infinite]'}
        `}
        style={{
          boxShadow: isLocked ? 'none' : 
                     isCompleted ? '0 8px 0 #059669, 0 12px 20px rgba(0,0,0,0.3)' :
                     isCurrent ? '0 10px 0 rgba(0,0,0,0.2), 0 15px 30px rgba(0,0,0,0.4)' :
                     '0 6px 0 rgba(0,0,0,0.1), 0 10px 15px rgba(0,0,0,0.2)'
        }}
      >
        {/* Mascot sits on current lesson - Compact */}
        {isCurrent && (
          <div className="absolute -top-14 animate-[bounce_1.5s_infinite] z-20 pointer-events-none">
             <img 
               src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Owl.png" 
               alt="Owl Mascot" 
               className="w-14 h-14 drop-shadow-xl"
             />
            {/* Speech bubble - Compact */}
            <div className="absolute -right-20 -top-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-3 py-1 rounded-xl shadow-xl border-2 border-white text-xs font-bold text-white whitespace-nowrap">
              Học nào! 🚀
              <div className="absolute left-0 top-1/2 -translate-x-1.5 -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-r-6 border-r-orange-400 border-b-4 border-b-transparent"></div>
            </div>
          </div>
        )}

        {/* Icon inside Node */}
        <div className={`transform transition-transform ${isCompleted ? 'scale-100' : 'scale-90'}`}>
           {isCompleted ? <CheckCircle size={36} fill="white" stroke="currentColor" className="text-emerald-600" /> : 
            isLocked ? <Lock size={24} /> :
            isTest ? (isFinalExam ? <Crown size={40} fill="gold" /> : <Trophy size={32} fill="currentColor" />) :
            isReview ? <RefreshCcw size={28} strokeWidth={3} /> :
            <Star size={32} fill="currentColor" />
           }
        </div>

        {/* Stars earned mini-indicators */}
        {isCompleted && !isReview && (
           <div className="absolute -bottom-4 bg-slate-800/80 backdrop-blur-sm px-2 py-0.5 rounded-full flex gap-0.5 border border-white/20">
             <Star size={10} fill="#FACC15" className="text-yellow-400" />
             <Star size={10} fill="#FACC15" className="text-yellow-400" />
             <Star size={10} fill="#FACC15" className="text-yellow-400" />
           </div>
        )}
      </button>

      {/* Label - Compact */}
      <div 
        onClick={handleLessonStart}
        className={`
        mt-2 px-2 py-1 rounded-lg text-center shadow-sm border text-xs
        transition-all duration-300 max-w-[120px] z-0
        ${isCurrent 
          ? 'bg-white border-primary text-primary font-bold scale-105 cursor-pointer hover:bg-slate-50' 
          : 'bg-white/80 border-transparent text-slate-500 font-medium'}
        ${!isLocked && 'cursor-pointer'}
      `}>
        {isTest && <span className="block text-[8px] uppercase font-bold text-fun-orange">{isFinalExam ? 'BOSS' : 'TEST'}</span>}
        <span className="leading-tight block">{lesson.title.vi}</span>
      </div>
    </div>
  );
};

export default LearningPath;