import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Save,
    Building, User, FileText, Loader2, Calendar, X, Hash
} from 'lucide-react';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';

// Services
import { TrajectoryService } from '@services/trajectoryService';
import { queryKeys } from '@services/queryKeys';

const trajectorySchema = z.object({
    company: z.string().min(2, 'Company name is too short'),
    role: z.string().min(2, 'Role is too short'),
    year: z.string().min(4, 'Year/Period is required'),
    description: z.string().min(5, 'Description is too short').optional().or(z.literal('')),
    orden: z.coerce.number().int().default(0),
    items: z.array(z.object({
        content: z.string().min(1, 'Item cannot be empty')
    })).default([]),
    has_logo: z.boolean().default(false)
});

const TrajectoryManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [activeTab, setActiveTab] = useState('DETAILS');

    const { data: trajectory = [], isLoading } = useQuery({
        queryKey: queryKeys.trajectory,
        queryFn: TrajectoryService.getAll
    });

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(trajectorySchema),
        defaultValues: {
            company: '',
            role: '',
            year: '',
            description: '',
            items: [],
            has_logo: false
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingItem) return TrajectoryService.update(editingItem.id, data);
            return TrajectoryService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.trajectory });
            toast.success(editingItem ? 'Entry updated' : 'Entry created');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving entry: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: TrajectoryService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.trajectory });
            toast.success('Entry deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filteredItems = useMemo(() => {
        return trajectory.filter(item =>
            item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.role.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [trajectory, searchTerm]);

    const openModal = (item = null) => {
        setActiveTab('DETAILS');
        if (item) {
            setEditingItem(item);
            reset({
                company: item.company,
                role: item.role,
                year: item.year,
                description: item.description || '',
                items: (item.items || []).map(i => ({ content: i.content || i })),
                orden: item.orden || 0,
                has_logo: item.has_logo == 1
            });
        } else {
            setEditingItem(null);
            reset({
                company: '',
                role: '',
                year: '',
                description: '',
                items: [],
                orden: 0,
                has_logo: false
            });
        }
        setIsModalOpen(true);
    };

    const onSubmit = (data) => mutation.mutate(data);

    const handleDelete = (id) => {
        if (!window.confirm('Delete this entry?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        Trajectory <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage your professional timeline
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search trajectory..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        Add Entry
                    </Button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 opacity-50">
                    <Loader2 className="animate-spin mb-4 text-primary" size={32} />
                    <p className="text-[10px] font-black uppercase tracking-widest">Loading Galaxy...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map((item) => (
                        <Card key={item.id} className="group relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Building size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{item.company}</h3>
                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.year}</p>
                                </div>
                            </div>

                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">{item.role}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 leading-relaxed">{item.description}</p>

                            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-white/5">
                                <Button variant="secondary" size="sm" onClick={() => openModal(item)} className="p-2">
                                    <Edit size={14} />
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(item.id)} className="p-2">
                                    <Trash2 size={14} />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingItem ? 'Edit Entry' : 'Add New Entry'}
                maxWidth="max-w-lg"
                footer={(
                    <>
                        <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            className="flex-1"
                            onClick={handleSubmit(onSubmit)}
                            isLoading={mutation.isPending}
                            icon={Save}
                        >
                            {editingItem ? 'Update' : 'Save'} Entry
                        </Button>
                    </>
                )}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Tabs Navigation */}
                    <div className="flex border-b border-slate-100 dark:border-white/5 -mx-6 px-6 mb-6">
                        <button
                            type="button"
                            onClick={() => setActiveTab('DETAILS')}
                            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'DETAILS' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                        >
                            Details
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('ACCOMPLISHMENTS')}
                            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'ACCOMPLISHMENTS' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                        >
                            Logros
                        </button>
                    </div>

                    {activeTab === 'DETAILS' ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Role / Position"
                                    {...register('role')}
                                    error={errors.role?.message}
                                    icon={User}
                                />
                                <Input
                                    label="Company / Institution"
                                    {...register('company')}
                                    error={errors.company?.message}
                                    icon={Building}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Year / Period"
                                    {...register('year')}
                                    error={errors.year?.message}
                                    placeholder="e.g. 2023 - Present"
                                    icon={Calendar}
                                />
                                <Input
                                    label="Display Order"
                                    type="number"
                                    {...register('orden')}
                                    error={errors.orden?.message}
                                    icon={Hash}
                                />
                            </div>
                            <div className="space-y-1.5 pt-4 border-t border-slate-100 dark:border-white/5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Building size={12} /> Company Context (Optional)
                                </label>
                                <textarea
                                    {...register('description')}
                                    rows={4}
                                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl outline-none font-medium text-xs resize-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all ${errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'}`}
                                    placeholder="Briefly describe the company or general role bio..."
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/5">
                                <div className="flex items-center justify-between ml-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <FileText size={12} /> Key Accomplishments / Impact
                                    </label>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => append({ content: '' })}
                                        className="h-7 text-[9px] uppercase tracking-widest px-2"
                                    >
                                        <Plus size={10} className="mr-1" /> Add Achievement
                                    </Button>
                                </div>

                                <div className="space-y-3 max-h-68 overflow-y-auto pr-2 custom-scrollbar">
                                    {fields.map((field, index) => (
                                        <div key={field.id} className="group flex gap-2">
                                            <div className="flex-1 relative">
                                                <textarea
                                                    {...register(`items.${index}.content`)}
                                                    rows={1}
                                                    placeholder="Developed a system for..."
                                                    className={`w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg outline-none font-medium text-xs focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all resize-none ${errors.items?.[index]?.content ? 'border-red-500' : ''}`}
                                                    onInput={(e) => {
                                                        e.target.style.height = 'auto';
                                                        e.target.style.height = e.target.scrollHeight + 'px';
                                                    }}
                                                />
                                                {errors.items?.[index]?.content && (
                                                    <p className="text-[8px] text-red-500 font-bold uppercase mt-0.5 ml-1">
                                                        {errors.items[index].content.message}
                                                    </p>
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => remove(index)}
                                                className="h-8 w-8 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}

                                    {fields.length === 0 && (
                                        <div className="py-8 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-400 opacity-50">
                                            <FileText size={20} className="mb-2" />
                                            <p className="text-[10px] font-bold uppercase tracking-widest">No accomplishments added yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    )}
                </form>
            </Modal>
        </div>
    );
};

export default TrajectoryManager;
