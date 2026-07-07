import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { token } = JSON.parse(user);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const fetchProducts = (params) => api.get('/products', { params });
export const fetchProduct = (slug) => api.get(`/products/${slug}`);
export const fetchBestSellers = () => api.get('/products/best-sellers');
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const loginUser = (data) => api.post('/users/login', data);
export const registerUser = (data) => api.post('/users/register', data);
export const fetchProfile = () => api.get('/users/profile');
export const updateProfile = (data) => api.put('/users/profile', data);
export const toggleWishlist = (productId) => api.post(`/users/wishlist/${productId}`);

export const createOrder = (data) => api.post('/orders', data);
export const fetchMyOrders = () => api.get('/orders/my-orders');
export const fetchAllOrders = (params) => api.get('/orders/all', { params });
export const updateOrderStatus = (id, data) => api.put(`/orders/${id}/status`, data);
export const fetchOrder = (id) => api.get(`/orders/${id}`);

export const fetchContent = (section) => api.get('/content', { params: section ? { section } : {} });
export const updateContent = (id, data) => api.put(`/content/${id}`, data);

export default api;
