import React from 'react';
import { cn } from './utils';

interface GameCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export function GameCard({ children, className, padding = 'md' }: GameCardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-[#F5E8DA] rounded-3xl border-4 border-[#2a2a2a] shadow-[0_6px_0_#2a2a2a]',
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

