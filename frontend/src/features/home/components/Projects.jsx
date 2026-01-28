import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../../../hooks/useI18n';
import { ProjectService } from '../../../services/projectService';
import { setProjects, setDataStart, setDataFailure } from '../../../store/slices/dataSlice';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const { t } = useI18n();
    const dispatch = useDispatch();
    const { projects, loading, error } = useSelector((state) => state.data);
    const [activeFilters, setActiveFilters] = useState(new Set());

    useEffect(() => {
        const fetchProjects = async () => {
            dispatch(setDataStart());
            try {
                const data = await ProjectService.getAll();
                dispatch(setProjects(data));
            } catch (err) {
                dispatch(setDataFailure(err.message));
            }
        };

        if (projects.length === 0) {
            fetchProjects();
        }
    }, [dispatch, projects.length]);

    const uniqueTechs = useMemo(() => {
        const techs = new Set();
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
                    if (name) techs.add(name);
                });
            } catch (e) { }
        });
        return Array.from(techs).sort();
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (activeFilters.size === 0) return projects;
        return projects.filter(p => {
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
            } catch (e) { return false; }

            return pTechs.some(t => activeFilters.has(t.name || t));
        });
    }, [projects, activeFilters]);

    const toggleFilter = (tech) => {
        const nextFilters = new Set(activeFilters);
        if (!tech) {
            nextFilters.clear();
        } else {
            if (nextFilters.has(tech)) {
                nextFilters.delete(tech);
            } else {
                nextFilters.add(tech);
            }
        }
        setActiveFilters(nextFilters);
    };

    if (loading) {
        return (
            <section id="projects" className="py-24 min-h-[50vh] flex items-center justify-center">
                <div className="loading text-center font-bold text-emerald-900 dark:text-emerald-400">
                    {t('projects.loading')}
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="projects" className="py-24">
                <p className="text-center font-bold text-red-500">{t('projects.error')}</p>
            </section>
        );
    }

    return (
        <section id="projects" className="py-24 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
                    >
                        <div>
                            <div className="flex items-center gap-6 mb-4">
                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                                    {t('projects.title')}
                                </h2>
                            </div>
                            <p className="text-slate-500 dark:text-slate-300 font-medium max-w-2xl">
                                {t('projects.subtitle')}
                            </p>
                        </div>
                    </motion.div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => toggleFilter(null)}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeFilters.size === 0
                                ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 hover:text-emerald-500'
                                }`}
                        >
                            {t('projects.filter_all')}
                        </button>
                        {uniqueTechs.map(tech => (
                            <button
                                key={tech}
                                onClick={() => toggleFilter(tech)}
                                className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeFilters.has(tech)
                                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 hover:text-emerald-500'
                                    }`}
                            >
                                {tech}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="bg-white dark:bg-slate-900 rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.06)] dark:shadow-none border border-white dark:border-slate-800 p-8 md:p-12 hover:shadow-[0_32px_64px_-12px_rgba(5,150,105,0.08)] dark:hover:border-emerald-500/30 transition-all duration-500"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ProjectCard project={project} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {filteredProjects.length === 0 && (
                            <div className="col-span-full text-center text-slate-400 py-12">
                                {t('projects.none')}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
