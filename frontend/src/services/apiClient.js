import axios from 'axios';
import { store } from '../store';
import { logout } from '../features/auth/authSlice';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8085/api';

export const API_BASE_URL = API_BASE;
export const IMAGE_BASE_URL = `${API_BASE}/projects/image`;

const apiClient = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Inject Token
apiClient.interceptors.request.use(
    (config) => {
        const token = store.getState().auth.token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Don't redirect to login if we're viewing public CV/resume page
            const currentPath = window.location.hash;
            if (!currentPath.includes('/resume') && !currentPath.includes('/cv')) {
                store.dispatch(logout());
                window.location.hash = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;
