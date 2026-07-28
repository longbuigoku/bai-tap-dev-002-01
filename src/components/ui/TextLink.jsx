import React from 'react';
import { cn } from '../../lib/utils';

export const TextLink = ({ onClick, children, className, href, target, rel, ...props }) => {
  const baseClasses = "text-left hover:text-primary transition-colors cursor-pointer flex items-center gap-1 group";
  
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={cn(baseClasses, className)}
        {...props}
      >
        {children}
      </a>
    );
  }
  
  return (
    <button
      onClick={onClick}
      className={cn(baseClasses, className)}
      {...props}
    >
      {children}
    </button>
  );
};
