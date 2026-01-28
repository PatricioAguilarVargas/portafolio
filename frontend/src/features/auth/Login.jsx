import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, User, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Loader2, ChevronRight } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';
import { AuthService } from '../../services/authService';
import { loginStart, loginSuccess, loginFailure } from './authSlice';

const Login = () => {
    const { t, language } = useI18n();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.auth);
    const settings = useSelector((state) => state.data.settings);

    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '' });

    const siteTitle = settings[`site_title_${language}`] || settings['site_title'] || 'Patricio';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(loginStart());
        try {
            const data = await AuthService.login(formData.username, formData.password);
            if (data.token) {
                dispatch(loginSuccess({ user: data.user || { username: formData.username }, token: data.token }));
                navigate('/admin/dashboard');
            } else {
                dispatch(loginFailure(t('login.error')));
            }
        } catch (err) {
            dispatch(loginFailure(err.response?.data?.message || t('login.error')));
        }
    };

    return (
        <div className="fixed inset-0 flex items-stretch bg-white overflow-hidden z-[200]">
            {/* Left Side: Visual (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative group overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/login-bg.png')" }}>
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] z-10"></div>
                {/* Visual elements removed to match legacy mostly, kept simple overlay */}

                <div className="relative z-20 w-full flex flex-col justify-end p-16">
                    <div className="max-w-md transform group-hover:translate-x-2 transition-transform duration-700">
                        <div className="w-12 h-1.5 bg-primary rounded-full mb-6 shadow-lg shadow-primary/20"></div>
                        <h2 className="text-6xl font-black text-white mb-4 tracking-tighter leading-none uppercase drop-shadow-lg"
                            dangerouslySetInnerHTML={{ __html: t('login.visualTitle') }}>
                        </h2>
                        <p className="text-xl text-white/90 font-medium tracking-wide">
                            {t('login.visualSubtitle')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 md:px-12 relative bg-white overflow-hidden">
                <div className="w-full max-w-sm relative z-10">
                    <div className="mb-8">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-6 h-6 bg-primary rounded-md flex items-center justify-center shadow-md shadow-primary/10">
                                <Shield className="text-white" size={12} />
                            </span>
                            <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">Secure Portal</span>
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-2">
                            <span className="text-primary">{siteTitle}</span> Portfolio
                        </h1>
                        <p className="text-slate-500 font-medium text-xs leading-relaxed">
                            Welcome. Authenticate to enter the secure environment.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5 group">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 transition-colors group-focus-within:text-primary">
                                {t('login.username')}
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">
                                    <User size={18} />
                                </span>
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Username"
                                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl text-slate-900 focus:outline-none focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all font-medium shadow-sm active:scale-[0.99] transform text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5 group">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 transition-colors group-focus-within:text-primary">
                                {t('login.password')}
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">
                                    <Lock size={18} />
                                </span>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    className="w-full pl-11 pr-11 py-3.5 bg-slate-50 border-2 border-slate-50 rounded-xl text-slate-900 focus:outline-none focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all font-medium shadow-sm active:scale-[0.99] transform text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary p-2 transition-colors outline-none"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <div className="flex justify-end mt-2">
                                <Link to="/forgot-password" size={32} className="text-[10px] font-black text-primary hover:text-primary/80 uppercase tracking-[0.2em] transition-all flex items-center gap-1.5 group">
                                    <span>{t('login.forgotPassword')}</span>
                                    <ChevronRight className="group-hover:translate-x-1 transition-transform" size={10} />
                                </Link>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-primary text-white text-[10px] font-black rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-primary/15 uppercase tracking-[0.3em] flex items-center justify-center gap-2 transform active:scale-[0.97] mt-2 disabled:opacity-70"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={16} />
                            ) : (
                                <>
                                    <span>{t('login.authenticate')}</span>
                                    <ArrowRight size={14} />
                                </>
                            )}
                        </button>

                        <div className="text-center pt-5">
                            <Link to="/" className="inline-flex items-center gap-2 group p-2 transition-all">
                                <ArrowLeft className="text-slate-300 group-hover:text-primary transition-colors" size={12} />
                                <span className="text-[10px] font-black text-slate-300 group-hover:text-primary tracking-[0.2em] uppercase transition-colors">{t('login.return')}</span>
                            </Link>
                        </div>

                        {error && (
                            <p className="text-red-500 text-center text-[9px] font-black uppercase tracking-widest animate-pulse py-3 bg-red-50 rounded-lg mt-4 border border-red-100">
                                {error}
                            </p>
                        )}
                    </form>
                </div>

                <div className="absolute bottom-6 left-0 w-full text-center">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
                        © {new Date().getFullYear()} PORTFOLIO <span className="mx-1 text-primary/20">•</span> SECURE INFRASTRUCTURE
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
