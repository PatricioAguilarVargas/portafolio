import React from 'react';
import placeholderImage from '@assets/images/placeholder.svg';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Calendar, Building, Rocket, ChevronRight } from 'lucide-react';
import { ProjectService } from '@services/projectService';
import { IMAGE_BASE_URL } from '@services/apiClient';
import { useI18n } from '@hooks/useI18n';
import SEO from '@components/SEO';
import Badge from '@components/ui/Badge';
import { cn } from '@utils/cn';

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useI18n();

    const { data: project, isLoading, error } = useQuery({
        queryKey: ['project', id],
        queryFn: () => ProjectService.getById(id),
        enabled: !!id
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                <p className="text-slate-500 font-black uppercase tracking-widest text-[10px] animate-pulse">{t('projects.loadingDetails')}</p>
            </div>
        );
    }

    if (error || !project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-950 p-6 text-center">
                <Rocket className="text-slate-300 mb-6" size={64} />
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter italic uppercase">{t('projects.not_found')}</h2>
                <p className="text-slate-500 mb-8 max-w-md">{t('projects.not_found_description')}</p>
                <Button onClick={() => navigate('/')} icon={ArrowLeft}>Back to Home</Button>
            </div>
        );
    }

    const imageUrl = project.has_custom_image == 1
        ? `${IMAGE_BASE_URL}?id=${project.id}`
        : (project.image_url || placeholderImage);

    const techs = project.technologies || [];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
            <SEO
                title={project.title}
                description={project.description.substring(0, 160)}
                image={imageUrl}
                type="article"
            />

            {/* Hero with Image - Legacy Style */}
            <div className="relative w-full h-[70vh] min-h-[500px]">
                <img
                    src={imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = placeholderImage; }}
                />
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
                <div className="absolute inset-0 flex items-end">
                    <div className="max-w-7xl mx-auto px-6 w-full pb-16">
                        <Link to="/#projects" className="inline-flex items-center text-white/70 hover:text-white mb-6 uppercase tracking-widest text-xs font-bold transition-colors group">
                            <ArrowLeft size={14} className="mr-2 group-hover:-translate-x-1 transition-transform" /> {t('projects.backCatalog')}
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">{project.title}</h1>
                        {project.trajectory_company && (
                            <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-sm mb-6">
                                <Building size={16} /> {project.trajectory_company}
                            </div>
                        )}
                        <div className="flex flex-wrap gap-3">
                            {techs.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 text-xs font-bold bg-emerald-500 text-white rounded-full uppercase tracking-wider flex items-center gap-2"
                                    title={tech.description || tech.name}
                                >
                                    {tech.image ? (
                                        tech.image.includes('fa-')
                                            ? <i className={tech.image}></i>
                                            : <img src={tech.image} className="w-4 h-4 object-cover rounded-full bg-white/20" alt="" />
                                    ) : null}
                                    {tech.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-tight italic">{t('projects.details_title')}</h3>
                        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                            <p>{project.description}</p>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">{t('projects.links')}</h4>
                            <div className="flex flex-col gap-4">
                                {project.project_url && (
                                    <a
                                        href={project.project_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-400 transition-all hover:scale-[1.02] shadow-lg shadow-emerald-500/20 uppercase tracking-widest text-xs"
                                    >
                                        <ExternalLink size={14} /> {t('projects.viewProject')}
                                    </a>
                                )}

                                {project.github_url && (
                                    <a
                                        href={project.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full py-4 bg-slate-800 dark:bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-all hover:scale-[1.02] uppercase tracking-widest text-xs border border-transparent dark:border-slate-700"
                                    >
                                        <Github size={14} /> {t('projects.github')}
                                    </a>
                                )}

                                {!project.project_url && !project.github_url && (
                                    <p className="text-sm text-slate-400 italic">{t('projects.no_links')}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default ProjectDetails;
