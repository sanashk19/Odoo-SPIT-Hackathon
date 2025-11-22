import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
};

// Products API
export const productsAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (product) => api.post('/products', product),
  update: (id, product) => api.put(`/products/${id}`, product),
  delete: (id) => api.delete(`/products/${id}`),
};

// Operations API
export const operationsAPI = {
  getAll: (type) => api.get('/operations', { params: { operation_type: type } }),
  create: (operation) => api.post('/operations', operation),
  getById: (id) => api.get(`/operations/${id}`),
};

// Dashboard API
export const dashboardAPI = {
  getKPIs: () => api.get('/dashboard/kpis'),
  getMoveHistory: () => api.get('/move-history'),
};

// AI API
export const aiAPI = {
  scanProduct: (imageData) => api.post('/ai/scan-product', { image_data: imageData }),
  predictRestock: (productId, days = 30) => api.post('/ai/predict-restock', { product_id: productId, days }),
};

// WebSocket connection
export const createWebSocket = () => {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const ws = new WebSocket(`${protocol}//${window.location.host}/ws/updates`);
  return ws;
};

export default api;