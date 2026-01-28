import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Save,
    Code as CodeIcon, Loader2, Tag, Layers
} from 'lucide-react';

import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';

import { TechnologyService } from '@services/technologyService';
import { queryKeys } from '@services/queryKeys';

const techSchema = z.object({
    name: z.string().min(2, 'Name is too short'),
    type: z.enum(['HARD', 'SOFT', 'TOOL']),
    description: z.string().optional().or(z.literal('')),
    image: z.string().optional().or(z.literal(''))
});

const TechnologiesManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('ALL'); // ALL, HARD, SOFT
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTech, setEditingTech] = useState(null);

    const { data: technologies = [], isLoading } = useQuery({
        queryKey: queryKeys.technologies,
        queryFn: () => TechnologyService.getAll()
    });

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(techSchema),
        defaultValues: {
            name: '',
            type: 'HARD',
            description: '',
            image: ''
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingTech) return TechnologyService.update(editingTech.id, data);
            return TechnologyService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.technologies });
            toast.success(editingTech ? 'Technology updated' : 'Technology created');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: TechnologyService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.technologies });
            toast.success('Technology removed');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filteredTechs = useMemo(() => {
        return (technologies || [])
            .filter(tech => {
                const matchesSearch = tech.name.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesType = selectedType === 'ALL' || tech.type === selectedType;
                return matchesSearch && matchesType;
            });
    }, [technologies, searchTerm, selectedType]);

    const openModal = (tech = null) => {
        if (tech) {
            setEditingTech(tech);
            reset({
                name: tech.name,
                type: tech.type || 'HARD',
                description: tech.description || '',
                image: tech.image || ''
            });
        } else {
            setEditingTech(null);
            reset({ name: '', type: 'HARD', description: '', image: '' });
        }
        setIsModalOpen(true);
    };

    const onSubmit = (data) => mutation.mutate(data);

    const handleDelete = (id) => {
        if (!window.confirm('Delete technology?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        Skills <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage Hard & Soft Skills
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search skill..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        New Skill
                    </Button>
                </div>
            </div>

            {/* Type Filter Tabs */}
            <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-white/10 pb-1 overflow-x-auto custom-scrollbar">
                {['ALL', 'HARD', 'SOFT', 'TOOL'].map(type => (
                    <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors border-b-2 ${selectedType === type
                            ? 'border-primary text-primary'
                            : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                            }`}
                    >
                        {type === 'ALL' ? 'All Skills' : `${type} Skills`}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 opacity-50">
                    <Loader2 className="animate-spin mb-4 text-primary" size={32} />
                    <p className="text-[10px] font-black uppercase tracking-widest">Scanning Skills...</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredTechs.map((tech) => (
                        <Card key={tech.id} className="text-center group relative h-full flex flex-col items-center justify-between p-6 min-h-[220px]">
                            <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${tech.type === 'SOFT' ? 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400' : tech.type === 'TOOL' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-400'
                                }`}>
                                {tech.type === 'SOFT' ? 'SOFT' : (tech.type === 'TOOL' ? 'TOOL' : 'HARD')}
                            </div>

                            <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform mt-2">
                                {tech.image ? (
                                    tech.image.includes('fa-')
                                        ? <i className={`${tech.image} text-2xl text-slate-600 dark:text-white`}></i>
                                        : <img src={tech.image} className="w-10 h-10 object-contain" alt={tech.name} />
                                ) : (
                                    <CodeIcon className="text-slate-300" size={24} />
                                )}
                            </div>

                            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4 truncate">{tech.name}</h3>

                            <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                <Button variant="secondary" size="sm" onClick={() => openModal(tech)} className="p-1.5">
                                    <Edit size={12} />
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(tech.id)} className="p-1.5">
                                    <Trash2 size={12} />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingTech ? 'Edit Skill' : 'Add Skill'}
                maxWidth="max-w-md"
                footer={(
                    <Button
                        className="w-full"
                        onClick={handleSubmit(onSubmit)}
                        isLoading={mutation.isPending}
                        icon={Save}
                    >
                        Save Skill
                    </Button>
                )}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Type Selector */}
                    <div className="grid grid-cols-2 gap-4">
                        <label className={`cursor-pointer border-2 rounded-xl p-3 text-center transition-all ${watch('type') === 'HARD' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}>
                            <input type="radio" value="HARD" {...register('type')} className="hidden" />
                            <span className="text-xs font-black uppercase tracking-wider">Hard Skill</span>
                        </label>
                        <label className={`cursor-pointer border-2 rounded-xl p-3 text-center transition-all ${watch('type') === 'SOFT' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}>
                            <input type="radio" value="SOFT" {...register('type')} className="hidden" />
                            <span className="text-xs font-black uppercase tracking-wider">Soft Skill</span>
                        </label>
                        <label className={`cursor-pointer border-2 rounded-xl p-3 text-center transition-all ${watch('type') === 'TOOL' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}>
                            <input type="radio" value="TOOL" {...register('type')} className="hidden" />
                            <span className="text-xs font-black uppercase tracking-wider">Tool</span>
                        </label>
                    </div>

                    <Input
                        label="Name"
                        {...register('name')}
                        error={errors.name?.message}
                        icon={Tag}
                    />

                    <Input
                        label="Icon/Image Path"
                        {...register('image')}
                        error={errors.image?.message}
                        placeholder="fa-brands fa-react or /assets/custom-icon.png"
                        icon={CodeIcon}
                        className="font-mono text-xs"
                    />

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                        <textarea
                            {...register('description')}
                            rows={3}
                            className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl outline-none font-medium text-sm resize-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all ${errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'}`}
                        />
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TechnologiesManager;
