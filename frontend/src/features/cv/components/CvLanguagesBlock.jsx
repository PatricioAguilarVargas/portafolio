import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';

const PROFICIENCY_LEVELS = [
    'Nativo',
    'Fluido',
    'Avanzado',
    'Intermedio',
    'Básico'
];

const CvLanguagesBlock = ({ languages = [], onChange }) => {
    const [newLanguage, setNewLanguage] = useState('');
    const [newProficiency, setNewProficiency] = useState(PROFICIENCY_LEVELS[0]);

    const handleAddLanguage = (e) => {
        e.preventDefault();
        if (!newLanguage.trim()) return;

        // Check for duplicates
        if (languages.some(l => l.language.toLowerCase() === newLanguage.trim().toLowerCase())) {
            alert('Este idioma ya existe en la lista');
            return;
        }

        const updatedLanguages = [
            ...languages,
            { language: newLanguage.trim(), proficiency: newProficiency }
        ];

        onChange(updatedLanguages);
        setNewLanguage('');
        setNewProficiency(PROFICIENCY_LEVELS[0]);
    };

    const handleRemoveLanguage = (indexToRemove) => {
        const updatedLanguages = languages.filter((_, index) => index !== indexToRemove);
        onChange(updatedLanguages);
    };

    return (
        <div className="space-y-4">
            <form onSubmit={handleAddLanguage} className="flex gap-2 items-end">
                <div className="flex-1 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Idioma</label>
                    <input
                        type="text"
                        value={newLanguage}
                        onChange={(e) => setNewLanguage(e.target.value)}
                        placeholder="Ej. Inglés, Español..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                </div>

                <div className="w-40 space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Nivel</label>
                    <select
                        value={newProficiency}
                        onChange={(e) => setNewProficiency(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer"
                    >
                        {PROFICIENCY_LEVELS.map(level => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={!newLanguage.trim()}
                    className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 h-[42px]"
                >
                    <Plus size={20} />
                    <span>Agregar</span>
                </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {languages.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-800 border border-gray-700 rounded-lg group hover:border-purple-500/30 transition-colors"
                    >
                        <div>
                            <p className="text-white font-medium">{item.language}</p>
                            <p className="text-sm text-gray-400">{item.proficiency}</p>
                        </div>
                        <button
                            onClick={() => handleRemoveLanguage(index)}
                            className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-lg hover:bg-gray-700/50"
                            title="Eliminar"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
                {languages.length === 0 && (
                    <p className="col-span-full text-gray-500 text-sm italic text-center py-4">
                        No hay idiomas agregados aún.
                    </p>
                )}
            </div>
        </div>
    );
};

export default CvLanguagesBlock;
