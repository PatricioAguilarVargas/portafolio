import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Plus, Search, Edit, Trash2, Save, Share2, Loader2 } from 'lucide-react';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';

// Services
import { SocialService } from '@services/socialService';
import { queryKeys } from '@services/queryKeys';

const networkSchema = z.object({
    name: z.string().min(2, 'Name is too short'),
    icon_class: z.string().min(2, 'Icon class is required (e.g., fab fa-github)'),
    orden: z.coerce.number().default(0),
    is_active: z.coerce.number().default(1)
});

const SocialNetworkManager = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingNet, setEditingNet] = useState(null);

    const { data: networks = [], isLoading } = useQuery({
        queryKey: queryKeys.socialNetworks,
        queryFn: SocialService.getNetworks
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(networkSchema),
        defaultValues: {
            name: '',
            icon_class: '',
            orden: 0,
            is_active: 1
        }
    });

    const mutation = useMutation({
        mutationFn: (data) => {
            if (editingNet) return SocialService.updateNetwork(editingNet.id, data);
            return SocialService.createNetwork(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socialNetworks });
            toast.success(editingNet ? 'Network updated' : 'Network created');
            setIsModalOpen(false);
        },
        onError: (err) => {
            toast.error('Error saving: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: SocialService.deleteNetwork,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socialNetworks });
            toast.success('Network deleted');
        },
        onError: (err) => {
            toast.error('Delete failed: ' + err.message);
        }
    });

    const filtered = useMemo(() => {
        return (networks || []).filter(n => n.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [networks, searchTerm]);

    const openModal = (net = null) => {
        if (net) {
            setEditingNet(net);
            reset({
                name: net.name,
                icon_class: net.icon_class,
                orden: net.orden,
                is_active: net.is_active
            });
        } else {
            setEditingNet(null);
            reset({ name: '', icon_class: '', orden: 0, is_active: 1 });
        }
        setIsModalOpen(true);
    };

    const onSubmit = (data) => mutation.mutate(data);

    const handleDelete = (id) => {
        if (!window.confirm('Delete this network permanently?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        Social <span className="text-primary not-italic">Networks</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Global platforms available in the system
                    </p>
                </div>

                <Button onClick={() => openModal()} icon={Plus}>
                    New Network
                </Button>
            </div>

            <Card hoverEffect={false} className="p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <Share2 className="text-primary" size={20} /> Active Platforms
                    </h2>
                    <Input
                        placeholder="Search network..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        containerClassName="w-full md:w-64"
                    />
                </div>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 opacity-50">
                        <Loader2 className="animate-spin mb-4 text-primary" size={32} />
                        <p className="text-[10px] font-black uppercase tracking-widest">Connecting to the Matrix...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map(net => (
                            <Card key={net.id} className="bg-slate-50 dark:bg-slate-900/50 p-6 border-transparent hover:border-primary/20 transition-all group">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white dark:bg-card border border-slate-100 dark:border-white/5 flex items-center justify-center text-xl text-slate-700 dark:text-white group-hover:text-primary group-hover:scale-110 transition-all">
                                            <i className={net.icon_class}></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white mb-1 uppercase text-xs tracking-tight">{net.name}</h4>
                                            <Badge variant={net.is_active == 1 ? 'primary' : 'secondary'}>
                                                {net.is_active == 1 ? '● Active' : '○ Inactive'}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="secondary" size="sm" onClick={() => openModal(net)} className="p-2">
                                            <Edit size={14} />
                                        </Button>
                                        <Button variant="danger" size="sm" onClick={() => handleDelete(net.id)} className="p-2">
                                            <Trash2 size={14} />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingNet ? 'Edit Social Network' : 'New Social Network'}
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
                            Save Network
                        </Button>
                    </>
                )}
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Input
                        label="Name"
                        {...register('name')}
                        error={errors.name?.message}
                    />
                    <Input
                        label="Icon (FontAwesome class)"
                        placeholder="fab fa-github"
                        {...register('icon_class')}
                        error={errors.icon_class?.message}
                        className="font-mono text-sm"
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Sort Order"
                            type="number"
                            {...register('orden')}
                            error={errors.orden?.message}
                        />
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                            <select
                                {...register('is_active')}
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none font-bold text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                            >
                                <option value="1">Active</option>
                                <option value="0">Inactive</option>
                            </select>
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default SocialNetworkManager;
