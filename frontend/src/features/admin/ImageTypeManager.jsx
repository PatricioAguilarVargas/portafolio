import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Plus, Search, Edit, Trash2, Save, FileImage, Tag, Loader2 } from 'lucide-react';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';

// Services
import { ImageTypeService } from '@services/imageTypeService';
import { queryKeys } from '@services/queryKeys';

const imageTypeSchema = z.object({
    mime_type: z.string().min(3, 'MIME type is too short (e.g., image/jpeg)'),
    extension: z.string().min(2, 'Extension should be at least 2 chars (e.g., jpg)')
});

const ImageTypeManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingType, setEditingType] = useState(null);

    const { data: types = [], isLoading } = useQuery({
        queryKey: queryKeys.imageTypes,
        queryFn: ImageTypeService.getAll
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(imageTypeSchema),
        defaultValues: {
            mime_type: '',
            extension: ''
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingType) return ImageTypeService.update(editingType.id, data);
            return ImageTypeService.create(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.imageTypes });
            toast.success(editingType ? 'Image type updated' : 'Image type created');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: ImageTypeService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.imageTypes });
            toast.success('Image type deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filtered = useMemo(() => {
        return (types || []).filter(t =>
            t.mime_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.extension.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [types, searchTerm]);

    const openModal = (type = null) => {
        if (type) {
            setEditingType(type);
            reset({
                mime_type: type.mime_type,
                extension: type.extension
            });
        } else {
            setEditingType(null);
            reset({ mime_type: '', extension: '' });
        }
        setIsModalOpen(true);
    };

    const onSubmit = (data) => mutation.mutate(data);

    const handleDelete = (id) => {
        if (!window.confirm('Delete this image type?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        Image <span className="text-primary not-italic">Types</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage allowed file formats for uploads
                    </p>
                </div>

                <Button onClick={() => openModal()} icon={Plus}>
                    New Type
                </Button>
            </div>

            <Card hoverEffect={false} className="p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <FileImage className="text-primary" size={20} /> Allowed Extensions
                    </h2>
                    <Input
                        placeholder="Search type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 dark:bg-white/[0.02]">
                            <tr>
                                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">MIME Type</th>
                                <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Extension</th>
                                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={3} className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center opacity-40">
                                            <Loader2 className="animate-spin mb-2" size={24} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Indexing Formats...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="px-6 py-12 text-center text-xs font-bold text-slate-400 uppercase tracking-widest italic opacity-50">
                                        No results found in sectors
                                    </td>
                                </tr>
                            ) : (
                                filtered.map(type => (
                                    <tr key={type.id} className="group hover:bg-slate-50 dark:hover:bg-white/[0.01] transition-colors">
                                        <td className="px-6 py-4 font-bold text-sm tracking-tight text-slate-900 dark:text-white">{type.mime_type}</td>
                                        <td className="px-6 py-4 text-center">
                                            <Badge variant="primary">
                                                .{type.extension}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="secondary" size="sm" onClick={() => openModal(type)} className="p-2">
                                                    <Edit size={14} />
                                                </Button>
                                                <Button variant="danger" size="sm" onClick={() => handleDelete(type.id)} className="p-2">
                                                    <Trash2 size={14} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingType ? 'Edit Image Type' : 'New Image Type'}
                maxWidth="max-w-md"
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
                            Save Type
                        </Button>
                    </>
                )}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Input
                        label="MIME Type"
                        {...register('mime_type')}
                        error={errors.mime_type?.message}
                        placeholder="image/jpeg"
                        icon={FileImage}
                    />
                    <Input
                        label="Extension (without dot)"
                        {...register('extension')}
                        error={errors.extension?.message}
                        placeholder="jpg"
                        icon={Tag}
                    />
                </form>
            </Modal>
        </div>
    );
};

export default ImageTypeManager;
