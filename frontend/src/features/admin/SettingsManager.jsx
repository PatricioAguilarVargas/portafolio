import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Save, Globe, Layout, Mail, Info, Loader2, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';

// UI Atoms
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Card from '@components/ui/Card';

// Services
import { SettingService } from '@services/settingService';
import { queryKeys } from '@services/queryKeys';

const SettingsManager = () => {
    const queryClient = useQueryClient();
    const [activeGroup, setActiveGroup] = useState('general');
    const [localState, setLocalState] = useState({});

    // Fetch all settings
    const { data: settings = {}, isLoading } = useQuery({
        queryKey: queryKeys.settings,
        queryFn: async () => {
            const data = await SettingService.getAll();

            // Handle if API returns K-V object directly or array of records
            if (Array.isArray(data)) {
                return data.reduce((acc, curr) => {
                    acc[curr.setting_key] = curr.setting_value;
                    return acc;
                }, {});
            }
            // If already object, return as is
            return data || {};
        }
    });

    const mutation = useMutation({
        mutationFn: ({ key, value }) => SettingService.update(key, value),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.settings });
            toast.success(`Setting '${variables.key}' updated`);
            setLocalState(prev => {
                const next = { ...prev };
                delete next[variables.key];
                return next;
            });
        },
        onError: (err) => {
            toast.error('Update failed: ' + err.message);
        }
    });

    const handleLocalChange = (key, value) => {
        setLocalState(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = (key) => {
        const value = localState[key] !== undefined ? localState[key] : settings[key];
        mutation.mutate({ key, value });
    };

    const renderSettingInput = (key, label, type = 'text', icon) => {
        const value = localState[key] !== undefined ? localState[key] : (settings[key] || '');
        const isDirty = localState[key] !== undefined && localState[key] !== settings[key];
        const isPending = mutation.isPending && mutation.variables?.key === key;

        return (
            <Card key={key} hoverEffect={false} className="flex flex-col md:flex-row md:items-center gap-6 group hover:border-primary/20 transition-all">
                <div className="flex-1">
                    <div className="relative flex items-end gap-3">
                        {type === 'textarea' ? (
                            <div className="flex-1 space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
                                <textarea
                                    value={value}
                                    onChange={(e) => handleLocalChange(key, e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none font-medium text-sm resize-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm"
                                />
                            </div>
                        ) : (
                            <Input
                                label={label}
                                type={type}
                                value={value}
                                onChange={(e) => handleLocalChange(key, e.target.value)}
                                icon={icon}
                                containerClassName="flex-1"
                            />
                        )}
                        <Button
                            onClick={() => handleSave(key)}
                            isLoading={isPending}
                            disabled={!isDirty || isPending}
                            icon={Save}
                            className="mb-0 self-end"
                        >
                            Save
                        </Button>
                    </div>
                </div>
            </Card>
        );
    };

    const groups = [
        { id: 'general', label: 'General', icon: Layout },
        { id: 'contact', label: 'Contact', icon: Mail },
    ];

    if (isLoading) {
        return (
            <div className="py-40 flex flex-col items-center justify-center gap-4 opacity-50">
                <Loader2 className="animate-spin text-primary" size={40} />
                <p className="text-[10px] font-black uppercase tracking-[0.4em]">Calibrando sistema...</p>
            </div>
        );
    }

    return (
        <div className="p-1">
            <div className="mb-12">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                    Global <span className="text-primary not-italic">Settings</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                    Configure your portfolio metadata and content highlights
                </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
                <div className="space-y-3">
                    {groups.map(group => (
                        <button
                            key={group.id}
                            onClick={() => setActiveGroup(group.id)}
                            className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${activeGroup === group.id
                                ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105'
                                : 'bg-white dark:bg-card text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5 border border-slate-100 dark:border-white/5'
                                }`}
                        >
                            <group.icon size={16} /> {group.label}
                        </button>
                    ))}
                </div>

                <div className="md:col-span-3 space-y-6">
                    {activeGroup === 'general' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            {renderSettingInput('site_title', 'Sitename / Meta Title', 'text', Globe)}
                            {renderSettingInput('years_experience', 'Service Records (Years)', 'text', Layout)}
                            {renderSettingInput('projects_completed', 'Operational Assets (Projects)', 'text', Layout)}
                        </div>
                    )}

                    {activeGroup === 'contact' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            {renderSettingInput('contact_email', 'Communication Channel (Email)', 'email', Mail)}
                            {renderSettingInput('contact_phone', 'Phone Number / WhatsApp', 'text', Phone)}
                            {renderSettingInput('contact_website', 'Personal Website / URL', 'text', Globe)}
                            {renderSettingInput('contact_location', 'Location (City, Country)', 'text', MapPin)}
                        </div>
                    )}


                </div>
            </div>
        </div>
    );
};

export default SettingsManager;
