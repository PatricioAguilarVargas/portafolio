import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useI18n } from '../../../hooks/useI18n';

const Hero = () => {
    const { t, language } = useI18n();
    const settings = useSelector((state) => state.data.settings);

    const siteTitle = settings[`site_title_${language}`] || settings['site_title'] || 'Patricio';
    const siteSubtitle = settings[`site_subtitle_${language}`] || settings['site_subtitle'] || t('hero.description');

    return (
        <section id="home" className="min-h-[90vh] flex flex-col items-center justify-center relative px-6 overflow-hidden transition-colors duration-500">
            {/* Background Glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative text-center z-10 max-w-5xl mx-auto"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/30 text-primary dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-6 hover:bg-primary/10 transition-colors uppercase">
                    {t('hero.greeting')}
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-tight transition-colors">
                    <span className="inline-block">{siteTitle}</span> <span className="text-primary capitalize inline-block ml-2">{t('brand.portfolio')}</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-500 dark:text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed transition-colors">
                    {siteSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                    <a
                        href="#projects"
                        className="px-10 py-4 bg-primary text-white rounded-xl font-bold hover:bg-emerald-600 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 shadow-xl shadow-primary/20 hover:shadow-primary/40"
                    >
                        {t('projects.view')}
                    </a>
                    <a
                        href="#/resume"
                        className="px-10 py-4 border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 rounded-xl font-bold hover:bg-emerald-500/10 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg backdrop-blur-sm"
                    >
                        {t('nav.cv')}
                    </a>
                    <a
                        href="#contact"
                        className="px-10 py-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
                    >
                        {t('nav.contact')}
                    </a>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 text-dark-muted flex flex-col items-center gap-3"
            >
                <div className="w-px h-12 bg-gradient-to-b from-primary/30 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
