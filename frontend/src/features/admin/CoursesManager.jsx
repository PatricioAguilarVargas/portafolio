
import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Save,
    Award, Building, Loader2, Calendar
} from 'lucide-react';

import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';

import { CoursesService } from '@services/coursesService';

const courseSchema = z.object({
    name: z.string().min(2, 'Course name is too short'),
    institution: z.string().min(2, 'Institution name is too short'),
    year: z.string().min(4, 'Year is required'),
    description: z.string().optional(),
    orden: z.number().optional()
});

const CoursesManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const { data: courses = [], isLoading } = useQuery({
        queryKey: ['courses'],
        queryFn: CoursesService.getAll
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(courseSchema),
        defaultValues: {
            name: '',
            institution: '',
            year: '',
            description: '',
            orden: 0
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingItem) return CoursesService.update(editingItem.id, data);
            return CoursesService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
            toast.success(editingItem ? 'Course updated' : 'Course added');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: CoursesService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
            toast.success('Course deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filteredItems = useMemo(() => {
        return courses.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.institution.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [courses, searchTerm]);

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            reset({
                name: item.name,
                institution: item.institution,
                year: item.year,
                description: item.description || '',
                orden: item.orden || 0
            });
        } else {
            setEditingItem(null);
            reset({
                name: '',
                institution: '',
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
                        Courses <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Certifications and continuous learning
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        Add Course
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
                                <div className="w-12 h-12 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{item.name}</h3>
                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.year}</p>
                                </div>
                            </div>

                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mb-6 flex items-center gap-2">
                                <Building size={14} className="text-slate-400" />
                                {item.institution}
                            </p>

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
                title={editingItem ? 'Edit Course' : 'Add Course'}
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
                        label="Course Name"
                        {...register('name')}
                        error={errors.name?.message}
                        icon={Award}
                    />
                    <Input
                        label="Institution"
                        {...register('institution')}
                        error={errors.institution?.message}
                        icon={Building}
                    />
                    <Input
                        label="Year"
                        {...register('year')}
                        error={errors.year?.message}
                        icon={Calendar}
                        placeholder="e.g. 2023"
                    />
                </form>
            </Modal>
        </div>
    );
};

export default CoursesManager;
