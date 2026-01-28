import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { User, Mail, MessageSquare, Send, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { useI18n } from '@hooks/useI18n';
import { ContactService } from '@services/contactService';

const contactSchema = z.object({
    name: z.string().min(2, 'Name is too short'),
    email: z.string().email('Invalid email address'),
    message: z.string().min(10, 'Message is too short')
});

const Contact = () => {
    const { t } = useI18n();
    const settings = useSelector((state) => state.data.settings);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: '',
            email: '',
            message: ''
        }
    });

    const onSubmit = async (data) => {
        try {
            const promise = ContactService.send({
                ...data,
                subject: `Mensaje de ${data.name} (Portafolio React)`
            });

            toast.promise(promise, {
                loading: t('contact.form.sending') || 'Sending message...',
                success: () => {
                    reset();
                    return t('contact.form.sent') || 'Message sent successfully!';
                },
                error: (err) => err.response?.data?.message || err.message || 'Failed to send message'
            });

            await promise;
        } catch (error) {
            // Error is handled by toast.promise
        }
    };

    return (
        <section id="contact" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-500">
            {/* Background Glows (Matched from Trayectoria) */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-6 mb-4"
                    >
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic transition-colors">
                            {t('nav.contact')}
                        </h2>
                        <div className="h-[1px] flex-grow bg-emerald-500/20 dark:bg-emerald-500/40"></div>
                    </motion.div>
                    <p className="text-slate-500 dark:text-slate-300 font-medium max-w-2xl transition-colors text-left">
                        {t('contact.sectionSubtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Heading & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-1"
                    >
                        <div className="w-12 h-1.5 bg-primary rounded-full mb-8"></div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter transition-colors uppercase italic">
                            {t('contact.title')} <br />
                            <span className="text-primary">{t('contact.headingAccent') || 'AHORA'}</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium transition-colors mb-12">
                            {t('contact.description')}
                        </p>

                        <div className="relative pt-4 pb-4">
                            <div className="flex flex-wrap items-center gap-6 relative z-10">
                                {(() => {
                                    // Robust social link preparation
                                    const rawSocials = settings.socials || [];
                                    // Check if email already exists in settings
                                    const hasEmail = rawSocials.some(s => s.name?.toUpperCase() === 'EMAIL');

                                    // If no email in settings, add it manually
                                    let displaySocials = [...rawSocials];
                                    if (!hasEmail) {
                                        displaySocials.push({
                                            name: 'EMAIL',
                                            url: 'mailto:patricio.aguilar@example.com',
                                            icon_class: 'fa-solid fa-envelope'
                                        });
                                    }

                                    return displaySocials
                                        .filter(s => s.url && (s.is_active === undefined || s.is_active))
                                        .map((social, idx) => (
                                            <a
                                                key={idx}
                                                href={social.url}
                                                target={social.name === 'EMAIL' ? '_self' : '_blank'}
                                                rel="noopener noreferrer"
                                                className="group relative w-32 h-32 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-800"
                                            >
                                                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-100/50 dark:bg-emerald-900/20 group-hover:bg-emerald-500 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors duration-300">
                                                    {social.icon_class && <i className={`${social.icon_class} text-2xl`}></i>}
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                                    {social.name}
                                                </span>
                                            </a>
                                        ));
                                })()}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Form Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="order-2 w-full"
                    >
                        <div className="relative w-full shadow-2xl bg-slate-50 dark:bg-slate-900 border border-emerald-500 rounded-3xl overflow-hidden p-8 md:p-10 group hover:shadow-emerald-500/10 transition-shadow duration-500">
                            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-primary">
                                        {t('contact.form.name')}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors duration-300">
                                            <User size={18} />
                                        </div>
                                        <input
                                            {...register('name')}
                                            type="text"
                                            placeholder={t('contact.form.placeholderName')}
                                            className={`w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-950/50 border-2 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-bold text-sm shadow-sm placeholder:text-slate-300 dark:placeholder:text-slate-700 placeholder:font-normal ${errors.name ? 'border-red-500/50' : 'border-slate-200 dark:border-slate-800 focus:border-primary'}`}
                                        />
                                    </div>
                                    {errors.name && <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider ml-1">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-primary">
                                        {t('contact.form.email')}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors duration-300">
                                            <Mail size={18} />
                                        </div>
                                        <input
                                            {...register('email')}
                                            type="email"
                                            placeholder={t('contact.form.placeholderEmail')}
                                            className={`w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-950/50 border-2 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-bold text-sm shadow-sm placeholder:text-slate-300 dark:placeholder:text-slate-700 placeholder:font-normal ${errors.email ? 'border-red-500/50' : 'border-slate-200 dark:border-slate-800 focus:border-primary'}`}
                                        />
                                    </div>
                                    {errors.email && <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider ml-1">{errors.email.message}</p>}
                                </div>

                                <div className="space-y-2 group">
                                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-primary">
                                        {t('contact.form.message')}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute top-0 left-0 w-12 pt-5 flex justify-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors duration-300">
                                            <MessageSquare size={18} />
                                        </div>
                                        <textarea
                                            {...register('message')}
                                            rows="4"
                                            placeholder={t('contact.form.placeholderMessage')}
                                            className={`w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-950/50 border-2 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-medium resize-none shadow-sm placeholder:text-slate-300 dark:placeholder:text-slate-700 placeholder:font-normal text-sm leading-relaxed ${errors.message ? 'border-red-500/50' : 'border-slate-200 dark:border-slate-800 focus:border-primary'}`}
                                        ></textarea>
                                    </div>
                                    {errors.message && <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider ml-1">{errors.message.message}</p>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`group w-full py-5 text-white text-[10px] font-black rounded-xl transition-all duration-300 shadow-xl uppercase tracking-[0.3em] flex items-center justify-center gap-3 transform hover:-translate-y-1 active:scale-[0.98] bg-primary hover:bg-emerald-600 shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="animate-spin" size={16} />
                                            <span>{t('contact.form.sending')}</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>{t('contact.form.send')}</span>
                                            <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" size={14} />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
