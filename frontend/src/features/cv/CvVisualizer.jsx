import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download, Printer, Mail, MapPin, Globe, Github, Linkedin, Building, Rocket, Phone } from 'lucide-react';
import Button from '@components/ui/Button';
import Navbar from '@components/layout/Navbar';

// Services
import { TrajectoryService } from '@services/trajectoryService';
import { TechnologyService as TechnologiesService } from '@services/technologyService';
import { ProjectService } from '@services/projectService';
import { SettingService } from '@services/settingService';
import { EducationService } from '@services/educationService';
import { CoursesService } from '@services/coursesService';
import { LanguagesService } from '@services/languagesService';
import { queryKeys } from '@services/queryKeys';

const CvVisualizer = () => {
    const [cvMode, setCvMode] = React.useState('VISUAL');

    const handlePrint = (mode) => {
        setCvMode(mode);
        // Small delay to ensure state update is reflected in the DOM/CSS
        setTimeout(() => {
            window.print();
        }, 200);
    };

    // Print specific styles logic
    const printStyles = `
      @page {
          size: A4;
          margin: 10mm;
      }
      @media print {
        .no-print { display: none !important; }
        body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; background-color: white !important; color: black !important; }

        ${cvMode === 'ATS' ? `
            /* ATS MODE: Professional Centered Layout */
            body { font-family: "Times New Roman", serif !important; font-size: 10pt !important; line-height: 1.4 !important; }
            .cv-container { display: flex !important; flex-direction: column !important; width: 100% !important; background: white !important; }
            .cv-sidebar, .cv-main { display: contents !important; }
            
            /* Header Section */
            .cv-sidebar > div:first-child { display: flex !important; flex-direction: column !important; align-items: center !important; margin-bottom: 10pt !important; }
            .cv-sidebar .rounded-full, .cv-sidebar img { display: none !important; }
            .cv-sidebar h1 { font-size: 24pt !important; margin: 0 0 2pt 0 !important; font-weight: bold !important; text-transform: uppercase !important; text-align: center !important; }
            .cv-sidebar p { font-size: 12pt !important; margin: 0 0 5pt 0 !important; text-align: center !important; font-style: italic !important; }
            
            /* Contact */
            .cv-sidebar .space-y-4 { display: flex !important; flex-direction: row !important; justify-content: center !important; flex-wrap: wrap !important; gap: 8pt !important; margin-bottom: 10pt !important; border-bottom: 1px solid #ccc !important; padding-bottom: 5pt !important; }
            .cv-sidebar .space-y-4 svg { display: none !important; }
            .cv-sidebar .space-y-4 > div { font-size: 8pt !important; display: flex !important; align-items: center !important; }
            .cv-sidebar .space-y-4 > div:not(:last-child)::after { content: " | "; margin-left: 8pt !important; font-weight: bold !important; }

            /* Section Headings */
            h2 { font-size: 13pt !important; font-weight: bold !important; text-transform: uppercase !important; border-bottom: 1px solid black !important; margin: 15pt 0 8pt 0 !important; padding-bottom: 2pt !important; width: 100% !important; }
            h3, .cv-sidebar h3 { font-size: 11pt !important; font-weight: bold !important; margin: 8pt 0 4pt 0 !important; border-bottom: none !important; color: black !important; }

            /* Lists and Skills */
            ul { margin-bottom: 8pt !important; }
            .skill-tag { background: none !important; border: none !important; padding: 0 !important; font-size: 10pt !important; }
            .skill-tag::after { content: ", "; }
            .skill-tag:last-child::after { content: ""; }
            .skill-tag svg, .skill-tag i, .skill-tag img { display: none !important; }

            /* Reorder Layout */
            .cv-sidebar > div:nth-child(1) { order: 1 !important; } /* Header */
            .cv-sidebar > div:nth-child(2) { order: 2 !important; } /* Contact */
            .cv-main > div:nth-child(1) { order: 3 !important; }    /* Profile */
            .cv-main > div:nth-child(2) { order: 4 !important; }    /* Experience */
            .cv-main > div:nth-child(3) { order: 5 !important; }    /* Education Grid */
            .cv-sidebar > div:nth-child(3) { order: 6 !important; } /* Skills 1 */
            .cv-sidebar > div:nth-child(4) { order: 7 !important; } /* Skills 2 */
            .cv-sidebar > div:nth-child(5) { order: 8 !important; } /* Skills 3 */
            .cv-sidebar > div:nth-child(6) { order: 9 !important; } /* Languages */
            
            .flex.justify-between { display: flex !important; justify-content: space-between !important; }
            .bg-emerald-50, .bg-white\/5, .bg-slate-50\/50, .bg-slate-50 { background: transparent !important; }
            .decorative-dot, .Rocket, svg { display: none !important; }
            * { color: black !important; box-shadow: none !important; }
        ` : `
            /* VISUAL MODE: Two Column */
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
            .cv-container { display: flex !important; flex-direction: row !important; min-height: 100vh !important; }
            .cv-sidebar { width: 32% !important; background-color: #0f172a !important; color: white !important; }
            .cv-main { width: 68% !important; background-color: white !important; }
            .cv-sidebar * { color: white !important; }
            .cv-main h2 { color: #0f172a !important; border-bottom: 2px solid #f1f5f9 !important; padding-bottom: 8px !important; margin-bottom: 24px !important; }
            .text-emerald-400, .text-emerald-500, .text-emerald-600 { color: #10b981 !important; }
            .bg-emerald-50 { background-color: #ecfdf5 !important; }
        `}
      }
    `;

    // Data Fetching
    const { data: trajectory = [] } = useQuery({ queryKey: queryKeys.trajectory, queryFn: TrajectoryService.getAll });
    const { data: projects = [] } = useQuery({ queryKey: queryKeys.projects, queryFn: ProjectService.getAll });
    const { data: education = [] } = useQuery({ queryKey: ['education'], queryFn: EducationService.getAll });
    const { data: courses = [] } = useQuery({ queryKey: ['courses'], queryFn: CoursesService.getAll });
    const { data: languages = [] } = useQuery({ queryKey: ['languages'], queryFn: LanguagesService.getAll });
    const { data: settings = {} } = useQuery({
        queryKey: queryKeys.settings,
        queryFn: async () => {
            const data = await SettingService.getAll();
            return Array.isArray(data) ? data.reduce((acc, curr) => ({ ...acc, [curr.setting_key]: curr.setting_value }), {}) : data || {};
        }
    });

    const contactWebsite = settings.contact_website || '';

    // Skills Processing
    const uniqueSkills = Array.from(new Map(projects.flatMap(p => p.technologies || []).map(s => [s.id, s])).values());
    const filterSkills = (type) => uniqueSkills.filter(t => (t.type || 'HARD').toUpperCase().trim() === type);

    const hardSkills = filterSkills('HARD').slice(0, 15);
    const softSkills = filterSkills('SOFT');
    const toolSkills = filterSkills('TOOL');

    // Helper to format descriptions as bullet points
    const renderBulletPoints = (content, isAts) => {
        if (!content) return null;

        let lines = [];
        const itemsArray = Array.isArray(content) ? content : (content ? Object.values(content) : []);

        if (itemsArray.length > 0) {
            lines = itemsArray.map(item => {
                if (!item) return null;
                if (typeof item === 'string') return item;
                return item.content || item.text || item.value || (typeof item === 'object' ? JSON.stringify(item) : String(item));
            }).filter(Boolean);
        } else if (typeof content === 'string') {
            lines = content.split('\n').filter(line => line.trim());
        }

        if (lines.length === 0) return null;

        return (
            <ul className={`space-y-1.5 ${isAts ? 'list-disc ml-5 mt-2' : ''}`}>
                {lines.map((line, i) => (
                    <li key={i} className={`text-xs text-slate-600 dark:text-slate-400 text-justify ${!isAts ? 'flex gap-2' : ''}`}>
                        {!isAts && <span className="text-emerald-500 font-bold mt-1">•</span>}
                        <span>{line.replace(/^[•*-]\s*/, '').trim()}</span>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-12 transition-colors">
            <style>{printStyles}</style>

            <div className="no-print mb-8">
                <Navbar />
            </div>

            <div className="pt-24 px-4">
                {/* Control Bar */}
                <div className="max-w-[210mm] mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-between items-center no-print bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
                            CV / <span className="text-primary">Preview</span>
                        </h1>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mt-1">Elige el formato de descarga</p>
                    </div>

                    <div className="flex gap-3">
                        <Button onClick={() => handlePrint('VISUAL')} icon={Printer} variant="outline" className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700">
                            Descargar Visual
                        </Button>
                        <Button onClick={() => handlePrint('ATS')} icon={Download} className="shadow-lg shadow-primary/20">
                            Descargar ATS (Estándar)
                        </Button>
                    </div>
                </div>

                {/* A4 Paper */}
                <div className={`max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none print:w-[210mm] print:absolute print:top-0 print:left-0 ${cvMode === 'ATS' ? 'cv-mode-ats' : 'cv-mode-visual'}`}>
                    <div className="cv-container flex flex-row min-h-[297mm]">
                        {/* Sidebar */}
                        <div className="cv-sidebar w-1/3 bg-slate-900 text-white p-8 flex flex-col">
                            <div className="mb-8">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-emerald-500 mb-6 mx-auto">
                                    <img
                                        src={settings.profile_image ? (settings.profile_image.startsWith('http') || settings.profile_image.startsWith('data:') ? settings.profile_image : `${import.meta.env.VITE_API_URL}/${settings.profile_image}`) : "/assets/images/profile-cv.jpg"}
                                        className="w-full h-full object-cover"
                                        alt="Profile"
                                    />
                                </div>
                                <h1 className="text-3xl font-black uppercase tracking-tight leading-none text-center mb-2">{settings.site_title}</h1>
                                <p className="text-emerald-400 text-sm font-bold uppercase tracking-widest text-center">Desarrollador FullStack</p>
                            </div>

                            <div className="space-y-4 mb-10 text-xs">
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Mail size={14} className="text-emerald-500" /> <span>{settings.contact_email}</span>
                                </div>
                                {settings.contact_phone && (
                                    <div className="flex items-center gap-3 text-slate-300">
                                        <Phone size={14} className="text-emerald-500" /> <span>{settings.contact_phone}</span>
                                    </div>
                                )}
                                {contactWebsite && (
                                    <div className="flex items-center gap-3 text-slate-300">
                                        <Globe size={14} className="text-emerald-500" /> <span className="truncate">{contactWebsite.replace(/^https?:\/\//, '')}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 text-slate-300">
                                    <MapPin size={14} className="text-emerald-500" /> <span>{settings.contact_location || 'Chile'}</span>
                                </div>
                            </div>

                            {/* Skills Blocks */}
                            {[
                                { title: 'Habilidades Técnicas', data: hardSkills },
                                { title: 'Habilidades Blandas', data: softSkills },
                                { title: 'Herramientas', data: toolSkills }
                            ].map((sec, i) => sec.data.length > 0 && (
                                <div key={i} className="mb-10 last:mb-0">
                                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2 mb-4">{sec.title}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {sec.data.map(s => (
                                            <span key={s.id} className="skill-tag px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-slate-300 flex items-center gap-1.5">
                                                {s.image && (s.image.includes('fa-') ? <i className={`${s.image} text-emerald-500`}></i> : <img src={s.image} className="w-3 h-3" alt="" />)}
                                                {s.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {/* Languages */}
                            {languages.length > 0 && (
                                <div className="mt-10">
                                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2 mb-4">Idiomas</h3>
                                    <ul className="space-y-3 text-xs text-slate-300">
                                        {languages.map((l, idx) => <li key={idx} className="flex justify-between"><span>{l.language}</span><span className="text-emerald-400 font-bold">{l.proficiency}</span></li>)}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Main */}
                        <div className="cv-main w-2/3 p-8 bg-white text-slate-800">
                            <div className="mb-8">
                                <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 border-b-2 border-slate-100 pb-2 mb-4">Perfil Profesional</h2>
                                <p className="text-sm text-slate-600 leading-relaxed text-justify">{settings.professional_profile || settings.trajectory_description}</p>
                            </div>

                            <div className="mb-8">
                                <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 border-b-2 border-slate-100 pb-2 mb-6">Experiencia Laboral</h2>
                                <div className="space-y-8">
                                    {trajectory.filter(w => !w.is_education).map((job, idx) => (
                                        <div key={idx} className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-800">
                                            <div className="decorative-dot absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>

                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-bold text-slate-900 text-base">
                                                    {job.role} {cvMode === 'ATS' ? `| ${job.company}` : ''}
                                                </h3>
                                                <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">{job.year}</span>
                                            </div>

                                            {cvMode !== 'ATS' && (
                                                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4 italic">
                                                    <Building size={12} className="text-slate-300" /> {job.company}
                                                </div>
                                            )}

                                            <div className="mb-4 space-y-4">
                                                {/* Achievements / Items first as they are the core impact */}
                                                {job.items && job.items.length > 0 && renderBulletPoints(job.items, cvMode === 'ATS')}

                                                {/* Company description as context at the bottom */}
                                                {job.description && (
                                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed text-justify italic opacity-85">
                                                        {job.description}
                                                    </p>
                                                )}
                                            </div>

                                        </div>
                                    ))}
                                </div>
                            </div>


                            {/* Education & Courses */}
                            <div className="grid grid-cols-1 gap-8">
                                <div>
                                    <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 border-b-2 border-slate-100 pb-2 mb-6">Formación Académica</h2>
                                    <div className="space-y-4">
                                        {education.map((edu, i) => <div key={i} className="flex justify-between"><div><h3 className="font-bold text-slate-800 text-sm">{edu.degree}</h3><p className="text-xs text-slate-500 uppercase">{edu.school}</p></div><span className="text-xs font-bold text-emerald-600">{edu.year}</span></div>)}
                                    </div>
                                </div>
                                {courses.length > 0 && (
                                    <div>
                                        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 border-b-2 border-slate-100 pb-2 mb-6">Certificaciones</h2>
                                        <div className="space-y-3">
                                            {courses.map((c, i) => <div key={i} className="flex justify-between border-b border-dashed border-slate-200 pb-2"><div><h3 className="font-bold text-slate-800 text-xs">{c.name}</h3><p className="text-[10px] text-slate-500 uppercase">{c.institution}</p></div><span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{c.year}</span></div>)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CvVisualizer;
