import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Eye, Save, Loader2, User, FileText } from 'lucide-react';


import Card from '@components/ui/Card';
import Button from '@components/ui/Button';

import { SettingService } from '@services/settingService';
import { queryKeys } from '@services/queryKeys';

const CvManager = () => {
    const queryClient = useQueryClient();
    const [summary, setSummary] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Fetch Settings
    const { data: settings, isLoading } = useQuery({
        queryKey: queryKeys.settings,
        queryFn: SettingService.getAll
    });

    // Initialize state from settings
    useEffect(() => {
        if (settings) {
            // Backend returns a flat object: { professional_profile: "...", site_title: "...", ... }
            // Not an array of {setting_key, setting_value} objects
            const savedSummary = settings.professional_profile;
            if (savedSummary) setSummary(savedSummary);
        }
    }, [settings]);

    const saveMutation = useMutation({
        mutationFn: async () => {
            setIsSaving(true);
            try {
                // Update settings
                await SettingService.update('professional_profile', summary);
                return true;
            } catch (error) {
                throw error;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.settings });
            toast.success("Setting 'professional_profile' updated");
            setIsSaving(false);
        },
        onError: (err) => {
            toast.error('Failed to update settings: ' + err.message);
            setIsSaving(false);
        }
    });

    const handleSave = () => {
        saveMutation.mutate();
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-purple-600" size={32} />
            </div>
        );
    }

    // Helper to determine image source (URL or Base64)
    const getProfileImageSrc = (image) => {
        if (!image) return "/placeholder-user.jpg";
        if (image.startsWith('data:')) return image; // Base64
        if (image.startsWith('http')) return image; // Full URL
        return `${import.meta.env.VITE_API_URL}/${image}`; // Relative path
    };

    return (
        <div className="p-1 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">
                        CV <span className="text-primary not-italic">Generator</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">
                        Customize and preview your professional profile
                    </p>
                </div>
                <div className="flex gap-3">
                    <a href="/#/resume" target="_blank">
                        <Button variant="secondary" icon={Eye}>
                            Preview
                        </Button>
                    </a>
                    <Button
                        onClick={handleSave}
                        icon={Save}
                        isLoading={isSaving}
                        className="bg-primary hover:bg-primary/90"
                    >
                        Save Changes
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Data Entry */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Professional Summary */}
                    <Card className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                                <User size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Professional Profile</h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">A brief summary of your career</p>
                            </div>
                        </div>
                        <textarea
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            rows={5}
                            placeholder="Write a compelling professional summary..."
                            className="w-full p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm leading-relaxed"
                        />
                    </Card>

                    {/* Profile Image */}
                    <Card className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg text-pink-600 dark:text-pink-400">
                                <User size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Profile Image</h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">Update your profile photo</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative w-20 h-20 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700">
                                {/* Ideally we fetch the user's current image here. For now, just a placeholder or the new file preview */}
                                <img
                                    src={getProfileImageSrc(settings?.profile_image)}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                    id="preview-image"
                                    onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=PA&background=10b981&color=fff&size=256'; }}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Upload New Photo
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        if (e.target.files?.[0]) {
                                            const file = e.target.files[0];
                                            // Show preview
                                            const reader = new FileReader();
                                            reader.onload = (e) => {
                                                document.getElementById('preview-image').src = e.target.result;
                                            };
                                            reader.readAsDataURL(file);

                                            // Upload immediately or wait for save? 
                                            // User requested "save photo option", could be auto or manual. 
                                            // Let's do it on "Save Changes" to be consistent, but we need to store the file in state.
                                            // However, handling file in state and mixing with JSON save is tricky with current setup.
                                            // Let's upload immediately for better UX or stick to button.
                                            // Implementation choice: Upload immediately on selection for this specific field is often easier, 
                                            // BUT the user asked to "add option to save", implying the main Save button.
                                            // However, mixing JSON and FormData in the existing `saveMutation` is complex.
                                            // Let's use a separate handler for image upload effectively.

                                            try {
                                                toast.promise(SettingService.uploadImage(file), {
                                                    loading: 'Uploading image...',
                                                    success: () => {
                                                        queryClient.invalidateQueries({ queryKey: queryKeys.settings });
                                                        return 'Profile image updated!';
                                                    },
                                                    error: 'Failed to upload image'
                                                });
                                            } catch (err) {
                                                console.error(err);
                                            }
                                        }
                                    }}
                                    className="block w-full text-sm text-slate-500
                                      file:mr-4 file:py-2 file:px-4
                                      file:rounded-full file:border-0
                                      file:text-xs file:font-semibold
                                      file:bg-violet-50 file:text-violet-700
                                      hover:file:bg-violet-100
                                    "
                                />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30">
                        <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-2">Moved Sections</h3>
                        <p className="text-sm text-blue-700 dark:text-blue-400 mb-4">
                            Education, Courses, Languages, and Skills have been moved to their own dedicated managers in the sidebar.
                        </p>
                    </Card>
                </div>

                {/* Right Column: Instructions / Tips */}
                <div className="space-y-6">
                    <Card className="bg-slate-900 text-white p-6 border-none sticky top-24">
                        <FileText size={32} className="text-emerald-400 mb-4" />
                        <h3 className="text-lg font-bold mb-2">Live Status</h3>
                        <p className="text-sm text-slate-300 mb-6">
                            Your CV content is generated dynamically. Changes made here will be reflected instantly on the public preview.
                        </p>
                        <div className="space-y-2 text-xs font-mono text-slate-400">
                            {/* Stats temporarily disabled until fetched
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Education</span>
                                <span className="text-emerald-400">{education?.length || 0} added</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Courses</span>
                                <span className="text-emerald-400">{courses?.length || 0} added</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Soft Skills</span>
                                <span className="text-emerald-400">{softSkills?.length || 0} added</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Languages</span>
                                <span className="text-emerald-400">{languages?.length || 0} added</span>
                            </div>
                            */}
                        </div>
                    </Card>

                    <div className="bg-slate-50 dark:bg-white/[0.02] p-6 rounded-3xl border border-dashed border-slate-200 dark:border-white/10 sticky top-[400px]">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Export Guide</h3>
                        <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
                            <li className="flex gap-3">
                                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                                <span>Save your changes here first.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                                <span>Click <strong>Preview</strong> to open the CV.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                                <span>Use <strong>Download PDF</strong> in the preview.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CvManager;
