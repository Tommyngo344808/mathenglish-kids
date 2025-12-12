import React from 'react';
import { BaseProps } from '../types';

interface ButtonProps extends BaseProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'fun' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  onClick,
  disabled = false,
  type = 'button',
  icon
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-1 active:shadow-none";
  
  // 3D Button Styles (border-b-4)
  const variants = {
    primary: "bg-primary text-white border-b-4 border-primary-dark hover:brightness-110 rounded-2xl shadow-lg",
    secondary: "bg-white text-slate-700 border-2 border-slate-200 border-b-4 hover:border-slate-300 rounded-2xl",
    outline: "bg-transparent border-2 border-primary text-primary rounded-2xl hover:bg-primary/5",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 rounded-xl border-none shadow-none active:translate-y-0",
    fun: "bg-fun-yellow text-white border-b-4 border-yellow-600 hover:brightness-110 rounded-2xl shadow-lg",
    success: "bg-fun-green text-white border-b-4 border-green-700 hover:brightness-110 rounded-2xl shadow-lg",
    danger: "bg-fun-red text-white border-b-4 border-red-700 hover:brightness-110 rounded-2xl shadow-lg",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-6 py-4 text-lg",
    xl: "px-8 py-5 text-xl min-w-[200px]",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;