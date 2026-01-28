import React from 'react';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { store } from '@store';
import ThemeProvider from './ThemeProvider';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            retry: 1,
        },
    },
});

const AppProviders = ({ children }) => {
    return (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <HelmetProvider>
                    <ThemeProvider>
                        {children}
                        <Toaster
                            position="top-right"
                            expand={false}
                            richColors
                            closeButton
                            theme="system"
                            toastOptions={{
                                style: {
                                    borderRadius: '1rem',
                                    border: '1px solid rgba(16, 185, 129, 0.2)',
                                    background: 'rgba(255, 255, 255, 0.9)',
                                    backdropFilter: 'blur(8px)',
                                    fontWeight: '600'
                                },
                                className: 'dark:!bg-slate-900 dark:!text-white dark:!border-white/10'
                            }}
                        />
                    </ThemeProvider>
                </HelmetProvider>
            </QueryClientProvider>
        </Provider>
    );
};

export default AppProviders;
