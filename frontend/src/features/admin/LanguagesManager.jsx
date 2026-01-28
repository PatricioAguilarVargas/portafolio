
import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import {
    Plus, Search, Edit, Trash2, Save,
    Languages as LanguagesIcon, Loader2, BarChart
} from 'lucide-react';

import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';

import { LanguagesService } from '@services/languagesService';

const languageSchema = z.object({
    language: z.string().min(2, 'Language name is required'),
    proficiency: z.string().min(2, 'Proficiency is required'),
    orden: z.number().optional()
});

const LanguagesManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const { data: languages = [], isLoading } = useQuery({
        queryKey: ['languages'],
        queryFn: LanguagesService.getAll
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(languageSchema),
        defaultValues: {
            language: '',
            proficiency: '',
            orden: 0
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingItem) return LanguagesService.update(editingItem.id, data);
            return LanguagesService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['languages'] });
            toast.success(editingItem ? 'Language updated' : 'Language added');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: LanguagesService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['languages'] });
            toast.success('Language deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filteredItems = useMemo(() => {
        return languages.filter(item =>
            item.language.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [languages, searchTerm]);

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            reset({
                language: item.language,
                proficiency: item.proficiency,
                orden: item.orden || 0
            });
        } else {
            setEditingItem(null);
            reset({
                language: '',
                proficiency: '',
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
                        Languages <span className="text-primary not-italic">Manager</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage languages and proficiency
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search languages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                    <Button onClick={() => openModal()} icon={Plus}>
                        Add Language
                    </Button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="animate-spin text-primary" size={32} />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredItems.map((item) => (
                        <Card key={item.id} className="group relative p-6 flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform mb-4">
                                <LanguagesIcon size={24} />
                            </div>

                            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{item.language}</h3>
                            <span className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full text-xs font-bold text-slate-500 dark:text-slate-400 mb-6">
                                {item.proficiency}
                            </span>

                            <div className="flex gap-2 w-full justify-center">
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
                title={editingItem ? 'Edit Language' : 'Add Language'}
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
                        label="Language"
                        {...register('language')}
                        error={errors.language?.message}
                        icon={LanguagesIcon}
                        placeholder="e.g. English"
                    />
                    <Input
                        label="Proficiency"
                        {...register('proficiency')}
                        error={errors.proficiency?.message}
                        icon={BarChart}
                        placeholder="e.g. Native, B2, Advanced"
                    />
                </form>
            </Modal>
        </div>
    );
};

export default LanguagesManager;
