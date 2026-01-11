import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (refreshToken) {
                    const response = await axios.get('http://localhost:8000/auth/refresh', {
                        headers: {
                            Authorization: `Bearer ${refreshToken}`,
                        },
                    });

                    const { access } = response.data;
                    localStorage.setItem('access_token', access);

                    originalRequest.headers.Authorization = `Bearer ${access}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;

// Auth API calls
export const authAPI = {
    signup: (userData) => api.post('/auth/signup', userData),
    login: (credentials) => api.post('/auth/login', credentials),
    refresh: () => api.get('/auth/refresh'),
};

// Order API calls
export const orderAPI = {
    placeOrder: (orderData) => api.post('/orders/order', orderData),
    getUserOrders: () => api.get('/orders/user/orders'),
    getOrderById: (id) => api.get(`/orders/user/order/${id}/`),
    updateOrder: (id, orderData) => api.put(`/orders/order/update/${id}/`, orderData),
    deleteOrder: (id) => api.delete(`/orders/order/delete/${id}/`),

    // Admin endpoints
    getAllOrders: () => api.get('/orders/orders'),
    updateOrderStatus: (id, status) => api.patch(`/orders/order/update/${id}/`, { order_status: status }),
};
