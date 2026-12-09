import axios from 'axios';

/**
 * Saari API calls ek hi jagah.
 *
 * JWT wala hisab:
 * - Login/Register ke baad backend token deta hai, yahan localStorage me save hota hai.
 * - Har request se pehle interceptor token ko header me laga deta hai:
 *   Authorization: Bearer <token>
 * - Token expire ho gaya (401) to interceptor token hata ke /login pe bhej deta hai.
 *
 * API address:
 * - Laptop par VITE_API_URL (http://localhost:8081/api) use hota hai.
 * - Deployed site par naya Railway backend use hota hai. Ye fallback isliye hai
 *   taaki Vercel me purana env value reh jaye to bhi live site chalti rahe.
 */
const DEPLOYED_API_URL = 'https://koshabank.up.railway.app/api';
const isDeployed =
  typeof window !== 'undefined' &&
  !['localhost', '127.0.0.1'].includes(window.location.hostname);

// Vercel me purana bank210backend link baked ho to naya backend use karo,
// warna jo VITE_API_URL set hai wahi chalta rahega.
const configuredApiUrl = import.meta.env.VITE_API_URL;
const hasStaleApiUrl = configuredApiUrl?.includes('bank210backend');

const api = axios.create({
  baseURL:
    isDeployed && (!configuredApiUrl || hasStaleApiUrl)
      ? DEPLOYED_API_URL
      : configuredApiUrl || 'http://localhost:8081/api',
});

// Request interceptor: token hai to har request me header laga do
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: 401 aaya matlab token expire/galat -> login pe bhejo
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ---------- Auth ----------
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

export function saveAuthSession(authData) {
  localStorage.setItem('authToken', authData.token);
  localStorage.setItem(
    'authUser',
    JSON.stringify({
      id: authData.id,
      name: authData.name,
      email: authData.email,
      role: authData.role,
    })
  );
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('authUser'));
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return !!localStorage.getItem('authToken');
}

export function logoutUser() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('authUser');
}

// ---------- Banking ----------
export const getDashboardStats = () => api.get('/dashboard/stats');
export const createAccount = (data) => api.post('/accounts', data);
export const getAllAccounts = () => api.get('/accounts');
export const getAccount = (accountNumber) => api.get(`/accounts/${accountNumber}`);
export const depositMoney = (data) => api.post('/accounts/deposit', data);
export const withdrawMoney = (data) => api.post('/accounts/withdraw', data);
export const transferMoney = (data) => api.post('/accounts/transfer', data);
export const getTransactionHistory = (accountNumber) =>
  api.get(`/accounts/${accountNumber}/transactions`);
export const deleteAccount = (accountNumber) => api.delete(`/accounts/${accountNumber}`);

/** Backend ka galti-wala message nikaalne ka helper */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || fallback;
}

export default api;
