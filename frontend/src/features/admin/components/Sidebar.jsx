import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    Projector,
    Briefcase,
    Share2,
    Settings,
    Image,
    Globe,
    Code,
    LogOut,
    Shield,
    LayoutDashboard,
    FileText
} from 'lucide-react';
import { logout } from '../../auth/authSlice';

const Sidebar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const navItems = [
        { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Proyectos', href: '/admin/projects', icon: Projector },
        { label: 'Trayectoria', href: '/admin/trajectory', icon: Briefcase },
        { label: 'Mis Redes', href: '/admin/socials', icon: Share2 },
        { label: 'General', href: '/admin/settings', icon: Settings },
    ];

    const cvItems = [
        { label: 'Generar CV', href: '/admin/cv', icon: FileText },
        { label: 'Educación', href: '/admin/education', icon: Globe },
        { label: 'Cursos', href: '/admin/courses', icon: Projector },
        { label: 'Idiomas', href: '/admin/languages', icon: Settings },
    ];

    const maintenanceItems = [
        { label: 'Skills', href: '/admin/technologies', icon: Code },
        { label: 'Tipos Imagen', href: '/admin/image-types', icon: Image },
        { label: 'Redes Sociales', href: '/admin/social-networks', icon: Globe },
    ];

    return (
        <aside className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-card border-r border-slate-200 dark:border-white/5 pt-8 flex flex-col shadow-2xl z-50 transition-transform -translate-x-full md:translate-x-0">
            <div className="px-8 py-6 mb-4">
                <h2 className="text-xl font-black text-slate-800 dark:text-text flex items-center gap-3 tracking-tighter uppercase italic">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
                        <Shield className="text-white -rotate-3" size={16} />
                    </div>
                    PORTAFOLIO <span className="text-primary not-italic">AD</span>
                </h2>
            </div>

            <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
                <div className="px-5 py-2 mt-2 mb-1">
                    <span className="text-[9px] font-black text-slate-400 dark:text-dark-muted/40 uppercase tracking-widest">General</span>
                </div>

                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all group border-l-2 ${location.pathname === item.href
                            ? 'bg-primary/5 text-primary border-primary'
                            : 'text-slate-600 dark:text-dark-muted hover:bg-slate-50 dark:hover:bg-white/5 hover:text-primary border-transparent'
                            }`}
                    >
                        <item.icon className={`transition-opacity ${location.pathname === item.href ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`} size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                    </Link>
                ))}

                <div className="px-5 py-2 mt-6 mb-1">
                    <span className="text-[9px] font-black text-slate-400 dark:text-dark-muted/40 uppercase tracking-widest">Curriculum</span>
                </div>

                {cvItems.map((item) => (
                    <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all group border-l-2 ${location.pathname === item.href
                            ? 'bg-primary/5 text-primary border-primary'
                            : 'text-slate-600 dark:text-dark-muted hover:bg-slate-50 dark:hover:bg-white/5 hover:text-primary border-transparent'
                            }`}
                    >
                        <item.icon className={`transition-opacity ${location.pathname === item.href ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`} size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                    </Link>
                ))}

                <div className="px-5 py-2 mt-6 mb-1">
                    <span className="text-[9px] font-black text-slate-400 dark:text-dark-muted/40 uppercase tracking-widest">Sistema</span>
                </div>

                {maintenanceItems.map((item) => (
                    <Link
                        key={item.href}
                        to={item.href}
                        className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all group border-l-2 ${location.pathname === item.href
                            ? 'bg-primary/5 text-primary border-primary'
                            : 'text-slate-600 dark:text-dark-muted hover:bg-slate-50 dark:hover:bg-white/5 hover:text-primary border-transparent'
                            }`}
                    >
                        <item.icon className={`transition-opacity ${location.pathname === item.href ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`} size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-6 mt-auto border-t border-slate-200 dark:border-white/5">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-500 dark:text-red-400 hover:text-white hover:bg-red-500 rounded-xl transition-all font-bold group shadow-lg shadow-red-500/0 hover:shadow-red-500/20"
                >
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
