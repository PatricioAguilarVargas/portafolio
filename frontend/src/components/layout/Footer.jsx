import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useI18n } from '../../hooks/useI18n';
import * as Icons from 'lucide-react';

const Footer = () => {
    const { t } = useI18n();
    const settings = useSelector((state) => state.data.settings);
    const currentYear = new Date().getFullYear();

    const socials = (settings.socials || []).filter(s => s.url && s.is_active);

    return (
        <footer className="bg-emerald-800 dark:bg-slate-950 border-t border-white/10 dark:border-slate-800 mt-auto transition-colors duration-300 ease-in-out">
            <div className="max-w-7xl mx-auto px-8 py-16">
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase italic">
                            {t('footer.ready')}
                        </h3>
                        <p className="text-slate-400 dark:text-slate-500 text-sm font-medium tracking-wide">
                            {t('footer.collab')}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex gap-4 border-l border-white/20 dark:border-white/10 pl-6">
                            {socials.map((social) => {
                                // Heuristic to map legacy icon_class to Lucide (if needed)
                                // For now, since we don't have a direct mapping, we'll use a generic icon or the icon_class as a fallback if it was a FontAwesome string
                                return (
                                    <a
                                        key={social.network_id}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 border border-white/10 text-white hover:bg-emerald-500 hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-emerald-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-emerald-500 dark:hover:text-white"
                                        title={social.name}
                                    >
                                        <i className={social.icon_class}></i>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-emerald-900 dark:bg-black py-8 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-bold text-white/60 uppercase tracking-[0.2em] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        © {currentYear} {t('footer.rights')}
                    </p>
                    <div className="flex gap-8">
                        <Link to="/privacy" className="text-[11px] font-black text-white hover:text-emerald-400 hover:tracking-widest transition-all duration-300 uppercase tracking-widest">
                            {t('footer.privacy')}
                        </Link>
                        <Link to="/terms" className="text-[11px] font-black text-white hover:text-emerald-400 hover:tracking-widest transition-all duration-300 uppercase tracking-widest">
                            {t('footer.terms')}
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
