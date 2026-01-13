import React from 'react';
import { cn } from './utils';

interface GameIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  size?: 'md' | 'lg';
}

export function GameIconButton({ 
  icon, 
  size = 'md',
  className,
  ...props 
}: GameIconButtonProps) {
  const sizes = {
    md: 'w-14 h-14',
    lg: 'w-16 h-16',
  };

  return (
    <button
      className={cn(
        'bg-[#42A5F5] rounded-2xl flex items-center justify-center',
        'border-4 border-[#0D47A1] shadow-[0_5px_0_#0D47A1]',
        'hover:brightness-110 active:translate-y-1 active:shadow-[0_2px_0_#0D47A1]',
        'transition-all duration-200 cursor-pointer',
        sizes[size],
        className
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

