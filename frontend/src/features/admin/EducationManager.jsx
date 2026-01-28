
import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Save,
    GraduationCap, Building, Loader2, Calendar, FileText
} from 'lucide-react';

import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';

import { EducationService } from '@services/educationService';

const educationSchema = z.object({
    degree: z.string().min(2, 'Degree is too short'),
    school: z.string().min(2, 'School name is too short'),
    year: z.string().min(4, 'Year is required'),
    description: z.string().optional(),
    orden: z.number().optional()
});

const EducationManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const { data: education = [], isLoading } = useQuery({
        queryKey: ['education'],
        queryFn: EducationService.getAll
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(educationSchema),
        defaultValues: {
            degree: '',
            school: '',
            year: '',
            description: '',
            orden: 0
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingItem) return EducationService.update(editingItem.id, data);
            return EducationService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['education'] });
            toast.success(editingItem ? 'Education updated' : 'Education added');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: EducationService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['education'] });
            toast.success('Education deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filteredItems = useMemo(() => {
        return education.filter(item =>
            item.degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.school.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [education, searchTerm]);

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            reset({
                degree: item.degree,
                school: item.school,
                year: item.year,
                description: item.description || '',
                orden: item.orden || 0
            });
        } else {
            setEditingItem(null);
            reset({
                degree: '',
                school: '',
                year: '',
                description: '',
                orden: 0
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
                        Education <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage your academic background
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search education..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        Add Education
                    </Button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="animate-spin text-primary" size={32} />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map((item) => (
                        <Card key={item.id} className="group relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                                    <GraduationCap size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{item.degree}</h3>
                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.year}</p>
                                </div>
                            </div>

                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mb-2 flex items-center gap-2">
                                <Building size={14} className="text-slate-400" />
                                {item.school}
                            </p>

                            {item.description && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 leading-relaxed">
                                    {item.description}
                                </p>
                            )}

                            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-white/5 mt-auto">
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
                title={editingItem ? 'Edit Education' : 'Add Education'}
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
                            {editingItem ? 'Update' : 'Save'}
                        </Button>
                    </>
                )}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Input
                        label="Degree / Certificate"
                        {...register('degree')}
                        error={errors.degree?.message}
                        icon={GraduationCap}
                        placeholder="e.g. Bachelor in Computer Science"
                    />
                    <Input
                        label="School / University"
                        {...register('school')}
                        error={errors.school?.message}
                        icon={Building}
                        placeholder="e.g. University of Technology"
                    />
                    <Input
                        label="Year / Period"
                        {...register('year')}
                        error={errors.year?.message}
                        icon={Calendar}
                        placeholder="e.g. 2018 - 2022"
                    />
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description (Optional)</label>
                        <div className="relative">
                            <FileText className="absolute left-4 top-4 text-slate-300" size={16} />
                            <textarea
                                {...register('description')}
                                rows={3}
                                className={`w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl outline-none font-medium text-sm resize-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all ${errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'}`}
                                placeholder="Any additional details..."
                            />
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default EducationManager;
