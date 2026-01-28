import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useI18n } from '../../../hooks/useI18n';
import { TechnologyService } from '../../../services/technologyService';
import { setTechnologies, setDataStart, setDataFailure } from '../../../store/slices/dataSlice';
import { Code } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const Skills = () => {
    const { t } = useI18n();
    const dispatch = useDispatch();
    const { technologies, projects, loading } = useSelector((state) => state.data);

    useEffect(() => {
        const fetchTechs = async () => {
            dispatch(setDataStart());
            try {
                const data = await TechnologyService.getAll();
                dispatch(setTechnologies(data));
            } catch (err) {
                dispatch(setDataFailure(err.message));
            }
        };

        if (technologies.length === 0) {
            fetchTechs();
        }
    }, [dispatch, technologies.length]);

    const filteredTechs = useMemo(() => {
        const usedTechNames = new Set();
        projects.forEach(p => {
            let pTechs = [];
            try {
                if (typeof p.technologies === 'string') {
                    if (p.technologies.startsWith('[') || p.technologies.startsWith('{')) {
                        pTechs = JSON.parse(p.technologies);
                    } else {
                        pTechs = p.technologies.split(',').map(t => ({ name: t.trim() }));
                    }
                } else if (Array.isArray(p.technologies)) {
                    pTechs = p.technologies;
                }
                pTechs.forEach(t => {
                    const name = t.name || t;
                    if (name) usedTechNames.add(name);
                });
            } catch (e) { }
        });

        const filtered = technologies.filter(tech => usedTechNames.has(tech.name));
        return Array.from(new Map(filtered.map(item => [item.name, item])).values());
    }, [technologies, projects]);

    if (loading && technologies.length === 0) {
        return (
            <section id="skills" className="py-24">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-32 h-32 bg-slate-200 dark:bg-slate-800 rounded-full mb-6"></div>
                    <div className="h-6 w-48 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
                </div>
            </section>
        );
    }

    return (
        <section id="skills" className="py-24 overflow-hidden relative group">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-6 mb-4">
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic transition-colors">
                                {t('skills.title')}
                            </h2>
                        </div>
                        <p className="text-slate-500 dark:text-slate-300 font-medium max-w-2xl transition-colors text-left">
                            {t('skills.subtitle')}
                        </p>
                    </motion.div>
                </div>

                <div className="relative max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.06)] dark:shadow-none border border-white dark:border-slate-800 p-8 md:p-12 hover:shadow-[0_32px_64px_-12px_rgba(5,150,105,0.08)] dark:hover:border-emerald-500/30 transition-all duration-500">
                    {filteredTechs.length > 0 ? (
                        <Swiper
                            modules={[Autoplay, Pagination]}
                            spaceBetween={30}
                            slidesPerView={1}
                            breakpoints={{
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            autoplay={{ delay: 3000, disableOnInteraction: false }}
                            pagination={{ clickable: true, el: '#skills-dots' }}
                            className="w-full"
                        >
                            {filteredTechs.map((tech) => (
                                <SwiperSlide key={tech.id}>
                                    <div className="bg-white dark:bg-slate-950 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 group h-full flex flex-col items-center text-center p-8 min-h-[300px]">
                                        <div className="mb-6 relative">
                                            <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                                {tech.image ? (
                                                    tech.image.includes('fa-') ? (
                                                        <i className={`${tech.image} text-4xl text-slate-700 dark:text-slate-200`}></i>
                                                    ) : (
                                                        <img src={tech.image} className="w-14 h-14 object-contain" alt={tech.name} />
                                                    )
                                                ) : (
                                                    <Code size={40} className="text-slate-400" />
                                                )}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">{tech.name}</h3>
                                        <p className="text-slate-500 dark:text-slate-300 text-sm leading-relaxed max-w-[200px] font-medium">
                                            {tech.description || ''}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    ) : (
                        <div className="text-center py-12 text-slate-500">No active skills found.</div>
                    )}
                </div>

                <div id="skills-dots" className="flex justify-center gap-2 mt-8"></div>
            </div>
        </section>
    );
};

export default Skills;
