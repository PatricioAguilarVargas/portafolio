import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Moon, Sun, Lock, ChevronRight } from 'lucide-react';
import { toggleTheme, setLanguage } from '../../features/ui/uiSlice';
import { useI18n } from '../../hooks/useI18n';
import { cn } from '@utils/cn';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { t, language } = useI18n();
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.ui.theme);
    const settings = useSelector((state) => state.data.settings);
    const location = useLocation();

    const siteTitle = settings[`site_title_${language}`] || settings['site_title'] || 'Patricio';
    const titleInitial = siteTitle.charAt(0).toUpperCase();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check immediately
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
    };

    const menuItems = [
        { name: 'Home', href: '#home' },
        { name: t('nav.about'), href: '#about' },
        { name: t('nav.projects'), href: '#projects' },
        { name: t('nav.trajectory'), href: '#trayectoria' },
        { name: t('nav.skills'), href: '#skills' },
        { name: t('nav.contact'), href: '#contact' },
        { name: t('nav.cv'), href: '/resume', isRoute: true },
    ];

    return (
        <>
            <nav className={cn(
                "fixed top-0 left-0 w-full z-[100] transition-all duration-500 border-b",
                isScrolled
                    ? "bg-emerald-950/95 dark:bg-slate-950/95 backdrop-blur-2xl py-3 shadow-xl border-transparent dark:border-slate-800"
                    : "bg-emerald-950 dark:bg-slate-950 py-6 border-transparent dark:border-slate-800"
            )}>
                <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="flex flex-col">
                            <span className="font-black text-lg leading-none tracking-tight transition-colors text-white">
                                {siteTitle}
                            </span>
                            <span className="text-primary dark:text-emerald-400 font-bold text-[9px] uppercase tracking-[0.25em] leading-none mt-1 group-hover:text-emerald-400 dark:group-hover:text-emerald-300 transition-colors">
                                {t('brand.portfolio')}
                            </span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {menuItems.map((item) => (
                            item.isRoute ? (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className="text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 text-white/70 hover:text-white dark:text-slate-400 dark:hover:text-white"
                                >
                                    {item.name}
                                </Link>
                            ) : (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 text-white/70 hover:text-white dark:text-slate-400 dark:hover:text-white"
                                >
                                    {item.name}
                                </a>
                            )
                        ))}
                        <Link
                            to="/admin"
                            className="ml-6 px-6 py-2.5 text-[10px] font-black rounded-full transition-all shadow-lg uppercase tracking-widest bg-white text-emerald-950 hover:bg-emerald-50 hover:scale-105 active:scale-95 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                        >
                            {t('nav.admin')}
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => dispatch(setLanguage(language === 'en' ? 'es' : 'en'))}
                            className="w-10 h-10 flex items-center justify-center rounded-xl border transition-all uppercase text-[10px] font-black tracking-widest hover:scale-105 active:scale-95 bg-white/10 border-white/10 text-white/70 hover:text-white hover:bg-white/20 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700"
                        >
                            {language === 'en' ? 'ES' : 'EN'}
                        </button>
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className="w-10 h-10 flex items-center justify-center rounded-xl border transition-all hover:scale-105 active:scale-95 bg-white/10 border-white/10 text-white/70 hover:text-white hover:bg-white/20 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            onClick={toggleMenu}
                            className="md:hidden p-2 rounded-lg transition-all text-slate-700 dark:text-white bg-slate-100 dark:bg-white/10"
                        >
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={cn(
                "fixed inset-0 z-[110] flex flex-col p-8 transition-all duration-500 md:hidden",
                isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none",
                "bg-slate-900 dark:bg-slate-950"
            )}>
                <div className="flex items-center justify-between mb-12">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white text-base font-bold">
                        {titleInitial}
                    </div>
                    <button
                        onClick={toggleMenu}
                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white hover:text-primary transition-all shadow-sm"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="flex flex-col gap-2 flex-grow overflow-y-auto">
                    {menuItems.map((item) => (
                        item.isRoute ? (
                            <Link
                                key={item.href}
                                to={item.href}
                                onClick={toggleMenu}
                                className="w-full px-6 py-4 rounded-2xl text-lg font-bold text-white/70 hover:text-white hover:bg-white/10 transition-all uppercase tracking-[0.2em] flex items-center justify-between group"
                            >
                                {item.name} <ChevronRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" size={16} />
                            </Link>
                        ) : (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={toggleMenu}
                                className="w-full px-6 py-4 rounded-2xl text-lg font-bold text-white/70 hover:text-white hover:bg-white/10 transition-all uppercase tracking-[0.2em] flex items-center justify-between group"
                            >
                                {item.name} <ChevronRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" size={16} />
                            </a>
                        )
                    ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10">
                    <Link
                        to="/admin"
                        onClick={toggleMenu}
                        className="w-full py-5 bg-emerald-600 dark:bg-white text-white dark:text-emerald-950 text-xs font-black rounded-2xl hover:bg-emerald-700 dark:hover:bg-emerald-50 transition-all shadow-xl flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
                    >
                        <Lock size={14} /> {t('nav.admin')}
                    </Link>
                </div>
            </div>
        </>
    );
};

export default Navbar;
