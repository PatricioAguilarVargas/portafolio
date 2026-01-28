import React, { useState } from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

const CvEducationBlock = ({ education = [], onChange }) => {
    const [newSchool, setNewSchool] = useState('');
    const [newDegree, setNewDegree] = useState('');
    const [newYear, setNewYear] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newSchool.trim() || !newDegree.trim()) return;

        const updated = [
            ...education,
            {
                school: newSchool.trim(),
                degree: newDegree.trim(),
                year: newYear.trim()
            }
        ];

        onChange(updated);
        setNewSchool('');
        setNewDegree('');
        setNewYear('');
    };

    const handleRemove = (indexToRemove) => {
        const updated = education.filter((_, index) => index !== indexToRemove);
        onChange(updated);
    };

    return (
        <div className="space-y-4">
            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-5 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Institución</label>
                    <input
                        type="text"
                        value={newSchool}
                        onChange={(e) => setNewSchool(e.target.value)}
                        placeholder="Ej. Universidad de Chile..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-4 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Título / Grado</label>
                    <input
                        type="text"
                        value={newDegree}
                        onChange={(e) => setNewDegree(e.target.value)}
                        placeholder="Ej. Ingeniería Informática"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-2 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Año</label>
                    <input
                        type="text"
                        value={newYear}
                        onChange={(e) => setNewYear(e.target.value)}
                        placeholder="2018 - 2023"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="md:col-span-1">
                    <button
                        type="submit"
                        disabled={!newSchool.trim() || !newDegree.trim()}
                        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors flex items-center justify-center h-[42px]"
                        title="Agregar Educación"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </form>

            <div className="space-y-3">
                {education.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg group hover:border-purple-500/30 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-gray-700/50 rounded-lg text-purple-400 mt-1">
                                <GraduationCap size={18} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold">{item.degree}</h4>
                                <p className="text-sm text-gray-400">{item.school}</p>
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
                {education.length === 0 && (
                    <p className="text-gray-500 text-sm italic text-center py-4">
                        No hay educación registrada aún.
                    </p>
                )}
            </div>
        </div>
    );
};

export default CvEducationBlock;
