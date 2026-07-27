import React from 'react';
import { cn } from '../../lib/utils';

export const FilterPill = ({ active, children, onClick, className, ...props }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-full transition-all cursor-pointer",
        active ? "bg-primary text-white shadow-sm" : "text-muted hover:text-ink",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
