import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Code, Settings, PieChart, Activity, ExternalLink, Box } from 'lucide-react';

// Services
import { ProjectService } from '@services/projectService';
import { TechnologyService } from '@services/technologyService';
import { TrajectoryService } from '@services/trajectoryService';
import { queryKeys } from '@services/queryKeys';

const Dashboard = () => {
    const navigate = useNavigate();

    const { data: projects = [] } = useQuery({ queryKey: queryKeys.projects, queryFn: ProjectService.getAll });
    const { data: technologies = [] } = useQuery({ queryKey: queryKeys.technologies, queryFn: TechnologyService.getAll });
    const { data: trajectory = [] } = useQuery({ queryKey: queryKeys.trajectory, queryFn: TrajectoryService.getAll });

    const stats = [
        { label: 'Proyectos', value: projects.length, icon: Box, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        { label: 'Trayectoria', value: trajectory.length, icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Tecnologías', value: technologies.length, icon: Code, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    ];

    const actions = [
        { label: 'Proyectos', path: '/admin/projects', icon: Box },
        { label: 'Experiencia', path: '/admin/trajectory', icon: Briefcase },
        { label: 'Tecnologías', path: '/admin/technologies', icon: Code },
        { label: 'Ajustes', path: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-none">
                        System <span className="text-primary not-italic">Overview</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">
                        Operational intelligence & control center
                    </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-white/5 rounded-full">
                    <Activity size={14} className="text-primary animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">System Live</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white dark:bg-slate-950/50 p-8 rounded-[2rem] border border-slate-100 dark:border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden"
                    >
                        <div className="flex items-start justify-between relative z-10">
                            <div className={`p-5 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                <stat.icon size={28} />
                            </div>
                            <div className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                                {stat.value}
                            </div>
                        </div>
                        <div className="mt-8 relative z-10">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                {stat.label}
                            </div>
                            <div className="h-1 w-12 bg-primary/20 rounded-full mt-2 group-hover:w-full transition-all duration-700"></div>
                        </div>

                        {/* Abstract background element */}
                        <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                            <stat.icon size={120} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <section className="bg-slate-50 dark:bg-white/[0.01] rounded-[2.5rem] p-10 border border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                        <PieChart size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-tight italic">
                        Quick <span className="text-primary">Navigation</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {actions.map((action) => (
                        <button
                            key={action.path}
                            onClick={() => navigate(action.path)}
                            className="group flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 text-left"
                        >
                            <div className="flex items-center gap-4">
                                <action.icon size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                    {action.label}
                                </span>
                            </div>
                            <ExternalLink size={14} className="text-slate-200 dark:text-slate-800 group-hover:text-primary transition-colors" />
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
