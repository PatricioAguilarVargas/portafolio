import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    icon: Icon,
    className = '',
    ...props
}) => {
    const variants = {
        primary: "bg-primary text-white hover:bg-emerald-600 shadow-lg shadow-primary/20",
        secondary: "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10",
        danger: "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white",
        ghost: "bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5",
        outline: "border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary"
    };

    const sizes = {
        sm: "px-4 py-2 text-[10px]",
        md: "px-6 py-3 text-[10px]",
        lg: "px-8 py-4 text-xs"
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center font-bold uppercase tracking-widest transition-all rounded-xl disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="animate-spin mr-2" size={14} />
            ) : Icon ? (
                <Icon className="mr-2" size={14} />
            ) : null}
            {children}
        </button>
    );
};

export default Button;
