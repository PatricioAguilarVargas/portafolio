import React from 'react';

const Badge = ({
    children,
    variant = 'primary',
    className = '',
    icon: Icon
}) => {
    const variants = {
        primary: "bg-primary/10 text-primary border-primary/20",
        secondary: "bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10",
        danger: "bg-red-500/10 text-red-500 border-red-500/20",
        success: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
    };

    return (
        <span className={`
      inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest
      ${variants[variant]}
      ${className}
    `}>
            {Icon && <Icon size={12} />}
            {children}
        </span>
    );
};

export default Badge;
