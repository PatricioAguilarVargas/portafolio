import React from 'react';
import { cn } from '../../utils/cn';

const Input = ({
    label,
    error,
    icon: Icon,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={cn("space-y-1.5", containerClassName)}>
            {label && (
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                )}
                <input
                    className={cn(
                        "w-full py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl outline-none font-bold text-sm transition-all",
                        Icon ? 'pl-12 pr-4' : 'px-4',
                        error ? 'border-red-500 focus:ring-red-500/10' : 'border-slate-200 dark:border-slate-800 focus:border-primary focus:ring-4 focus:ring-primary/5',
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider ml-1 mt-1">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
