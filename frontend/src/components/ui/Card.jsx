import React from 'react';

const Card = ({
    children,
    className = '',
    accent = false,
    hoverEffect = true
}) => {
    return (
        <div className={`
      bg-white dark:bg-card rounded-2xl p-6 border border-slate-200 dark:border-white/5 shadow-sm transition-all duration-300
      ${accent ? 'border-l-4 border-l-primary' : ''}
      ${hoverEffect ? 'hover:border-primary/20 hover:shadow-lg hover:-translate-y-1' : ''}
      ${className}
    `}>
            {children}
        </div>
    );
};

export default Card;
