import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useI18n } from '../../../hooks/useI18n';

const About = () => {
    const { t, language } = useI18n();
    const settings = useSelector((state) => state.data.settings);

    const years = (settings.years_experience || '5+').toString().replace('+', '');
    const aboutDescription = t('about.description').replace('{years}', years);

    const stats = [
        { label: t('about.years'), value: settings.years_experience || '0+' },
        { label: t('about.completed'), value: settings.projects_completed || '0+' },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden bg-white dark:bg-card transition-colors duration-500">
            {/* Background Glows */}
            <div className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-6 mb-4">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic transition-colors">
                            {t('about.title')}
                        </h2>
                    </div>
                    <p className="text-slate-500 dark:text-slate-300 font-medium max-w-2xl transition-colors">
                        {t('about.subtitle')}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-center pt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-2 md:order-1"
                    >
                        <div className="w-12 h-1.5 bg-primary rounded-full mb-8"></div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter transition-colors">
                            {t('about.heading')} <br />
                            <span className="text-primary">{t('about.headingAccent')}</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-6 font-medium transition-colors">
                            {aboutDescription}
                        </p>
                        <div className="flex flex-wrap gap-4 mt-10">
                            {stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="px-6 py-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex-grow basis-40 shadow-sm group hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="text-primary font-black text-3xl mb-1 group-hover:scale-110 transition-transform duration-300 origin-left">
                                        {stat.value}
                                    </div>
                                    <div className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 md:order-2 flex justify-center"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96 group">
                            <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-6 scale-95 blur-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-100"></div>
                            <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 border border-emerald-500/20 dark:border-emerald-500/10 rounded-3xl flex items-center justify-center shadow-lg overflow-hidden transition-all duration-500 group-hover:-rotate-3 group-hover:scale-[1.02]">
                                <Terminal className="text-8xl text-primary/5 dark:text-primary/10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
                                {/* Decorative code lines */}
                                <div className="absolute bottom-10 left-10 right-10 font-mono text-xs text-slate-400 dark:text-slate-500 space-y-2">
                                    <div className="flex gap-2"><span className="text-primary/40">const</span> <span className="text-slate-600 dark:text-slate-300">developer</span> = <span className="text-primary/40">new</span> <span className="text-slate-800 dark:text-white">Professional</span>();</div>
                                    <div className="flex gap-2"><span className="text-primary/40">await</span> <span className="text-slate-600 dark:text-slate-300">developer</span>.<span className="text-slate-800 dark:text-white">build</span>(<span className="text-emerald-600 dark:text-emerald-400">"Excellence"</span>);</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
