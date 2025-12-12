import React, { useEffect, useState } from 'react';
import { Star, Trophy, Zap, Heart } from 'lucide-react';

interface Props {
  isCorrect: boolean;
  xpEarned: number;
  onComplete?: () => void;
}

const AnimatedFeedback: React.FC<Props> = ({ isCorrect, xpEarned, onComplete }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      {/* Confetti Effect */}
      {isCorrect && (
        <>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${50 + (Math.random() - 0.5) * 40}%`,
                top: '20%',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              {['🎉', '⭐', '✨', '🎊', '💫'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </>
      )}

      {/* Main Feedback */}
      <div className={`
        animate-bounce-in p-8 rounded-3xl shadow-2xl
        ${isCorrect ? 'bg-gradient-to-br from-green-400 to-emerald-500' : 'bg-gradient-to-br from-orange-400 to-red-500'}
        text-white transform scale-110
      `}>
        <div className="text-center">
          <div className="text-7xl mb-4 animate-pulse">
            {isCorrect ? '🎉' : '💪'}
          </div>
          <h2 className="text-4xl font-bold mb-2">
            {isCorrect ? 'Awesome!' : 'Keep Trying!'}
          </h2>
          {isCorrect && (
            <div className="flex items-center justify-center gap-2 text-2xl font-bold">
              <Star size={28} fill="currentColor" />
              <span>+{xpEarned} XP</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedFeedback;
