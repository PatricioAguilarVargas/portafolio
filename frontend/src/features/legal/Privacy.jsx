import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';

const Privacy = () => {
    const { t } = useI18n();

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-emerald-50 dark:from-slate-950 dark:to-emerald-950/20 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-8 py-16">
                {/* Header */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-bold text-sm mb-8 transition-colors"
                >
                    <ArrowLeft size={16} />
                    {t('nav.returnHome')}
                </Link>

                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center">
                        <Shield className="text-white" size={24} />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                        {t('footer.privacy')}
                    </h1>
                </div>

                {/* Content */}
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
                        Última actualización: {new Date().toLocaleDateString()}
                    </p>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Información que Recopilamos</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Este portafolio personal recopila información mínima necesaria para el funcionamiento del sitio.
                            Cuando utiliza el formulario de contacto, recopilamos su nombre y dirección de correo electrónico
                            únicamente para responder a su consulta.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Uso de Cookies</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Utilizamos almacenamiento local del navegador para guardar preferencias como el tema (claro/oscuro)
                            y el idioma seleccionado. Estos datos permanecen únicamente en su dispositivo y no se transmiten a
                            ningún servidor externo.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Compartir Información</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            No vendemos, intercambiamos ni transferimos su información personal a terceros. Los datos del
                            formulario de contacto se utilizan exclusivamente para responder a su mensaje.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Seguridad</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Implementamos medidas de seguridad apropiadas para proteger su información personal contra acceso,
                            alteración o divulgación no autorizados.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Sus Derechos</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Tiene derecho a solicitar información sobre los datos personales que tenemos, corregirlos o
                            eliminarlos. Para ejercer estos derechos, puede contactarme a través del formulario de contacto.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Cambios a Esta Política</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Me reservo el derecho de actualizar esta política de privacidad en cualquier momento. Los cambios
                            se publicarán en esta página con una fecha de actualización revisada.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Contacto</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Si tiene preguntas sobre esta política de privacidad, puede contactarme a través del
                            <Link to="/#contact" className="text-emerald-600 dark:text-emerald-400 hover:underline mx-1">
                                formulario de contacto
                            </Link>
                            en la página principal.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
