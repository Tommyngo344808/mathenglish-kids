import React from 'react';
import { get3DImage } from '../utils/imageMapper';

interface Emoji3DProps {
  emoji: string;
  size?: number;
  className?: string;
}

const Emoji3D: React.FC<Emoji3DProps> = ({ emoji, size = 64, className = '' }) => {
  const imageUrl = get3DImage(emoji);
  
  // If no mapping found, return emoji as text
  if (imageUrl === emoji) {
    return <span className={`text-${size}px ${className}`}>{emoji}</span>;
  }
  
  return (
    <img 
      src={imageUrl} 
      alt={emoji}
      className={`inline-block ${className}`}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
        filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
      }}
      loading="lazy"
    />
  );
};

export default Emoji3D;

// Helper component to render multiple emojis
export const EmojiGroup: React.FC<{ 
  emojis: string; 
  size?: number;
  gap?: number;
  className?: string;
}> = ({ emojis, size = 64, gap = 8, className = '' }) => {
  // Extract individual emojis
  const emojiRegex = /(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/gu;
  const emojiArray = emojis.match(emojiRegex) || [];
  
  return (
    <div className={`flex items-center justify-center flex-wrap ${className}`} style={{ gap: `${gap}px` }}>
      {emojiArray.map((emoji, index) => (
        <Emoji3D key={index} emoji={emoji} size={size} />
      ))}
    </div>
  );
};
