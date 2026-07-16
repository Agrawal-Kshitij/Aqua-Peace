import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      console.error('API Error:', error.response.data.message);
      return Promise.reject(error.response.data);
    }
    return Promise.reject(error);
  }
);

export const productAPI = {
  // Get all products with filters
  getAll: (page = 1, limit = 10, filters = {}) => 
    api.get('/products', {
      params: { page, limit, ...filters }
    }),

  // Get single product by ID
  getById: (id) => 
    api.get(`/products/${id}`),

  // Get products by bottle size
  getBySize: (size, limit = 10) => 
    api.get(`/products/category/${size}`, {
      params: { limit }
    }),

  // Create product (admin)
  create: (data) => 
    api.post('/products', data),

  // Update product (admin)
  update: (id, data) => 
    api.put(`/products/${id}`, data),

  // Update product (PATCH - for admin panel)
  updateProduct: (id, data) => 
    api.patch(`/products/${id}`, data),

  // Upload product image
  uploadImage: (id, file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post(`/products/${id}/upload-image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Delete product (admin)
  delete: (id) => 
    api.delete(`/products/${id}`),

  // Delete product
  deleteProduct: (id) => 
    api.delete(`/products/${id}`),
};

export const authAPI = {
  // User signup
  signup: (data) => 
    api.post('/auth/signup', data),

  // User login
  login: (data) => 
    api.post('/auth/login', data),

  // Refresh token
  refreshToken: (refreshToken) => 
    api.post('/auth/refresh-token', { refreshToken }),

  // Logout
  logout: () => 
    api.post('/auth/logout'),

  // Get user profile
  getProfile: () => 
    api.get('/auth/profile'),

  // Update user profile
  updateProfile: (data) => 
    api.patch('/auth/profile', data),
};

export const orderAPI = {
  // Create order
  create: (data) => 
    api.post('/orders', data),

  // Get all orders
  getAll: (filters) => 
    api.get('/orders', { params: filters }),

  // Get single order
  getById: (id) => 
    api.get(`/orders/${id}`),

  // Update order status
  updateStatus: (id, data) => 
    api.patch(`/orders/${id}/status`, data),

  // Delete order
  delete: (id) => 
    api.delete(`/orders/${id}`),

  // Get order summary
  getSummary: () => 
    api.get('/orders/summary/dashboard'),
};

export const adminAPI = {
  // Get dashboard statistics
  getDashboard: () => 
    api.get('/admin/dashboard'),

  // Get all orders (admin view)
  getAllOrders: (params) => 
    api.get('/admin/orders', { params }),

  // Get all products (admin view)
  getAllProducts: (params) => 
    api.get('/admin/products', { params }),

  // Update order
  updateOrder: (id, data) => 
    api.patch(`/orders/${id}/status`, data),

  // Delete order
  deleteOrder: (id) => 
    api.delete(`/orders/${id}`),

  // Get settings
  getSettings: () => 
    api.get('/admin/settings'),

  // Update settings
  updateSettings: (data) => 
    api.patch('/admin/settings', data),
};
