import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Check, Save,
    Info, Image as ImageIcon, Code, Link as LinkIcon, Github, Upload, Loader2, Building
} from 'lucide-react';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';

// Services
import { ProjectService } from '@services/projectService';
import { TechnologyService } from '@services/technologyService';
import { TrajectoryService } from '@services/trajectoryService';
import { IMAGE_BASE_URL } from '@services/apiClient';
import { setProjects, setTechnologies, setDataStart, setDataFailure } from '@store/slices/dataSlice';

// Schema Validation
const projectSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    project_url: z.string().url('Invalid URL format').optional().or(z.literal('')),
    github_url: z.string().url('Invalid URL format').optional().or(z.literal('')),
    tech_ids: z.array(z.string()).min(1, 'Select at least one technology'),
    trajectory_id: z.string().optional().nullable()
});

const ProjectManager = () => {
    const dispatch = useDispatch();
    const { projects, technologies, loading } = useSelector((state) => state.data);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('details');
    const [editingProject, setEditingProject] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [trajectories, setTrajectories] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            title: '',
            description: '',
            project_url: '',
            github_url: '',
            tech_ids: [],
            trajectory_id: ''
        }
    });

    const selectedTechs = watch('tech_ids');

    useEffect(() => {
        const fetchData = async () => {
            dispatch(setDataStart());
            try {
                const [projectsData, techsData, trajData] = await Promise.all([
                    ProjectService.getAll(),
                    TechnologyService.getAll(),
                    TrajectoryService.getAll()
                ]);
                dispatch(setProjects(projectsData));
                dispatch(setTechnologies(techsData));
                setTrajectories(trajData || []);
            } catch (err) {
                dispatch(setDataFailure(err.message));
                toast.error('Failed to load data');
            }
        };
        fetchData();
    }, [dispatch]);

    const filteredProjects = useMemo(() => {
        return projects.filter(p =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [projects, searchTerm]);

    const openModal = (project = null) => {
        if (project) {
            setEditingProject(project);
            let techIds = [];
            try {
                if (typeof project.technologies === 'string') {
                    const parsed = JSON.parse(project.technologies);
                    techIds = parsed.map(t => (t.id || t).toString());
                } else if (Array.isArray(project.technologies)) {
                    techIds = project.technologies.map(t => (t.id || t).toString());
                }
            } catch (e) {
                console.warn('Error parsing techs', e);
            }

            reset({
                title: project.title,
                description: project.description,
                project_url: project.project_url || '',
                github_url: project.github_url || '',
                tech_ids: techIds,
                trajectory_id: project.trajectory_id || ''
            });

            setImageFile(null);
            if (project.has_custom_image == 1) {
                setImagePreview(`${IMAGE_BASE_URL}?id=${project.id}`);
            } else if (project.image_url) {
                setImagePreview(project.image_url);
            } else {
                setImagePreview(null);
            }
        } else {
            setEditingProject(null);
            reset({
                title: '',
                description: '',
                project_url: '',
                github_url: '',
                tech_ids: [],
                trajectory_id: ''
            });
            setImageFile(null);
            setImagePreview(null);
        }
        setActiveTab('details');
        setIsModalOpen(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (e) => setImagePreview(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleTechToggle = (techId) => {
        const techIdStr = techId.toString();
        const current = selectedTechs;
        const next = current.includes(techIdStr)
            ? current.filter(id => id !== techIdStr)
            : [...current, techIdStr];
        setValue('tech_ids', next, { shouldValidate: true });
    };

    const onFormSubmit = async (data) => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('project_url', data.project_url);
        formData.append('github_url', data.github_url);
        if (data.trajectory_id) {
            formData.append('trajectory_id', data.trajectory_id);
        }

        data.tech_ids.forEach(id => {
            formData.append('technologies[]', id);
        });

        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            if (editingProject) {
                await ProjectService.update(editingProject.id, formData);
                toast.success('Project updated successfully');
            } else {
                await ProjectService.create(formData);
                toast.success('Project created successfully');
            }
            setIsModalOpen(false);
            const projectsData = await ProjectService.getAll();
            dispatch(setProjects(projectsData));
        } catch (err) {
            toast.error('Error saving project: ' + err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;
        try {
            const promise = ProjectService.delete(id);
            toast.promise(promise, {
                loading: 'Deleting project...',
                success: 'Project deleted',
                error: (err) => 'Delete failed: ' + err.message
            });
            await promise;
            const projectsData = await ProjectService.getAll();
            dispatch(setProjects(projectsData));
        } catch (err) {
            // Error is handled by toast.promise
        }
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        Projects <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage your professional catalog
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        New Project
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProjects.map((project, idx) => (
                    <Card key={project.id} accent={true} className="flex flex-col group relative overflow-hidden">
                        <div className="absolute top-4 right-4 text-xs font-bold text-slate-300 dark:text-slate-600 opacity-50">#{idx + 1}</div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors pr-8">
                            {project.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-xs mb-6 line-clamp-2 font-medium">
                            {project.description}
                        </p>

                        <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100 dark:border-white/5">
                            <div className="flex gap-3">
                                {project.github_url && <Github size={16} className="text-slate-400 hover:text-primary cursor-pointer transition-colors" />}
                                {project.project_url && <LinkIcon size={16} className="text-slate-400 hover:text-primary cursor-pointer transition-colors" />}
                            </div>
                            <div className="flex gap-2">
                                <Button variant="secondary" size="sm" onClick={() => openModal(project)} className="p-2">
                                    <Edit size={14} />
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(project.id)} className="p-2">
                                    <Trash2 size={14} />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingProject ? 'Edit Project' : 'Add New Project'}
                maxWidth="max-w-2xl"
                footer={(
                    <>
                        <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            className="flex-1"
                            onClick={handleSubmit(onFormSubmit)}
                            isLoading={isSubmitting}
                            icon={Save}
                        >
                            Save Project
                        </Button>
                    </>
                )}
            >
                <div className="flex border-b border-slate-100 dark:border-white/5 mb-8 gap-6 -mt-8 -mx-8 px-8 bg-slate-50/50 dark:bg-white/[0.01]">
                    {[
                        { id: 'details', icon: Info, label: 'Details' },
                        { id: 'media', icon: ImageIcon, label: 'Media' },
                        { id: 'tech', icon: Code, label: 'Stack' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 py-4 text-xs font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === tab.id
                                ? 'text-primary border-primary'
                                : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-white'
                                }`}
                        >
                            <tab.icon size={14} /> {tab.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit(onFormSubmit)}>
                    {activeTab === 'details' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <Input
                                label="Title"
                                {...register('title')}
                                error={errors.title?.message}
                                required
                            />
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                                <textarea
                                    {...register('description')}
                                    rows={4}
                                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-sm resize-none ${errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'}`}
                                />
                                {errors.description && <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider ml-1">{errors.description.message}</p>}
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input
                                    label="Project URL"
                                    {...register('project_url')}
                                    error={errors.project_url?.message}
                                />
                                <Input
                                    label="GitHub URL"
                                    {...register('github_url')}
                                    error={errors.github_url?.message}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                                    <Building size={12} /> Trajectory / Company (Optional)
                                </label>
                                <select
                                    {...register('trajectory_id')}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-sm appearance-none"
                                >
                                    <option value="">Personal / Independent Project</option>
                                    {trajectories.map(t => (
                                        <option key={t.id} value={t.id}>
                                            {t.company} - {t.role} ({t.year})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {activeTab === 'media' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col items-center">
                                <div className="w-48 h-48 bg-white dark:bg-card rounded-2xl border border-slate-200 dark:border-white/5 flex items-center justify-center overflow-hidden mb-6 shadow-xl relative group">
                                    {imagePreview ? (
                                        <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                                    ) : (
                                        <ImageIcon size={48} className="text-slate-300" />
                                    )}
                                    <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                        <Upload className="text-white" size={24} />
                                    </label>
                                </div>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Supports JPG, PNG, WEBP</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'tech' && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {technologies.map(tech => (
                                        <button
                                            key={tech.id}
                                            type="button"
                                            onClick={() => handleTechToggle(tech.id)}
                                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left group ${selectedTechs.includes(tech.id.toString())
                                                ? 'bg-primary/10 border-primary text-primary shadow-sm'
                                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300'
                                                }`}
                                        >
                                            <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                                                {tech.image && (tech.image.includes('fa-') ? <i className={tech.image}></i> : <img src={tech.image} className="w-full h-full object-contain" alt={tech.name} />)}
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-wider truncate">{tech.name}</span>
                                            {selectedTechs.includes(tech.id.toString()) && <Check size={12} className="ml-auto" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {errors.tech_ids && <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider mt-2 ml-1">{errors.tech_ids.message}</p>}
                        </div>
                    )}
                </form>
            </Modal>
        </div >
    );
};

export default ProjectManager;
