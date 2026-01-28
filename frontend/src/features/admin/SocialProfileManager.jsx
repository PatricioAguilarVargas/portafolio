import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Link as LinkIcon, CheckCircle2, Loader2, PlusCircle } from 'lucide-react';
import { toast } from 'sonner';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Modal from '@components/ui/Modal';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';

// Services
import { SocialService } from '@services/socialService';
import { queryKeys } from '@services/queryKeys';

const SocialProfileManager = () => {
    const queryClient = useQueryClient();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data: allNetworks = [], isLoading } = useQuery({
        queryKey: queryKeys.socials,
        queryFn: SocialService.getProfiles
    });

    const profiles = allNetworks.filter(p => p.is_assigned == 1);
    const unassigned = allNetworks.filter(n => n.is_assigned == 0);

    const updateMutation = useMutation({
        mutationFn: ({ networkId, url }) => SocialService.updateProfile(networkId, url),
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socials });
            toast.success('Profile updated');
        },
        onError: (err) => {
            toast.error('Failed to update: ' + err.message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: SocialService.deleteProfile,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socials });
            toast.success('Profile removed');
        },
        onError: (err) => {
            toast.error('Deletion failed');
        }
    });

    const handleAdd = async (networkId) => {
        try {
            await SocialService.updateProfile(networkId, '');
            setIsModalOpen(false);
            queryClient.invalidateQueries({ queryKey: queryKeys.socials });
            toast.success('Network added to your profiles');
        } catch (e) {
            toast.error('Error adding profile');
        }
    };

    return (
        <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        My Social <span className="text-primary not-italic">Links</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Manage your public profiles visible on the portfolio
                    </p>
                </div>

                <Button onClick={() => setIsModalOpen(true)} icon={Plus}>
                    Add Network
                </Button>
            </div>

            <Card hoverEffect={false} className="p-8">
                {isLoading ? (
                    <div className="py-20 flex flex-col items-center justify-center gap-3">
                        <Loader2 className="animate-spin text-primary" size={32} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cargando perfiles...</span>
                    </div>
                ) : profiles.length === 0 ? (
                    <div className="p-12 text-center border-2 border-dashed border-slate-100 dark:border-white/5 rounded-2xl">
                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">No tienes perfiles activos</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {profiles.map((profile) => (
                            <div key={profile.network_id} className="space-y-2 group">
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                        <i className={`${profile.icon_class} text-sm text-primary`}></i> {profile.name}
                                        {updateMutation.isPending && updateMutation.variables?.networkId === profile.network_id && (
                                            <Loader2 size={10} className="animate-spin text-primary" />
                                        )}
                                    </label>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                            if (window.confirm('Remove this profile?'))
                                                deleteMutation.mutate(profile.network_id)
                                        }}
                                        className="text-slate-400 hover:text-red-500"
                                    >
                                        <Trash2 size={12} className="mr-1" /> Remove
                                    </Button>
                                </div>
                                <Input
                                    defaultValue={profile.url || ''}
                                    onBlur={(e) => {
                                        if (e.target.value !== profile.url) {
                                            updateMutation.mutate({ networkId: profile.network_id, url: e.target.value });
                                        }
                                    }}
                                    placeholder="https://..."
                                    icon={LinkIcon}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add Social Network"
                maxWidth="max-w-md"
            >
                <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                    {unassigned.length === 0 ? (
                        <p className="text-center text-slate-400 text-xs py-10 italic">All available networks have been added</p>
                    ) : (
                        unassigned.map(net => (
                            <button
                                key={net.network_id}
                                onClick={() => handleAdd(net.network_id)}
                                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all group text-left"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white dark:bg-card border border-slate-100 dark:border-white/10 flex items-center justify-center text-xl text-slate-700 dark:text-white group-hover:text-primary transition-all">
                                    <i className={net.icon_class}></i>
                                </div>
                                <div>
                                    <span className="block font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{net.name}</span>
                                </div>
                                <PlusCircle className="ml-auto opacity-0 group-hover:opacity-100 text-primary transition-all" size={20} />
                            </button>
                        ))
                    )}
                </div>
            </Modal>
        </div>
    );
};

export default SocialProfileManager;
