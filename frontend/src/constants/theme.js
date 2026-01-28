/**
 * Centralized Color Registry
 * Use this for JS-driven styling (Charts, Framer Motion, etc.)
 */
export const themeColors = {
    primary: '#10b981',
    secondary: '#ea580c',
    slate: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
    },
    obsidian: '#070b14',
};

// Helper to get variable value from CSS (if needed at runtime)
export const getCSSVar = (name) => {
    return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
};
