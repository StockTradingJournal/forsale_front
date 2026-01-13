import React from 'react';
import { cn } from './utils';

interface GameInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  onIconClick?: () => void;
}

export function GameInput({ 
  className, 
  icon, 
  onIconClick,
  ...props 
}: GameInputProps) {
  return (
    <div className="relative w-full">
      <input
        className={cn(
          'w-full h-14 px-4 rounded-2xl bg-[#D8C9B5] text-[#2a2a2a] font-bold text-lg',
          'border-none shadow-[inset_0_3px_6px_rgba(0,0,0,0.25)] outline-none',
          'placeholder:text-[#6b5d4f] placeholder:font-semibold',
          icon && 'pr-14',
          className
        )}
        {...props}
      />
      {icon && (
        <button
          type="button"
          onClick={onIconClick}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#2196F3] rounded-xl flex items-center justify-center border-[3px] border-[#0D47A1] shadow-[0_4px_0_#0D47A1] hover:brightness-110 active:translate-y-0.5 active:shadow-[0_2px_0_#0D47A1] transition-all"
        >
          {icon}
        </button>
      )}
    </div>
  );
}

