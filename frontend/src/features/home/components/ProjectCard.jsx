import React from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useI18n } from '@hooks/useI18n';
import { IMAGE_BASE_URL } from '@services/apiClient';
import Badge from '@components/ui/Badge';
import placeholderImage from '@assets/images/placeholder.svg';

const ProjectCard = ({ project }) => {
    const { t } = useI18n();

    const imageUrl = project.has_custom_image == 1
        ? `${IMAGE_BASE_URL}?id=${project.id}`
        : (project.image_url || placeholderImage);

    const MAX_DESCRIPTION_LENGTH = 200;
    const truncateDescription = (text) => {
        if (!text) return '';
        if (text.length <= MAX_DESCRIPTION_LENGTH) return text;
        return text.substring(0, MAX_DESCRIPTION_LENGTH).trim() + '...';
    };

    const getTechs = () => {
        let techs = [];
        try {
            if (typeof project.technologies === 'string' && (project.technologies.startsWith('[') || project.technologies.startsWith('{'))) {
                techs = JSON.parse(project.technologies);
            } else if (Array.isArray(project.technologies)) {
                techs = project.technologies;
            } else {
                techs = (project.technologies || "").split(',').filter(t => t.trim()).map(t => ({ name: t.trim() }));
            }
        } catch (e) {
            techs = (project.technologies || "").split(',').filter(t => t.trim()).map(t => ({ name: t.trim() }));
        }
        return techs.filter(t => t && t.name);
    };

    const techs = getTechs();

    return (
        <article className="bg-white dark:bg-slate-950 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 group h-full flex flex-col">
            <div className="relative h-56 overflow-hidden">
                <LazyLoadImage
                    src={imageUrl}
                    alt={project.title}
                    effect="blur"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    wrapperClassName="w-full h-full"
                    onError={(e) => { e.target.src = placeholderImage; }}
                />
                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4 backdrop-blur-sm">
                    {project.project_url && (
                        <a
                            href={project.project_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-110 hover:bg-emerald-400 transition-all duration-300 shadow-lg shadow-primary/30"
                            title="View Project"
                        >
                            <ExternalLink size={20} />
                        </a>
                    )}
                    {project.github_url && (
                        <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-110 hover:bg-emerald-400 transition-all duration-300 shadow-lg shadow-primary/30"
                            title="View Code"
                        >
                            <Github size={20} />
                        </a>
                    )}
                </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                    {techs.map((tech, idx) => (
                        <Badge
                            key={idx}
                            variant="primary"
                            icon={tech.image ? () => (
                                tech.image.includes('fa-') ? (
                                    <i className={tech.image}></i>
                                ) : (
                                    <img src={tech.image} className="w-3 h-3 object-cover rounded-full" alt={tech.name} />
                                )
                            ) : null}
                        >
                            {tech.name}
                        </Badge>
                    ))}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors tracking-tight">
                    {project.title}
                </h3>
                {project.trajectory_company && (
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-3">
                        @ {project.trajectory_company}
                    </p>
                )}
                <p className="text-slate-500 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-grow font-medium">
                    {truncateDescription(project.description)}
                </p>
                <Link
                    to={`/project/${project.id}`}
                    className="flex items-center text-primary text-[10px] font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform cursor-pointer"
                >
                    {t('projects.view_details')} <ArrowRight className="ml-2" size={12} />
                </Link>
            </div>
        </article>
    );
};

export default ProjectCard;
