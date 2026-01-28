import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Building } from 'lucide-react';
import { useI18n } from '@hooks/useI18n';
import apiClient, { API_BASE_URL } from '@services/apiClient';
import { setTrajectory, setDataStart, setDataFailure } from '@store/slices/dataSlice';

const Trayectoria = () => {
    const { t, language } = useI18n();
    const dispatch = useDispatch();
    const { trajectory, settings, loading } = useSelector((state) => state.data);
    const [activeIndex, setActiveIndex] = useState(0);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const fetchTrajectory = async () => {
            dispatch(setDataStart());
            try {
                const response = await apiClient.get('/trajectory');
                dispatch(setTrajectory(response.data));
            } catch (err) {
                dispatch(setDataFailure(err.message));
            }
        };

        if (trajectory.length === 0) {
            fetchTrajectory();
        }
    }, [dispatch, trajectory.length]);

    const activeItem = trajectory[activeIndex] || trajectory[0] || null;

    useEffect(() => {
        setImageError(false);
    }, [activeIndex]);

    const heading = settings[`trajectory_heading_${language}`] || settings['trajectory_heading'] || t('trajectory.heading');
    const headingAccent = settings[`trajectory_heading_accent_${language}`] || settings['trajectory_heading_accent'] || t('trajectory.headingAccent');
    const description = settings[`trajectory_description_${language}`] || settings['trajectory_description'] || t('trajectory.description');

    if (!activeItem && loading) {
        return <section id="trayectoria" className="py-24 min-h-[500px] flex items-center justify-center">Loading...</section>;
    }

    return (
        <section id="trayectoria" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-500 min-h-[500px]">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-6 mb-4"
                    >
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic transition-colors">
                            {t('trajectory.title')}
                        </h2>
                        <div className="h-[1px] flex-grow bg-emerald-500/20 dark:bg-emerald-500/40"></div>
                    </motion.div>
                    <p className="text-slate-500 dark:text-slate-300 font-medium max-w-2xl transition-colors text-left">
                        {t('trajectory.subtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-stretch pt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="order-1 flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-12 h-1.5 bg-primary rounded-full mb-8"></div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter transition-colors">
                                {heading} <br />
                                <span className="text-primary">{headingAccent}</span>
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium transition-colors mb-12">
                                {description}
                            </p>

                            <div className="relative pt-4 overflow-x-auto pb-4 custom-scrollbar">
                                <div className="flex items-center gap-6 relative z-10 w-max pr-6">
                                    {trajectory.map((item, idx) => {
                                        const yearLabel = (item.year && typeof item.year === 'string') ? item.year.split(' ')[0] : 'N/A';
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => setActiveIndex(idx)}
                                                className={`group relative cursor-pointer timeline-year py-2 whitespace-nowrap outline-none`}
                                            >
                                                <div className={`text-lg md:text-xl font-bold tracking-wider transition-all duration-300 ${idx === activeIndex
                                                    ? 'text-slate-900 dark:text-white scale-110 border-b-2 border-primary'
                                                    : 'text-emerald-600 dark:text-emerald-400 hover:text-primary hover:scale-105 opacity-70 hover:opacity-100'
                                                    }`}>
                                                    {yearLabel}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="order-2 flex flex-col h-full min-h-[400px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeItem?.id || 'empty'}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                                className="relative w-full shadow-xl bg-slate-50 dark:bg-slate-900 border border-emerald-500 rounded-3xl overflow-hidden flex flex-col justify-center h-full group p-8 md:p-16"
                            >
                                {activeItem ? (
                                    <div className="relative z-10 text-center">
                                        <div className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
                                            {activeItem.year || 'N/A'}
                                        </div>

                                        <div className="flex justify-center items-center gap-4 mb-4">
                                            <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                                                {activeItem.company}
                                            </h3>
                                            {activeItem.has_logo == 1 && !imageError ? (
                                                <img
                                                    src={`${API_BASE_URL}/trajectory/image?id=${activeItem.id}`}
                                                    className="h-10 md:h-12 w-auto object-contain"
                                                    alt={`${activeItem.company} logo`}
                                                    onError={() => setImageError(true)}
                                                />
                                            ) : (
                                                <Building size={32} className="text-primary dark:text-slate-600" />
                                            )}
                                        </div>

                                        <div className="text-lg md:text-xl font-bold text-slate-500 dark:text-slate-400 mb-8">
                                            {activeItem.role}
                                        </div>

                                        <div className="h-px w-full bg-slate-200 dark:bg-slate-800 mb-8 mx-auto max-w-[60%]"></div>

                                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium">
                                            {activeItem.description}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="text-center text-slate-500 italic">No data available</div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trayectoria;
