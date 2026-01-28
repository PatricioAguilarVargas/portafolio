import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';

const Terms = () => {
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
                        <FileText className="text-white" size={24} />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                        {t('footer.terms')}
                    </h1>
                </div>

                {/* Content */}
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
                        Última actualización: {new Date().toLocaleDateString()}
                    </p>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Aceptación de Términos</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Al acceder y utilizar este portafolio, usted acepta quedar vinculado por estos términos de servicio
                            y todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de estos términos,
                            tiene prohibido usar o acceder a este sitio.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Uso del Sitio</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Este sitio web es un portafolio personal que muestra proyectos y habilidades profesionales.
                            El contenido está disponible para visualización e información. No está permitido:
                        </p>
                        <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 mt-2 space-y-2">
                            <li>Copiar, modificar o distribuir el contenido sin permiso explícito</li>
                            <li>Usar el sitio para cualquier propósito ilegal o no autorizado</li>
                            <li>Intentar acceder a áreas restringidas del sitio</li>
                            <li>Interferir con la seguridad o funcionalidad del sitio</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Propiedad Intelectual</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Todo el contenido de este sitio, incluyendo pero no limitado a texto, gráficos, logos, imágenes
                            y código, es propiedad del propietario del portafolio o sus proveedores de contenido y está
                            protegido por las leyes de derechos de autor.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Proyectos Mostrados</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Los proyectos mostrados en este portafolio son ejemplos de trabajo profesional. Algunos proyectos
                            pueden estar sujetos a acuerdos de confidencialidad y se presentan solo con información pública
                            autorizada.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Enlaces Externos</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Este sitio puede contener enlaces a sitios web de terceros. No tengo control sobre el contenido
                            de estos sitios externos y no asumo ninguna responsabilidad por ellos.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Limitación de Responsabilidad</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            El contenido de este sitio se proporciona "tal cual" sin garantías de ningún tipo. No garantizo
                            que el sitio esté libre de errores o interrupciones, ni me hago responsable de cualquier daño
                            que pueda resultar del uso del sitio.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Modificaciones</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Me reservo el derecho de revisar estos términos de servicio en cualquier momento sin previo aviso.
                            Al continuar usando este sitio después de cualquier cambio, acepta quedar vinculado por la versión
                            revisada de estos términos.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Contacto</h2>
                        <p className="text-slate-700 dark:text-slate-300">
                            Si tiene preguntas sobre estos términos de servicio, puede contactarme a través del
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

export default Terms;
