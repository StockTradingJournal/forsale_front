import React from 'react';
import { cn } from './utils';

interface GameButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'success' | 'info';
  size?: 'md' | 'lg';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function GameButton({ 
  variant = 'primary', 
  size = 'lg',
  icon,
  className,
  children,
  disabled,
  ...props 
}: GameButtonProps) {
  const baseStyles = 'font-black flex items-center justify-center gap-3 transition-all duration-200 active:translate-y-1';
  
  const variants = {
    primary: disabled 
      ? 'bg-gray-400 border-gray-500 text-gray-200 cursor-not-allowed' 
      : 'bg-[#6BB91A] border-[#1f3f0a] text-white shadow-[0_6px_0_#1f3f0a] hover:brightness-110 active:shadow-[0_2px_0_#1f3f0a]',
    success: disabled
      ? 'bg-gray-400 border-gray-500 text-gray-200 cursor-not-allowed'
      : 'bg-[#6BB91A] border-[#1f3f0a] text-white shadow-[0_6px_0_#1f3f0a] hover:brightness-110 active:shadow-[0_2px_0_#1f3f0a]',
    info: disabled
      ? 'bg-gray-400 border-gray-500 text-gray-200 cursor-not-allowed'
      : 'bg-[#2196F3] border-[#0D47A1] text-white shadow-[0_5px_0_#0D47A1] hover:brightness-110 active:shadow-[0_2px_0_#0D47A1]',
  };

  const sizes = {
    md: 'h-14 px-6 text-xl rounded-2xl border-[3px]',
    lg: 'h-20 px-8 text-[28px] rounded-3xl border-4',
  };

  return (
    <button
      disabled={disabled}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </button>
  );
}

