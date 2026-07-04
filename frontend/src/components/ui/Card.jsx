import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  glass = false,
  onClick,
}) => {
  const CardComponent = onClick ? motion.div : 'div';

  const baseStyles = `rounded-2xl p-6 border transition-all ${
    glass 
      ? 'glass' 
      : 'bg-white dark:bg-slate-800 border-slate-200/60 dark:border-slate-700/60 shadow-premium dark:shadow-premium-dark'
  }`;

  const animationProps = onClick || hoverEffect
    ? {
        whileHover: { y: -4, scale: 1.01, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' },
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <CardComponent
      onClick={onClick}
      className={`${baseStyles} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...animationProps}
    >
      {children}
    </CardComponent>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-4 flex items-center justify-between ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-slate-900 dark:text-slate-50 ${className}`}>{children}</h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-sm text-slate-500 dark:text-slate-400 mt-1 ${className}`}>{children}</p>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`text-sm text-slate-700 dark:text-slate-350 ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`mt-6 pt-4 border-t border-slate-100 dark:border-slate-750 flex items-center justify-end ${className}`}>{children}</div>
);

export default Card;
