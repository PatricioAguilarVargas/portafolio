import { useSelector } from 'react-redux';
import en from '../i18n/en.json';
import es from '../i18n/es.json';

const translations = { en, es };
const DEFAULT_LANGUAGE = import.meta.env.VITE_DEFAULT_LANGUAGE || 'es';
const SUPPORTED_LANGUAGES = (import.meta.env.VITE_SUPPORTED_LANGUAGES || 'es,en').split(',');

export const useI18n = () => {
    const language = useSelector((state) => state.ui.language) || DEFAULT_LANGUAGE;

    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language] || translations[DEFAULT_LANGUAGE];

        if (!value) return key;

        for (const k of keys) {
            if (value && value[k] !== undefined) {
                value = value[k];
            } else {
                return key;
            }
        }
        return value;
    };

    return { t, language, supportedLanguages: SUPPORTED_LANGUAGES };
};
