import React, { useState } from 'react';
import { Plus, Trash2, Award } from 'lucide-react';

const CvCoursesBlock = ({ courses = [], onChange }) => {
    const [newCourse, setNewCourse] = useState('');
    const [newInstitution, setNewInstitution] = useState('');
    const [newYear, setNewYear] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newCourse.trim() || !newInstitution.trim()) return;

        const updated = [
            ...courses,
            {
                name: newCourse.trim(),
                institution: newInstitution.trim(),
                year: newYear.trim()
            }
        ];

        onChange(updated);
        setNewCourse('');
        setNewInstitution('');
        setNewYear('');
    };

    const handleRemove = (indexToRemove) => {
        const updated = courses.filter((_, index) => index !== indexToRemove);
        onChange(updated);
    };

    return (
        <div className="space-y-4">
            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-5 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Curso / Certificación</label>
                    <input
                        type="text"
                        value={newCourse}
                        onChange={(e) => setNewCourse(e.target.value)}
                        placeholder="Ej. AWS Certified Cloud Practitioner..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-4 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Institución / Plataforma</label>
                    <input
                        type="text"
                        value={newInstitution}
                        onChange={(e) => setNewInstitution(e.target.value)}
                        placeholder="Ej. Udemy, Coursera..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-2 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Año</label>
                    <input
                        type="text"
                        value={newYear}
                        onChange={(e) => setNewYear(e.target.value)}
                        placeholder="2024"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-1">
                    <button
                        type="submit"
                        disabled={!newCourse.trim() || !newInstitution.trim()}
                        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors flex items-center justify-center h-[42px]"
                        title="Agregar Curso"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </form>

            <div className="space-y-3">
                {courses.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg group hover:border-purple-500/30 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-gray-700/50 rounded-lg text-yellow-500 mt-1">
                                <Award size={18} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold">{item.name}</h4>
                                <p className="text-sm text-gray-400">{item.institution}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono font-bold text-gray-500 bg-gray-900/50 px-2 py-1 rounded">
                                {item.year}
                            </span>
                            <button
                                onClick={() => handleRemove(index)}
                                className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-lg hover:bg-gray-700/50"
                                title="Eliminar"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
                {courses.length === 0 && (
                    <p className="text-gray-500 text-sm italic text-center py-4">
                        No hay cursos o certificaciones registradas.
                    </p>
                )}
            </div>
        </div>
    );
};

export default CvCoursesBlock;
