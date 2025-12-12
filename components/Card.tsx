import React from 'react';
import { BaseProps } from '../types';

interface CardProps extends BaseProps {
  hoverable?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverable = false,
  onClick
}) => {
  return (
    <div 
      className={`
        bg-white rounded-2xl shadow-sm border border-slate-100 p-6
        ${hoverable ? 'hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;