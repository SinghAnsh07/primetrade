import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;

// Auth API
export const authAPI = {
    signup: (data: { name: string; email: string; password: string }) =>
        api.post('/auth/signup', data),
    login: (data: { email: string; password: string }) =>
        api.post('/auth/login', data),
};

// Profile API
export const profileAPI = {
    getProfile: () => api.get('/profile'),
    updateProfile: (data: { name?: string; bio?: string; avatar?: string }) =>
        api.put('/profile', data),
};

// Tasks API
export const tasksAPI = {
    getTasks: (params?: {
        status?: string;
        priority?: string;
        search?: string;
        sortBy?: string;
        order?: string;
    }) => api.get('/tasks', { params }),
    getTask: (id: string) => api.get(`/tasks/${id}`),
    createTask: (data: {
        title: string;
        description?: string;
        status?: string;
        priority?: string;
        dueDate?: string;
    }) => api.post('/tasks', data),
    updateTask: (
        id: string,
        data: {
            title?: string;
            description?: string;
            status?: string;
            priority?: string;
            dueDate?: string;
        }
    ) => api.put(`/tasks/${id}`, data),
    deleteTask: (id: string) => api.delete(`/tasks/${id}`),
};
